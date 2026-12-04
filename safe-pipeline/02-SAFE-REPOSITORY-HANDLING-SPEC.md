# Safe Repository Handling Specification

**Status: DESIGN READY — NOT IMPLEMENTED.** Design & documentation only.
Companion to `01-SAFE-FILE-PROCESSING-SPEC.md`; same evidence base.

## 0. Why repositories are a special case — with precise mechanics
A git repository is not passive data, but the execution mechanisms are
specific and must not be overstated. Corrected mechanics:

- **Hooks** are files in a LOCAL repo's `.git/hooks/` (or a
  `core.hooksPath` directory). They run only when their triggering
  command runs locally (e.g. pre-commit on commit, post-checkout on
  checkout). **Hooks are NOT transferred by clone, fetch, or push** — a
  remote cannot install hooks into a fresh clone. Hook risk therefore
  arises from: a repo directory received as a folder/archive (a prepared
  `.git/` travels with it), repo templates, a pre-existing local
  `core.hooksPath`, or a hook the user/agent installed earlier.
- **Filters** (clean/smudge) execute only when BOTH halves exist: a
  filter NAME assigned to paths in `.gitattributes`, AND a local config
  entry (`filter.<name>.driver` / `.process`) defining the command.
  `.gitattributes` travels with the repo but is inert data without the
  local config half; local config does not travel with the repo.
- **External drivers**: merge drivers and textconv (diff) drivers are
  likewise defined by local config and named from `.gitattributes`;
  they run only on the operations that invoke them (merge, diff).
- **Submodules**: `.gitmodules` (which travels with the repo) holds
  names, paths, and URLs — data, not code. Nothing is fetched or
  executed until `git submodule update --init` (or an explicit clone of
  the submodule) runs; that operation then clones and checks out the
  submodule, at which point the submodule is its own repo under this
  same spec.
- **Local configuration** (`.git/config`, global config): can name
  `core.hooksPath`, fsmonitor commands, credential helpers, external
  diff/merge commands, and transport extensions — all local, none of it
  cloned. It is trusted only when the agent/user created it.
- **Not all git commands can execute anything.** Pure read commands
  (`log`, `ls-files`, `show` of committed content) run no hooks.
  Caveats are specific, not general: `status` can invoke an fsmonitor
  command IF one is configured locally; `diff` can invoke textconv /
  external diff IF configured locally. Execution risk attaches to
  specific command + specific local configuration, never to "git" as
  a whole.

The first security stop in the 2026-12-04 incidents occurred on an
operation inside a local clone. (The system never identified the exact
trigger; this spec treats the risk classes above, not a guessed file.)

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
2. **The dangerous intake form is a repo delivered as a folder or
   archive** — its `.git/` (hooks, config) travels with it. A plain
   `git clone` from a remote does NOT bring hooks or the remote's
   config (§0); its working-tree checkout runs smudge filters only if
   the LOCAL config already defines them. Preferred order:
   a. Obtain the source as an archive when the platform offers one;
      inspect by listing + text reading (file spec Stage 3A/3B).
   b. For a folder/archive-delivered repo, inspect `.git/hooks/`,
      `.git/config`, `.gitattributes`, `.gitmodules` **as text files**
      before running ANY git command in that tree — the tree is
      uninspected until then.
   c. For a fresh remote clone, verify the new local `.git/hooks/`
      holds only samples and the new local config holds no unexpected
      entries (e.g. from templates or global config) before work.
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
- EXECUTE: commands that, in THIS repo's inspected state, would trigger
  a hook, a configured filter/driver, or a helper (e.g. commit with an
  active pre-commit hook; checkout/merge in a folder-delivered repo
  whose hooks/config have not yet been inspected — those stay
  EXECUTE-class until inspected), plus builds, tests, kit CLIs, and
  package-manager runs. A command that triggers nothing in an inspected
  repo is not EXECUTE merely because it is git.
- When classification is ambiguous, classify UP (Protocol Rule 1).

## 2. Risk register (repositories)
- **Git hooks**: code execution on their triggering commands, from
  hooks present LOCALLY (folder/archive-delivered `.git/`, templates,
  `core.hooksPath`) — never from a remote via clone. Control: hook
  listing before use in any delivered tree; agent-created repos start
  clean; delivered hooks read as text, never enabled by default.
- **Filters/drivers**: execute only when `.gitattributes` names them
  AND local config defines their commands. Control: inspect both
  halves as text in delivered trees; a bare `.gitattributes` with no
  local driver definition executes nothing.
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
