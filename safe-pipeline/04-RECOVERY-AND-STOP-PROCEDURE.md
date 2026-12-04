# Recovery and Stop Procedure

**Status: DESIGN READY — NOT IMPLEMENTED.** This procedure operationalizes
Security Protocol v1.0 Rules 4–8 and the v1.1 proposal (P1–P3) for the
file/repository pipeline. It never overrides them.

## 1. On any security flag (execution-risk or restriction notice)
1. **STOP immediately.** Do not finish the current step. No further
   MODIFY or EXECUTE on the flagged content — including "just checking"
   git commands (status/diff/log) inside it.
2. **Do not retry** the flagged operation, and do not route around it
   (no copying, moving, renaming, re-cloning, or re-creating the same
   content elsewhere — Protocol Rule 5).
3. **Record the stop** in the project's dedicated diagnostics folder
   (outside the flagged content): timestamp, tool, call identifier if
   exposed, operation class, the verbatim restriction message, project
   state at the stop, relevant hashes, and exactly what was and was not
   executed. State explicitly which diagnostic facts the system did NOT
   provide (e.g. triggering file/line).
4. **Report to the user** in plain language: what stopped, what is
   blocked, what was completed before the stop, and the exact status
   (BLOCKED — NOT SUBMITTED, or the task's equivalent). Never report a
   blocked mandatory check as PASS or as a partial pass (Rule 8).
5. **Prepare the Rule 13 draft** (v1.1 proposal): an official review
   request containing only the diagnostic record + impact statement.
   Sending requires the user's explicit approval, every time.

## 2. Recovery
- Work on the flagged content resumes ONLY under formal clearance from
  the security system itself, and only within the scope that clearance
  covers (Rule 6). Absence of a new warning, a successful read, a
  successful copy, a new folder, or a new session is NOT clearance.
- A genuinely independent new-work route is a separate activity under
  Protocol Rule 10 (as clarified by v1.1 proposal P5): new work products,
  fresh official sources, explicit user authorization — and consulting
  only the diagnostic portion of prior checkpoints. It does not clear,
  unblock, or authorize reuse of the flagged content.
- If a checkpoint read itself is flagged: that is a NEW STOP — apply
  this procedure again from step 1, recording the new stop separately.
  Do not retry the read.
- If no clearance channel currently exists, the content stays blocked
  unless and until formal security clearance becomes available; that
  fact is reported to the user rather than worked around (Rule 6).
  "Blocked" is a state that lasts while no clearance exists — it is
  not a claim that clearance can never exist.

## 3. After a stop — what MAY still be done
- INSPECT operations on OTHER, unrelated content with no flag.
- Read-only research from official public sources (APIs, documentation)
  that does not process the flagged content.
- Documentation work: updating the diagnostics record, preparing the
  Rule 13 draft, and reporting.
Everything else waits for clearance or a Rule 10 route decision by the
user.
