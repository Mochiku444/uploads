# Revision Changelog & Claims Register — Safe Processing Pipeline

**Status: REVISION READY — NOT IMPLEMENTED — NOT PUBLISHED.**
Revision pass performed 2026-12-04, documentation only. No skill, KB,
repo, or project file was changed; no commit, push, publication, or
build was made. (The copies uploaded to the public uploads repo earlier
at the user's link request were the PRE-revision texts; the revision
itself was subsequently uploaded at the user's link request (uploads
commit `1db337e`). Verified state (final synchronization check,
2026-12-04, by SHA-256 comparison): documents 01, 02, 03, 04, and 06 —
local and public copies are byte-identical. Document 05 — the public
Git repository contains the revised version, while the raw download
endpoint returned stale pre-revision bytes during one check; the Git
repository content is treated as the verified publication source for
this comparison, and the raw endpoint inconsistency is recorded here
without any claim about its cause.)

## Changelog (2026-12-04 revision pass)
1. **01 File Processing** — Stage 3 split into three distinct
   sub-stages: 3A archive listing, 3B content inspection, 3C extraction
   (explicitly NOT inspection; extraction stays a Stage 4 MODIFY).
   Stream-to-stdout reading reclassified as UNVALIDATED wherever it
   appears. New size/expansion gates computed from the listing:
   container ≤ 100 MB, members ≤ 10,000, total uncompressed ≤ 1 GB,
   expansion ratio ≤ 100:1 (agent-side design budget, NOT platform
   limits), re-checked against extracted bytes in Stage 4.
2. **02 Repository Handling** — Git mechanics corrected and separated:
   hooks (local only; NOT transferred by clone/fetch/push; risk from
   delivered `.git/`, templates, `core.hooksPath`), filters (need BOTH
   `.gitattributes` naming AND local config command), external drivers
   (merge/textconv; local config), submodules (`.gitmodules` is data;
   nothing runs until submodule update), local configuration (never
   cloned). Removed the overstatement that cloning inherently triggers
   hooks/filters, and the blanket EXECUTE classification of git
   commands: classification now depends on what the specific command
   would trigger in the repo's inspected state.
3. **03 Preflight** — new section "What a PASS does and does not mean":
   hashes prove identity/integrity, manifests prove completeness,
   inspection proves only what was looked at; none of them is proof of
   safety or formal clearance, and a flag overrides a PASS at any time.
4. **04 Recovery** — "permanent block" wording replaced: content stays
   **blocked unless formal security clearance becomes available**;
   blocked is a current state, not a claim that clearance can never
   exist.
5. **05 Integration Plan** — single-source rule and KB append-only
   restated explicitly; new mandatory step to verify canonical versions
   against the installed files (and the private repo manifest where it
   is the publication of record) before any implementation; Rule 6 and
   all anti-bypass wording must be preserved verbatim, proven by
   paragraph-hash comparison.
6. **Cross-consistency fixes** — stale references to "Stage 3" updated
   to 3A/3B in docs 01 and 03; stage naming, status lines, and the
   INSPECT/MODIFY/EXECUTE vocabulary aligned across all five documents.

## Claims register

### Verified claims (evidence in hand)
- Muse docs state zip files and uploaded projects can be unpacked
  inside the workspace for inspection (`docs/files-and-library.md`).
- Muse docs state Secure VM activity may be logged/reviewed for
  safety and security (`docs/data-handling.md`).
- On self-authored inert examples: `file`, `sha256sum`, `unzip -l`,
  `tar -tzf` identify and list archives without extraction/execution.
- On a self-created git repo: a fresh repo's `.git/hooks/` contains
  only inactive `.sample` files (0 active hooks), and `git status`,
  `git log`, `git ls-files` ran as read operations.
- Git mechanics in doc 02 §0 (hooks not transferred by clone; filters
  requiring both `.gitattributes` and local config; submodule behavior)
  are standard, documented git behavior.

### Agent-side procedures (designed here; NOT platform capabilities)
- The entire 5-stage pipeline, quarantine folders, and diagnostics
  folders — agent discipline, not a platform feature.
- The Stage 3A size/expansion budget (100 MB / 10,000 members / 1 GB /
  100:1) — a proposed design threshold, not a platform limit.
- Listing-first inspection, hook/config text inspection, classify-up
  rule, and the stop/recovery procedure — procedures the agent
  follows; the platform does not enforce them.
- Stream-to-stdout member reading — UNVALIDATED procedure, not
  exercised in Phase 2.

### Explicitly NOT claimed
- No claim that the platform provides a clearance/appeal procedure, an
  isolation sandbox for repositories, archive-extraction safety, or
  any diagnostic identifying what triggers an execution-risk flag —
  none of these is documented.
- No claim that following this pipeline prevents security flags; the
  2026-12-04 record includes a flag on a plain read, which no
  agent-side procedure can rule out.
