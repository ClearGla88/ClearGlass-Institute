# ClearGlass Institute

ClearGlass Institute is a proposed Ontario not-for-profit corporation for public education in digital safety, AI literacy and cybersecurity awareness. It is meant to give students, community groups, small organizations and the public in Canada plain-language, sourced, non-commercial explanations of digital risk, so they can make their own judgments. It is separate from ClearGlass Inc., a commercial company.

**What is true today.** The Institute's formation record is [`clearglass-institute/STATUS.md`](clearglass-institute/STATUS.md), generated from [`data/status.json`](clearglass-institute/data/status.json). On 2026-12-01 it recorded 0 of 10 formation conditions: the Institute had not been incorporated, was not a registered charity, could not issue donation receipts, and had published nothing. Check `STATUS.md` for the current position; this paragraph is not updated automatically.

This repository is in its earliest stage. It holds the plan for creating the organization, not an organization.

## What is here

| Path | What it is |
|---|---|
| [`clearglass-institute/`](clearglass-institute/README.md) | The founding package: draft articles, by-laws, policies, board package, 14-day and 90-day plans, risk register, a source register for every legal rule cited, and a checker that stops the documents claiming more than has happened. Start with its README |
| [`website/`](website/README.md) | The public website: Next.js static site whose every status statement comes from the formation record, with a build check that refuses unsupported claims. Not deployed |
| [`docs/audit/2026-12-01-repository-audit.md`](docs/audit/2026-12-01-repository-audit.md) | Evidence-based audit of this repository, with a 90-day plan and the decisions still open |
| [`docs/REPOSITORY_SETTINGS.md`](docs/REPOSITORY_SETTINGS.md) | Security settings only the owner can turn on, in order |
| `SECURITY.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `GOVERNANCE.md`, `SUPPORT.md` | How to report problems, contribute, behave, decide and get help |
| Ten `.txt` files at the root | Uploaded on 2026-11-30. They are ClearGlass Inc. and personal working material, not Institute material, and are not maintained here. Their future is an open decision (audit, D-02) |

> **Do not run the scripts in those `.txt` files.** One resets Windows Firewall rules it cannot restore. Another builds a face-recognition database with no consent controls. See section 3 of the audit.

## Quick start

You need Python 3.11 or later. Nothing else to install.

```bash
git clone https://github.com/ClearGla88/ClearGlass-Institute.git
```

```bash
cd ClearGlass-Institute
```

```bash
python3 clearglass-institute/tools/institute_kit.py status
```

```bash
python3 clearglass-institute/tools/institute_kit.py check
```

```bash
python3 -m unittest discover -s clearglass-institute/tests
```

`status` lists the ten formation conditions. `check` fails if any document claims more than the record supports. The tests take about a second. CI runs the same checks on every pull request.

## How it fits together

`data/status.json` is the only record of what has happened. The checker renders `STATUS.md`, `LEGAL_VERIFICATION.md`, the status notice in every document, and the status block on the draft page from that record and from `data/legal_claims.json`. Nothing is marked done without a date and a pointer to where the evidence is kept. Details: [`clearglass-institute/README.md`](clearglass-institute/README.md).

## Security, privacy and accessibility

- Report security problems, or anything involving personal information, privately as described in [SECURITY.md](SECURITY.md). Never in a public issue.
- This repository is public. It never holds names, addresses, signed documents, bank details or CRA letters, only a note of where they are kept.
- The draft page passed an automated accessibility scan (axe-core, 0 violations) on 2026-12-01. It has not been tested by hand with assistive technology, so no conformance claim is made. Report barriers with the **Accessibility** issue form.

## Contributing

Sourced corrections, plain-language edits, accessibility fixes and checker improvements are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first: material from ClearGlass Inc., personal information and unsourced claims cannot be accepted. One volunteer maintains this repository, so reviews can be slow. Everyone follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Governance and roadmap

Today the founder maintains this repository from a personal GitHub account. After incorporation, the board takes over, and the repository is to move to an organization the Institute controls. Merging a document here never adopts it; only a board resolution does. See [GOVERNANCE.md](GOVERNANCE.md) and the 90-day plan in section 7 of the audit.

## Limits

- The documents are working drafts prepared without a lawyer. They are not legal, tax or accounting advice, for the Institute or anyone else.
- Until the copy in `ClearGla88/ClearGlass-Inc.` is removed, that copy of the founding package is authoritative.

## Licence

The [MIT License](LICENSE) applies, with copyright held by the founder. Whether documents should carry an open content licence such as CC BY 4.0, and who should hold copyright once the Institute exists, is waiting for legal advice (audit, D-04).

## Contact

Use the issue forms, or the private channel in [SECURITY.md](SECURITY.md). The Institute has no email address or website yet.

---

Drafted with AI assistance on 2026-12-01 and pending the owner's review, as the Institute's draft AI-use policy requires (`clearglass-institute/package/18_FIRST_POLICY_DRAFTS.md`, 18.3).
