# Education library operation

Drafted with AI assistance and updated on 2026-12-06.

The Institute library contains the 11 resources already listed in the website's Open knowledge section. Ten are public document or code references and one is the interactive “How Reality Becomes Delusion” media-literacy draft. Ten entries retain the status “Draft” and the first brief's outline remains “In preparation.” Listing a resource does not make it final or adopted.

The graph groups resources by their actual primary topic. Connections indicate a shared primary topic. They do not assert citations, endorsement, program delivery, or measured outcomes. Search also includes secondary topics. The resource list provides the same navigation without using the canvas.

## Regenerate and verify

Run these commands from the repository root with Python 3.12 or later.

```sh
python3 scripts/build_education_library.py
python3 scripts/sync_library_status.py
python3 scripts/verify_site.py
python3 scripts/verify_site.py --site-root website/public/library
python3 scripts/browser_smoke.py
```

The builder reads the known static strings, objects, and arrays in `knowledge.items` in [home.ts](../website/src/content/home.ts). It does not execute TypeScript or the referenced Python source. Titles, summaries, types, topics, statuses, paths, and anchors come from that list. An unknown expression, missing source, or missing Markdown section fails the build instead of inventing content.

`scripts/sync_library_status.py` applies the existing generated formation record to the graph, viewer, and route wrappers. It then replaces `website/public/library/` with the education-only tree and refreshes the media briefing and PNG. It refuses uncurated files. It changes no formation, charity, operating, or publication gate. Every public HTML page keeps the required disclaimers and remains `noindex` while the record's public-site flag is false.

The website build includes the generated library. Run `npm run verify` from `website/` after regeneration.

## Generated files

| Path | Purpose |
| --- | --- |
| `site/assets/catalog.json` | Eleven resources, source and payload digests, topic groups, and shared-topic relationships |
| `site/references/` | Ten plain-text document or code copies. Anchored resources contain the specified section |
| `site/sources/how-reality-becomes-delusion.html.txt` | The interactive media text equivalent, loaded through the isolated viewer |
| `site/media/how-reality-becomes-delusion.png` | The approved 1200 by 675 conceptual illustration |
| `site/library/` | Stable wrapper routes into the common viewer, with readable fallback links |
| `site/assets/app.js`, `style.css`, `viewer.js`, and `sandbox.js` | The graph, list, viewer, and isolation runtime |
| `website/public/library/` | Generated education-only library for the existing website |
| `website/public/briefings/` and `website/public/media/` | The standalone media briefing and its image |

Update the actual source or its curated metadata, regenerate, and review the diff. Do not edit generated catalog entries or reference payloads directly. Keep source statuses and uncompleted decisions visible. Validation checks exact source content and hashes, local paths, unique routes, topic relationships, PNG dimensions, sandbox settings, and formation notices. It rejects extra commercial files and resources outside the curated list.

## Local preview and isolation

```sh
python3 -m http.server 3000 --directory site
```

Library links are relative and work under a repository or website subpath. The website's Open knowledge section links to `/library/index.html` using its configured base path.

Documents and code are displayed as escaped plain text. Source code is not executed. The media briefing runs inside an opaque-origin iframe with memory-only storage. Reloading discards that view's changes. Parent DOM and origin access are denied, and external service operations remain disabled. A validated download control in the parent viewer saves a reference without replacing the isolated view.

Keep the interactive payload as `.html.txt`. Its stable public HTML route opens the common viewer. The separate standalone media briefing is generated through the formation-status helper and receives the same public-text checks.

## Collection separation

The user's 2026-12-06 decision assigns commercial prototypes to the ClearGlass Inc. repository and keeps education material in the Institute repository. The commercial collection was preserved separately before its untracked Institute copies were removed. Commercial import, repair, vendor, and media-upsert helpers and their publication records are no longer Institute build inputs.

This repository note records that reallocation. Public Institute pages contain no company promotion or referral link. The separation does not establish incorporation, operating readiness, shared services, data sharing, or a brand licence.

## Publication and recovery

The Pages workflow validates the education catalog and builds the existing website. Its upload artifact is `website/out`, including the education-only library. Hosting activation, repository permissions, and the formation record's publication readiness remain separate checks. A local build or workflow file does not establish a live site.

Before announcing availability, verify a successful deployment and the actual URL. Check the graph, a reference and its download, media controls, and a mobile view. Retain the previous working deployment. Recover by reverting the site change through review, regenerating and verifying the same source set, and redeploying through the existing workflow.
