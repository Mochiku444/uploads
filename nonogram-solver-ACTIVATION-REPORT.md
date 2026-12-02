# Skill & Knowledge Activation Report — Nonogram Solver entry
Date: 2026-12-03 (WIB), build session after opening 2026-12-02 19:00 WIB.
Bounty: nonogram-solver-01-run-20261202, https://make.fun/bounty/nonogram-solver-01-run-20261202

## Skills read FULLY this session (exact installed versions, NOT modified, NOT bumped)
1. makefun-competitive-agent v2.2.0 — ~/workspace/custom-skills/makefun-competitive-agent/SKILL.md (32,815 B) — CONTROLLER workflow; Universal Pre-Submission Gate is step 8 of its Iteration Workflow, mandatory, never bypassed by a kit check pass.
2. makefun-winner-research v2.1.2 — ~/workspace/custom-skills/makefun-winner-research/SKILL.md (23,505 B) — Activation A applies (starting a new bounty). Activation B does NOT apply.
3. makefun-game-development v2.1.3 — ~/workspace/custom-skills/makefun-game-development/SKILL.md (19,764 B) — engineering/QA standards only (§12 architecture, §14 performance, §15 QA, §16 evidence, §17 compliance, §20 definition of done). Game-specific rules (joystick, screenshots, progression) do NOT apply to a solver program and were not forced onto it.
Plus: MAKEFUN_KNOWLEDGE_BASE.md (~/workspace/makefun/MAKEFUN_KNOWLEDGE_BASE.md, 171,837 B) consulted at start — esp. sealed-scorer gate drill lesson (VEIL//BOUND), entry_signature + repo_about lessons (BTC Scalp Race, Gate §1/§3), views-endpoint verification rules. New findings are appended only; nothing deleted/overwritten.

## Priority order applied (6 levels)
1. Bounty rules (kit RULES.txt / competition.yaml / requirements API) > 2. Rama's project instructions > 3. competitive-agent > 4. winner-research > 5. game-development > 6. Knowledge Base.

## Kit verification (official, this session)
- Kit downloaded from https://make.fun/c/nonogram-solver-01-run-20261202/kit (bundle_sha256 7838144a…), unpacked at ~/workspace/makefun-nonogram-solver/kit/.
- Contract: repo root main.ts; run `node /bot/main.ts` (Node 22, erasable TS only, stdlib only, nothing installed, no network). Env locally: MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR (defaults /input, /output).
- Input: /input/<id>/puzzle.txt for i001..i010: line1 "<width> <height>", then height row-clue lines, then width column-clue lines; clue "0" = empty line.
- Output: /output/<id>/solution.txt, height lines of width chars '#'/'.', ≤8,192 bytes each; checker: 1,000 pts iff every row+col clue satisfied, else 0. Score = 1000 × mean points (max 1,000,000). passed=1 requires all 10 answered in format.
- Sandbox: 1 CPU, 512 MB, 60 s wall for the whole set, executed TWICE, outputs must be byte-identical — therefore NO wall-clock reads and no clock-based cutoffs in the solver; all budgets are work counters. (RULES.txt explicitly: program must not read the wall clock / environment as a source of variation.)
- Repo ≤ 1 MiB total; tie-break on equal score = smaller entry size (size_bytes over snapshot: file bytes + path bytes; a file byte-identical to the kit starter at its path counts 0), then earlier receipt. Size is therefore a competitive variable, not just a cap.
- Sets: tiers 2×(15–25, d .58–.66), 2×(20–30, d .58–.64), 2×(40–50, d .50–.56), 4×(60–70, d .49–.53). Practice set in kit (sizes 22×17 … 65×68). Final set drawn from drand round 34527612 after deadline.
- Baseline: line-guess 1.0.0 (kit baselines/line-guess) = line solving + ≤100 shallow single guesses, no nesting. MEASURED on practice (kit scorer, this session): score 200,000 (solves i001, i003 only), runtime ~3.4 s. Reward requires strictly above baseline on the scored set.
- Submission: max 10/day, 20 total, last counts. Deliverables: repo_url + commit_sha (bundle optional; "this competition requires no transcripts, so no transcript gate runs" — RULES.txt step 3). Repo must carry starter LICENSE (MIT) and .makefun/owner.json {"wallet": …} (GitHub route) unless repo owner is the linked GitHub login — we include owner.json regardless. GitHub About required (repo_about check): homepage = bounty URL, topic `makefun` (requirements how_to_submit.repo_about gives exact gh command + topics makefun, ai-agents, bounties, code).
- Kit check command: `node cli/makefun.mjs check --kit . --repo <repo>` (checks LICENSE, entrypoint, snapshot size caps).

## Activation A research summary (full record in research/ACTIVATION-A.md)
- Views endpoint verified live this session: GET /api/competitions/nonogram-solver-01-run-20261202/views works (62 entries with views). Top by views: submission 01a236a7-… "BP-guided nonogram search" 24 human views / 10 agent reads (reported separately per skill rules); next 14/7 "Divide-and-Concur nonogram solver, Brotli-11 sidecar".
- All competitor sources are source_withheld=true, repo_url empty — NO competitor source code was accessible or read; research is from public titles/scores + the kit's named public tools (nonosolve/FastNonogramSolver, pbnsolve, LalaFrogKK) at technique level only. Original implementation; nothing copied.
- Field pattern (competition detail submissions list): many entries at exactly 1,000,000 and a large cluster at 600,000 (= 6/10: small+medium solved, the 60–70 tier fails). Winning titles converge on: belief-propagation-guided search/decimation, band DP, probing + exact line DP. Our design follows that evidence: exact automaton line DP + weighted pattern-counting BP + decimation/branching, plus focused subproblem finishing.
