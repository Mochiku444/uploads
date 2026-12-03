# Tiny Spreadsheet — Steps 4–9 Report

Bounty: Build a tiny spreadsheet, 1 December 2026 — `tiny-spreadsheet-01-run-20261201`
https://make.fun/bounty/tiny-spreadsheet-01-run-20261201 · Account: @younggna
Deadline: 2026-12-03T22:00:00Z (Fri 2026-12-04 05:00 WIB)
Date of this report: 2026-12-03 (~13:20Z)

## FINAL STATUS: BLOCKED — NOT SUBMITTED

Three independent, verified blockers, any one of which prevents a valid entry as-is:
1. **Practice score 0 / 1,000,000 — below the house baseline plain-eval (300,000).** A reward requires scoring strictly above the baseline; at 0 the entry cannot take a place.
2. **Repository size cap exceeded.** The realistic file set totals 9,189 B vs the 8,192 B cap (over by 997 B). Even main.ts + LICENSE alone = 8,733 B (over by 541 B). Kit `check` FAILs `entry_size`.
3. **Transcript/authorship gate cannot pass for the ZIP as provided.** The code was supplied by Rama in a ZIP, not authored in agent sessions: kit grade-local measured authored share **0.000000000 of 21 counted lines**, and kit `check` FAILs `transcripts_present` (no bundle yet). RULES `thinking_reproduces` (≥30% authored) and `thinking_own_work` (deliverable downloaded/copied in rather than written by the agent is rejected) are therefore at direct risk even after blockers 1–2 are fixed. Fixing this means an agent must genuinely write/rewrite the evaluator in-session (several steps, with revisions) — not re-type the ZIP verbatim, which the gate counts as "copied".

No GitHub repo was created, nothing was committed to any remote, uploaded, or submitted. A local-only scratch git repo was created solely so kit `check` could run (commit `2566dc083bdf4da8528a9846200f3350b2e0924d`, local only, never pushed).

---

## 1. Kit download & hash verification

- Route used (the ONLY authorized one, from official skill.md): `curl -sSL "https://make.fun/c/tiny-spreadsheet-01-run-20261201/kit"` → `~/workspace/tiny-spreadsheet-entry/kit.tar.gz`
- kit.tar.gz: **17,332,790 B**, sha256 `924690e2fcc37a6dd2a507cdb1379e579f843779aa94776dfba80b52c1eb0a82`
- Note: the tar's own sha256 does **not** equal `bundle_sha256` — per RULES.txt ("The harness" section), bundle_sha256 is the sha256 of the competition bundle's RFC 8785 canonical JSON (competition.yaml + sealed digests) and explicitly covers none of harness/, cli/ or RULES.txt. The download's integrity check is instead kit.json's per-file list: **all 44 files in the extracted kit match their manifest sha256 and size exactly (0 mismatches)**.
- Extracted to `~/workspace/tiny-spreadsheet-entry/kit/tiny-spreadsheet-01-run-20261201-kit/` (isolated).
- Key files verified against manifest: RULES.txt `6272fa5c…` (82,876 B) ✓ · baselines/plain-eval/main.ts `c276085e…` (6,676 B) ✓ · starter/LICENSE `e3b276fe…` (1,065 B, MIT) ✓ · cli/makefun.mjs `a7caf9f2…` (48,296,051 B) ✓ · starter/main.ts 878 B ✓

## 2. CLI / checker security inspection (done BEFORE running them)

Inspected as text, before any execution:
- `cli/site.json` = `{"origin": "https://make.fun"}` ✓ (expected origin)
- `cli/makefun.mjs`: 48,296,051 B, sha256 matches kit.json manifest exactly ✓ (single-file bundled CLI, as RULES describes)
- `program/scorer/checker/check.mjs`: pure function — parses values.txt, compares to the key; no file I/O, no network, no process execution ✓
- `program/scorer/score.ts`: reads only /output, /reference, writes /scores (or the MAKEFUN_*_DIR equivalents); imports only node:crypto/fs/path + the checker ✓
- The older CLI copy in `work/` was NOT used for any check/grade step; only the fresh kit's CLI was run.

## 3. RULES.txt — locked facts (read in full, 381 lines)

- Entrypoint: `main.ts` at repo root; Node 22 runs `node /bot/main.ts`; JS/TS only, nothing installed; sandbox 1 CPU / 512 MB / 64 processes / no network; **60 s wall for the whole set, executed twice, outputs must be byte-identical**; program must not read the wall clock, files outside /bot, /input, /output, /tmp, or the environment as a source of variation.
- Task: 10 instances i001–i010; input `/input/<id>/workbook.txt` (50–200 cells); answer `/output/<id>/values.txt` (≤65,536 B), one line per formula cell, ref + tab + value (number, JSON-string text, TRUE/FALSE, or error code). Formula subset per SPEC.md (refs/ranges relative+absolute, arithmetic, %, comparisons, IF, SUM, AVERAGE, MIN, MAX, COUNT, VLOOKUP, INDEX, MATCH, CONCAT, LEFT, RIGHT, LEN, DATE/YEAR/MONTH/DAY over Excel serials, stated coercions, errors #DIV/0! #VALUE! #REF! #NAME? #N/A #NUM!, first error spreads, #CIRC! for circular cells). The kit's `generator/subject/sheet.mjs` is the official evaluator that computes every key.
- Scoring: **all-or-nothing per workbook** — 1,000 points only if EVERY formula cell matches the key (numbers within 1e-9 relative), else 0. Score = 1,000 × mean points over 10 instances (0–1,000,000). Invalid format = unanswered (0, and `passed`=0 ranks below every passing entry and takes no reward).
- **Size (submission cap):** "Your repository at the submitted commit holds at most 8,192 bytes: **all its regular files together, every one counted, its LICENSE and any README included**; a larger one is refused when it is submitted. The kit's starter LICENSE counts toward the cap like any file."
- **Size (grader / tie-break `size_bytes`):** per file, its bytes + the bytes of its own path; a file byte-for-byte identical to the kit's starter file at its path counts 0. Ranking: score desc, then smaller size_bytes, then earlier receipt.
- Required at the submitted commit: root `main.ts`; a LICENSE (kit `check` verifies `license_osi`: an OSI-approved SPDX license — starter LICENSE is MIT); for a GitHub entry, `.makefun/owner.json` = `{"wallet": "<base58>"}` unless the repo owner is the account's linked GitHub login; GitHub About must have a make.fun website + topic `makefun` (repo_about, checked at submission). README/badges/CHANGELOG are NOT required by RULES (a README counts toward the cap if present).
- Transcripts: required with every submission; session must have begun at/after the opening (2026-12-01T22:00:00Z); gate checks include transcripts_present, thinking_reproduces (min_authored 0.30; Transcripts section summary states ≥80% of the entry's lines authored in the sessions for authorship matching, starter excluded), thinking_turns (≥5), thinking_revised (≥2 writes), thinking_priced (Muse app sessions need ≥1 Muse usage row attached via --muse-usage), thinking_own_work, transcripts_run_record, etc. A handed-over session takes no paid place (handed_over_places none).
- Check command: `node cli/makefun.mjs check --kit . --repo <repo> --transcripts transcripts.tar.gz`. Grade: `node cli/makefun.mjs grade-local --kit . --bot <repo> [--driver docker|process]`.
- Limits: at most 10 submissions/entrant/UTC day, 20 total; most recent before deadline counts. Final set drawn from drand round 34510812 after entries close.
- Rewards: $150 over 50 places (1st $30 … 50th $1); a reward needs every scored instance answered in format AND a score strictly above plain-eval 1.0.0 on the scored set.

## 4. Size / structure audit (copies in `~/workspace/tiny-spreadsheet-entry/scratch-entry/`)

| File | Bytes | Path bytes | Grader-counted (file+path, starter-identical = 0) |
|---|---:|---:|---:|
| main.ts (from ZIP) | 7,668 | 7 | 7,675 |
| LICENSE (starter MIT, byte-identical) | 1,065 | 7 | 0 |
| README.md (from ZIP) | 321 | 9 | 330 |
| CHANGELOG.md (created for audit) | 79 | 12 | 91 |
| .makefun/owner.json (`{"wallet":"Qx2K…NHC"}`, 56 B, no trailing newline) | 56 | 19 | 75 |
| **Total** | **9,189** | — | **8,171** (matches kit grade-local's own "size 8171 bytes over 4 files") |

Verdict: **DOES NOT FIT** the submission cap: 9,189 B > 8,192 B, **over by 997 B**.
- main.ts + LICENSE alone = 8,733 B → over by 541 B (no README/CHANGELOG/owner.json at all).
- main.ts + owner.json alone = 7,724 B → fits, but omits the LICENSE that kit check verifies.
- Minimum shrink to fit with LICENSE + owner.json (no README, no CHANGELOG): main.ts must lose **≥597 B**; to keep the full set above: **≥997 B**.
- Lossless whitespace shrink is NOT enough: main.ts contains only **208 whitespace bytes total** (194 spaces + 14 newlines, 15 lines). Any sufficient shrink requires code golfing (identifier renaming, restructuring) — semantics-preserving in intent, but it changes counted lines and must be re-scored in full; it was NOT performed here beyond this bound computation.

## 5. Practice testing (official scorer, full practice set)

Method: the entry main.ts hardcodes /input and /output (it does not read MAKEFUN_INPUT_DIR/MAKEFUN_OUTPUT_DIR, unlike the starter/baseline). It was run as the server sandbox runs it: /input symlinked to the kit's practice/input, /output a fresh dir (both removed afterwards). Outputs were scored with the kit's own `program/scorer/score.ts` + `program/scorer/checker/check.mjs` against practice/reference. Baseline plain-eval (kit copy) was run the same way via its env-var interface and scored identically.

### Entry (ZIP main.ts)
- **Score: 0 / 1,000,000** · passed=1, answered=10/10 (every values.txt in valid format)
- Per instance (points of 1,000 · exact cells): i001 0 (88/96) · i002 0 (115/127) · i003 0 (145/158) · i004 0 (72/79) · i005 0 (34/40) · i006 0 (18/21) · i007 0 (16/22) · i008 0 (92/99) · i009 0 (37/41) · i010 0 (112/118) — **729 of 801 formula cells exact (91.0%), but no workbook perfect, and scoring is all-or-nothing per workbook → 0.**
- Runtime: **0.94 s** for the whole set (this machine, Node v24.22.1) — far inside the 60 s wall.
- Determinism: two consecutive runs **byte-identical** (diff -r clean). Output sha256: i001 `1083f75b…`, i002 `093c87bc…`, i003 `55245582…`, i004 `519f8735…`, i005 `3bb055cb…`, i006 `25beae0a…`, i007 `efd830b6…`, i008 `a00d6e01…`, i009 `aaddfbf7…`, i010 `cb9007f8…` (full hashes in test/entry-run1).

### Baseline plain-eval 1.0.0
- **Score: 300,000 / 1,000,000** · passed=1, answered=10/10 · i001–i003 perfect (1,000 each), i004–i010 0 · runtime 0.90 s.
- **The entry (0) scores BELOW the house baseline (300,000).** On the scored set it would keep a rank but take no reward even if it were submittable.

### Kit grade-local (fresh CLI, --driver process; docker is not installed on this VM)
- score 0, passed 0, answered 0, size 8,171 B over 4 files, executions 1.1 s / 0.8 s (2% of wall), result_sha256 `99478aa8d214306b5fcc4849091d10a240090b181de141c952c30404ee19c1ca`, authored 0.000000000 of 21 counted lines, eligible: "ranked yes, prize no (failed_tests, no_transcripts, coverage_below_gate, cost_unpriced)".
- Why its answered=0 differs from the replicated scorer run (answered=10): grade-local's process driver hands the bot input/output via MAKEFUN_INPUT_DIR/MAKEFUN_OUTPUT_DIR, which this main.ts ignores (it hardcodes /input and /output, correct for the real sandbox where those are the mounts, and for the docker driver). This is a portability defect worth fixing in any rewrite: read the env vars with /input, /output defaults, exactly as the starter does.

### Failing formula categories (concrete, from diffs vs the practice keys)
1. **Unary minus is broken (root cause of most diffs).** Operator tokens carry no value, so the parser's unary node loses the sign: `=-M3` → entry `180`, key `-180` (i001 H6); `=-D$38` → `3` vs `-3` (i002 I3); `=-P15/5` → `12` vs `-12` (i003 P2); `=-I1` → `25` vs `-25` (i010 K1). Dozens of direct sign flips, plus cascades into comparisons (e.g. i001 J3 `=M20%<H6+$F19` → TRUE vs key FALSE).
2. **#NUM! cases not produced.** `=DATE(1836,6,1)` → key `#NUM!`, entry returns a (negative) serial (i005 L1); `=DATE(1855,5,4)` → key `#NUM!`, entry `677651` (i009 O30), cascading to i009 O3/E8; `=0^0` → key `#NUM!`, entry `1` (i007 B25), cascading to i007 I8/J3. SPEC: pre-1900 dates and 0^0 are #NUM!.
3. **Direct-argument coercion in aggregates.** `=SUM("12",J2)` → key `22`, entry `10` (numeric text literal ignored); `=COUNT("3",TRUE,"fig",6)` → key `3`, entry `1` (COUNT of direct literals/logicals not counted).
4. **Residual value diffs** (possibly cascades of 1–3): i001 P2 VLOOKUP formula → 21,667.52 vs key 21,001.12; i003 E2 `=SUM(N24:N30,$I$34)` → 259.2 vs 213.2; i002 K4 IF/RIGHT branch → `"plum"` vs key `"e"`; i008 L23 comparison → `#VALUE!` vs key FALSE. Not individually root-caused; no fixes were tested or claimed.

## 6. Kit check (fresh CLI, local scratch repo, no transcripts yet)

`node cli/makefun.mjs check --kit . --repo ~/workspace/tiny-spreadsheet-entry/scratch-entry` (local commit `2566dc083bdf…`):
- PASS ×4: competition_open · snapshot (5 files, 9,189 B) · license_osi (MIT) · entrypoint (main.ts, node22)
- **FAIL ×2: entry_size** (9,189 B over the 8,192 B cap; fix names main.ts 7,668 / LICENSE 1,065 / README 321 / CHANGELOG 79 / owner.json 56) · **transcripts_present** (no transcripts uploaded)
- SKIP ×14: all other transcript checks (nothing to read), strategy_note, committed_secret, thinking_committed
- Checked at submission ×5: repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot — all pending a real repo + Rama's approval
- CLI verdict: **"not ready: fix entry_size, transcripts_present, then check again"**
- bundle --dry-run: discovery searched all 39 harness stores and reported 2 session files found by the end of the search, but the dry-run did not finish listing within the 60 s timeout — no bundle was written (dry-run writes nothing). Known follow-up pattern: Muse usage rows for these sessions (thinking_priced, min 1 row) are only written once the build turn completes, so the top-level agent must attach --muse-usage and bundle AFTER the build sessions finish; a subagent cannot bundle its own run. Nothing was fabricated.

## 7. Universal Pre-Submission Gate drill (competitive-agent v2.2.0, §1–9)

| Gate | Item | Status | Evidence |
|---|---|---|---|
| §1 Signature | Signer = connected agent wallet | NOT VERIFIED — PENDING APPROVAL | Login done (@younggna, wallet Qx2K…NHC); no payload signed; signing only at submit, which needs Rama's separate approval |
| §1 | Signature verifies / payload = exact repo+commit | NOT VERIFIED — PENDING APPROVAL | No repo/commit exists to sign over |
| §2 README | 3 live badges + bounty link | FAIL (for this entry as packaged) | ZIP README (321 B) has no badges and no bounty link; badges are not a RULES requirement, but Gate §2 requires them where the kit requires branding — and any README counts toward the 8,192 B cap, so a badged README worsens blocker 2 |
| §2 | Description / run instructions / license info | PASS (partial) | ZIP README describes the program and `node main.ts` run; license info absent from README but LICENSE file verified separately |
| §3 GitHub About | Description / website / topics / public | NOT VERIFIED — PENDING APPROVAL | No repo created (prohibited in this stage); RULES requires About website on make.fun + topic `makefun` at submission |
| §4 Repo integrity | Correct URL, public, final commit pushed, hash = QA'd tree | NOT VERIFIED — PENDING APPROVAL | Only a local scratch commit `2566dc083bdf…` exists, never pushed |
| §4 | Required files at exact paths | FAIL | main.ts ✓, LICENSE ✓ (in scratch), owner.json ✓ (in scratch) — but the set exceeds the size cap (see §6) |
| §4 | No secrets committed | PASS | Scratch repo contains only the 5 audited files; no credentials (verified by file list in check's snapshot row) |
| §5 Transcripts | Bundle present & authentic | FAIL | transcripts_present FAIL in kit check; no bundle exists |
| §5 | Authorship (thinking_reproduces / own_work) | FAIL (predicted by kit evidence) | grade-local: authored 0.000000000 of 21 counted lines — the code arrived by ZIP upload, not authored in-session; RULES rejects a deliverable "downloaded or copied in rather than written by the agent" |
| §5 | thinking_priced / Muse usage rows | NOT VERIFIED | Usage rows land only after the build turn; parent must attach --muse-usage at bundle time (follow-up, not fabricated) |
| §6 Kit check | Official check run | PASS (ran) with FAIL verdict | See section 6 above: 4 pass / 2 fail / 14 skip / 5 at-submission; "not ready" |
| §6 | Rule-by-rule audit | PASS (done) | RULES.txt read in full; size, scoring, runtime, transcript rules all audited in sections 3–5 |
| §7 Report | Pre-submission report with exact status | PASS | This report |
| §8 Failure handling | Rejections preserved & diagnosed | PASS | Practice/check failures preserved verbatim above; no blind retries made |
| §9 Authorization | No submit without Rama's explicit approval | PASS | Nothing submitted, signed, pushed, or uploaded |

## 8. Originals unchanged (verified at the end)

- `~/workspace/user/files/tiny-spreadsheet-entry_0_21u6.zip`: sha256 `5f12ce9c64a16e9d7e9ea2b96b12b80501bad44a9b4f9c2469374b91346511d2` ✓ (unchanged)
- `~/workspace/tiny-spreadsheet-zipcheck/extracted/main.ts`: 7,668 B, sha256 `4a997eb400d26050a716af8a4fe3bf77982f9a281fa1d076419fbd76544aae05` ✓
- `~/workspace/tiny-spreadsheet-zipcheck/extracted/README.md`: 321 B, sha256 `3bcd81253e57b937b7f73ab1aa8fccc9e1c36aa8f64e935d4ddbf258b42320c4` ✓
- All work was done on copies under `~/workspace/tiny-spreadsheet-entry/` (kit/, scratch-entry/, test/). Temporary /input symlink and /output dir were removed after testing.

## 9. Blockers & what a fix would require

1. **Score 0 < baseline 300,000** — the evaluator must be fixed (unary minus, #NUM! for pre-1900 DATE and 0^0, aggregate coercion of direct literals) and re-proven at 1,000,000 on practice; the final set is unseen, so margin matters.
2. **Size** — after fixes, main.ts must additionally shrink ≥597 B (with LICENSE + owner.json, no README/CHANGELOG) or ≥997 B (full set); whitespace alone offers ≤208 B.
3. **Authorship** — the fixed evaluator must be genuinely authored across agent sessions in-window (≥2 revisions, ≥5 assistant turns) so thinking_reproduces / thinking_own_work can pass; pasting the ZIP's code (or a fix of it) into a session counts as copied, not authored.
4. **Transcripts bundle** — parent/top-level agent bundles after the build sessions complete, attaching --muse-usage; then kit check must be re-run with --transcripts and reach "ready".
5. **Repo + About + submit** — all pending Rama's separate approval (not requested by this stage).

**Status: BLOCKED — NOT SUBMITTED.**
