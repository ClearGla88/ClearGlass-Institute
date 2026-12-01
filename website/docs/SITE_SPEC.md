# Website specification

The design and content decisions behind the ClearGlass Institute website, answering the owner's brief of 2026-12-01. The code is the source of truth; this file explains it. Deployment instructions (deliverable 14) are in [`../README.md`](../README.md).

## Where the brief was changed, and why

The brief's own trust rules come first: verify every claim, never invent, label uncertainty. On 2026-12-01 the formation record showed 0 of 10 conditions met. The Institute had not been incorporated, had no bank account, no board, no domain and no published resource. Where the brief's wording would have said otherwise, it was changed, as follows.

| Brief | On the site | Reason |
|---|---|---|
| "ClearGlass Institute is a nonprofit advancing…" | "…is a proposed Ontario not-for-profit that will advance…" | Not incorporated (formation record) |
| "legally and operationally separate" | The required separation disclaimer, word for word | There is no legal entity yet to be separate. The checker requires the package's exact wording |
| Mission body "helps people…" | "is being formed to help… It will translate…" | Nothing has run yet |
| Founder "Founder and Executive Director" | "Founder", plus "Proposed Executive Director, pending appointment by the board" | Officers are appointed by a board that does not exist yet |
| Founder biography "founded ClearGlass Institute" | "is founding ClearGlass Institute" | Same reason |
| (not in the brief) | Standing disclosure that the founder controls ClearGlass Inc. | Required by the draft conflict policy, section 3 |
| Program status "Planned / Pilot / Coming Soon" | "Planned" for all eight, plus the package's first program, "In preparation" | Nothing is being piloted. "Coming soon" implies a date nobody has set |
| Searchable resource hub | Ten real files from the public repository, each marked "Draft" or "In preparation" | Nothing is published. Inventing resource titles would be fabrication |
| Impact: "Year One Target" | One target, from the draft operating plan (three briefs in the first 90 days after incorporation). The other targets are "Not set" | Only that target exists on record |
| "Make a Donation" | "Not open yet", with the charity disclaimer repeated beside it | No incorporation and no bank account. The package requires the disclaimer next to any request for money |
| "Become a Sponsor", "Partner With Us" | "Program funding (planned)", "Partner with us (after incorporation)" | No agreement exists. The checker refuses unhedged partner or sponsor claims |
| "Public-Sector Partners" | "Public-sector organizations: future collaboration…" | Same reason |
| Newsletter email capture | The form is built but stays disabled until an endpoint is set and incorporation is recorded | No privacy policy has been adopted, and there is no list provider |
| Footer contact information and social links | "Contact details will be posted here when the Institute has its own domain." "Social media: none yet." | None exist. The founder's personal address and ClearGlass Inc. accounts are both ruled out by policy |
| Structured data schema | `WebSite` and `WebPage` now. `NGO` is prepared in code and switches on when incorporation is recorded | Declaring an organization that does not exist would be a false claim |
| SEO optimized | Full metadata, sitemap and share image, but `noindex` until `public_site.live` is recorded | The package keeps the site out of search until it is live on the Institute's own domain |
| Domain clearglassinstitute.org | Used as a placeholder for canonical links only | Not registered by the Institute as far as the record shows |

The founder's name and biography appear at the owner's request, on 2026-12-01. No other person is named.

## 1. Sitemap

```
/                      Homepage: the eleven sections below
/governance/           Formation record, leadership, founding documents, commitments
/privacy/              What this site collects (nothing), and the draft privacy policy
/accessibility/        Accessibility statement: aim, how it is built, what was tested and what was not
/404.html              Not found
/robots.txt            Disallows crawling until public_site.live is recorded
/sitemap.xml           The four pages
/icon.svg  /og.png     Favicon and share image
```

## 2. Information architecture

| # | Homepage section | Anchor | Audience question it answers |
|---|---|---|---|
| 1 | Hero, with status line and console | top | What is this, and is it real yet? |
| 2 | Mission | `#mission` | Why does it exist? |
| 3 | Public interest focus | `#focus` | What topics? |
| 4 | Programs | `#programs` | What will it offer, and when? |
| 5 | Open knowledge | `#knowledge` | What can I read now? |
| 6 | Measured public value | `#impact` | How will results be measured, without spin? |
| 7 | Community impact (who it serves) | `#community` | Is this for me? |
| 8 | Accountability | `#governance` | Who runs it, and what has actually happened? |
| 9 | Support the mission | `#support` | How can I help, and what is not open yet? |
| 10 | Updates | `#updates` | How do I follow it? |
| 11 | Footer | | Contact, governance links and the required disclaimers |

Main navigation: Mission, Programs, Open knowledge, Impact, Governance, Support, plus "Get updates".

## 3. Brand strategy summary

- **Position:** the plain-language, non-commercial explainer of digital risk for people who are not specialists. It is not a vendor, a consultancy or a law firm.
- **Proof, not promises:** the brand's strongest asset is that it shows its own record. The live formation checklist, the draft documents and the honesty check are the credibility a new organization cannot buy.
- **Voice:** calm, exact and warm. Short sentences, no hype words, and every status written in words.
- **Separation:** always the full name "ClearGlass Institute". Never ClearGlass Inc.'s logo, slogans, colours or sales material. The mark (two offset panes and a line of light) and the promise ("Clear systems. Safer communities. Responsible technology.") are the Institute's own.

## 4. UX rationale

- **Status first.** The first screen says "proposed" twice: once in the eyebrow and once in the status line. A visitor learns the truth before the pitch.
- **Honest telemetry.** The console looks like a dashboard, but its only figures come from the record: conditions met, published resources, stage. The animated traces are decoration and are hidden from assistive technology.
- **Every card carries a status pill,** in words as well as colour, so nothing reads as active by accident.
- **Calls to action go somewhere real:** programs lead to "Follow progress", which goes to the public repository, and volunteering leads to the contribution guide. No dead "Sign up" buttons. The disabled form says why it is disabled.
- **Restrained motion.** Reveals are 0.6 s fades with a slight rise. Parallax is 36 px. Ambient loops are slow. Everything respects reduced-motion settings, and content stays visible without JavaScript.

## 5. Homepage wireframe

```
┌──────────────────────────────────────────────────────────────┐
│ [mark] ClearGlass Institute   Mission Programs … Support [Get updates] │
├──────────────────────────────────────────────────────────────┤
│ (• PROPOSED ONTARIO NOT-FOR-PROFIT · BEING FORMED)            │
│ Responsible technology            ┌── PUBLIC-INTEREST CONSOLE ─┐ │
│ for safer communities.            │ AIL  CYR  DSF   (Planned)   │ │
│ lead paragraph                    │ CMP  RSC  TRN   (Planned)   │ │
│ [Explore programs] [Support] Get updates │ Record: 0/10 · None yet │ │
│ ┌ Status line from the record ┐   └─────────────────────────────┘ │
├──────────────────────────────────────────────────────────────┤
│ MISSION  headline + body │ mission statement + promise         │
│ [Clarity] [Safety] [Accountability]                            │
├──────────────────────────────────────────────────────────────┤
│ PUBLIC INTEREST FOCUS   6 glass cards (3 × 2)                  │
├──────────────────────────────────────────────────────────────┤
│ PROGRAMS   9 cards: title, status, description, audience, format, CTA │
├──────────────────────────────────────────────────────────────┤
│ OPEN KNOWLEDGE  [search] [type ▾] (topic chips) → result cards │
│ disclaimer                                                      │
├──────────────────────────────────────────────────────────────┤
│ MEASURED PUBLIC VALUE  4 indicator tiles: current / target / method │
├──────────────────────────────────────────────────────────────┤
│ COMMUNITY IMPACT  5 audience cards                              │
├──────────────────────────────────────────────────────────────┤
│ ACCOUNTABILITY  founder card + disclosure │ formation record 10 │
│ 8 governance cards with status                                   │
├──────────────────────────────────────────────────────────────┤
│ SUPPORT  charity disclaimer · 4 ways to help with status        │
├──────────────────────────────────────────────────────────────┤
│ UPDATES  topics + GitHub link │ sign-up form (closed, with reason) │
├──────────────────────────────────────────────────────────────┤
│ Footer: mission, nav, governance, contact, both disclaimers, AI note │
└──────────────────────────────────────────────────────────────┘
```

## 6. Homepage copy

All homepage copy lives in [`../src/content/home.ts`](../src/content/home.ts), one block per section, with the source of each factual statement noted beside it. Status lines and disclaimers are not in that file: they are generated from the record (`src/generated/status.json`). Keeping the copy in one typed file means the page and this specification cannot drift apart. The changes from the brief are listed at the top of this document.

## 7. Component architecture

| Layer | Components | Runs on |
|---|---|---|
| Layout | `app/layout.tsx` (fonts, metadata, skip link, JSON-LD), `Header` (mobile menu), `Footer`, `Backdrop`, `Providers` (MotionConfig) | Server, except `Header` and `Providers` |
| Sections | `Hero`, `Mission`, `Focus`, `Programs`, `Knowledge`, `Impact`, `Audiences`, `Leadership`, `Support`, `Updates` | Server |
| Interactive | `HeroConsole` (parallax, telemetry), `ResourceHub` (search and filters), `NewsletterForm`, `Reveal` (scroll fade) | Client |
| Shared UI | `Section`, `SectionHeader`, `StatusPill`, `Icon`, `Logo`, `FormationRecord`, `PageShell`, `JsonLd` | Server |
| Data | `lib/status.ts` (the record), `lib/site.ts` (settings and gates), `lib/jsonld.ts`, `content/home.ts` | Build time |

Client components receive no secrets and make no network requests, except the sign-up form once it is configured.

## 8. Folder structure

```
website/
├── docs/SITE_SPEC.md          this file
├── public/                    _headers (security headers), og.png
├── scripts/
│   ├── export_status.py       record → src/generated/status.json (--check in CI)
│   ├── check_site.py          honesty check on every built page (CI)
│   ├── browser_check.cjs      axe, overflow, network, keyboard, motion, headers (local)
│   └── make_og_image.cjs      renders public/og.png
├── src/
│   ├── app/                   layout, homepage, governance, privacy, accessibility, 404,
│   │                          robots.ts, sitemap.ts, icon.svg, globals.css (design system)
│   ├── components/            shared UI, interactive components, sections/
│   ├── content/home.ts        all homepage copy
│   ├── generated/status.json  exported record (do not edit by hand)
│   └── lib/                   status, site settings, structured data
├── next.config.ts             static export, optional base path
└── package.json               exact versions, each released at least two weeks before use
```

## 9. Design system

Tokens are defined in `src/app/globals.css` under `@theme` (Tailwind CSS 4).

| Token | Value | Use |
|---|---|---|
| `ink-950` … `ink-700` | `#04060b` … `#1a2438` | Backgrounds, from midnight to charcoal |
| `text` / `muted` / `subtle` | `#e8eef8` / `#b2bfd2` / `#8d9bb1` | Body text, secondary text, labels |
| `signal-200` … `signal-600` | `#cfe5ff` … `#1f6fe6` | The electric-blue accent |
| `aqua-300`, `amber-300`, `violet-300` | `#86e9f2`, `#f6cf7d`, `#cbbcff` | Recorded / planned / draft status |
| Fonts | Fraunces (display), Inter (text), JetBrains Mono (micro-labels) | Bundled variable fonts; no font service is contacted |
| `.glass`, `.glass-strong` | Translucent gradients with 18 to 22 px backdrop blur | Panels and cards |
| `.label-mono`, `.btn-*`, `.lift`, `.grid-backdrop` | | Micro-labels, buttons, hover lift, animated grid |

Contrast, computed with the WCAG formula:

| Text colour | On page `#04060b` | On glass `#141d2e` |
|---|---|---|
| `text` | 17.4:1 | 14.5:1 |
| `muted` | 10.9:1 | 9.1:1 |
| `subtle` | 7.2:1 | 6.0:1 |
| `signal-300` | 12.3:1 | 10.2:1 |
| `amber-300` | 13.6:1 | 11.4:1 |
| Primary button (`ink-950` on `signal-400`) | 8.5:1 | |

## 11. Accessibility checklist

- [x] Semantic landmarks (`header`, `nav` with labels, `main`, `footer`), one `h1` per page, a heading for every section
- [x] Skip link: the first Tab reaches it, and it moves focus to `main` (tested)
- [x] Visible focus indicator on every control
- [x] All text at least 6:1 contrast; status never shown by colour alone
- [x] Decorative graphics hidden from assistive technology; icons `aria-hidden`
- [x] Form fields labelled; the result count of the resource hub announced politely; the disabled form explains why
- [x] Filter chips are buttons with `aria-pressed`; the mobile menu button has `aria-expanded` and closes with Escape
- [x] Reduced motion honoured (CSS and Framer Motion); content visible without JavaScript
- [x] No sideways scrolling at 320 px; pinch and browser zoom are not disabled
- [x] axe-core 4.14.1: 0 violations on all five pages, at desktop and phone widths
- [ ] Manual screen-reader pass with NVDA, VoiceOver and TalkBack
- [ ] French-language version: a board decision

## 12. SEO metadata

- Title template `%s | ClearGlass Institute`. Default: "ClearGlass Institute | Responsible technology for safer communities".
- Description on every page. Canonical URLs. `en-CA` language. Theme colour.
- Open Graph and Twitter cards with `og.png` (1200 × 630, original artwork).
- `sitemap.xml` with the four pages. `robots.txt` and `<meta name="robots">` both say `noindex` until the record shows the site is live; then both switch on automatically.

## 13. Structured data

- Every page: `WebSite`. Each page also has a `WebPage` with `dateModified` set to the record date.
- After incorporation is recorded: `NGO`, with name, URL, description, area served and founding location. It is built by `organizationJsonLd()` in `src/lib/jsonld.ts`, which returns nothing until then, and `check_site.py` fails the build if any Organization type appears early.

---

Drafted with AI assistance on 2026-12-01 and pending the owner's review, as the Institute's draft AI-use policy requires (`clearglass-institute/package/18_FIRST_POLICY_DRAFTS.md`, 18.3).
