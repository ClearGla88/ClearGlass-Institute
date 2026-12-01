# Governance

How decisions about this repository are made today, and what changes when ClearGlass Institute is incorporated. Whether it has been incorporated is recorded in [`clearglass-institute/STATUS.md`](clearglass-institute/STATUS.md).

## Today

The repository belongs to a personal GitHub account, the founder's. That account also holds ClearGlass Inc.'s repository. The founder is the only maintainer and decides what is merged. [ASSUMPTION] No one else has write access; the collaborator list could not be read during the 2026-12-01 audit.

The Institute itself can decide nothing until it exists. Until a board is in place, every document in `clearglass-institute/` is a draft for that board. Merging a document here does not adopt it.

## Roles

| Role | Today | After incorporation |
|---|---|---|
| Repository owner (admin) | The founder | At least two owners named by board resolution, at least one with no interest in ClearGlass Inc. |
| Maintainer (merges) | The founder | Named by the board |
| Reviewer | None | At least one besides the author of each change |
| Security contact | The founder, through private vulnerability reporting | Named by the board |
| Privacy contact | Unassigned | The Secretary, who is the privacy officer under the draft privacy policy (`package/18`, section 18.1) |
| Accessibility contact | Unassigned | Named by the board |
| Records custodian (`data/status.json`) | The founder | The Secretary |

## How decisions are made

| Change | Who decides | Condition |
|---|---|---|
| Typos, wording, accessibility fixes | A maintainer | CI passes |
| Checker code, CI, repository settings | A maintainer | CI passes; settings changes noted in `CHANGELOG.md` |
| A formation step in `data/status.json` | The owner only | Date and where the evidence is kept, as the package README requires |
| A policy, by-law or other governing document | The board, by resolution | Until then it stays a draft, whatever is merged |
| Anything involving ClearGlass Inc.: code, content, money, services or access | Directors with no interest in ClearGlass Inc. | Disclosed, minuted and on written fair-market terms (`package/04`, section 5). Before the board exists, do not make the change |

## Separation from ClearGlass Inc.

This repository holds Institute material only. It does not hold ClearGlass Inc. products, sales or marketing material, referral links or lead-collection tools. It shares no credentials, deploy keys or CI secrets with ClearGlass Inc. (`package/04`, section 7). The ten `.txt` files uploaded to the root on 2026-11-30 do not meet this rule. The owner has chosen to leave them for now, and their future is open decision D-02 in `docs/audit/2026-12-01-repository-audit.md`.

## Disagreements and escalation

Raise a disagreement in the issue or pull request. If it is not settled there, the maintainer decides and records the reason. After incorporation, a contributor may ask the board chair to review the decision. Conduct complaints follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Continuity

A single maintainer on a personal account is the largest continuity risk here: if that account is lost, so is control of the repository. Until there is a second owner:

- the account uses two-factor authentication with recovery codes stored offline;
- the board minutes, once a board exists, record who holds owner access.

[DECISION REQUIRED] Transfer the repository to a GitHub organization the Institute controls, with at least two owners, once it is incorporated ([GitHub: transferring a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository)).

---

Drafted with AI assistance on 2026-12-01 and pending the owner's review (`package/18`, section 18.3).
