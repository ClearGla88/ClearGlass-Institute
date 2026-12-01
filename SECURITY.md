# Security policy

This policy covers this repository only. ClearGlass Institute and ClearGlass Inc. are separate organizations, and ClearGlass Inc.'s products and sites are outside its scope.

## What is in scope

| Part | What it does | Notes |
|---|---|---|
| `clearglass-institute/tools/institute_kit.py` | Checks and regenerates files inside `clearglass-institute/` | Python standard library only |
| `clearglass-institute/site/index.html` | Draft public page | Static HTML, marked `noindex` |
| `.github/workflows/` | Continuous integration | Actions pinned to commit SHAs, read-only token |
| The ten `.txt` files at the repository root | Uploaded on 2026-11-30; not maintained here | They contain PowerShell and Python code saved as text. Do not run them from this repository. Their future is an open owner decision (`docs/audit/2026-12-01-repository-audit.md`, decision D-02) |

Only the `main` branch is supported. There are no releases.

## How to report a vulnerability

Report it privately through GitHub: open the repository's **Security** tab and choose **Report a vulnerability**. Only you and the repository's maintainers can see the report.

> [DECISION REQUIRED] Private vulnerability reporting was off when this file was written (checked through the GitHub API on 2026-12-01). Until the owner turns it on (`docs/REPOSITORY_SETTINGS.md`, step 1), the button does not appear. In that case, open a public issue that says only that you have a security report and need a private channel. Put no details in it.

Include:

- the file and line, or the workflow and step;
- what an attacker could do, and what they would need first;
- how to reproduce it, using your own test data;
- whether you have told anyone else.

Do not include anyone's personal information, including your own beyond what is needed to reply to you.

## Found a credential or personal information?

Report it privately, as above. The maintainer revokes or rotates a credential **before** removing it from the files, because removing it from the current files does not remove it from Git history or from copies already made. Personal information is removed and the person it concerns is considered before anything else is done.

On 2026-12-01, a pattern scan of every file and of all five commits on `main` found no credential-shaped strings, email addresses, phone numbers or Canadian postal codes. GitHub secret scanning and push protection were on. A pattern scan finds known shapes of secret; it cannot prove there are none.

## What to expect

The maintainer is one volunteer, and there is no guaranteed response time.

> [DECISION REQUIRED] Set an acknowledgement target, for example seven days, once a second maintainer can share the work.

Fixes are made in a private security advisory where possible, then merged, then disclosed in the advisory. You will be credited unless you ask not to be.

> [DECISION REQUIRED] [LEGAL REVIEW] Whether to add a statement about good-faith security research. None is made here.

## Hardening already in place

- GitHub secret scanning and push protection: on (verified 2026-12-01).
- CI: actions pinned to full commit SHAs, `permissions: {}` at the top with read-only access per job, no stored credentials on checkout, and a zizmor audit of every workflow.
- The checker refuses an email address, phone number or postal code in evidence text, and blocks unsupported status claims on the public page.

What is still missing, and who turns it on, is listed in `docs/REPOSITORY_SETTINGS.md`.

---

Drafted with AI assistance on 2026-12-01 and pending the owner's review, as the Institute's draft AI-use policy requires (`clearglass-institute/package/18_FIRST_POLICY_DRAFTS.md`, 18.3).
