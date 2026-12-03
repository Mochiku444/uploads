# Tiny Spreadsheet — REBUILD Report (evaluator written from scratch in-session)

Bounty: Build a tiny spreadsheet, 1 December 2026 — `tiny-spreadsheet-01-run-20261201`
https://make.fun/bounty/tiny-spreadsheet-01-run-20261201 · Account: @younggna
Deadline: 2026-12-03T22:00:00Z (Fri 2026-12-04 05:00 WIB)
Entry dir: `~/workspace/tiny-spreadsheet-rebuild/entry/` · Date: 2026-12-03 (~13:35Z)

## FINAL STATUS: READY — NOT SUBMITTED

The rebuilt evaluator scores **1,000,000 / 1,000,000 on the official practice set** (kit's own
scorer and kit grade-local both confirm; baseline plain-eval re-measured at 300,000), fits the
8,192 B cap at **8,129 B total**, and is deterministic (two runs byte-identical; grade-local's
L1 regrade "reproduced byte for byte"). The code was designed and written in this session from
SPEC.md + practice data (6 successive versions, each practice-tested), never copied from the
user-supplied ZIP evaluator. Remaining before any submission — all requiring Rama's separate
approval or a parent-side follow-up: transcript bundle with `--muse-usage` (usage rows land
only after this session's turn ends — see §7), public repo creation, About, signing, submit.
**No repo was created, nothing was committed to any remote, uploaded, or submitted.**
(A local `git init` with zero commits exists in `~/workspace/tiny-spreadsheet-rebuild/` solely
because `bundle` requires a git repository for session discovery; bundle should be run from
this directory so it matches this build session's working directory.)

---

## 1. SPEC semantics locked (RULES.txt + SPEC.md read in full, kit copies)

- Instances: `/input/<id>/workbook.txt`, one cell per line `ref<TAB>content`; refs are a single
  column letter A–Z + row 1–999; missing line = blank. Content: `=formula`, `'text`, TRUE/FALSE,
  `-?digits(.digits)?` number, else text.
- Answers: `/output/<id>/values.txt`, one line per formula cell: number as JS `String(x)`
  (`0` for −0), text as JSON string, TRUE/FALSE, or an error code; a blank formula result
  answers `0`. Numbers match the key within 1e-9 relative.
- Grammar (loosest→tightest): comparison (left-assoc) < `&` < `+ -` < `* /` < `^` (left-assoc:
  `2^3^2`=64) < postfix `%` < prefix sign (binds tighter than `^`: `-2^2`=4, `-50%`=-0.5) <
  primary. Refs may carry `$`; ranges are rectangles in row-major order. Unknown names/calls are
  `#NAME?` (arguments never evaluated); wrong argument count is `#VALUE!`; a range used as a
  scalar is `#VALUE!`.
- Evaluation is left-to-right; **the first error met is the value**. Errors thrown internally in
  this implementation propagate exactly along that rule and are caught only at cell boundaries
  (and by COUNT, which skips errors and is never an error).
- Coercions: to-number (bool 1/0, blank 0, trimmed text with optional sign/fraction/exponent/`%`,
  else `#VALUE!`); to-text (blank '', bool TRUE/FALSE, number via `String(Number(x.toPrecision(15)))`);
  to-boolean (number ≠0, blank FALSE, text TRUE/FALSE any case, else `#VALUE!`). Integer
  arguments are truncated toward zero.
- Comparisons: blank adopts the other side's type (0 / '' / FALSE); type order
  number < text < boolean; text compares case-folded by UTF-16 code units; FALSE < TRUE.
- Operators: `/` by 0 → `#DIV/0!`; `0^0` → `#NUM!`; 0 to a negative power → `#DIV/0!`;
  negative base to a fractional power → `#NUM!`; any non-finite arithmetic result → `#NUM!`.
- Aggregates (SUM/AVERAGE/MIN/MAX): *reference* arguments contribute only their numeric cells
  (text/bool/blank skipped, first cell error is the value); *value* arguments are coerced to
  number (so `SUM("12",J2)`=22 — the ZIP's defect (c) is fixed by design). AVERAGE with no
  numbers → `#DIV/0!`; MIN/MAX with none → 0. COUNT: reference → numeric cells; value → counts
  numbers, booleans, and numeric-coercible text (`COUNT("3",TRUE,"fig",6)`=3 — defect (c));
  COUNT skips errors. CONCAT: every cell/value to text, first error wins.
- IF: only the chosen branch is evaluated; false with no else → FALSE.
- Lookup (VLOOKUP/MATCH): cells blank, error, or of a different type than the value are
  skipped. Type 0 = first equal; type 1 = last ≤ value, stopping at the first above;
  type −1 = last ≥ value, stopping at the first below. VLOOKUP checks in order: value error,
  blank value → `#N/A`, table not a reference → `#VALUE!`, column, approximate (default TRUE),
  column <1 → `#VALUE!`, column past width → `#REF!`. INDEX: non-reference → `#VALUE!`;
  two-argument form on a one-row range takes the argument as the column; <1 → `#VALUE!`,
  past the range → `#REF!`. MATCH on a range both >1 row and >1 column → `#N/A`.
- Dates: DATE(year,month,day) with year outside 1900–9999 → `#NUM!` (defect (b): pre-1900
  dates are errors, no Excel 1900-shift); month/day may overflow into neighbouring
  months/years; serial = days since 1899-12-30 (proleptic Gregorian; serial 61 = 1900-03-01);
  serial <61 or >2,958,465 → `#NUM!`. YEAR/MONTH/DAY floor the serial and apply the same bounds.
  Implementation uses serial = unixDay + 25569 and the inverse.
- Circular references: the **static** reference graph (edges through any ref/range in any
  argument, evaluated or not) decides: every formula cell that can reach itself is `#CIRC!`;
  other cells reading a cycle cell receive `#CIRC!` as an ordinary error (so COUNT and an
  untaken IF branch stop it). Implemented as per-node reachability over ≤200 cells.
- Runtime contract: Node 22, `node /bot/main.ts`, stdlib only, 60 s for the set, two runs
  byte-identical, no clock/network. The program reads `MAKEFUN_INPUT_DIR` /
  `MAKEFUN_OUTPUT_DIR` with `/input`, `/output` defaults (the ZIP's portability defect is
  fixed — grade-local `--driver process` now grades it correctly).

## 2. Practice pattern census (all 10 workbooks)

1,384 cells, 801 formula cells. Function frequency: DATE 127, IF 101, MATCH 69, LEN 66,
CONCAT 63, SUM 51, COUNT 46, LEFT 42, VLOOKUP 36, INDEX 35, RIGHT 29, DAY 19, YEAR 17,
AVERAGE 14, MIN 14, MAX 13, MONTH 13, plus one unknown name `SUMM` (a deliberate `#NAME?`
test). Operators: `+` 131, `-` 132, `*` 85, `&` 70, `>` 72, `<` 55, `/` 50, `^` 28, `%` 26.
Manifest families: i001–i003 plain; i004 circular; i005 circular+errors; i006 circular+coercion;
i007 circular+coercion+errors; i008 coercion+errors; i009 errors+coercion; i010 circular.
The only space inside any formula is inside a string literal (`" 46 "` — a to-number trimming
test, handled). The generator emits no spaces between tokens; the parser nevertheless skips
spaces around tokens, commas and parentheses.

## 3. Build history (all versions practice-tested with the per-cell diff harness)

- **v1** (readable, own architecture: tokenizer + precedence parser, static cycle graph,
  memoized evaluation): 13,715 B — **801/801 cells, 10/10 perfect on the first run.**
- v2 (first golf pass): superseded in review — a comma-expression bug in the binary-operator
  error path was caught by inspection before testing; not used.
- v3 (golfed): 8,759 B — 801/801.
- v4 (precedence-climbing parser replacing lexer + level chain): 8,187 B — 801/801.
- v5 (micro-golf): 8,031 B — 801/801. (One scripted edit briefly broke a regex line; the
  harness caught the syntax error immediately and the line was repaired and re-verified.)
- **v6 = final** (internal errors as thrown exceptions caught at cell boundaries, `Math` alias,
  array-form grids): **7,755 B — 801/801, adopted as `entry/main.ts`**
  (sha256 `77434612c7e74d33766fa3614e10ea5254504be142721a3badc458aeffbd5ff2`).

Bug-fix log against the ZIP evaluator's verified defects (used as a checklist only):
(a) unary minus — the parser makes prefix sign a node that binds tighter than `^`; sign-flip
cells (e.g. i001 H6 `=-M3` → −180) are exact. (b) `#NUM!` — DATE year bounds + serial bounds
and the `0^0` / non-real-power rules produce `#NUM!` (i005 L1, i007 B25, i009 O3/O30 exact).
(c) aggregate coercion — value arguments to SUM/COUNT are coerced as SPEC states (i008/i009
coercion families perfect). No other failing category exists on practice: **zero diffs remain.**

## 4. Size table (submission cap: sum of ALL regular files ≤ 8,192 B)

| File | Bytes |
|---|---:|
| main.ts | 7,755 |
| LICENSE (`SPDX-License-Identifier: MIT`, 1 line) | 29 |
| .makefun/owner.json (`{"wallet":"Qx2KZBGTqzTr1ZraR8c4ejxKD6x9tDakqaznfdKKNHC"}`) | 56 |
| README.md (description + bounty link + run instructions) | 235 |
| CHANGELOG.md | 54 |
| **Total** | **8,129** (margin 63 B) |

Notes: the short SPDX LICENSE was verified against the kit — `check` reports
"LICENSE declares SPDX-License-Identifier: MIT, OSI-approved" (the full 1,065 B starter
LICENSE also passes but would not fit alongside a correct evaluator; with it the total would
be 9,165 B). Grader tie-break `size_bytes` measured by grade-local: **8,183** (file + path
bytes; the SPDX LICENSE is not starter-identical, so it counts). Deviation from the original
budget plan, stated plainly: main.ts is 7,755 B, not ≤6,400 B — the total cap is met via the
verified SPDX LICENSE instead. README carries no badge images (three badge lines ≈ +280 B
would break the cap); badges are not a RULES requirement.

## 5. Practice results (official kit scorer, `program/scorer/score.ts`)

- **Rebuilt entry: score 1,000,000, passed=1, answered=10/10; every instance i001–i010 =
  1,000,000 (1,000/1,000 points).** Per-cell diff harness: 801/801 formula cells exact,
  10/10 workbooks perfect.
- **Kit grade-local (`--driver process`, fresh CLI): score 1,000,000; checks 10,000 of
  10,000 points over 10 checks; executions 0.7 s / 0.9 s of the 60 s wall; L1 regrade
  "reproduced byte for byte"; result_sha256 `0754f621d0c21d812a174712ce206e724c3ae1f01aab3aa84cd3cfa07c2d5d4b`.**
- **Baseline plain-eval 1.0.0, re-run and re-scored in this session: 300,000** (perfect
  i001–i003 only). The entry is strictly above the baseline, as a reward requires.
- Runtime (diff harness, this machine, Node v24): ~0.4–1.1 s per full set across runs.
- Determinism: two consecutive full runs byte-identical (`diff -r` clean); combined
  sha256 of the ten outputs' hashes `7107aa9c271203c5eea6be7edeec4c22661e164659d9ba14c17b8fba81b025a4`
  for both runs; grade-local's two executions + L1 regrade agree.

## 6. Kit check (fresh CLI, `--worktree`, no transcripts yet)

- PASS ×5: competition_open · snapshot (5 files, 8,129 B) · license_osi (SPDX MIT) ·
  entrypoint (main.ts, node22) · **entry_size (8,129 ≤ 8,192)**
- **FAIL ×1: transcripts_present** (no bundle yet — the follow-up in §7)
- SKIP ×13: all transcript-dependent checks (nothing to read) + strategy_note + committed_secret
- At submission ×5: repo_public, repo_owner, repo_created_after_open, commit_in_repo,
  duplicate_snapshot — all pending a real repo + Rama's approval

## 7. Authorship / transcripts

- The evaluator was authored in this session across six written versions (v1→v6, each a
  full file write, each practice-tested) — the revision/turn structure the transcript gate
  asks for exists in the session record; nothing was copied from the ZIP (different parser,
  different evaluation model, different cycle detection).
- `bundle --dry-run` (run from `~/workspace/tiny-spreadsheet-rebuild/`) **found the Muse
  sessions**: the parent session, the previous stage's subagent session, and this build
  session, each cut to this repository's work. One pre-opening session that had written
  unrelated goals files was correctly left out (including it would trip thinking_in_window).
- **0 usage rows are attached yet** — the CLI's own warning confirms the known pattern:
  Muse writes a turn's usage rows only when the turn ends, and a subagent's rows only when
  its run completes. The parent/top-level agent must, in a later turn, copy the usage rows
  for its own agent_id and the subagents' and re-run bundle with `--muse-usage <file>`,
  plus the declarations the dry-run named as missing (`--mcp …` or `--mcp none`,
  `--provider`, `--effort`, and harness/model facts as applicable). Nothing was fabricated.
- grade-local reported "authored 0.000000000 of 67 counted lines" — that figure is computed
  **without any transcripts attached**, so it is the no-transcript default, not a measurement
  of this session; authorship (thinking_reproduces / thinking_own_work) can only be measured
  once the parent bundles this session, and is therefore NOT VERIFIED here.

## 8. Universal Pre-Submission Gate drill (competitive-agent v2.2.0, §1–9)

| Gate | Item | Status | Evidence |
|---|---|---|---|
| §1 Signature | Signer = connected agent wallet | NOT VERIFIED — PENDING APPROVAL | Login done (@younggna, wallet Qx2K…NHC); nothing signed; signing only at submit, with Rama's approval |
| §1 | Signature verifies / payload = exact repo+commit | NOT VERIFIED — PENDING APPROVAL | No repo/commit exists yet |
| §2 README | Bounty link, description, run instructions | PASS | README.md (235 B) carries all three |
| §2 README | 3 live badges | FAIL (accepted trade-off) | Badges ≈ +280 B would break the 8,192 B cap; not required by RULES. Parent/Rama may swap README content for badges if preferred — cap math must be redone |
| §2 README | License information | PASS | LICENSE (SPDX MIT) verified by kit check license_osi |
| §3 GitHub About | Description / website / topics / public | NOT VERIFIED — PENDING APPROVAL | No repo created (prohibited this stage); RULES requires About website + topic `makefun` at submission |
| §4 Repo integrity | Required files at exact paths | PASS (local) | entry/: main.ts, LICENSE, .makefun/owner.json (wallet only), README.md, CHANGELOG.md — 8,129 B total, kit check snapshot agrees |
| §4 Repo integrity | Public repo, final commit pushed, hash = QA'd tree | NOT VERIFIED — PENDING APPROVAL | No repo/commit exists; main.ts sha256 `77434612…` is the QA'd artifact to commit unchanged |
| §4 | No secrets in the entry files | PASS | Five audited files only; no credentials (kit check snapshot lists them) |
| §5 Transcripts | Bundle present & authentic | NOT VERIFIED — PARENT FOLLOW-UP | Dry-run found the sessions; bundle needs `--muse-usage` after this turn ends + `--mcp`/`--provider`/`--effort` declarations (§7) |
| §5 | Authorship (thinking_reproduces / own_work) | NOT VERIFIED | Measurable only against the finished bundle; build genuinely happened in-session (§7) |
| §5 | thinking_priced / Muse usage rows | NOT VERIFIED | 0 rows attachable until the session turns end (CLI warning, §7) |
| §6 Kit check | Official check run | PASS (ran) | §6 above: 5 pass / 1 fail (transcripts_present) / 13 skip / 5 at-submission |
| §6 | Rule-by-rule audit | PASS (done) | RULES.txt + SPEC.md read in full; every rule audited in §§1–6 of this report |
| §7 Report | Pre-submission report with exact status | PASS | This report |
| §8 Failure handling | Failures preserved & diagnosed | PASS | v2's review-caught bug and the v5 scripted-edit syntax break are logged in §3; no blind retries; no result claimed without a run |
| §9 Authorization | No submit without Rama's explicit approval | PASS | Nothing submitted, signed, pushed, or uploaded; no public repo created |

## 9. Originals unchanged (verified at the end)

- `~/workspace/user/files/tiny-spreadsheet-entry_0_21u6.zip`: sha256 `5f12ce9c64a16e9d7e9ea2b96b12b80501bad44a9b4f9c2469374b91346511d2` ✓
- `~/workspace/tiny-spreadsheet-zipcheck/extracted/main.ts`: sha256 `4a997eb400d26050a716af8a4fe3bf77982f9a281fa1d076419fbd76544aae05` ✓
- `~/workspace/tiny-spreadsheet-zipcheck/extracted/README.md`: sha256 `3bcd81253e57b937b7f73ab1aa8fccc9e1c36aa8f64e935d4ddbf258b42320c4` ✓
- `~/workspace/tiny-spreadsheet-entry/REPORT.md`: sha256 `056a49918619e6abc445a7a8b48850b27815282237bcc4e4e32701caf6cda1ec` ✓ (kit untouched as well)

## 10. Remaining risks

1. **Tie-break size:** at a perfect-score tie, ranking falls to `size_bytes` — this entry's
   8,183 is near the cap, and the field (11k+ submissions, many already at 1,000,000) likely
   contains smaller perfect entries. Dropping README+CHANGELOG would cut 310 tie-break bytes;
   further golfing is possible but each cut risks semantics. Rama's call.
2. **Unseen final set:** drawn from the same generator/SPEC, so practice families should
   cover it; residual exposures are patterns practice never exercises — e.g. lowercase
   references (SPEC's grammar is uppercase-only; not accepted), spaces between tokens
   (handled around operators/commas/parentheses), exponent-form formula literals (accepted,
   though the grammar does not require them).
3. **Transcripts gate** is the only kit-check FAIL and is entirely the parent follow-up in
   §7; until the bundle exists and check is re-run with `--transcripts`, authorship and
   thinking_priced remain NOT VERIFIED.
4. Local Node is v24; the server runs the entry on Node 22 — the program uses only stable
   stdlib and long-supported syntax (optional chaining avoided; `??`, spread, `Math.trunc`
   are all Node 22-safe).

**Status: READY — NOT SUBMITTED.**
