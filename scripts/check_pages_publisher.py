"""Fail unless pages.yml is the only workflow that publishes to GitHub Pages."""

import argparse
from pathlib import Path
import re

REPOSITORY_ROOT = Path(__file__).resolve().parents[1]

# Until 2026-12-27 three workflows published on every push to main, and the
# last one to finish was live (CHANGELOG, Removed). Only this one may publish.
PUBLISHER = ".github/workflows/pages.yml"

PAGES_ACTION = re.compile(
    r"^\s*(?:-\s+)?uses:\s*[\"']?actions/(deploy-pages|upload-pages-artifact|jekyll-build-pages)@",
    re.MULTILINE,
)


def publishers(repository_root):
    """Map each workflow that builds or deploys a Pages site to the Pages actions it uses."""
    found = {}
    for path in sorted((repository_root / ".github" / "workflows").glob("*.y*ml")):
        actions = sorted(set(PAGES_ACTION.findall(path.read_text(encoding="utf-8"))))
        if actions:
            found[path.relative_to(repository_root).as_posix()] = actions
    return found


def verify(repository_root):
    found = publishers(repository_root)
    errors = [
        f"{path} uses actions/{', actions/'.join(actions)}; only {PUBLISHER} may publish the site"
        for path, actions in found.items()
        if path != PUBLISHER
    ]
    if "deploy-pages" not in found.get(PUBLISHER, []):
        errors.append(f"{PUBLISHER} does not deploy to GitHub Pages")
    return errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repository-root", type=Path, default=REPOSITORY_ROOT)
    options = parser.parse_args()
    errors = verify(options.repository_root.resolve())
    if errors:
        parser.exit(1, "\n".join(errors) + "\n")
    print(f"Only {PUBLISHER} publishes to GitHub Pages.")


if __name__ == "__main__":
    main()
