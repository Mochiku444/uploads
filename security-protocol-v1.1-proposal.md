# PROPOSAL — Security & Execution Safety Protocol v1.1

**Status: PROPOSAL — NOT IMPLEMENTED — NOT PUBLISHED — PENDING SEPARATE APPROVAL.**
Prepared 2026-12-04 at Rama's request, as a separate document. FINALIZED
2026-12-04 (see Changelog): Rama decided the three open design questions
(Rule 13 drafting, Rule 14 folder, checkpoint-read-flag treatment); the
proposal text below incorporates those decisions and the P1–P5 audit.
Finalization is NOT implementation approval. No skill file
(makefun-competitive-agent, makefun-winner-research, makefun-game-development,
muse-3d-art-craft) and no Knowledge Base entry has been changed by this
proposal. Implementation, if ever approved, requires Rama's separate
explicit instruction, exactly as v1.0 did.

## Why this proposal exists (evidence, 2026-12-04)

Three execution-risk flags in one day, all on legitimate, authorized work:

1. A scheduled build session stopped when an `exec` result (copying an official
   kit LICENSE file into a local entry repository) failed the execution-risk check.
2. A follow-up independent-route session stopped during its mandatory security
   preflight, when a `read` result for the *previous session's stop checkpoint*
   failed the same check.
3. A separate bounty's official kit failed the same check and was never extracted.

In every case: no file or line was identified as the cause, no clearance or
review procedure was available, and the blocked work was time-boxed (a bounty
deadline). Protocol v1.0 correctly forced a full stop in each case — the stops
are not the problem. The gaps are *around* the stops: diagnostics, checkpoint
safety, and the absence of any defined path from "blocked" to "reviewed".

## Proposed changes (deltas against v1.0 only; nothing removed or weakened)

### P1 — New Rule 12: Flag diagnostic record (strengthens Rule 7)
At any stop, the agent MUST record, outside the restricted content, the minimum
diagnostic metadata the system itself exposed: tool name, call identifier,
operation class (INSPECT/MODIFY/EXECUTE), timestamp, and the verbatim restriction
message. The agent must state explicitly which diagnostic facts the system did
NOT provide (e.g. specific file, line, or rule matched). Purpose: a later
official review (Rule 13) has something concrete to review, and reports to the
user distinguish "flagged" from "known to be dangerous" — two states v1.0
already treats differently in wording but does not force to be recorded.

### P2 — New Rule 13: Official review request procedure (operationalizes Rule 6)
Rule 6 says restricted content stays blocked absent formal clearance, but v1.0
defines no way to *request* one. Proposal: when a stop blocks authorized work,
the agent (a) AUTOMATICALLY prepares a draft review request at every
SECURITY BLOCKED (decided by Rama, 2026-12-04 — this resolves Open
Question 1), containing ONLY the Rule 12 diagnostic record and a
plain-language impact statement — never restricted content, files, or
excerpts; (b) presents the draft to the user — SENDING always requires the
user's explicit approval, every time, with no standing approval; (c) sends
it only through an official product channel (e.g. the product feedback
channel), and (d) treats the request as a report, not a clearance:
work stays stopped unless and until the security system itself issues formal
clearance. A sent request changes nothing about the restriction.

### P3 — New Rule 14: Checkpoint safe harbor (clarifies Rules 5 and 7)
Stop checkpoints written under Rule 7 are agent-authored plain-text records
*about* a stop; they are not the restricted content. Proposal (finalized with
Rama's decisions, 2026-12-04 — resolving Open Questions 2 and 3):
- Each project keeps ONE dedicated diagnostics folder for all its
  checkpoints. A checkpoint may contain ONLY: status, hashes, diagnostic
  metadata, and the verbatim restriction message. It must never contain
  code, commands, configuration/settings, copied restricted content, or any
  substantive work product of a blocked session.
- A checkpoint that meets this definition is ordinary working documentation:
  reading it in a later session is an INSPECT operation on the checkpoint,
  not on the restricted content.
- CHECKPOINT READ FLAG: if reading a checkpoint itself triggers a security
  flag, that is treated as a NEW STOP. The agent does not retry the read,
  does not treat the flag (or a later successful read) as clearance, and
  records the new stop under Rule 12. The new flag does not retroactively
  convert the earlier checkpoint into restricted content, and it never
  authorizes ignoring the flag.
(This directly addresses incident 2 above, where a checkpoint read stopped
an otherwise independent route during preflight.)

### P4 — Amendment to Rule 2 (preflight): flag-history check
Preflight gains one item: check the project's own Rule 12 diagnostic records
for prior flags touching the same content or operation class, and record the
result. A prior flag on the same operation class (e.g. processing an official
kit) must be surfaced to the user as a known blocker risk BEFORE a build
session is scheduled — so a deadline is not spent discovering a repeat flag.

### P5 — Amendment to Rule 10: checkpoint reads are not "reuse"
Clarify that reading a Rule 14-compliant checkpoint for planning a genuinely
independent route is not derivation from, copying of, or reconstruction of the
restricted content. The route's independence is judged on its *work products*
(new files, new repo, fresh official sources), exactly as v1.0 already
requires; consulting the stop record does not contaminate it. SAFEGUARD
(decided by Rama, 2026-12-04): P5 permits consultation of the DIAGNOSTIC
PORTION of a checkpoint only — status, hashes, diagnostic metadata, and the
verbatim restriction message. Code, drafts, texts, and all other substantive
results of a blocked session remain restricted work product: they may not be
consulted, reused, or reconstructed under this clarification. The
anti-disguise clause is unchanged and continues to prohibit reconstructing
restricted work products under a new name.

### P6 — No change to Rules 1, 3, 4, 5, 6, 8, 9, 11
In particular: user approval still cannot override a security restriction
(Rule 6); blocked checks are still never PASS (Rule 8); deadline pressure
still modifies nothing (Rule 11).

## Versioning note (if ever implemented)
Implementing P1–P5 would advance makefun-competitive-agent to v2.4.0 (protocol
owner), with header-only pointer updates in winner-research (2.1.4),
game-development (2.1.5), and muse-3d-art-craft (1.2.1), plus a dated KB
append — following the same approval, verification, and private-repo
publication discipline used for v1.0. None of that is authorized by this
proposal.

## Audit of the five proposals (prepared 2026-12-04, read-only)

Scope of this audit: internal consistency with Protocol v1.0 (especially
Rule 5 anti-bypass and Rule 6 clearance), bypass risk, and implementability.
No skill file was changed by this audit. Verdicts:

- **P1 — Flag diagnostic record (new Rule 12): SOUND.**
  Pure recording duty, applied outside restricted content. No conflict with
  any v1.0 rule; it strengthens Rule 7 without touching Rule 6. The verbatim
  restriction message is system-issued text, not restricted content. One
  precision: call identifiers and tool names are operational metadata about
  the *notice*, not about the flagged content — recording them discloses
  nothing from inside the restriction.
- **P2 — Official review request procedure (new Rule 13): SOUND, WITH GUARD.**
  Consistent with Rule 6 because the request is explicitly a report, never a
  clearance, and work stays stopped. Guard required at implementation: the
  request may contain ONLY the Rule 12 diagnostic record plus an impact
  statement; any draft that quotes, attaches, or paraphrases restricted
  content fails the procedure. Sending stays behind explicit user approval,
  every time — no standing approval.
- **P3 — Checkpoint safe harbor (new Rule 14): SOUND ONLY WITH ITS STRICT
  DEFINITION — highest-risk proposal of the five.**
  The bypass risk is real: a "checkpoint" could in principle be used to
  smuggle restricted substance out of a stopped workspace. The proposal is
  safe only because its definition excludes code, commands, settings, and
  copied content, limiting checkpoints to state, hashes, and the verbatim
  restriction message. Consistency with Rule 5 holds because a compliant
  checkpoint is different, agent-authored content — the restriction attaches
  to the flagged content, which the checkpoint does not reproduce. If a flag
  triggers on a compliant checkpoint anyway, the proposal correctly treats
  it as a new stop on that operation rather than permission to proceed.
  Implementation must keep the definition verbatim; any loosening voids
  this verdict.
- **P4 — Preflight flag-history check (Rule 2 amendment): SOUND.**
  Low risk, purely informational, and it depends on P1 records existing —
  so P4 cannot be implemented before P1. To be mechanical rather than
  memory-based it also needs the dedicated checkpoint location raised in
  Open Question 2 below.
- **P5 — Rule 10 clarification (checkpoint reads are not "reuse"): SOUND,
  WITH GUARD.**
  Risk: the clarification could be misread as softening independence. Guard
  required at implementation: consultation is limited to the diagnostic
  portion of a checkpoint (stop state, hashes, restriction message) for
  planning; substantive build content produced inside a flagged session
  (drafts, code, texts) remains restricted work product and may not be
  consulted or reused. With that sentence added, P5 changes no v1.0
  boundary — independence is still judged on the new route's work products,
  and the anti-disguise clause stands unchanged.

**Audit conclusion:** P1 and P4 are safe as written. P2 and P5 are safe with
the guards above written into their final wording. P3 is safe only with its
strict definition preserved verbatim. No proposal changes Rule 6, weakens
the anti-bypass rule, or creates any route around a restriction. All five
remain PROPOSALS — none is implemented.

## Decisions (Rama, 2026-12-04 — finalization)
The three former open questions are DECIDED and folded into the text above:
1. Rule 13 drafts are prepared AUTOMATICALLY at every SECURITY BLOCKED;
   sending always requires Rama's explicit approval, every time. (→ P2)
2. Rule 14 checkpoints live in ONE dedicated diagnostics folder per project,
   with the strict content limits stated in P3. (→ P3)
3. A flag on a checkpoint read is a NEW STOP: no retry, never clearance. (→ P3)
Additional safeguards confirmed in the same decision: P5 covers the
diagnostic portion of a checkpoint only; substantive results of blocked
sessions stay restricted; Rule 6 and all anti-bypass prohibitions are
preserved; the P1–P5 audit results above are preserved unchanged.

## Changelog
- 2026-12-04 (initial): proposal drafted with five proposals P1–P5,
  versioning note, and three open questions. Status PROPOSAL ONLY.
- 2026-12-04 (audit): read-only audit of P1–P5 appended (P1/P4 sound;
  P2/P5 sound with guards; P3 sound only with its strict definition).
- 2026-12-04 (finalization): Rama's three decisions and the P5 safeguard
  folded into P2, P3, and P5; open questions replaced by the Decisions
  section; status line updated. NO skill file, Knowledge Base entry, or
  other document was changed by this finalization; no commit, push, or
  publication was made for the finalized text.
