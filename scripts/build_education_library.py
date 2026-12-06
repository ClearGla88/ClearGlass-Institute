"""Build the education graph from the website's curated working-resource list.

Only static string, object, and array literals in knowledge.items are read.
TypeScript and resource code are never executed. The formation record is applied
after generation by sync_library_status.py without changing any status gate.
"""

from __future__ import annotations

import argparse
import hashlib
import html
from itertools import combinations
import json
from pathlib import Path
import re
import shutil
import unicodedata
from urllib.parse import quote


MEDIA_ID = "how-reality-becomes-delusion"
MEDIA_SOURCE = f"sources/{MEDIA_ID}.html.txt"
MEDIA_IMAGE = f"media/{MEDIA_ID}.png"
RUNTIME_FILES = ("app.js", "style.css", "viewer.js", "sandbox.js")
COLORS = ("#6ed8ec", "#c3a2ff", "#80d9b4", "#f6bf71", "#f27186")


class StaticLiterals:
    """A deliberately small parser for the known resource array, not a TS engine."""

    def __init__(self, source, position):
        self.source, self.position = source, position

    def skip(self):
        while self.position < len(self.source):
            if self.source[self.position].isspace():
                self.position += 1
            elif self.source.startswith("//", self.position):
                end = self.source.find("\n", self.position)
                self.position = len(self.source) if end < 0 else end + 1
            elif self.source.startswith("/*", self.position):
                end = self.source.find("*/", self.position + 2)
                if end < 0:
                    raise ValueError("Unterminated comment in knowledge.items")
                self.position = end + 2
            else:
                break

    def consume(self, expected):
        self.skip()
        if not self.source.startswith(expected, self.position):
            raise ValueError(f"Expected {expected!r} in static knowledge.items")
        self.position += len(expected)

    def value(self):
        self.skip()
        character = self.source[self.position:self.position + 1]
        if character == '"':
            value, end = json.JSONDecoder().raw_decode(self.source, self.position)
            self.position = end
            return value
        if character == "[":
            self.position += 1
            values = []
            while True:
                self.skip()
                if self.source[self.position:self.position + 1] == "]":
                    self.position += 1
                    return values
                values.append(self.value())
                self.skip()
                if self.source[self.position:self.position + 1] != ",":
                    self.consume("]")
                    return values
                self.position += 1
        if character == "{":
            self.position += 1
            result = {}
            while True:
                self.skip()
                if self.source[self.position:self.position + 1] == "}":
                    self.position += 1
                    return result
                match = re.match(r"[A-Za-z_$][\w$]*", self.source[self.position:])
                if not match:
                    raise ValueError("Resource keys must be static identifiers")
                key = match[0]
                if key in result:
                    raise ValueError(f"Duplicate resource key {key}")
                self.position += len(key)
                self.consume(":")
                result[key] = self.value()
                self.skip()
                if self.source[self.position:self.position + 1] != ",":
                    self.consume("}")
                    return result
                self.position += 1
        raise ValueError("knowledge.items supports only static strings, arrays, and objects")


def read_knowledge(path):
    source = Path(path).read_text(encoding="utf-8")
    knowledge = re.search(r"\bexport\s+const\s+knowledge\b", source)
    if not knowledge:
        raise ValueError("The website has no exported knowledge resource list")
    items = re.search(r"\bitems\s*:\s*(\[)", source[knowledge.end():])
    if not items:
        raise ValueError("The website knowledge.items array is missing")
    resources = StaticLiterals(source, knowledge.end() + items.start(1)).value()
    required = {"title", "summary", "type", "topics", "status", "path"}
    for item in resources:
        if not isinstance(item, dict) or not required <= item.keys():
            raise ValueError("Each knowledge resource needs its actual website metadata")
        if not all(isinstance(item[key], str) and item[key] for key in required - {"topics"}):
            raise ValueError("Knowledge metadata must contain nonempty static strings")
        if not isinstance(item["topics"], list) or not item["topics"] or not all(isinstance(topic, str) and topic for topic in item["topics"]):
            raise ValueError("Each resource needs at least one actual topic")
        if any(key in item and not isinstance(item[key], str) for key in ("anchor", "href")):
            raise ValueError("Resource anchors and links must be static strings")
    return resources


def slug(value):
    value = unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")


def asset_id(item):
    return slug(item["title"])


def heading_anchor(value):
    value = re.sub(r"[^\w\s-]", "", value.lower(), flags=re.UNICODE)
    return re.sub(r"\s", "-", value.strip())


def resource_payload(item, source_text):
    selected = source_text
    anchor = item.get("anchor", "")
    if anchor:
        headings = list(re.finditer(r"^(#{1,6})\s+(.+?)\s*#*\s*$", source_text, flags=re.M))
        match = next((heading for heading in headings if heading_anchor(heading[2]) == anchor), None)
        if match is None:
            raise ValueError(f"Resource heading is missing: {item['path']}#{anchor}")
        following = next((heading for heading in headings if heading.start() > match.start() and len(heading[1]) <= len(match[1])), None)
        selected = source_text[match.start():following.start() if following else len(source_text)]
    source = item["path"] + ("#" + anchor if anchor else "")
    header = (
        f"{item['title']}\n\nStatus — {item['status']}\nResource type — {item['type']}\n"
        f"Topics — {', '.join(item['topics'])}\nSource — {source}\n\n{item['summary']}\n\n"
        "Public working material. Draft text and uncompleted decisions retain their original status.\n"
        "This reference is displayed as plain text and does not execute source code.\n\n---\n\n"
    )
    return header + selected.strip() + "\n"


def route_document(item):
    identifier = asset_id(item)
    title, status = html.escape(item["title"]), html.escape(item["status"])
    target = f"../view.html?asset={quote(identifier)}"
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · ClearGlass Institute</title>
<style>body{{font:18px/1.65 system-ui,sans-serif;background:#080c14;color:#eef3fa;max-width:760px;margin:8vh auto;padding:24px}}h1{{line-height:1.2}}a{{color:#66e3a2}}</style></head>
<body><h1>{title}</h1><p>Educational working material · {status}</p>
<p><a href="{target}">Open this education resource</a></p>
<script>location.replace({json.dumps(target)});</script></body></html>
'''


INDEX_DOCUMENT = '''<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#080b12"><meta name="description" content="Explore the Institute's public draft education and governance resources by topic.">
<title>ClearGlass Institute · Education library</title>
<link rel="stylesheet" href="assets/style.css"><script type="module" src="assets/app.js"></script>
</head><body>
<a class="skip-link" href="#library">Skip to the resource list</a>
<header class="site-header"><a class="brand" href="./" aria-label="ClearGlass Institute education library"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>ClearGlass<span class="brand-sub">Institute</span></span></a><nav class="header-nav" aria-label="Main navigation"><a href="#explore">Explore</a><a href="#library">Resources</a><a href="https://github.com/ClearGla88/ClearGlass-Institute" rel="noopener noreferrer">Repository ↗</a></nav></header>
<main class="page-shell">
<section class="intro" aria-labelledby="page-title"><div class="intro-copy"><p class="eyebrow"><span class="signal-dot" aria-hidden="true"></span>Public working material</p><h1 id="page-title">Drafts, <span>connected.</span></h1><p class="intro-description">Explore the education and governance resources in the Institute's Open knowledge list. Read each draft in context, or use the map to find material on the same primary topic.</p></div><div class="collection-stat"><strong id="asset-count">—</strong><span>curated education<br>resources</span></div></section>
<section id="explore" class="explore-section" aria-labelledby="explore-heading">
<div class="section-heading"><div><p class="eyebrow quiet">Open knowledge</p><h2 id="explore-heading">Follow a shared topic</h2></div><p class="section-note">Working drafts and one outline in preparation.<br>Connections indicate a shared primary topic.</p></div>
<div class="search-row"><label class="search-field"><span aria-hidden="true">⌕</span><span class="sr-only">Search the education library</span><input id="search" type="search" placeholder="Search resources and topics…" autocomplete="off" aria-controls="asset-list"></label><a class="text-link browse-link" href="#library">Browse the list ↓</a></div>
<div id="group-filters" class="group-filters" role="group" aria-label="Filter by primary topic"></div><p id="results-status" class="results-status" role="status">Loading the education resources…</p>
<div class="workspace"><div class="graph-panel"><div class="graph-topline"><span class="panel-label">Topic map</span><div class="graph-legend" aria-label="Connection type"><span><i class="line-sample" aria-hidden="true"></i>Shared primary topic</span></div></div>
<div id="graph-stage" class="graph-stage"><canvas id="graph" tabindex="0" role="img" aria-label="Interactive map of draft education resources. The resource list provides the same navigation." aria-describedby="graph-help"></canvas><div id="graph-empty" class="graph-empty" hidden>No resources match your search.</div></div>
<div class="graph-bottomline"><p id="graph-help">Select a node to explore. Drag to pan. Use arrow keys to select, then Enter to open.</p><div class="graph-controls" role="group" aria-label="Map controls"><button id="zoom-out" type="button" aria-label="Zoom out">−</button><button id="zoom-in" type="button" aria-label="Zoom in">+</button><button id="reset-graph" type="button" aria-label="Reset map view">↺</button></div></div></div>
<aside id="selection" class="selection-panel" aria-labelledby="selection-title"><p class="eyebrow quiet">Selected resource</p><h3 id="selection-title">Choose a starting point</h3><p class="selection-summary">Select a point on the map or choose a resource below to see its draft status and related material.</p></aside></div></section>
<section id="library" class="library-section" aria-labelledby="library-heading"><div class="section-heading"><div><p class="eyebrow quiet">Every resource, accessible</p><h2 id="library-heading">The education library</h2></div><span id="list-count" class="count-caption"></span></div><div id="asset-list" class="asset-list"></div><p id="list-empty" class="empty-message" hidden>No resources found. Try another search or topic.</p><noscript><p class="empty-message">Enable JavaScript to search the catalog and explore the graph. Individual resource routes and source documents remain available in the repository.</p></noscript></section>
</main><footer class="site-footer"><a class="footer-name" href="./">ClearGlass Institute</a><p>Draft status stays visible. Topic connections do not imply endorsement or measured impact.</p><a href="https://github.com/ClearGla88/ClearGlass-Institute" rel="noopener noreferrer">View the source repository ↗</a></footer>
</body></html>
'''


VIEWER_DOCUMENT = '''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#080b12">
<title>Open education resource · ClearGlass Institute</title><link rel="stylesheet" href="assets/style.css"><script type="module" src="assets/viewer.js"></script></head>
<body class="viewer-page"><a class="skip-link" href="#viewer-content">Skip to resource</a>
<header class="site-header viewer-header"><a class="brand" href="./" aria-label="ClearGlass Institute education library"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>ClearGlass<span class="brand-sub">Institute</span></span></a><a class="text-link" href="index.html#explore">← Back to the topic map</a><nav class="viewer-pagination" aria-label="Resource navigation"><a id="previous-entry" aria-disabled="true">← Previous</a><a id="next-entry" aria-disabled="true">Next →</a></nav></header>
<main id="viewer-content" class="viewer-main"><div class="viewer-intro"><div class="viewer-title-block"><p class="eyebrow quiet" id="viewer-group">Education library</p><h1 id="viewer-title">Opening resource…</h1><p id="viewer-summary" class="viewer-summary"></p></div><dl class="viewer-metadata"><div><dt>Context</dt><dd>Educational working material</dd></div><div><dt>Source status</dt><dd id="viewer-status">Loading</dd></div><div><dt>Format</dt><dd id="viewer-kind">—</dd></div></dl></div>
<div class="viewer-state"><p id="load-status" role="status">Preparing this resource…</p><p id="entry-position" class="count-caption"></p></div><div id="viewer-error" class="viewer-error" hidden><h2>This resource could not be opened</h2><p id="viewer-error-message"></p><a class="primary-link" href="index.html#library">Return to the resources →</a></div>
<div id="frame-shell" class="frame-shell"><iframe id="asset-frame" title="Selected education resource" sandbox="allow-scripts allow-downloads allow-modals" referrerpolicy="no-referrer"></iframe></div>
<section class="viewer-related" aria-labelledby="related-heading"><div class="section-heading"><h2 id="related-heading">Explore the same topic</h2><a class="text-link" href="index.html#library">All resources ↗</a></div><div id="related-entries" class="related-grid"></div><p id="related-empty" class="muted" hidden>No other resource has the same primary topic.</p></section></main>
<footer class="site-footer"><a class="footer-name" href="./">ClearGlass Institute</a><p>Read draft material with its source context and uncompleted decisions.</p><a href="index.html#explore">Return to the topic map ↗</a></footer></body></html>
'''


def build(repository):
    repository = Path(repository).resolve()
    site = repository / "site"
    items = read_knowledge(repository / "website/src/content/home.ts")
    if len(items) != 11 or len({asset_id(item) for item in items}) != 11:
        raise ValueError("The approved education list must contain 11 distinct resources")
    for name in RUNTIME_FILES:
        if not (site / "assets" / name).is_file():
            raise FileNotFoundError(f"Preserved library runtime is missing: {name}")
    extras = [path.name for path in (site / "sources").glob("*") if path.name != Path(MEDIA_SOURCE).name]
    if extras or (site / "vendor").exists():
        raise ValueError("Archive and remove the separate commercial collection before building this education-only library")

    assets, payloads, groups = [], {}, {}
    for item in items:
        identifier = asset_id(item)
        source_path = (repository / item["path"]).resolve()
        if not source_path.is_relative_to(repository) or not source_path.is_file():
            raise ValueError(f"The curated source must be an existing repository file: {item['path']}")
        source_bytes = source_path.read_bytes()
        group = slug(item["topics"][0])
        if group not in groups:
            groups[group] = {"id": group, "label": item["topics"][0], "color": COLORS[len(groups) % len(COLORS)]}
        media = identifier == MEDIA_ID
        if media:
            payload_path = MEDIA_SOURCE
            payload = (site / MEDIA_SOURCE).read_bytes()
        else:
            payload_path = f"references/{identifier}.txt"
            payload = resource_payload(item, source_bytes.decode("utf-8")).encode("utf-8")
        payloads[payload_path] = payload
        anchor = item.get("anchor", "")
        asset = {
            "id": identifier, "title": item["title"],
            "originalName": Path(item["path"]).name + ("#" + anchor if anchor else ""),
            "filename": identifier + ".html", "path": payload_path,
            "group": group, "kind": "html" if media else "reference",
            "status": item["status"], "summary": item["summary"], "related": [],
            "resourceType": item["type"], "topics": item["topics"],
            "sourcePath": item["path"], "sourceAnchor": anchor,
            "sourceSha256": hashlib.sha256(source_bytes).hexdigest(),
            "payloadSha256": hashlib.sha256(payload).hexdigest(),
            "sourceHref": "https://github.com/ClearGla88/ClearGlass-Institute/blob/main/" + quote(item["path"], safe="/") + ("#" + quote(anchor) if anchor else ""),
        }
        if item.get("href"):
            asset["resourceHref"] = item["href"]
        if media:
            asset.update({"media": MEDIA_IMAGE, "mediaSha256": hashlib.sha256((site / MEDIA_IMAGE).read_bytes()).hexdigest(), "publicationClass": "PUBLIC / MEDIA LITERACY"})
        assets.append(asset)

    connections = []
    for first, second in combinations(assets, 2):
        if first["group"] == second["group"]:
            first["related"].append(second["id"])
            second["related"].append(first["id"])
            connections.append({"from": first["id"], "to": second["id"], "type": "related"})
    for directory in ("library", "references"):
        target = site / directory
        if target.exists():
            shutil.rmtree(target)
        target.mkdir(parents=True)
    for path, data in payloads.items():
        (site / path).write_bytes(data)
    for item in items:
        (site / "library" / (asset_id(item) + ".html")).write_text(route_document(item), encoding="utf-8")
    (site / "index.html").write_text(INDEX_DOCUMENT, encoding="utf-8")
    (site / "view.html").write_text(VIEWER_DOCUMENT, encoding="utf-8")
    (site / ".nojekyll").touch()
    catalog = {"assets": assets, "groups": list(groups.values()), "connections": connections}
    (site / "assets/catalog.json").write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return catalog


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repository-root", type=Path, default=Path(__file__).resolve().parents[1])
    options = parser.parse_args()
    catalog = build(options.repository_root)
    print(f"Built {len(catalog['assets'])} curated education resources with {len(catalog['connections'])} shared-topic connections")


if __name__ == "__main__":
    main()
