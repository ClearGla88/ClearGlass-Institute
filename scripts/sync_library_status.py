"""Apply the existing formation record and copy only the curated education library."""

import html
import json
from pathlib import Path
import re
import shutil


START = "<!-- institute-record:start -->"
END = "<!-- institute-record:end -->"


def annotate(document, status):
    document = re.sub(re.escape(START) + r".*?" + re.escape(END) + r"\s*", "", document, flags=re.S)
    robots = "index, follow" if status["publicSite"]["live"] else "noindex, nofollow"
    tag = f'<meta name="robots" content="{robots}">'
    if re.search(r'<meta\s+name="robots"[^>]*>', document, flags=re.I):
        document = re.sub(r'<meta\s+name="robots"[^>]*>', tag, document, count=1, flags=re.I)
    else:
        document = document.replace("</head>", tag + "\n</head>", 1)
    notice = (
        START + '\n<section aria-label="Formation record" style="padding:24px;'
        'border-top:1px solid #344256;background:#101722;color:#e8eef8;font:14px/1.6 system-ui">'
        f'<p>{html.escape(status["entityStatement"])}</p>'
        f'<p>{html.escape(status["separationDisclaimer"])}</p>'
        '<p>Drafted with AI assistance. Educational working material retains its stated draft or preparation status. The visual is a conceptual illustration.</p>'
        '</section>\n' + END
    )
    return document.replace("</body>", notice + "\n</body>", 1)


def sync(repository):
    from build_education_library import MEDIA_ID, asset_id, read_knowledge

    root = Path(repository).resolve()
    status = json.loads((root / "website/src/generated/status.json").read_text())
    site = root / "site"
    items = read_knowledge(root / "website/src/content/home.ts")
    catalog = json.loads((site / "assets/catalog.json").read_text())
    expected = {asset_id(item): item for item in items}
    assets = catalog.get("assets", [])
    if len(items) != 11 or len(assets) != 11 or {asset["id"] for asset in assets} != set(expected):
        raise ValueError("Only the 11 curated education resources may enter the Institute website library")
    for asset in assets:
        item = expected[asset["id"]]
        if any(asset.get(key) != item[source] for key, source in (("title", "title"), ("summary", "summary"), ("status", "status"), ("sourcePath", "path"), ("topics", "topics"))):
            raise ValueError("Library metadata disagrees with the website's curated education list")
    sources = {path.name for path in (site / "sources").iterdir()}
    references = {path.name for path in (site / "references").iterdir()}
    expected_references = {asset["id"] + ".txt" for asset in assets if asset["id"] != MEDIA_ID}
    if (site / "vendor").exists() or sources != {MEDIA_ID + ".html.txt"} or references != expected_references:
        raise ValueError("Commercial or uncurated payloads must not be copied to the Institute website")
    expected_files = {
        ".nojekyll", "index.html", "view.html", "assets/catalog.json",
        "sources/how-reality-becomes-delusion.html.txt", "media/how-reality-becomes-delusion.png",
        *("assets/" + name for name in ("app.js", "style.css", "viewer.js", "sandbox.js")),
        *(asset["path"] for asset in assets),
        *("library/" + asset["filename"] for asset in assets),
    }
    actual_files = {path.relative_to(site).as_posix() for path in site.rglob("*") if path.is_file()}
    if actual_files != expected_files or any(path.is_symlink() for path in site.rglob("*")):
        raise ValueError("The education tree contains uncurated or missing files and cannot be copied")
    documents = [site / "index.html", site / "view.html", *(site / "library").glob("*.html")]
    for document in documents:
        document.write_text(annotate(document.read_text(encoding="utf-8"), status), encoding="utf-8")
    public = root / "website/public"
    (public / "media").mkdir(parents=True, exist_ok=True)
    (public / "briefings").mkdir(parents=True, exist_ok=True)
    shutil.copyfile(site / "media/how-reality-becomes-delusion.png", public / "media/how-reality-becomes-delusion.png")
    source = (site / "sources/how-reality-becomes-delusion.html.txt").read_text()
    (public / "briefings/how-reality-becomes-delusion.html").write_text(annotate(source, status))
    destination = public / "library"
    if destination.is_symlink():
        raise ValueError("The generated public library destination must not be a symbolic link")
    if destination.exists():
        shutil.rmtree(destination)
    shutil.copytree(site, destination)
    return len(assets)


def main():
    count = sync(Path(__file__).resolve().parents[1])
    print(f"Synced {count} education resources, formation notices, and the media briefing to the website")


if __name__ == "__main__":
    main()
