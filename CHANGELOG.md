# Changelog

Changes to how this repository works: its contents, checks and settings. Changes to the formation record itself are in `clearglass-institute/data/status.json` and its Git history.

## Unreleased

### Added

- `scripts/check_pages_publisher.py`, run in the zizmor CI job: it fails if any workflow other than `pages.yml` builds or deploys a GitHub Pages site.
- `website/`: the Institute's public website (Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lucide). Static export, not deployed. Status lines, disclaimers and the formation checklist are generated from `data/status.json`; `scripts/check_site.py` holds every page to the package's public-text rules in CI; `noindex` until the site is recorded as live.
- CI job "Website (build and honesty check)", and Dependabot updates for the website's npm packages. The ruleset file now lists the new job as a required check.
- The ClearGlass Institute founding package in `clearglass-institute/`, copied byte for byte from `ClearGla88/ClearGlass-Inc.` at `9ff9e51` (#2). Its README now describes its new home and the steps left in the move (#3).
- CI (`.github/workflows/ci.yml`): `institute_kit.py check` and 51 tests on Python 3.11 and 3.13, plus a zizmor audit of the workflows. Actions pinned to full commit SHAs, with read-only tokens (#3).
- Dependabot version updates for the pinned actions, weekly, with a 7-day cooldown (#3).
- `SECURITY.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md` (Contributor Covenant 2.1), `GOVERNANCE.md`, `SUPPORT.md`, `CLAUDE.md`, `CODEOWNERS`, issue forms and a pull request template (#3).
- `docs/REPOSITORY_SETTINGS.md` and `docs/rulesets/protect-main.json`: the settings only the owner can change, in order (#3).
- `docs/audit/2026-12-01-repository-audit.md`: audit, 90-day plan and open decisions (#3).

### Changed

- `README.md`, previously empty, now describes the Institute, what is true today, and how to run the checks (#3).
- `.gitignore` gains Python, editor and local-secret patterns; the original C/C++ entries stay (#3).

### Removed

- `.github/workflows/static.yml` and `jekyll-gh-pages.yml`, added through the GitHub web editor on 2026-12-22. With `pages.yml`, three workflows published the site on every push to `main`, and whichever finished last was live. After the merge on 2026-12-25 that was `static.yml`, a raw upload of the whole repository, including the ten `.txt` files. `pages.yml` is now the only workflow that publishes; the owner approved the removal on 2026-12-27.

### Not changed

- The ten `.txt` files uploaded on 2026-11-30, as the owner asked. They are flagged in the README and in the audit (decision D-02).
- `LICENSE` and every repository setting.
