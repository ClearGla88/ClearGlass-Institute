# Repository audit and transformation plan: ClearGlass-Institute

Audit date: 2026-12-01. Repository: `ClearGla88/ClearGlass-Institute`, `main` at `aaafe3e` when the audit began. Pull request #2, merged during the audit, copied in the founding package (`main` is now `b7e1b78`). Pull request #3 adds everything else this audit describes.

Labels used throughout:

- **VERIFIED**: observed directly in the repository, its Git history, or the GitHub API, with the method stated.
- **ASSUMPTION**: a reasonable inference that needs confirming.
- **REQUIRES EVIDENCE**: a claim that must not be published until it is supported.
- **DECISION REQUIRED**: a choice for the owner now, or for the Institute's board later.

Placeholders in the brief were filled from the repository itself: the Institute's mission, beneficiaries and structure come from the founding package's executive brief (`clearglass-institute/package/01_EXECUTIVE_BRIEF.md`), which is a draft. Team capacity, data sensitivity and constraints were inferred and are labelled as such.

---

## 1. Executive summary

- **Before pull request #2, this was not a nonprofit repository.** `main` held an empty README, an MIT licence in the founder's personal name, a C/C++ `.gitignore`, and ten `.txt` files uploaded on 2026-11-30. Nine of the ten are ClearGlass Inc. or personal working material; the tenth is a facial-recognition script. None is about ClearGlass Institute. (VERIFIED)
- **The repository contradicted the Institute's own separation rules.** The draft conflict policy bars ClearGlass Inc. sales material, product promotion and lead collection (`package/04`, section 7). The uploads include a ClearGlass Inc. marketing plan, an "all rights reserved" ClearGlass Inc. script, and a script that harvests Ontario businesses as sales leads. Funders and regulators check separation first; the executive brief says so itself. (VERIFIED)
- **The Institute's real work lived in the for-profit's repository.** The founding package, 28 files with a checker and 51 passing tests, sat in `ClearGla88/ClearGlass-Inc.`. Pull request #2, merged on 2026-12-01, copied it here byte for byte, at the owner's direction. (VERIFIED)
- **Security basics are half on.** Secret scanning and push protection are on. Private vulnerability reporting, code scanning, Dependabot security updates and branch rules are off. All of these are owner switches, listed in `docs/REPOSITORY_SETTINGS.md`. CI works: all three jobs passed on pull request #3. (VERIFIED)
- **No secrets were found.** A pattern scan of every file and all five commits on `main` found no credential-shaped strings. The founder's personal email address does appear in the author field of the web-interface commits. (VERIFIED)
- **Score: 1/10 before pull request #2, about 5.5/10 once #3 merges, about 7.5/10 once the owner applies the settings and settles decisions D-01 to D-04.** The remaining gap is structural: one maintainer, a personal account shared with ClearGlass Inc., and an organization that does not exist yet.
- **The one change that matters most is not code.** Keep this repository to Institute material only (D-02), and move it to an organization the Institute controls once it is incorporated (D-03).

## 2. Repository audit scorecard

Scores are assessments, 0 to 10, against what a small, pre-incorporation nonprofit can reasonably maintain. "After #3" assumes pull requests #2 and #3 are merged and no owner settings are changed.

| # | Dimension | Before #2 | After #3 | Main reason for the gap that remains |
|---|---|---|---|---|
| 1 | First impression and mission clarity | 0 | 6 | Ten unrelated files at the root; description still reads " Analysis " |
| 2 | Mission-to-product alignment | 1 | 5 | Uploads remain (D-02); no published education material yet |
| 3 | Documentation architecture | 0 | 6 | No public-facing guide or FAQ yet; package docs are strong |
| 4 | Developer onboarding | 0 | 7 | Three commands, no install, about one second to run the tests |
| 5 | Codebase and architecture | n/a | 7 | Small, standard-library checker with tests; nothing else to run |
| 6 | Security engineering | 3 | 5 | Private reporting, rulesets and code scanning are owner switches (8 once on) |
| 7 | Privacy and data protection | 3 | 5 | Facial-recognition script still present; personal email in commit metadata |
| 8 | Accessibility and inclusion | n/a | 6 | Automated scan only; no manual assistive-technology test; English only |
| 9 | Community, governance and volunteers | 0 | 5 | One maintainer; conduct reports have no working channel until step 1 |
| 10 | Reliability, operations and incidents | 1 | 3 | Nothing is deployed; no backup routine beyond GitHub |
| 11 | Release, supply chain and change management | 1 | 5 | Pinned actions, Dependabot, zizmor; Dependabot alerts and code scanning still off |
| 12 | Discoverability, credibility and AI retrieval | 0 | 4 | Description, topics and a canonical site are missing |
| | **Overall** | **1** | **5.5** | |

## 3. Verified findings

Each finding states how it was established.

**Repository and history** (`git log`, GitHub REST API)

- Created 2026-11-30, public, default branch `main`, MIT licence detected, description " Analysis ", no topics, no homepage. Issues, wiki and projects on; discussions off.
- Five commits on `main`: the initial commit (README, MIT licence, C/C++ `.gitignore`); a Copilot "Initial plan" commit with no file changes; the merge of pull request #1 ("AEGIS-Ω augmentation blocked pending application source", which changed nothing because there was no application to change); a commit emptying the README; and "Add files via upload" adding ten `.txt` files (5,281 lines).
- The README on `main` is a single blank line.

**The ten uploaded files** (read in full or by section; line counts from the commit)

| File as uploaded | Lines | What it is | Why it matters here |
|---|---|---|---|
| `# ENTERPRISE NETWORK OPTIMIZATION S.txt` | 2,188 | PowerShell "Enterprise Network Optimization Suite v3.1", footer "Copyright © 2024 ClearGlass Inc. All rights reserved" | ClearGlass Inc. code marked all rights reserved, inside an MIT-licensed repository. Every optimization pass runs `netsh advfirewall reset` (line 583, called at line 1949). The backup records firewall profiles, not rules, so `-RevertAll` cannot restore rules the reset deletes |
| `# Network-Toggle.ps1.txt` | 678 | PowerShell network diagnostics and resets (DNS, TCP settings, `netsh int ip reset`) | Changes system network settings; not Institute material |
| `# SPEC-001-AEGIS-v6.0 – Enterprise.txt` | 39 | Specification of "ClearGlassCorp AEGIS v6.0", an endpoint security toolkit | ClearGlass Inc. product material |
| `# SignalDetector.ps1 - Autonomous L.txt` | 65 | Queries the Apollo B2B data API for Ontario legal, finance, accounting and healthcare organizations of up to 200 staff, keeps those with Microsoft 365 mail, saves them to `leads_state.json` | Lead collection, which the draft conflict policy bars (`package/04`, section 7). The API key comes from an environment variable, not the file |
| `# YOUR WORLD-CLASS CYBER-GOVERNANCE.txt` | 312 | A personal 24-month learning plan | Personal material |
| `# 📊 VISUAL GUIDE - How This Works.txt` | 349 | Guide to a network scanner (`SCAN_MY_NETWORK.bat`, `NEXUS_QUANTUM_Fixed.ps1`) | The files it documents are not in this repository |
| `# 🚀 ISP Optimization & Bypass Tech.txt` | 478 | Guide to VPNs, encrypted DNS, Shadowsocks, V2Ray, Tor and "bypass" methods | Recommends named paid services with prices and unsourced figures ("Effectiveness: 90%"), a modified third-party YouTube client, and services sold for bypassing geo-restrictions. Falls short of the Institute's "no source, no sentence" rule (`package/18`, 18.3, item 3) |
| `#!usrbinenv python3 FACIAL RECOGN..txt` | 572 | Face detection, enrolment by name, recognition and live webcam identification | Builds a biometric database with no consent, notice, retention or deletion controls. `--name` becomes a folder path unchecked, so `../x` or an absolute name writes outside the database folder. A bare `except: pass` hides recognition errors |
| `## 1) ClearGlass positioning.txt` | 232 | ClearGlass marketing and thought-leadership plan, plus an installer script | ClearGlass Inc. sales and marketing material |
| `## A) RFED Doctrine Page (1-pager,.txt` | 368 | RFED doctrine, white-paper outline, adoption plan, a "RFED SASE" seal system | RFED appears in ClearGlass-Inc. as a ClearGlass Inc. method ("RFED™") |

**Secrets and personal data** (regular-expression scan of the working tree and of `git log -p` on `main`)

- No AWS, GitHub, Stripe, Slack, Google or Anthropic key shapes, no private keys, no JSON web tokens, no hard-coded passwords.
- No email addresses, phone numbers or Canadian postal codes in file contents. The IP addresses are public DNS resolvers, one private address and `0.0.0.0`.
- The founder's personal email address is in the author field of the four commits made through the GitHub web interface.

**Security settings** (GitHub REST API; full table in `docs/REPOSITORY_SETTINGS.md`)

- On: secret scanning, push protection.
- Off: private vulnerability reporting, Dependabot security updates, non-provider secret patterns, validity checks.
- Not configured: code scanning (Python detected).
- None: branch protection or rulesets on `main`.
- Actions: on. CI ran on pull request #3 and all three jobs passed on GitHub's runners. It never ran for #2, which merged before the workflow was added. The Actions policy (which actions may run, and the default token's permissions) could not be read: the API path was refused.

**The founding package, as copied** (local runs)

- `diff -r` against ClearGlass-Inc. `clearglass-institute/` at `9ff9e51`: no difference before the README update.
- `institute_kit.py check`: passes, 0 warnings. Tests: 51 pass in about one second under `python3 -m unittest`, standard library only.
- `STATUS.md`: 0 of 10 formation conditions met; the Institute has not been incorporated; 64 `[CONFIRM]`, 61 `[LEGAL REVIEW]` and 51 `[DECISION REQUIRED]` tags open across the documents.
- `site/index.html`: axe-core 4.10.2 in Chromium, WCAG 2.0, 2.1 and 2.2 A and AA rules plus best practices: 0 violations, 25 passes, 0 needing review. No horizontal scrolling at 360 px wide. This is an automated scan, not a conformance audit.

**Pull request #3**

- `ci.yml` and `dependabot.yml`: zizmor 1.32.0, offline: no findings (local run).
- On GitHub: Institute kit (Python 3.11), Institute kit (Python 3.13) and Workflow security (zizmor) all passed.

## 4. Assumptions

| # | Assumption | Why it is reasonable | How to confirm |
|---|---|---|---|
| A-01 | The founder is the only person with write access | Every commit is the founder's or an app's | Settings → Collaborators |
| A-02 | The Actions policy may allow any action, and the default workflow token may have write access | The policy could not be read. CI does not depend on it, because `ci.yml` sets its own read-only permissions | Settings → Actions → General (step 2) |
| A-03 | GitHub Pages is off | New repositories start with Pages off; the API call was refused | Settings → Pages |
| A-04 | No one outside the founder relies on this repository yet | The API shows 0 forks, 0 stars, 0 watchers and no outside issues or pull requests; clones and views were not readable | Insights → Traffic |
| A-05 | Volunteer capacity is one person, part time | Single committer; the package's board does not exist yet | Owner |
| A-06 | Dependabot alerts are off | New repositories start with them off; the API call was refused | Settings → security section |

## 5. Critical gaps and risks

### Top strengths

Only eight are supported by evidence.

1. The founding package will not let its own documents claim more than has happened: the checker blocks unsupported status claims and requires dated evidence for every step.
2. A legal source register records how far each rule was verified, from "read on the official page" down to "unverified".
3. Unresolved points are tagged rather than glossed over: 176 open tags, counted automatically.
4. The checker is standard library only, with 51 tests that run in about a second.
5. Separation from ClearGlass Inc. is written down as policy (`package/04`), not left to good intentions.
6. The draft public page passes an automated accessibility scan and fits a phone screen.
7. Secret scanning and push protection are on.
8. No secrets or personal contact details were found in file contents or history.

### Top 20 gaps

Ranked by mission impact first, then user or security risk, then urgency. "Status" is the state once #3 merges.

| # | Gap | Mission | Risk | Effort | Status |
|---|---|---|---|---|---|
| 1 | ClearGlass Inc. and personal material in the nonprofit's repository | High | Legal, reputational | Low | Open: D-02 |
| 2 | The Institute's own package lived in ClearGlass Inc.'s repository | High | Separation | Low | Fixed by #2; removal there is D-01 |
| 3 | Code host is a personal account that also holds ClearGlass Inc. | High | Continuity, separation | Medium, after incorporation | Open: D-03 |
| 4 | No private channel for security, privacy or conduct reports | Medium | Security, safety | Minutes | Owner step 1 |
| 5 | Actions policy unread: allowed actions and default token permissions unknown | Low | Supply chain | Minutes | Owner step 2 |
| 6 | No branch rules; uploads go straight to `main` | Medium | Integrity | Minutes | Owner step 3 |
| 7 | Empty README; description " Analysis " | High | Credibility | Low | README fixed by #3; description is step 6 |
| 8 | Facial-recognition script with no consent controls | High | Privacy, reputational | Low | Open: D-02 |
| 9 | Network script resets Windows Firewall rules it cannot restore | Medium | Harm to anyone who runs it | Low | Warned in README; open: D-02 |
| 10 | Lead-collection script for a commercial offer | High | Separation | Low | Open: D-02 |
| 11 | MIT software licence for educational documents; ClearGlass Inc. "all rights reserved" files inside it | Medium | Legal | Counsel | Open: D-04 |
| 12 | Personal email address in commit metadata | Low | Privacy | Minutes | Owner: GitHub email privacy setting |
| 13 | One maintainer, no successor | High | Continuity | Recruiting | Open: D-05 |
| 14 | Conduct reports have one recipient, who may be the subject | Medium | Safety | Low | Open: D-06 |
| 15 | Dependabot alerts and code scanning off | Low | Supply chain | Minutes | Owner steps 4 and 5 |
| 16 | Wiki and Projects on, outside review | Low | Integrity | Minutes | Owner step 7 |
| 17 | No change log or release practice | Low | Traceability | Low | Fixed by #3 (`CHANGELOG.md`) |
| 18 | No contributor, security, governance or support files; no templates | Medium | Friction | Low | Fixed by #3 |
| 19 | Accessibility tested only by machine; English only | Medium | Exclusion | Medium | Phase 2; D-08 for French |
| 20 | Two copies of the package until ClearGlass-Inc.'s is removed | Medium | Drift | Low | Open: D-01 |

### Risk register

Likelihood and impact: L (low), M (medium), H (high).

| ID | Risk | Affects | L | I | Level | Mitigation | Owner role | Done when | Residual |
|---|---|---|---|---|---|---|---|---|---|
| R-01 | Separation failure: Institute repository carries ClearGlass Inc. sales, IP or lead tools | Institute credibility, future charity registration [LEGAL REVIEW] | H | H | High | D-02; CLAUDE.md, CONTRIBUTING and the PR template bar new material | Founder | No ClearGlass Inc. material on `main` | Low |
| R-02 | Credential committed | Any connected service | L | H | Medium | Push protection on; rotate before removal (SECURITY.md) | Maintainer | Push protection stays on | Low |
| R-03 | Personal information committed (directors, donors) | Named people | M | H | High | Checker refuses contact details in evidence; CONTRIBUTING and PR template | Maintainer, later the privacy officer | No contact details in any scan | Low |
| R-04 | Someone runs an uploaded script from here and loses firewall rules or builds a face database | People who run them | L | H | Medium | README warning; D-02 | Founder | Scripts removed, or warning kept | Low |
| R-05 | Account loss or lock-out removes control of the repository | Whole project | L | H | Medium | Two-factor authentication with offline recovery codes; D-03 transfer with two owners | Founder | Two owners on an Institute organization | Low |
| R-06 | Maintainer burnout or absence | Continuity | M | M | Medium | Zero-approval ruleset now; second maintainer (D-05) | Founder, later the board | Second maintainer has write access | Medium |
| R-07 | Compromised GitHub Action | CI integrity | L | M | Low | SHA pinning, read-only token, zizmor, Dependabot with 7-day cooldown | Maintainer | Gates green | Low |
| R-08 | Misconfiguration left unnoticed (settings drift) | Security posture | M | M | Medium | `docs/REPOSITORY_SETTINGS.md` state table, rechecked quarterly | Maintainer | Quarterly check recorded in `CHANGELOG.md` | Low |
| R-09 | Overstated claims (incorporated, charity, partners, reach) | Public trust | M | H | High | The checker's public-text scan; status notice in every package document | Author | `check` passes | Low |
| R-10 | Education material that instructs harm or recommends products without sources | Public, reputation | M | M | Medium | AI-use policy item 9 and "no source, no sentence"; review checklist | Author, second reader | Every brief has a completed source checklist | Low |
| R-11 | Accessibility exclusion on the public page | Readers using assistive technology | M | M | Medium | Automated scan now; manual test in Phase 2 | Accessibility contact | Manual test results published | Low |
| R-12 | Two package copies drift apart | Record accuracy | M | M | Medium | ClearGlass-Inc. copy stays authoritative; D-01 removal | Founder | One copy left | None |

## 6. Prioritized transformation backlog

P0: before anyone else is invited in. P1: within 45 days. P2: within 90 days.

| ID | Item | Priority | Who | Status |
|---|---|---|---|---|
| B-01 | Copy the founding package here | P0 | Agent | Done in #2 (merged) |
| B-02 | CI: `check`, tests and zizmor, least privilege, pinned actions | P0 | Agent | Done in #3; passing on GitHub |
| B-03 | README, SECURITY, CONTRIBUTING, CODE_OF_CONDUCT, GOVERNANCE, SUPPORT, CODEOWNERS, templates, CHANGELOG | P0 | Agent | Done in #3 |
| B-04 | Agent rules (`CLAUDE.md`) | P0 | Agent | Done in #3 |
| B-05 | Owner settings, steps 1 to 3 (private reporting, Actions, ruleset) | P0 | Founder | Open |
| B-06 | Decide the ten uploads (D-02) | P0 | Founder | Open; deferred by the owner on 2026-12-01 |
| B-07 | Remove the package from ClearGlass-Inc. (D-01) | P0 | Founder, then agent | Open |
| B-08 | GitHub email privacy for the founder's account | P0 | Founder | Open |
| B-09 | Owner settings, steps 4 to 9 | P1 | Founder | Open |
| B-10 | Licence decision for documents, with counsel (D-04) | P1 | Founder, counsel | Open |
| B-11 | Manual accessibility test of `site/index.html`, published as `ACCESSIBILITY.md` | P1 | Volunteer | Open |
| B-12 | Starter issues for new contributors | P1 | Founder | Open |
| B-13 | Weekly `check --strict` run, so legal sources older than 180 days surface on a schedule | P1 | Agent | Open |
| B-14 | Recruit a second maintainer (D-05) | P1 | Founder | Open |
| B-15 | Repository privacy notice (`PRIVACY.md`) | P2 | Privacy contact | Open |
| B-16 | Incident drill: rotate a dummy secret and record the steps | P2 | Maintainer | Open |
| B-17 | Monthly offline mirror (`git clone --mirror`) kept by the Secretary | P2 | Secretary | Open |
| B-18 | Transfer to an Institute organization (D-03) | P2 | Board | After incorporation |
| B-19 | `CITATION.cff` and a FAQ, once the first brief is published | P2 | Author | After the first brief |
| B-20 | Outcome measures for the first briefs (section 19) | P2 | Board | After the first brief |

## 7. 90-day roadmap

Day 0 is the day pull request #3 merges. The corporation's own 14-day formation plan (`package/09`) runs alongside; items that need the corporation say so.

### Phase 1, days 1 to 14: trust, safety and onboarding

| Seq | Action | Why it matters | Owner | Effort | Depends on | Done when | Verified by | Risk if skipped |
|---|---|---|---|---|---|---|---|---|
| 1 | Merge #3 | Gives the repository its gates and front door; #2 already brought the package | Founder | 30 min review | None | Merged | `main` shows the README and CI workflow | Repository stays off-mission |
| 2 | Steps 1 to 3 in `REPOSITORY_SETTINGS.md` | Private reports, a least-privilege Actions policy, protected `main` | Founder | 20 min | 1 | Private reporting on; the three CI jobs required on `main` | Settings pages; a test PR | Unreviewed changes reach `main` |
| 3 | Decide D-02 and act | Ends the separation conflict | Founder | 15 min | None | `main` holds Institute material only | File list | Credibility with funders |
| 4 | Remove the ClearGlass-Inc. copy (D-01) | One source of truth | Founder, agent | 30 min | 1 | ClearGlass-Inc. has no `clearglass-institute/` | ClearGlass-Inc. CI green | Drift |
| 5 | Email privacy on the founder's GitHub account | Stops exposing a personal address in new commits | Founder | 5 min | None | New commits show a noreply address | `git log` | Personal data exposure |

### Phase 2, days 15 to 45: quality and contributor enablement

| Seq | Action | Why it matters | Owner | Effort | Depends on | Done when | Verified by | Risk if skipped |
|---|---|---|---|---|---|---|---|---|
| 6 | Steps 4 to 9 | Supply-chain alerts, code scanning, honest metadata | Founder | 30 min | 2 | All on | `REPOSITORY_SETTINGS.md` table updated | Silent vulnerabilities |
| 7 | Licence decision with counsel (D-04) | Lets outsiders contribute safely | Founder, counsel | Counsel time | Counsel engaged (`package/09`) | Licence files match the decision | Review of LICENSE files | Unclear rights in every contribution |
| 8 | Manual accessibility test | Automated scans catch only part of the barriers | Volunteer | 2 h | None | Keyboard, screen reader and 200% zoom results published | `ACCESSIBILITY.md` | Excluding readers |
| 9 | Five starter issues | First contributions need a path | Founder | 1 h | 2 | Five issues labelled `good first issue` | Issue list | No contributors |
| 10 | Weekly `check --strict` | Old legal sources fail loudly, on schedule | Agent | 30 min | 2 | Scheduled run exists | Actions history | Stale law in public documents |
| 11 | Second maintainer (D-05) | Removes the single point of failure | Founder | Recruiting | Board candidates (`package/05`) | Second person has write access; required approvals raised to 1 | Settings; ruleset | Burnout, lock-out |

### Phase 3, days 46 to 90: operations and credible impact

| Seq | Action | Why it matters | Owner | Effort | Depends on | Done when | Verified by | Risk if skipped |
|---|---|---|---|---|---|---|---|---|
| 12 | `PRIVACY.md` | Tells contributors what happens to what they post | Privacy contact | 2 h | Board for adoption | Published, marked draft until adopted | File | Unclear expectations |
| 13 | Incident drill | Proves the rotation steps work | Maintainer | 1 h | 2 | Drill notes in `CHANGELOG.md` | Notes | Slow response to a real leak |
| 14 | Monthly offline mirror | Survives account loss | Secretary | 10 min a month | None | Dated mirror held offline | Minute book note | Total loss |
| 15 | Transfer to an Institute organization (D-03) | Separation milestone | Board | 1 h | Incorporation | Two owners; links updated | Repository URL | Milestone stays unmet |
| 16 | Outcome measures for briefs | Evidence before claims | Board | 2 h | First brief | Measures adopted (section 19) | Minutes | Claims without evidence |

## 8. File-by-file implementation plan

| File | Purpose and audience | State | Maintained by | Review | Done when | Failure to avoid |
|---|---|---|---|---|---|---|
| `README.md` | Front door for everyone | Added in #3 | Maintainer | Each status change | A newcomer can say what this is, what is true today, and how to run the checks | Claiming the Institute exists or operates |
| `LICENSE` | Rights in the code | Unchanged (MIT, founder) | Founder | D-04 | Licence matches the counsel decision | Software licence silently covering documents |
| `CONTRIBUTING.md` | Contributors | Added in #3 | Maintainer | Yearly | First-time contributor passes CI unaided | Inviting personal data or ClearGlass Inc. material |
| `CODE_OF_CONDUCT.md` | Everyone | Added in #3 (Contributor Covenant 2.1) | Maintainer, later the board | Yearly | Private channel works (step 1); second recipient named | A conduct policy with no way to report |
| `SECURITY.md` | Researchers | Added in #3 | Maintainer | Twice a year | Private reporting on | Promising response times or safe harbour without a decision |
| `SUPPORT.md` | Users | Added in #3 | Maintainer | Yearly | Questions arrive through forms | Implying legal advice |
| `GOVERNANCE.md` | Contributors, future board | Added in #3 | Founder, later the board | Each board change | Roles filled after incorporation | Merge treated as adoption |
| `CHANGELOG.md` | Everyone | Added in #3 | Maintainer | Each change | Every change of how the repository works is listed | Silent settings changes |
| `CLAUDE.md` | AI agents | Added in #3 | Maintainer | Each rule change | Agents keep the package's rules | Agents marking steps done |
| `.github/CODEOWNERS` | GitHub | Added in #3 | Maintainer | Each maintainer change | Review requests reach a real person | Required code-owner review with one owner |
| `.github/ISSUE_TEMPLATE/*` | Reporters | Added in #3: correction, bug, accessibility, proposal, question; private routes for security, privacy, conduct | Maintainer | Yearly | Labels exist (step 8) | Public forms that invite personal data |
| `.github/pull_request_template.md` | Contributors, reviewers | Added in #3 | Maintainer | Yearly | Checklist used | Checklist ignored |
| `.github/workflows/ci.yml` | GitHub Actions | Added in #3 | Maintainer | Each Dependabot update | Required on `main` | Unpinned actions, write tokens |
| `.github/dependabot.yml` | Dependabot | Added in #3 | Maintainer | Weekly updates | Update PRs arrive | Updates merged without CI |
| `docs/REPOSITORY_SETTINGS.md`, `docs/rulesets/protect-main.json` | Owner | Added in #3 | Maintainer | Quarterly | State table matches the settings | Stale state table |
| `ARCHITECTURE.md`, `DEVELOPMENT.md` | Contributors | Not created. One checker and its tests are explained in the package README and CONTRIBUTING | | | | A document nobody maintains |
| `DEPLOYMENT.md` | Maintainers | Not created. Nothing is deployed; the page goes live only on the Institute's own domain | Secretary | When the domain exists | Written with the domain | Deploying under ClearGlass Inc.'s domain |
| `ACCESSIBILITY.md` | Readers | Phase 2 (B-11), after a manual test | Accessibility contact | Each page change | Manual results published | Claiming conformance from an automated scan |
| `PRIVACY.md` | Contributors | Phase 3 (B-15) | Privacy contact | Yearly | Adopted by the board | Policy that does not match practice |
| Test configuration | CI | Not needed: `unittest` discovery | | | | |
| Environment-variable template, containers, infrastructure as code | | Not applicable: nothing reads environment variables or is deployed | | | | |

## 9. README draft

Delivered as `README.md` in pull request #3.

## 10. CONTRIBUTING.md draft

Delivered as `CONTRIBUTING.md` in pull request #3.

## 11. CODE_OF_CONDUCT.md draft

Delivered as `CODE_OF_CONDUCT.md` in pull request #3: the Contributor Covenant 2.1, unchanged except for the reporting channel.

## 12. SECURITY.md draft

Delivered as `SECURITY.md` in pull request #3.

## 13. GOVERNANCE.md draft

Delivered as `GOVERNANCE.md` in pull request #3.

## 14. Issue and pull-request templates

Delivered in `.github/` in pull request #3. Security vulnerabilities, privacy concerns that involve personal information, and conduct reports deliberately have no public form: the issue chooser sends them to private channels. Deployment and volunteer-support forms were left out because nothing is deployed and there are no volunteers yet; the question form covers support.

## 15. Security, privacy and supply-chain checklist

**Mandatory now**

- [x] Secret scanning and push protection on (verified)
- [x] No exposed credentials found; nothing to rotate (verified by pattern scan)
- [x] Actions pinned to full commit SHAs; read-only tokens; `persist-credentials: false` (#3)
- [x] Workflow audit (zizmor) in CI (#3)
- [x] Security policy with private reporting route (#3)
- [ ] Private vulnerability reporting on (owner, step 1)
- [x] CI passes on GitHub's runners (#3)
- [ ] Actions restricted to GitHub-made actions, with a read-only default token (owner, step 2)
- [ ] Ruleset on `main` requiring a pull request and the three CI checks (owner, step 3)
- [ ] GitHub email privacy for the founder's account (owner)
- [ ] Decide the facial-recognition and lead-collection scripts (D-02)

**Recommended**

- [x] Dependabot version updates for actions, 7-day cooldown (#3)
- [ ] Dependabot alerts and security updates (owner, step 4)
- [ ] Code scanning, CodeQL default setup (owner, step 5)
- [ ] Wiki and Projects off (owner, step 7)
- [ ] Quarterly settings review against `docs/REPOSITORY_SETTINGS.md`

**Optional, or needs budget, staff or counsel**

- [ ] Non-provider secret patterns and validity checks, if offered
- [ ] Signed commits: not justified yet; there are no releases
- [ ] Good-faith security research statement [LEGAL REVIEW]

**Privacy controls**

- [x] The repository collects no personal data; contributors are told not to post any (#3)
- [x] The checker refuses email addresses, phone numbers and postal codes in evidence text
- [ ] Data inventory, retention and deletion rules: belong to the Institute's privacy policy (`package/18`, 18.1), adopted by the board
- [ ] No personal data in AI tools without the privacy officer's approval (`package/18`, 18.3, item 7)

**Incident response**, for a leaked secret or personal data:

1. Contain: revoke or rotate the credential; for personal data, decide with the person concerned.
2. Remove it from the files, then decide with counsel whether history must be rewritten.
3. Record what happened, when and what was done, without repeating the secret or the data.
4. [LEGAL REVIEW] Notification duties once the Institute holds personal information.
5. Review within 14 days; update SECURITY.md and this checklist.

## 16. Accessibility checklist

- [x] Automated scan of `site/index.html` with axe-core 4.10.2: 0 violations (verified)
- [x] No horizontal scrolling at 360 px (verified)
- [x] Issue form for accessibility barriers (#3)
- [x] Plain language: the package favours short sentences and defined terms
- [ ] Keyboard-only walk-through: order, visible focus, no traps
- [ ] Screen reader pass: NVDA with Firefox, VoiceOver with Safari
- [ ] 200% and 400% zoom, and text spacing overrides
- [ ] Colour contrast checked by hand on the final theme
- [ ] French version, or a reason not to provide one (D-08)
- [ ] Publish what was tested and what was not, without a conformance claim

## 17. Quality engineering checklist

- [x] Unit and integration tests for the checker: 51, standard library (verified)
- [x] Gate: `check` passes on every pull request (#3)
- [x] Gate: tests on Python 3.11 and 3.13 (#3)
- [x] Gate: workflow audit (#3)
- [ ] Gates required on `main` (owner, step 3)
- [ ] Scheduled `check --strict` (B-13)
- [ ] Accessibility check in CI for `site/`: add once the page changes more than rarely
- [ ] Link checking: add once there are published briefs with external sources

## 18. Release and incident-response checklist

**Release** (there are no releases; `main` is the product)

- [x] `CHANGELOG.md` records each change of how the repository works (#3)
- [x] Every change arrives by pull request once the ruleset is on
- [ ] Tag a dated release when the Institute adopts a set of documents, so the minute book can cite an exact version
- [ ] Rollback: revert the merge commit through a pull request; never force-push `main`

**Incident response**: as in section 15. Contacts: the maintainer through private reporting until D-06 names a second person.

## 19. Impact and credibility framework

Outputs, outcomes and impact are kept apart. This repository produces outputs. Outcomes and impact belong to the Institute's programs and need evidence that does not exist yet.

| Level | Measure | Target | Source of evidence | Cadence |
|---|---|---|---|---|
| Output | Briefs published, each with a completed source-verification checklist | 3 by day 75 of the operating plan (`package/10`, outcome 7) | Published pages and checklists | Per brief |
| Output | Sourced corrections merged | Track; no target | Issues labelled `correction` | Quarterly |
| Quality | Median days to acknowledge a security or conduct report | Set after D-06 | Advisory timestamps | Quarterly |
| Quality | Time from clone to passing checks for a newcomer | Under 5 minutes | Timed by a new volunteer | Yearly |
| Outcome | Readers who say a brief helped them make a decision | REQUIRES EVIDENCE: needs a privacy-reviewed feedback method first | To be designed | After 3 briefs |

**Public claims policy**

- No incorporation, charity, partner or reach claim unless `data/status.json` records it; the checker enforces this on the page.
- No numbers without a source a person has opened.
- No "life-changing" or similar words without outcome evidence.
- Each publication states its limits and, until the board decides otherwise, any AI drafting help (`package/18`, 18.3, item 4).

## 20. AI and search discoverability recommendations

- Use the full name "ClearGlass Institute" everywhere, never "ClearGlass" alone, so people and machines do not confuse it with ClearGlass Inc. (`package/04`, section 7).
- Make the README's first paragraph the canonical description, and use the same words in the repository description (step 6) and, later, on the site.
- `data/status.json` already serves as machine-readable facts about the Institute; point to it from the README.
- Add `CITATION.cff` and an FAQ once there is something to cite (B-19).
- Link the repository, the Institute's own domain and its governance documents in both directions once the domain exists.
- Do not add structured data that claims the Institute is an organization until it is incorporated.

## 21. Decisions required from the owner or the board

| ID | Decision | Recommendation | Who | By when |
|---|---|---|---|---|
| D-01 | Remove the package and its three references from ClearGlass-Inc. | Yes, within 7 days of 2026-12-01, when #2 merged | Founder | Phase 1 |
| D-02 | The ten uploaded files: keep here, move to ClearGlass Inc. or private storage, or delete | Remove them from this repository; Git history keeps them. At the least, remove the lead-collection, facial-recognition and "all rights reserved" files. On 2026-12-01 the owner chose to leave them for now | Founder | Phase 1 |
| D-03 | Transfer to a GitHub organization the Institute controls, with two owners | Yes, after incorporation | Board | Phase 3 |
| D-04 | Licence for documents (CC BY 4.0 is proposed in `package/04`, section 9), and who holds copyright | Ask counsel together with the open questions in `package/13` | Founder, counsel | Phase 2 |
| D-05 | Second maintainer | A director with no interest in ClearGlass Inc. | Founder | Phase 2 |
| D-06 | Conduct and security contacts: a role address on the Institute's domain, and a second recipient | Yes, once the domain exists | Board | Phase 2 |
| D-07 | Security acknowledgement target, and whether to make a good-faith research statement | Target after D-05; statement only after counsel | Board | Phase 3 |
| D-08 | French-language access for a Canadian public | Decide with the first brief | Board | Phase 3 |

## 22. First 10 pull requests or file changes

| # | Change | Repository | Depends on |
|---|---|---|---|
| 1 | Pull request #2 (founding package, merged) and pull request #3 (CI, trust files, settings guide, audit) | ClearGlass-Institute | None |
| 2 | Remove `clearglass-institute/` and its three references | ClearGlass-Inc. | #2 merged; D-01 |
| 3 | Act on D-02 for the ten uploads | ClearGlass-Institute | D-02 |
| 4 | Licence files for documents | ClearGlass-Institute | D-04 |
| 5 | Weekly `check --strict` workflow | ClearGlass-Institute | Step 2 |
| 6 | `ACCESSIBILITY.md` with manual test results | ClearGlass-Institute | Manual test |
| 7 | Contact details in SECURITY and the Code of Conduct | ClearGlass-Institute | D-06 |
| 8 | Required approvals raised to 1; code-owner review on | Settings | D-05 |
| 9 | `PRIVACY.md` | ClearGlass-Institute | Privacy contact |
| 10 | `CITATION.cff`, FAQ and links to the Institute's domain | ClearGlass-Institute | First brief; domain |

Owner actions that are not pull requests: settings steps 1 to 9, GitHub email privacy, and five starter issues.

---

Drafted with AI assistance on 2026-12-01 and pending the owner's review, as the Institute's draft AI-use policy requires (`clearglass-institute/package/18_FIRST_POLICY_DRAFTS.md`, 18.3). Scores and rankings are judgments; every finding marked VERIFIED states how it was checked.
