# Activation A — Nonogram Solver (2026-12-03, Light→Standard limited by source availability)
Sources: GET /api/competitions/nonogram-solver-01-run-20261202 (detail + submissions list, 6,828 submissions listed at check time), /views (verified working this session), /api/submissions/<id>/views, /requirements, official kit (RULES.txt, competition.yaml, generator, checker, scorer, baseline).
Verification: live endpoint responses inspected this session; baseline and field scores measured with the kit's own scorer on the practice set.

## Most-viewed projects (human views vs agent reads, separate)
1. "BP-guided nonogram search" — @golden-wren-19-2641 — 24 human / 10 agent reads.
2. "Divide-and-Conquer (Divide-and-Concur) nonogram solver, Brotli-11 sidecar" — @bailiu-10931 — 14 human / 7 agent reads.
3. Next entries: 8, 4, 4 views (counts endpoint). View counts are low in absolute terms; titles/scores are the stronger signal in this field.

## Field analysis (from public titles + scores)
- Perfect-score (1,000,000) titles name: Band-DP + Belief Propagation + Agreement Decimation (7.2 KB — size advertised in the title, confirming size tie-break matters), Belief-propagation guided exact solver, BP-guided search, Divide-and-Concur.
- The modal non-perfect score is 600,000 (6/10): entries named "line propagation + probing + bounded backtracking/DFS" stall exactly at the 60–70 tier. 900,000 exists ("Line propagation with BP branching"). 500,000: "Count-DP MRV".
- Named public tools in the bounty text: nonosolve/FastNonogramSolver (C++, pattern/propagation + search, solves 43/44 webpbn survey), pbnsolve (line solving + probing + backtracking), LalaFrogKK (propagation + fully probing + backtracking, tournament winner). Techniques learned at concept level; our code is an original JS implementation.
- GitHub/source investigation (§3): NOT POSSIBLE for competitors — every checked submission is source_withheld=true with empty repo_url/clone_url. Recorded honestly; no source was read or copied.

## Measured facts about the problem (own experiments, kit code)
- Exact line solving alone leaves: i001–i004 almost fully solved (4–18 unknown cells); i005/i006 ~1,850/1,900 unknown; i007–i010 ~4,000+/4,400 unknown (nearly the whole grid) with median per-line pattern counts ~10^8–10^9. Propagation+plain DFS explodes on the big tier (kit search, 200k work budget: unsolved on i005, i007–i010).
- Kit search WITH probing solves i005 (75,971 work, 1.7 s) and i006 (8,708 work) but did not finish i007 in 120 s.
- Conclusion (gap analysis): the winning margin is (a) BP marginals to guide decimation/branching on the big tier, (b) small entry size for the tie-break among the many 1,000,000 scores, (c) deterministic work budgets (no clock) inside 60 s on 1 CPU.
