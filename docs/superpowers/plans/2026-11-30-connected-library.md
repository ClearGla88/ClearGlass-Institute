# Connected library implementation plan

> Agentic workers use the executing-plans or subagent-driven-development workflow for their assigned tasks.

The goal is a published, connected library of the 68 uploads. The design is in [the specification](../specs/2026-11-30-connected-library-design.md). The implementation uses static HTML, CSS, JavaScript, a JSON catalog, and Python validation.

## Constraints and review focus

Preserve the current MIT notice and existing user changes. Publish reviewed copies with no private session exports. Isolate page execution and per-page state. Make all routes relative to the repository subpath. Preserve distinct uploaded versions and identify invalid sources honestly.

Review opaque-origin storage behavior, missing CDN libraries, unconfigured APIs, encoded filenames and route collisions, and navigation with a repository prefix. Verify each through browser or static checks appropriate to the affected path.

## Tasks

- [ ] Add a failing validation entry point that checks catalog completeness, payload routes, and safe viewing.
- [ ] Inventory, classify, and sanitize all uploads into reviewed public inputs. Record changes without private values.
- [ ] Import reviewed inputs and create stable routes, catalog metadata, and relationship edges. Validate all 68 entries and paths.
- [ ] Implement the responsive graph and accessible list with search, filters, selection, and viewer navigation.
- [ ] Implement isolated page execution, safe browser storage, external-service limits, and clear unavailable-source states.
- [ ] Repair source-supported syntax and runtime failures. Test representative interactions and visit every view route in a browser.
- [ ] Configure pinned GitHub Pages publishing and document exact local and release commands.
- [ ] Review changes independently, run verification, commit, and push through the existing authorized Git transport.
- [ ] Verify deployment and public behavior, or report the exact remaining external prerequisite after completing independent work.
