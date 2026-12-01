# Repository settings only the owner can change

Files in a pull request cannot turn these on. Each step gives the place in GitHub's settings and, as an alternative, a `gh` command to run on your own computer. GitHub renames settings pages from time to time; if a label differs, the linked documentation has the current one.

## State on 2026-12-01

Read through the GitHub REST API during the audit.

| Setting | State | How it was read |
|---|---|---|
| Visibility | Public | `GET /repos` |
| Description | " Analysis " | `GET /repos` |
| Topics, homepage | None | `GET /repos` |
| Secret scanning | On | `security_and_analysis` |
| Push protection | On | `security_and_analysis` |
| Secret scanning, non-provider patterns | Off | `security_and_analysis` |
| Secret validity checks | Off | `security_and_analysis` |
| Dependabot security updates | Off | `security_and_analysis` |
| Dependabot alerts | Not readable from the audit session | The API call was refused by the session's proxy |
| Private vulnerability reporting | Off | `GET /private-vulnerability-reporting` |
| Code scanning | Not configured (Python detected) | `GET /code-scanning/default-setup` |
| Branch protection or rulesets on `main` | None | `GET /branches/main/protection` (404), `GET /rulesets` (empty) |
| GitHub Actions | On: CI passed on pull request #3. Which actions may run, and the default token's permissions, could not be read | `GET /commits/{sha}/check-runs`; the policy path was refused |
| Wiki and Projects | On | `GET /repos` |

## Steps, in order

### 1. Turn on private vulnerability reporting

SECURITY.md and the Code of Conduct both route private reports here. Until this is on, there is no private channel.

- Settings → the security section of the sidebar → **Private vulnerability reporting** → **Enable**.
- Or: `gh api -X PUT repos/ClearGla88/ClearGlass-Institute/private-vulnerability-reporting`

### 2. Restrict GitHub Actions to what CI needs

Actions is on, and CI passes. CI uses only `actions/checkout` and `actions/setup-python`, both made by GitHub, so nothing else needs to be allowed. A read-only default token limits the damage any future workflow could do.

- Settings → Actions → General → allow actions created by GitHub. Under **Workflow permissions**, choose read-only repository contents, and leave "Allow GitHub Actions to create and approve pull requests" off.
- Or:

```bash
gh api -X PUT repos/ClearGla88/ClearGlass-Institute/actions/permissions -F enabled=true -f allowed_actions=selected
```

```bash
gh api -X PUT repos/ClearGla88/ClearGlass-Institute/actions/permissions/selected-actions -F github_owned_allowed=true -F verified_allowed=false
```

```bash
gh api -X PUT repos/ClearGla88/ClearGlass-Institute/actions/permissions/workflow -f default_workflow_permissions=read -F can_approve_pull_request_reviews=false
```

CI must still pass on the next pull request after this change.

### 3. Protect `main` with a ruleset

[`docs/rulesets/protect-main.json`](rulesets/protect-main.json) blocks deleting or force-pushing `main`, requires a pull request, and requires the three CI jobs to pass. It requires **zero** approvals: with one maintainer, a required approval would block every change, because no one can approve their own pull request. Raise it to 1, and turn on code-owner review, when a second maintainer exists.

After this, uploads through the web page can no longer go straight to `main`. Choose "Create a new branch for this commit and start a pull request" instead.

- Settings → Rules → Rulesets → New ruleset → import the JSON file ([GitHub: managing rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/managing-rulesets-for-a-repository)).
- Or: `gh api -X POST repos/ClearGla88/ClearGlass-Institute/rulesets --input docs/rulesets/protect-main.json`

### 4. Turn on Dependabot alerts and security updates

`dependabot.yml` handles routine version updates of the pinned actions. Alerts and security updates are separate switches.

- Settings → the security section → **Dependabot alerts** → Enable, and **Dependabot security updates** → Enable.
- Or:

```bash
gh api -X PUT repos/ClearGla88/ClearGlass-Institute/vulnerability-alerts
```

```bash
gh api -X PUT repos/ClearGla88/ClearGlass-Institute/automated-security-fixes
```

### 5. Turn on code scanning (CodeQL default setup)

Free for public repositories. It runs on GitHub Actions.

- Settings → the security section → **Code scanning** → CodeQL analysis → **Set up** → **Default** ([GitHub: configure code scanning](https://docs.github.com/en/code-security/how-tos/find-and-fix-code-vulnerabilities/configure-code-scanning/configure-code-scanning)).
- Or: `gh api -X PATCH repos/ClearGla88/ClearGlass-Institute/code-scanning/default-setup -f state=configured`

### 6. Describe the repository accurately

The description currently reads " Analysis ".

- Repository home page → the gear next to **About**. Suggested description: "Founding package and public records of ClearGlass Institute, a proposed Ontario not-for-profit for digital-safety and AI-literacy education. Separate from ClearGlass Inc." Suggested topics: `nonprofit`, `ontario`, `ai-literacy`, `digital-literacy`, `cybersecurity-awareness`, `governance`. Leave the website empty until the Institute has its own domain.
- Or:

```bash
gh api -X PATCH repos/ClearGla88/ClearGlass-Institute -f description="Founding package and public records of ClearGlass Institute, a proposed Ontario not-for-profit for digital-safety and AI-literacy education. Separate from ClearGlass Inc."
```

```bash
gh api -X PUT repos/ClearGla88/ClearGlass-Institute/topics -f "names[]=nonprofit" -f "names[]=ontario" -f "names[]=ai-literacy" -f "names[]=digital-literacy" -f "names[]=cybersecurity-awareness" -f "names[]=governance"
```

### 7. Close the side doors

The wiki can be edited outside pull requests and checks. Projects is unused.

- Settings → General → Features → clear **Wikis** and **Projects**.
- Or: `gh api -X PATCH repos/ClearGla88/ClearGlass-Institute -F has_wiki=false -F has_projects=false`

### 8. Create the labels the issue forms use

`bug` and `question` exist by default. Create the other three, or the forms will open issues without them.

```bash
gh api repos/ClearGla88/ClearGlass-Institute/labels -f name=correction -f color=0E8A16 -f description="A sourced correction to a document"
```

```bash
gh api repos/ClearGla88/ClearGlass-Institute/labels -f name=accessibility -f color=5319E7 -f description="An accessibility barrier"
```

```bash
gh api repos/ClearGla88/ClearGlass-Institute/labels -f name=proposal -f color=1D76DB -f description="A proposed change"
```

### 9. Protect the account that owns everything

This repository has one owner account. Confirm it uses two-factor authentication, with recovery codes stored offline, and review **Settings → Applications** for apps with access you no longer need. Several apps have access today: GitHub shows check suites from Claude, Cursor and Dependabot on this pull request.

## Optional, if your plan offers them

Secret scanning for non-provider patterns, and validity checks for detected secrets, were both off. Turn them on in the security section if GitHub offers them for this repository.

---

Drafted with AI assistance on 2026-12-01 and pending the owner's review (`clearglass-institute/package/18_FIRST_POLICY_DRAFTS.md`, 18.3).
