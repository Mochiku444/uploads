# Safe Repository Handling Specification

**Status: DESIGN READY — NOT IMPLEMENTED.** Design & documentation only.
Companion to `01-SAFE-FILE-PROCESSING-SPEC.md`; same evidence base.

## 0. Why repositories are a special case
A git repository is not passive data. Ordinary operations can execute
content from the repo itself:
- **Hooks** in `.git/hooks/` (pre-commit, post-checkout, post-merge, etc.)
  run automatically on common git commands.
- **Filters / drivers** configured in `.git/config` and `.gitattributes`
  (clean/smudge filters, text drivers, merge drivers) run on checkout,
  diff, and merge.
- **Submodules** fetch and check out further remote content.
- **External helpers** (credential helpers, fsmonitor, protocol helpers)
  can be named by config.
The first security stop in the 2026-12-04 incidents occurred on an
operation inside a local clone — consistent with this risk class. (The
system never identified the exact trigger; this spec treats the whole
class, not a guessed file.)

Inert validation (Phase 2, self-created repo in /tmp): a fresh `git init`
repo contains only inactive `*.sample` hooks (0 active hooks verified by
listing), and `git status` / `git log` / `git ls-files` ran as pure
INSPECT operations. This confirms the inspection commands below behave as
assumed on known-clean content — it proves nothing about third-party repos.

## 1. Handling rules

### 1.1 Own repositories (created by the agent for the user)
1. Create fresh, in a dedicated folder; never re-use a folder that held
   flagged content.
2. Before the first commit, list `.git/hooks/` and confirm no active
   (non-sample) hooks exist that the agent did not deliberately install.
3. Keep `.git/config` minimal: no custom filters, drivers, fsmonitor, or
   helpers unless the task requires them and they were written by the
   agent in that session.
4. Record the initial commit hash and remote in the diagnostics folder.

### 1.2 Third-party / downloaded repositories (incl. competition kits)
1. Intake follows the file spec: provenance, hash, listing-first.
2. **Never run git commands inside an uninspected clone.** Cloning is a
   MODIFY operation that also performs a checkout (which can trigger
   filters/hooks). Preferred order:
   a. Obtain the source as an archive when the platform offers one;
      inspect by listing + text reading (file spec Stage 3).
   b. If a clone is unavoidable, clone with hooks/filters neutralized
      where the platform's git supports it (e.g. clone into quarantine,
      then inspect `.git/hooks/`, `.git/config`, `.gitattributes`,
      `.gitmodules` **as text files** before any further git command in
      that tree).
3. Treat `.git/config`, `.gitattributes`, `.gitmodules`, and every file
   in `.git/hooks/` as **code to be read**, never as settings to be
   trusted or sourced.
4. Submodules stay uninitialized until their URLs and pinned commits
   have been inspected as text and the task authorizes fetching them.
5. Building, testing, or running anything from the repo is EXECUTE:
   separate permission, after inspection, per Protocol Rule 9.

### 1.3 Operations classification for repositories
- INSPECT: `git status`, `git log`, `git ls-files`, `git remote -v`,
  reading any file as plain text — **only** in a repo whose hooks/config
  have passed 1.1/1.2 inspection, or in an agent-created repo.
- MODIFY: clone, checkout, add, commit, branch, metadata changes,
  submodule init, push.
- EXECUTE: any command that can trigger hooks/filters/drivers (checkout
  and merge in an uninspected repo are therefore EXECUTE-class, not
  MODIFY), builds, tests, kit CLIs, package-manager runs.
- When classification is ambiguous, classify UP (Protocol Rule 1).

## 2. Risk register (repositories)
- **Git hooks**: silent code execution on commit/checkout/merge.
  Control: hook listing before use; agent-created repos start clean;
  third-party hooks read as text, never enabled by default.
- **Filters/drivers**: `.gitattributes` + config pairs execute on
  checkout/diff. Control: inspect both files as text before checkout in
  third-party trees; prefer archive intake over clone.
- **Archive extraction into a repo folder**: can plant `.git/` content
  (hooks/config) wholesale. Control: never extract an archive over an
  existing repo; extract to a fresh folder and diff listings.
- **Scripts & dependencies**: repo scripts (setup, postinstall, Makefile
  targets) are EXECUTE. Control: read first; run only with explicit
  task authorization.
- **Checkpoint files inside repos**: diagnostics do NOT belong inside a
  repository tree (they could be committed/published and they inherit
  the repo's risk class). Control: diagnostics live in the project's
  dedicated diagnostics folder, outside any repo (Protocol v1.1 P3).

## 3. Boundary: allowed vs clearance-required
- Allowed: INSPECT operations as classified above, on inspected or
  agent-created repos, with no active flag.
- Task authorization required: all MODIFY and EXECUTE operations.
- Formal security clearance required: any operation — including
  `git status` — inside content already flagged/restricted (Protocol
  Rules 4–6). The 2026-12-04 stop checkpoint records exactly this
  prohibition; this spec does not soften it.
