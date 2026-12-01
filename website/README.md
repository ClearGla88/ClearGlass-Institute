# ClearGlass Institute website

The public website for ClearGlass Institute, a proposed Ontario not-for-profit. It is built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion and Lucide icons, and exported as static files that any host can serve.

The site never states its own version of what the Institute is. Every status line, both required disclaimers and the formation checklist come from `clearglass-institute/data/status.json`, the founding package's record. CI fails the build if any page claims more than that record supports.

Design, content and accessibility decisions: [`docs/SITE_SPEC.md`](docs/SITE_SPEC.md).

## Run it

You need Node.js 20.9 or later, and Python 3 for the checks.

```bash
cd website
```

```bash
npm ci --ignore-scripts
```

```bash
npm run dev
```

Open http://localhost:3000. To run every check CI runs:

```bash
npm run verify
```

`verify` confirms the status export matches the formation record, typechecks, builds the static site into `out/`, and runs `scripts/check_site.py` on every page.

If Playwright and Chromium are installed, also run the browser checks:

```bash
node scripts/browser_check.cjs
```

They run axe-core accessibility scans at desktop and phone widths, check for sideways scrolling at 320 px, block any request that leaves the site, test the skip link, check reduced-motion behaviour, and serve the pages with the security headers from `public/_headers`.

## How the record reaches the page

```
clearglass-institute/data/status.json      the only record of what has happened
        │  scripts/export_status.py        uses the package checker's own wording
        ▼
website/src/generated/status.json          committed; CI fails if it is stale
        │  src/lib/status.ts
        ▼
hero status line, console figures, formation record, disclaimers,
robots noindex, Organization structured data (only after incorporation)
```

When the owner records a step in `status.json`:

```bash
python3 clearglass-institute/tools/institute_kit.py render
```

```bash
cd website && npm run sync-status
```

Then commit both. The site updates itself: for example, `noindex` lifts when `public_site.live` is recorded, and the incorporation wording changes when the certificate is recorded.

## What the honesty check enforces

`scripts/check_site.py` applies the founding package's public-text rules to every built page:

- no unhedged claim that the Institute is incorporated, operating or a registered charity, or that it has partners, sponsors, clients, awards or a counted reach, unless the record supports it;
- both required disclaimers, word for word;
- nothing on the ClearGlass Inc. domain;
- `noindex` until the site is recorded as live;
- no email address, phone number or postal code in visible text;
- no Organization-type structured data before incorporation.

It is a pattern scan. It catches drift; it does not replace reading the page.

## Settings

Set these as environment variables at build time. Each stays empty until the owner has a real value, and the page says so instead of inventing one.

| Variable | Effect | Leave empty until |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical address, sitemap and share links. Defaults to `public_site.url` in the record, then to the placeholder `https://clearglassinstitute.org` | The Institute registers its domain |
| `NEXT_PUBLIC_BASE_PATH` | Serves the site from a sub-path, for example `/ClearGlass-Institute` on GitHub Pages | Only if hosted under a sub-path |
| `NEXT_PUBLIC_NEWSLETTER_ENDPOINT` | Opens the sign-up form, which posts to this address | The Institute is incorporated and its privacy policy is adopted. The form also stays closed until the record shows incorporation |
| `NEXT_PUBLIC_DONATION_URL` | Shows a Donate button | The record shows incorporation and a bank account in the Institute's name. The button also stays hidden until then |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Reserved for a role address on the Institute's own domain | The domain exists. Never a personal or ClearGlass Inc. address |

## Deploy

Deploying makes the site public. That is the owner's decision, and the founding package plans it for the Institute's own domain once the Institute is incorporated (`clearglass-institute/package/09_14_DAY_EXECUTION_PLAN.md`, day 10). Until `public_site.live` is recorded, every page carries `noindex` and `robots.txt` disallows crawling.

**Recommended: Cloudflare Pages or Netlify** (both read `public/_headers` for the security headers):

1. Connect the repository.
2. Root directory: `website`. Build command: `npm ci --ignore-scripts && npm run build`. Output directory: `out`.
3. Set `NEXT_PUBLIC_SITE_URL` to the Institute's domain. Set Node.js to version 22.
4. Point the domain at the project, and turn on HTTPS.
5. Record `public_site.live` and `public_site.url` in `clearglass-institute/data/status.json`, run `render` and `npm run sync-status`, and commit. The next build lifts `noindex`.

**Any static host.** Run `npm run build` and upload `out/`. Set the headers in `public/_headers` in the host's own configuration.

**GitHub Pages** works too: build with `NEXT_PUBLIC_BASE_PATH=/ClearGlass-Institute`. It does not read `_headers`, and it publishes under the founder's personal GitHub address, not the Institute's domain.

## Changing content

All homepage copy is in `src/content/home.ts`, one block per section, with sources noted beside the factual statements. Keep every program and resource labelled with its real status. Do not add a statistic, collaborator, award or funding claim that the record does not support: the build will fail, and it should.

---

Drafted with AI assistance on 2026-12-01 and pending the owner's review, as the Institute's draft AI-use policy requires (`clearglass-institute/package/18_FIRST_POLICY_DRAFTS.md`, 18.3).
