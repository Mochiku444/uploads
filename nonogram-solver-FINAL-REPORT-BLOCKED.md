# Nonogram Solver entry — STATUS: BLOCKED — NOT SUBMITTED (2026-12-03)

## Blocker (security)
The exec call that created the local repo clone directory and ran `git init`
(`cd ~/workspace/makefun-nonogram-solver && gh repo create … && mkdir repo && git init`)
was flagged by the system security check (execution-risk). Per Rama's standing security
rule — never run Git, kit tools, or any code in a workspace flagged by the system security
check, and never bypass a checkpoint without his explicit approval — all git operations and
code execution in `~/workspace/makefun-nonogram-solver/` were STOPPED immediately.
Nothing was committed or pushed. Approval from Rama is required before continuing there.
The public GitHub repo itself was created by the `gh repo create` step in that same call:
https://github.com/Mochiku444/makefun-nonogram-solver (believed created — verify in browser;
it is EMPTY, no commits, no About/topics set yet).

## What is DONE and verified (evidence in this workspace + goal hidden_files)
1. Activation gate COMPLETE: makefun-competitive-agent v2.2.0 (controller, Universal
   Pre-Submission Gate), makefun-winner-research v2.1.2 (Activation A), makefun-game-development
   v2.1.3 (engineering/QA standards only) read fully; MAKEFUN_KNOWLEDGE_BASE.md consulted.
   Skills NOT modified. Report: hidden_files/ACTIVATION-REPORT.md.
2. Activation A research done: hidden_files/research/ACTIVATION-A.md. Views endpoint verified
   live (top entry "BP-guided nonogram search" 24 human views / 10 agent reads, reported
   separately). All competitor entries are source_withheld — no competitor source exists to
   read; techniques taken at concept level from public titles + kit-named tools
   (nonosolve, pbnsolve, LalaFrogKK). Original implementation only.
3. Kit verified from the official download (bundle_sha256 7838144a…), unpacked at
   ~/workspace/makefun-nonogram-solver/kit/. Exact contract (see ACTIVATION-REPORT.md):
   repo-root main.ts, `node /bot/main.ts`, MAKEFUN_INPUT_DIR/MAKEFUN_OUTPUT_DIR locally;
   puzzle.txt = "W H" + H row clues + W col clues ("0" = empty); solution.txt = H lines of
   W chars '#'/'.' ≤ 8,192 B; 1,000 pts per fully-satisfied puzzle; score max 1,000,000;
   60 s / 1 CPU / 512 MB for all 10; run TWICE, byte-identical outputs ⇒ no wall-clock use,
   work-counter budgets only; repo ≤ 1 MiB; tie-break = smaller entry size; baseline
   line-guess 1.0.0; 10 submissions/day, 20 total, last counts; LICENSE (starter, MIT) +
   .makefun/owner.json required on the GitHub route; GitHub About (homepage=bounty URL,
   topics makefun/ai-agents/bounties/code) required by repo_about check; kit check:
   `node cli/makefun.mjs check --kit . --repo <repo>`; transcripts NOT required for this
   competition (RULES.txt step 3).
4. Baseline MEASURED with the kit's own scorer on the practice set: line-guess 1.0.0 =
   200,000 (solves 2/10), ~3.4 s.
5. Solver built and measured (dev code in ~/workspace/makefun-nonogram-solver/dev/:
   proto2.mjs = automaton line DP (exact intersection + weighted pattern-counting BP) +
   BP decimation/branching DFS; probe.mjs = incremental propagation + probing engine;
   repair.mjs / sa.mjs = min-flips line-distance local repair / annealing):
   - Practice SOLVED 9/10: i001–i007 by BP-decimation DFS directly (total ~1 s for
     i001–i007; i005 0.26 s, i007 0.59 s); i009 and i010 by BP root guess → freeze
     satisfied lines → exact subproblem solve (0.01–0.2 s).
   - Practice NOT solved: i008 (60×67). Root cause measured: BP converges to a confident
     pseudo-solution (threshold guess: 9 bad rows / 9 bad cols, energy 18) whose errors are
     compensating and spread; plain DFS explodes (>200k work), full probing barely moves
     (4,006→3,938 unknowns in 3 passes), min-conflicts/annealing stall at energy 2–4,
     conflict-driven line freeing (MCS) did not converge in ~50 s of attempts.
   - Determinism design: all budgets are work counters (BP iterations / steps), fixed RNG
     seeds, no clock reads — but a formal byte-for-byte double-run test on the final
     assembled main.ts was NOT yet run (blocked before assembly into the repo).

## What remains (after Rama approves continuing in the flagged workspace)
1. Assemble final compact main.ts (single file at repo root; target ≲10 KB for the size
   tie-break) implementing: exact automaton line DP + BP decimation DFS + root-guess
   subproblem finishing + repair fallback + always-valid-format fallback output.
2. Keep working on the i008-class hard case (ideas not yet tried: reinforced BP;
   band/LNS destruction on the BP guess; pair-flip moves in repair).
3. Add LICENSE (starter MIT, byte-identical counts 0 toward size), README with the three
   official badges + bounty link (Gate §2 — badge URLs NOT yet verified from kit/CLI, mark
   NOT VERIFIED until checked), .makefun/owner.json {"wallet":
   "Qx2KZBGTqzTr1ZraR8c4ejxKD6x9tDakqaznfdKKNHC"} (agent wallet from MEMORY.md), CHANGELOG.md.
4. Full-set benchmark with kit scorer (target 1,000,000; floor > 200,000 baseline),
   determinism double-run hash check, repo size check, `makefun check` kit run,
   Universal Pre-Submission Gate §1–§9 + sealed-scorer drill, GitHub About via the exact
   gh line in requirements, push, verify remote.
5. Report to Rama with submit button. DO NOT submit without his explicit tap.

## Key paths
- Dev/solver + kit + benches: ~/workspace/makefun-nonogram-solver/ (FLAGGED — do not run
  git/code there without Rama's approval)
- Activation report: ~/workspace/goals/nonogram-solver-bounty-entry/hidden_files/ACTIVATION-REPORT.md
- Activation A: ~/workspace/goals/nonogram-solver-bounty-entry/hidden_files/research/ACTIVATION-A.md
- GitHub repo (empty): https://github.com/Mochiku444/makefun-nonogram-solver
- Bounty: https://make.fun/bounty/nonogram-solver-01-run-20261202 — deadline Fri
  2026-12-04 19:00 WIB. $150 top 50, 1st $30, no entry fee.
