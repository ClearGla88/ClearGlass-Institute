#!/usr/bin/env python3
"""Hold the built website to the founding package's public-text rules.

    python3 scripts/check_site.py out

Every .html file in the static build must:

1. pass the package's public-text scan: no unhedged claim that the Institute is
   incorporated, operating or a registered charity, has partners, sponsors or
   clients, or has reached a counted number of people, unless the record says so;
2. carry both required disclaimers word for word;
3. contain no link to, or mention of, the ClearGlass Inc. domain;
4. carry a robots noindex tag while public_site.live is false;
5. show no email address, phone number or postal code;
6. contain no Organization-type structured data before incorporation.

Exit status 1 lists every finding. Standard library only.
"""

from __future__ import annotations

import importlib.util
import json
import re
import sys
from pathlib import Path

WEBSITE = Path(__file__).resolve().parents[1]
KIT_ROOT = WEBSITE.parent / "clearglass-institute"

_ROBOTS = re.compile(r'<meta\s+name="robots"\s+content="([^"]*)"', re.IGNORECASE)
_JSONLD = re.compile(r'<script[^>]*type="application/ld\+json"[^>]*>(.*?)</script>', re.DOTALL)
_EMAIL = re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+")
_PHONE = re.compile(r"\b\d{3}[-. ]\d{3}[-. ]\d{4}\b")
_POSTAL = re.compile(r"\b[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z][ -]?\d[ABCEGHJ-NPRSTV-Z]\d\b")
_ORG_TYPES = {"Organization", "NGO", "NonprofitOrganization", "EducationalOrganization", "Corporation"}


def load_kit():
    spec = importlib.util.spec_from_file_location(
        "institute_kit", KIT_ROOT / "tools" / "institute_kit.py"
    )
    if spec is None or spec.loader is None:
        raise SystemExit("cannot load clearglass-institute/tools/institute_kit.py")
    kit = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(kit)
    return kit


def _types(node) -> set[str]:
    found: set[str] = set()
    if isinstance(node, dict):
        kind = node.get("@type")
        if isinstance(kind, str):
            found.add(kind)
        elif isinstance(kind, list):
            found.update(k for k in kind if isinstance(k, str))
        for value in node.values():
            found |= _types(value)
    elif isinstance(node, list):
        for value in node:
            found |= _types(value)
    return found


def check_page(kit, status: dict, rel: str, page: str) -> list[str]:
    findings = list(kit.scan_public_text(status, rel, page))
    sentences = kit.visible_sentences(page)
    visible = " ".join(sentences)
    required = [kit.separation_disclaimer(status)]
    if not kit._charity_registered(status):
        required.append(kit.charity_disclaimer(status))
    for sentence in required:
        if sentence not in visible:
            findings.append(f'{rel}: must carry this wording exactly: "{sentence}"')
    if kit.INC_DOMAIN in page.lower():
        findings.append(f"{rel}: mentions or links the ClearGlass Inc. domain")
    if status["public_site"]["live"] is not True:
        robots = _ROBOTS.search(page)
        if not robots or "noindex" not in robots.group(1).lower():
            findings.append(f"{rel}: needs a robots noindex tag until public_site.live is recorded")
    for label, pattern in (("email address", _EMAIL), ("phone number", _PHONE), ("postal code", _POSTAL)):
        for sentence in sentences:
            if pattern.search(sentence):
                findings.append(f'{rel}: shows a {label}: "{sentence[:100]}"')
    incorporated = status["gates"]["certificate_of_incorporation"]["met"] is True
    for block in _JSONLD.findall(page):
        try:
            data = json.loads(block)
        except json.JSONDecodeError:
            findings.append(f"{rel}: structured data is not valid JSON")
            continue
        org = _types(data) & _ORG_TYPES
        if org and not incorporated:
            findings.append(
                f"{rel}: structured data declares {sorted(org)} before incorporation is recorded"
            )
    return findings


def main(argv: list[str]) -> int:
    if len(argv) != 1:
        print("usage: check_site.py BUILD_DIR", file=sys.stderr)
        return 2
    build = Path(argv[0])
    if not build.is_absolute():
        build = Path.cwd() / build
    pages = sorted(build.rglob("*.html"))
    if not pages:
        print(f"no .html files under {build}; run the build first", file=sys.stderr)
        return 2
    kit = load_kit()
    status = kit.load_status(KIT_ROOT)
    findings: list[str] = []
    for path in pages:
        rel = path.relative_to(build).as_posix()
        findings += check_page(kit, status, rel, path.read_text(encoding="utf-8"))
    if findings:
        print(f"Website check failed: {len(findings)} finding(s) in {len(pages)} page(s).")
        for finding in findings:
            print(f"  {finding}")
        return 1
    print(f"Website check passed: {len(pages)} page(s).")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
