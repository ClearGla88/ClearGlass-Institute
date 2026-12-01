# CLAUDE.md

Rules for agents working in this repository. Read `README.md` first, then `clearglass-institute/README.md`.

## What this repository is

The repository of ClearGlass Institute, a proposed Ontario not-for-profit for public digital-safety and AI-literacy education. It is separate from ClearGlass Inc. Whether the Institute exists yet is recorded in `clearglass-institute/STATUS.md`; on 2026-12-01 it did not.

- `clearglass-institute/`: the founding package, copied byte for byte from `ClearGla88/ClearGlass-Inc.` at `9ff9e51`. Until the owner approves removing the copy from ClearGlass-Inc., that copy is authoritative: make package changes there first, then copy them here.
- Root files (`README.md`, `SECURITY.md`, `CONTRIBUTING.md`, `GOVERNANCE.md`, `.github/`, `docs/`): the repository's own front door and controls.
- `website/`: the public website (Next.js, static export), added 2026-12-01. Read `website/README.md` and `website/docs/SITE_SPEC.md` first.
- Ten `.txt` files at the root, uploaded on 2026-11-30: ClearGlass Inc. and personal working material, not Institute material. The owner chose to leave them in place for now (decision D-02 in `docs/audit/2026-12-01-repository-audit.md`). Do not edit, run, extend, move or delete them without the owner's explicit instruction, and add nothing like them.

## Rules for the founding package

- Never mark a step done in `data/status.json` unless the owner reports it, with the date and where the evidence is kept.
- Never commit names, addresses, phone numbers, email addresses, signed documents, bank details or CRA letters. The repository is public.
- Tag anything unresolved `[CONFIRM]`, `[LEGAL REVIEW]` or `[DECISION REQUIRED]`.
- Keep the two required disclaimers on the public page word for word.
- Don't hand-edit `STATUS.md`, `LEGAL_VERIFICATION.md`, status notice lines or generated page blocks. Run `python3 clearglass-institute/tools/institute_kit.py render`.
- Keep `institute_kit.py check` and the tests passing.
- Filing, signing, paying and contacting anyone are the owner's acts, not an agent's.

## Rules for the repository

- Nothing that promotes ClearGlass Inc., refers anyone to it, or collects leads or contact details for it (`package/04`, section 7).
- No working instructions for attacking systems or tracking people (`package/18`, section 18.3, item 9).
- Workflows in `.github/workflows/` pin every action to a full commit SHA, scope token permissions per job, and set `persist-credentials: false` on checkout. The zizmor job enforces this.
- Repository settings (branch rules, private vulnerability reporting, Dependabot, code scanning, Actions) are the owner's to change. Propose them in `docs/REPOSITORY_SETTINGS.md`; do not change them.
- Say in each pull request and in new documents that an AI tool helped draft them, as the draft AI-use policy requires (`package/18`, section 18.3, item 4).

## Rules for the website

- Every status statement, both disclaimers and the formation checklist come from `website/src/generated/status.json`. Don't edit it by hand: run `npm run sync-status` after the record changes, and commit both.
- Keep `scripts/check_site.py` passing. Never weaken it, and never reword copy only to slip past it: if it flags a sentence, the sentence claims more than the record supports.
- Every program and resource keeps its real status. Never add a statistic, collaborator, sponsor, award, funding figure or testimonial the record does not support.
- Leave `NEXT_PUBLIC_NEWSLETTER_ENDPOINT`, `NEXT_PUBLIC_DONATION_URL` and `NEXT_PUBLIC_CONTACT_EMAIL` unset until the owner supplies real values.
- The founder's name and biography appear on the site at the owner's request (2026-12-01), with the standing ClearGlass Inc. disclosure. Name no other person.
- No Organization-type structured data before incorporation, and `noindex` until `public_site.live` is recorded. Both are automatic; don't override them.
- Deploying the site is the owner's act.

## Checks

```bash
python3 clearglass-institute/tools/institute_kit.py check
python3 -m unittest discover -s clearglass-institute/tests
```

```bash
cd website && npm run verify
```
