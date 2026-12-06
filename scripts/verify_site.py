"""Validate the curated education graph, source evidence, routes, and media."""

import argparse
from collections import Counter
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import struct
from urllib.parse import parse_qs, unquote, urlsplit


REPOSITORY_ROOT = Path(__file__).resolve().parents[1]
MEDIA_ID = "how-reality-becomes-delusion"
SOURCE_BASE = "https://github.com/ClearGla88/ClearGlass-Institute/blob/main/"
RUNTIME_FILES = {"app.js", "style.css", "viewer.js", "sandbox.js", "catalog.json"}


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.elements = []
        self.text = []
        self.hidden = 0

    def handle_starttag(self, tag, attrs):
        self.elements.append((tag, dict(attrs), self.getpos()[0]))
        if tag in {"script", "style"}:
            self.hidden += 1

    def handle_endtag(self, tag):
        if tag in {"script", "style"}:
            self.hidden = max(0, self.hidden - 1)

    def handle_data(self, data):
        if not self.hidden:
            self.text.append(data)


def verify(root, repository_root=None):
    """Verify a generated site or its public copy against the same repository sources."""
    from build_education_library import asset_id, read_knowledge, resource_payload, slug

    root = Path(root).resolve()
    repository = Path(repository_root or REPOSITORY_ROOT).resolve()
    items = read_knowledge(repository / "website/src/content/home.ts")
    status = json.loads((repository / "website/src/generated/status.json").read_text())
    catalog = json.loads((root / "assets/catalog.json").read_text())
    assets = catalog["assets"]
    errors, counts, external = [], Counter(), Counter()

    def check(condition, message):
        if not condition:
            errors.append(message)

    def local(value, base, context):
        parsed = urlsplit(value)
        if parsed.scheme or parsed.netloc or not parsed.path:
            return None
        path = unquote(parsed.path)
        if path.startswith("/"):
            errors.append(f"Root-relative path bypasses the library base in {context}: {path}")
            return None
        target = (base / path).resolve()
        if not target.is_relative_to(root):
            errors.append(f"Path escapes the library in {context}: {path}")
            return None
        if target.is_dir():
            target /= "index.html"
        check(target.is_file(), f"Missing local file in {context}: {path}")
        counts["local_references"] += 1
        return target

    expected = {asset_id(item): item for item in items}
    identifiers = [asset["id"] for asset in assets]
    check(len(items) == 11, "Expected the 11 curated website knowledge resources")
    check(len(expected) == len(items), "Curated resource identifiers collide")
    check(len(identifiers) == len(set(identifiers)), "Catalog identifiers collide")
    check(set(identifiers) == set(expected), "Catalog differs from the curated knowledge resources")
    check(len(assets) == len(items), "Catalog contains a missing or non-curated resource")
    check(all(re.fullmatch(r"[a-z0-9][a-z0-9_-]*", identifier) for identifier in identifiers), "Invalid resource identifier")
    counts["entries"] = len(assets)
    by_id = {asset["id"]: asset for asset in assets}
    groups = {group["id"]: group for group in catalog["groups"]}
    expected_groups = {slug(item["topics"][0]): item["topics"][0] for item in items}
    check(set(groups) == set(expected_groups), "Graph groups differ from the actual primary topics")
    check(len(groups) == len(catalog["groups"]), "Graph groups collide")
    for identifier, label in expected_groups.items():
        check(groups.get(identifier, {}).get("label") == label, f"Graph topic label changed: {identifier}")

    allowed = {".nojekyll", "index.html", "view.html"}
    allowed.update("assets/" + name for name in RUNTIME_FILES)
    pages = []
    payload_paths = set()
    for asset in assets:
        identifier = asset["id"]
        item = expected.get(identifier)
        if item is None:
            errors.append(f"Non-curated resource in catalog: {identifier}")
            continue
        for field, source_field in (("title", "title"), ("summary", "summary"), ("resourceType", "type"), ("topics", "topics"), ("status", "status"), ("sourcePath", "path")):
            check(asset.get(field) == item[source_field], f"Resource {field} differs from website content: {identifier}")
        check(asset.get("sourceAnchor", "") == item.get("anchor", ""), f"Resource anchor changed: {identifier}")
        source_href = SOURCE_BASE + item["path"] + ("#" + item["anchor"] if item.get("anchor") else "")
        check(asset.get("sourceHref") == source_href, f"Source link changed: {identifier}")
        if item.get("href"):
            check(asset.get("resourceHref") == item["href"], f"Website resource link changed: {identifier}")
        check(asset.get("group") == slug(item["topics"][0]), f"Wrong primary topic group: {identifier}")
        check(asset.get("filename") == identifier + ".html", f"Wrong route filename: {identifier}")

        source = (repository / item["path"]).resolve()
        check(source.is_relative_to(repository), f"Source escapes repository: {identifier}")
        check(source.is_file(), f"Curated source is missing: {identifier}")
        if source.is_file() and source.is_relative_to(repository):
            check(hashlib.sha256(source.read_bytes()).hexdigest() == asset.get("sourceSha256"), f"Source digest mismatch: {identifier}")
        payload = local(asset["path"], root, identifier)
        expected_path = f"sources/{identifier}.html.txt" if identifier == MEDIA_ID else f"references/{identifier}.txt"
        check(asset["path"] == expected_path, f"Non-curated payload path: {identifier}")
        allowed.add(expected_path)
        check(asset["path"].casefold() not in payload_paths, f"Payload path collision: {identifier}")
        payload_paths.add(asset["path"].casefold())
        if payload and payload.is_file():
            data = payload.read_bytes()
            check(hashlib.sha256(data).hexdigest() == asset.get("payloadSha256"), f"Payload digest mismatch: {identifier}")
            if identifier == MEDIA_ID:
                check(asset.get("kind") == "html", "Media text equivalent must remain an isolated HTML payload")
                page = Page()
                page.feed(data.decode("utf-8"))
                pages.append((payload, page))
                check("conceptual" in data.decode("utf-8").lower(), "Media illustration must retain its conceptual context")
            else:
                check(asset.get("kind") == "reference", f"Document must be a plain-text reference: {identifier}")
                if source.is_file() and source.is_relative_to(repository):
                    try:
                        wanted = resource_payload(item, source.read_text(encoding="utf-8"))
                    except ValueError as error:
                        errors.append(f"Invalid source section for {identifier}: {error}")
                    else:
                        check(data == wanted.encode("utf-8"), f"Payload differs from its curated source content: {identifier}")

        wrapper_path = f"library/{identifier}.html"
        allowed.add(wrapper_path)
        wrapper = local(wrapper_path, root, identifier + " wrapper")
        if wrapper and wrapper.is_file():
            page = Page()
            page.feed(wrapper.read_text())
            check(any(tag == "a" and urlsplit(attributes.get("href", "")).path == "../view.html"
                      and parse_qs(urlsplit(attributes.get("href", "")).query).get("asset") == [identifier]
                      for tag, attributes, _ in page.elements), f"Wrapper target disagrees: {identifier}")
            check(not any(tag in {"iframe", "object", "embed"} or (tag == "script" and attributes.get("src"))
                          for tag, attributes, _ in page.elements), f"Wrapper bypasses the common isolated viewer: {identifier}")
        related = asset.get("related", [])
        check(isinstance(related, list) and len(related) == len(set(related)), f"Related resource list is invalid: {identifier}")
        for target in related:
            check(target in by_id and target != identifier, f"Unknown or self-related resource: {identifier}")
            if target in by_id:
                check(by_id[target].get("group") == asset.get("group"), f"Related resource crosses primary topic groups: {identifier}")

    edge_pairs = set()
    for edge in catalog["connections"]:
        one, two = edge["from"], edge["to"]
        check(edge.get("type") == "related", "Graph edges must describe topic relationships only")
        check(one in by_id and two in by_id and one != two, "Unknown or self-linked graph endpoint")
        pair = tuple(sorted((one, two)))
        check(pair not in edge_pairs, "Duplicate graph relationship")
        edge_pairs.add(pair)
        if one in by_id and two in by_id:
            check(by_id[one].get("group") == by_id[two].get("group"), "Graph relationship crosses primary topic groups")
    for asset in assets:
        for target in asset.get("related", []):
            check(tuple(sorted((asset["id"], target))) in edge_pairs, f"Related resource has no graph edge: {asset['id']}")
    counts["related_edges"] = len(edge_pairs)

    media = by_id.get(MEDIA_ID)
    check(media is not None, "Media-literacy resource is missing")
    if media:
        check(media.get("publicationClass") == "PUBLIC / MEDIA LITERACY", "Media publication context is missing")
        check(media.get("media") == "media/how-reality-becomes-delusion.png", "Media image path changed")
        allowed.add("media/how-reality-becomes-delusion.png")
        image = local(media.get("media", ""), root, "media image")
        if image and image.is_file():
            data = image.read_bytes()
            check(hashlib.sha256(data).hexdigest() == media.get("mediaSha256"), "Media image digest mismatch")
            check(data[:8] == b"\x89PNG\r\n\x1a\n" and len(data) >= 24, "Media image is not a PNG")
            if data[:8] == b"\x89PNG\r\n\x1a\n" and len(data) >= 24:
                check(struct.unpack(">II", data[16:24]) == (1200, 675), "Media PNG must be 1200 by 675")

    for name in sorted(allowed):
        check((root / name).is_file(), f"Required generated file is missing: {name}")
    for path in root.rglob("*"):
        if path.is_file():
            relative = path.relative_to(root).as_posix()
            check(relative in allowed, f"Unexpected non-curated library file: {relative}")

    for path in sorted(root.rglob("*.html")):
        page = Page()
        markup = path.read_text()
        page.feed(markup)
        visible = " ".join(" ".join(page.text).split())
        for key in ("entityStatement", "separationDisclaimer", "charityDisclaimer"):
            check(status[key] in visible, f"Missing formation-record wording in {path.relative_to(root)}: {key}")
        if not status["publicSite"]["live"]:
            check(any(tag == "meta" and attributes.get("name", "").lower() == "robots"
                      and "noindex" in attributes.get("content", "").lower()
                      for tag, attributes, _ in page.elements), f"Missing noindex while public site is not recorded live: {path.relative_to(root)}")
        check("clearglassinc.com" not in markup.lower(), f"Commercial domain in public education page: {path.relative_to(root)}")
        pages.append((path, page))
        counts["public_html"] += 1
        if path == root / "view.html":
            frames = [attributes for tag, attributes, _ in page.elements if tag == "iframe" and attributes.get("id") == "asset-frame"]
            check(len(frames) == 1, "Common viewer must have one isolated asset frame")
            for frame in frames:
                capabilities = set(frame.get("sandbox", "").split())
                check(capabilities == {"allow-scripts", "allow-downloads", "allow-modals"}, "Viewer sandbox capabilities changed")

    for path, page in pages:
        for tag, attributes, line in page.elements:
            references = []
            if tag in {"a", "link"} and attributes.get("href"):
                references.append(("navigation" if tag == "a" else "link", attributes["href"]))
            if attributes.get("src"):
                references.append(("script" if tag == "script" else tag, attributes["src"]))
            if attributes.get("poster"):
                references.append(("poster", attributes["poster"]))
            for kind, value in references:
                parsed = urlsplit(value)
                if value.startswith("#") or parsed.scheme in {"data", "blob"}:
                    continue
                context = f"{path.relative_to(root)}:{line}"
                if parsed.scheme or parsed.netloc:
                    external[kind] += 1
                    check(kind == "navigation" and parsed.scheme == "https", f"External functional resource in {context}")
                else:
                    local(value, path.parent, context)
    if errors:
        raise ValueError("\n".join(errors))
    return counts, external


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--site-root", type=Path, default=REPOSITORY_ROOT / "site")
    parser.add_argument("--repository-root", type=Path, default=REPOSITORY_ROOT)
    options = parser.parse_args()
    try:
        counts, external = verify(options.site_root, options.repository_root)
    except (ValueError, KeyError, TypeError, OSError) as error:
        parser.exit(1, str(error) + "\n")
    print(f"{counts['entries']} curated education resources verified with {counts['related_edges']} topic relationships, {counts['local_references']} local references, and {counts['public_html']} public HTML pages.")
    print(f"External source-navigation categories: {dict(external)}")


if __name__ == "__main__":
    main()
