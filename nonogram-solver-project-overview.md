# Nonogram Solver — Algorithm Engineering Project

Repository: https://github.com/Mochiku444/makefun-nonogram-solver-rebuild

Branch: "main"

Reference commit: "ff0b3485cf9f0cf048c4274af99dd541c79ae74d"

## 1. Project Overview

Nonogram Solver is an algorithm-engineering project focused on solving Nonogram puzzles through constraint reasoning, probabilistic inference, search, and repair strategies.

The project explores how multiple solving techniques can be combined into a deterministic solver while keeping execution time within a defined runtime budget.

## 2. Reported Results

| Metric | Reported result |
|---|---|
| Official practice score | 1,000,000 |
| Practice accuracy | 10/10 |
| Previously difficult case | i008 solved |
| Runtime | Approximately 7 seconds |
| Runtime limit | 60 seconds |
| Determinism | Reported as verified |

Verification note: These results are preserved from the rebuild report. They have not been independently reproduced in this document because the repository's execution-risk security restriction remains unresolved.

## 3. Algorithm Architecture

The reported implementation combines the following techniques:

### Exact Line Dynamic Programming

Uses exact line-level reasoning to determine valid configurations that satisfy Nonogram clues.

### Belief Propagation (BP)

Uses probabilistic constraint information to guide decisions when local reasoning is insufficient.

### Decimation

Progressively commits selected variable assignments based on inference confidence.

### Depth-First Search (DFS)

Explores alternative assignments when inference alone cannot complete the puzzle.

### Pair-Flip Repair

Attempts to repair inconsistent assignments by reconsidering pairs of selected variables.

### Band-based Large Neighborhood Search (LNS)

Reopens selected regions of the puzzle to search for improved or consistent assignments.

## 4. Engineering Goals

- Solve puzzles accurately.
- Preserve deterministic output.
- Keep runtime below the specified execution limit.
- Combine exact reasoning with search and repair.
- Maintain a reproducible project history.
- Distinguish measured results from unverified claims.

## 5. Repository Integrity

The following information was reported as verified through read-only GitHub inspection:

- Repository is public.
- Default branch is "main".
- Reference commit is "ff0b3485cf9f0cf048c4274af99dd541c79ae74d".
- Repository files and reported checksums matched the rebuild report.
- GitHub About description, homepage, and topics were completed.

## 6. Security and Verification Status

The repository previously triggered an execution-risk security restriction.

Consequently:

- No further solver execution is authorized in the flagged workspace.
- No kit check has been performed after the restriction.
- The formal Pre-Submission Gate remains incomplete.
- The project has not been submitted to the bounty.

The security restriction must not be bypassed by cloning, relocating, or executing the same flagged content through another environment.

## 7. Future Development

Potential future research areas, subject to an authorized and safe development environment:

1. Benchmark Exact Line DP independently.
2. Measure BP convergence and inference quality.
3. Compare DFS branching strategies.
4. Evaluate Pair-Flip Repair effectiveness.
5. Measure Band LNS improvement rates.
6. Create puzzle-difficulty benchmarks.
7. Document memory usage and runtime scaling.
8. Build a reproducible test suite.

These are future research goals, not completed features.

## 8. Project Position

Status: Research prototype — reported practice success, formal verification incomplete.

The project is preserved as an algorithm-engineering achievement and learning reference. It is not represented as a formally verified or bounty-submission-ready release.
