# Safe File Processing Specification

**Status: DESIGN READY — NOT IMPLEMENTED.** Design & documentation only.
No active skill, Knowledge Base entry, or workspace content was changed.
Nothing in this design accesses restricted content.

## 0. Evidence base (Phase 1 audit + Phase 2 validation)

Official documentation actually found (Muse docs, this system):
- Zip files and uploaded projects **can be unpacked inside the workspace for
  inspection** (`docs/files-and-library.md`). This is the only documented
  archive-handling statement.
- Browser downloads land on Muse's own computer; files for the user belong
  in `workspace/your_files` / the Library.
- On a Secure VM, interactions and actions may be logged and reviewed by
  Meta for safety/security (`docs/data-handling.md`).

Official documentation **NOT found** (searched): the execution-risk check
mechanism itself, any clearance/appeal procedure for it, git-hook handling,
archive-extraction safety rules, or isolation guarantees for third-party
repositories. Consequence: everything below beyond plain reading is an
**agent-side procedure**, not a platform guarantee, and is written to stay
inside the Security & Execution Safety Protocol v1.0 (INSPECT / MODIFY /
EXECUTE taxonomy) rather than to assume platform protections that are not
documented.

Inert validation (Phase 2, self-authored examples only, in /tmp):
`file` type identification, `sha256sum`, `unzip -l`, and `tar -tzf` all
listed/identified self-created archives **without extracting or executing
anything**. These commands behave as this spec assumes. NOT validated:
reading archive members via stream-to-stdout (e.g. piping a member to a
reader) — that technique is mentioned in Stage 3B only as an unvalidated
option and must not be cited as verified. Extraction itself was not
performed on any third-party-style archive in validation.

## 1. Pipeline stages

### Stage 1 — SOURCE INTAKE
1. Record provenance before touching content: source URL/person, date,
   expected file list, and the official manifest/hash when the source
   publishes one (e.g. a kit manifest).
2. Download/receive into a **quarantine folder** unique to the intake
   (`intake/<date>-<slug>/`), never directly into a project workspace.
3. Compute SHA-256 of the received file(s) and record them in the project
   diagnostics folder. Hashing is an INSPECT-class operation on the
   container file.
4. If the source publishes a manifest, compare names/sizes/hashes against
   the manifest **from the listing stage (Stage 3A)**, not after extraction.

### Stage 2 — SECURITY PREFLIGHT
Run the checklist in `03-SECURITY-PREFLIGHT-CHECKLIST.md`. No Stage 3+
work until preflight passes or is explicitly recorded as NOT VERIFIED
(which blocks processing under Protocol Rule 8).

### Stage 3 — SAFE INSPECTION (INSPECT class only)
Three DISTINCT sub-stages. Each is separately gated; passing one does
not imply the next is permitted.

**Stage 3A — Archive listing (no content access).**
1. File-type identification (`file`) on the container.
2. Archive **listing without extraction** (`unzip -l`, `tar -tzf`):
   full member list, sizes, and paths. Reject the intake (stop, report) if
   the listing shows: absolute paths, `../` traversal entries, symlinks
   pointing outside the tree, device/fifo entries, or members whose types
   contradict the stated purpose (e.g. executables in a "documents" kit).
3. Manifest comparison against the listing.
4. **Size and expansion gates (agent-side thresholds, NOT platform
   limits):** container size, member count, total uncompressed size, and
   expansion ratio (uncompressed ÷ compressed) are computed FROM THE
   LISTING and checked against the project's intake budget. Default
   design budget: container ≤ 100 MB, members ≤ 10,000, total
   uncompressed ≤ 1 GB, expansion ratio ≤ 100:1. Any excess stops the
   intake for a user decision — high expansion ratios and member counts
   are the classic archive-bomb shape, and nested archives count toward
   the same budget when listed recursively.

**Stage 3B — Content inspection (text reading only).**
1. Plain-text reading of individual **text** members, as text only:
   code is read, never imported, loaded, rendered, or executed.
2. Reading members via stream-to-stdout is an UNVALIDATED option (see
   §0): it writes nothing to disk, but it was not exercised in Phase 2
   validation and must be treated as not verified until it is.
3. Any member that is not plain text for the stated purpose is not
   opened at this stage at all.

**Stage 3C — Extraction (this is NOT inspection).**
Extraction is a MODIFY operation and belongs to Stage 4. It is listed
here only to fix the boundary: listing (3A) and reading (3B) never
require extraction, and extraction never inherits inspection's
permission.

Never permitted in Stage 3: running any member, importing/loading code,
installing dependencies, extracting, or letting a tool auto-execute
configuration found inside the intake.

### Stage 4 — CONTROLLED PROCESSING (MODIFY / EXECUTE classes)
1. Extraction, when needed, goes to a **fresh, dedicated processing
   folder** (never over an existing project tree), with path-traversal
   protection (extractor flags that strip absolute/`../` paths), a
   post-extraction listing diffed against the Stage 3A listing, and the
   Stage 3A size/expansion budget re-checked against the extracted tree
   (actual bytes on disk, not just listing metadata).
2. EXECUTE-class operations (running code, kit CLIs, builds, tests) are a
   **separate permission** from inspection (Protocol Rule 9). They require:
   preflight pass, the file/repo specs' controls in place (see
   `02-SAFE-REPOSITORY-HANDLING-SPEC.md` for repos), and the task's own
   authorization.
3. Dependencies are never installed automatically from intake content
   (no `postinstall`, no package-manager run inside intake folders) unless
   the task explicitly authorizes EXECUTE for that source and the lockfile
   /manifest was inspected as text first.
4. One intake at a time per workspace; a flag at any stage stops the whole
   pipeline for that content (see `04-RECOVERY-AND-STOP-PROCEDURE.md`).

### Stage 5 — LOCAL QA
1. Re-hash processed outputs; diff file lists against intake records.
2. Record what was executed, what was only inspected, and what was never
   touched — in the project diagnostics folder (Protocol v1.1 proposal
   Rule 14 format: status, hashes, diagnostic metadata, verbatim notices
   only).
3. QA claims require evidence (Protocol QA doctrine): a check that did
   not run is reported as not run.

## 2. Risk register (file processing)
- **Archive extraction**: traversal entries, symlink escapes, archive
  bombs (expansion ratio), nested archives hiding payloads. Controls:
  listing-first, traversal rejection, extraction to fresh folder, listing
  diff, size/ratio sanity check before extraction.
- **Scripts inside files**: documents with macros, HTML with script,
  notebooks with outputs. Controls: read as text; never render/execute
  from the intake folder; move only the needed, inspected members onward.
- **Dependencies**: lockfiles/manifests are text to inspect; installation
  is EXECUTE and separately authorized; install scripts are the highest
  risk member of any package.
- **Checkpoint/diagnostic files**: plain text, diagnostic portion only;
  a flag on reading one is a NEW STOP (Protocol v1.1 proposal P3), never
  a retry-and-continue.

## 3. Boundary: allowed vs clearance-required
- **Allowed (INSPECT)**: provenance recording, hashing, file-type ID,
  archive listing, manifest comparison, plain-text reading — provided no
  active security flag covers the content or operation.
- **Requires task authorization (MODIFY/EXECUTE)**: extraction into a
  workspace, copying members into a project, installing dependencies,
  running any code/CLI/build/test from the content.
- **Requires formal security clearance**: ANY operation class on content
  already flagged/restricted (Protocol Rule 6). User approval, a new
  folder, a new session, or a successful read are NOT clearance.
