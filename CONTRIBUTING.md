# Contributing

ClearGlass Institute is a proposed Ontario not-for-profit for public education in digital safety, AI literacy and cybersecurity awareness. Whether it has been incorporated yet is recorded in [`clearglass-institute/STATUS.md`](clearglass-institute/STATUS.md). It has no staff. One volunteer maintains this repository, so reviews can be slow.

## What helps most right now

1. **Corrections, with a source.** A statement in the founding package that is wrong, out of date, or cites the wrong rule. Use the **Correction** issue form, and link the official page that shows the right answer.
2. **Plain language and accessibility.** Shorter sentences, clearer headings, and fixes to the draft page in `clearglass-institute/site/` that help people using a keyboard, a screen reader or magnification.
3. **The checker.** Bug fixes or new checks in `clearglass-institute/tools/institute_kit.py`, each with a test.

## What cannot be accepted

| Not accepted | Why |
|---|---|
| Names, addresses, phone numbers or email addresses of directors or anyone else; signed documents; bank details; CRA letters | The repository is public. Record that a document exists and where it is kept, nothing more |
| Marking a formation step as done in `data/status.json` | Only the owner records a step, with the date and where the evidence is kept |
| ClearGlass Inc. products, sales or marketing material, referral links, or anything that collects leads | The Institute's draft conflict policy keeps the two organizations apart (`package/04`, section 7) |
| Claims without a source, or legal and tax points presented as settled | Tag them `[CONFIRM]`, `[LEGAL REVIEW]` or `[DECISION REQUIRED]` instead |
| Hand edits to `STATUS.md`, `LEGAL_VERIFICATION.md`, status notice lines, or generated page blocks | `render` produces them; the checker rejects hand edits |
| Working instructions for attacking systems or tracking people | Teaching material stays defensive (`package/18`, section 18.3, item 9) |

## Making a change

1. Fork the repository and create a branch.
2. Make the change. In documents, cite legal rules by id, for example `[L-12]`, and keep the one line that starts with `> **Status notice.**`.
3. Run the same checks CI runs:

   ```bash
   python3 clearglass-institute/tools/institute_kit.py render
   python3 clearglass-institute/tools/institute_kit.py check
   python3 -m unittest discover -s clearglass-institute/tests
   ```

   Python 3.11 or later. Nothing to install.
4. Open a pull request and complete the template. CI must pass before review.

Merging a document here does not adopt it. Policies and by-laws take effect only when the Institute's board adopts them by resolution.

## Licensing of contributions

The repository's `LICENSE` file is the MIT License, with copyright held by the founder personally. Under GitHub's Terms of Service, content you add to a repository that carries a licence notice is licensed under the same terms ([section D.6](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service#6-contributions-under-repository-license)). Contribute only material you have the right to license under MIT.

> [DECISION REQUIRED] [LEGAL REVIEW] The MIT License is written for software. The draft conflict policy (`package/04`, section 9) proposes an open licence, such as CC BY 4.0, for the Institute's educational material, and the Institute does not yet exist to hold rights. Counsel should settle the licence for documents and who holds copyright before outside contributions are invited.

## AI-assisted contributions

You may use AI tools. You are responsible for every line you submit, and every fact must be checked against its source by a person, as the draft AI-use policy requires (`package/18`, section 18.3). Say in the pull request whether a tool helped draft it.

## Conduct and security

Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md). Report security problems privately, as described in [SECURITY.md](SECURITY.md), never in a public issue.

---

Drafted with AI assistance on 2026-12-01 and pending the owner's review (`package/18`, section 18.3).
