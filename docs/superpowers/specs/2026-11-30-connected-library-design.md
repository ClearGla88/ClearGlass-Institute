# Connected project library

The user requested importing 68 supplied assets into ClearGlass-Institute, publishing them, and connecting them through a graph resembling the user's own website. The repository currently contains a README, MIT license, and ignore rules.

## Design

Use a static site under `site/` with a native canvas graph, searchable accessible list, category filters, and a common viewer. Preserve distinct page versions. Graph connections represent actual local references and related page families. Use a dark interface and colored graph nodes informed by the supplied ClearGlass platform designs.

An integrated single application would require reconstructing unrelated dashboards and unspecified services. A static library with a common viewer directly supports the requested collection and keeps its original interfaces recognizable. This architecture is the implementer's choice under the user's instruction to proceed.

The site has no required framework or server-side application. Local development uses Python's HTTP server. GitHub Pages is the intended hosting target. Use relative URLs throughout so a repository subpath works.

## Content and execution

Keep original uploads outside Git. Publish reviewed text payloads and route wrappers. Render page payloads in an opaque-origin sandbox with script execution, a per-page storage adapter, and explicit network boundaries. Imported pages must not access sibling page storage, the parent DOM, localhost bridges, or user credentials. Label prototypes, scenarios, redacted copies, references, and unavailable source distinctly.

Two receipts contain private contact and transaction information and need redacted publication copies. One saved signed-in platform conversation needs a safe replacement reference. Named municipal compromise claims and targeted-person inference examples need synthetic identifiers and clear scenario labeling. Ownership verification files remain supporting references rather than active domain proofs.

Four mineral/Orelogic uploads consist of repeated binary data. Keep diagnostic entries and the supplied binary bytes with an accurate format description. Valid HTML source is needed to restore those applications. Do not fabricate their functionality.

## Site interfaces

`site/assets/catalog.json` contains `assets`, `groups`, and `connections`. Each asset supplies `id`, `title`, `originalName`, `filename`, `path`, `group`, `kind`, `status`, `summary`, and `related`. Paths point to reviewed payloads or references. Connections have `from`, `to`, and `type` with `reference` or `related` semantics.

`site/index.html` presents graph and list navigation. `site/view.html?asset=ID` presents a selected asset, back navigation, related entries, and its source status. `site/library/ID.html` provides a durable route into the viewer. All 68 assets have distinct catalog entries, including duplicate versions.

## Acceptance and limits

- Every uploaded asset is inventoried and has a reachable catalog entry.
- All published local links and payload paths resolve under the repository subpath.
- Search, category filters, graph selection, and viewer navigation work on desktop and mobile.
- Imported pages cannot reach parent storage or loopback services. Unsupported services have an explicit connection limitation.
- Syntax failures and missing assets are repaired where supported by the uploaded source. Unrecoverable sources remain visibly unavailable.
- Source privacy review, local browser checks, and a meaningful graph navigation test precede a push.
- Publication is claimed only after a successful deployment and verified HTTP behavior. Missing network access, repository permissions, hosting activation, or valid source is reported precisely.
