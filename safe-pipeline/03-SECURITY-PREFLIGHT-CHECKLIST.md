# Security Preflight Checklist

**Status: DESIGN READY — NOT IMPLEMENTED.** Run BEFORE any MODIFY or
EXECUTE operation on new content. Record the result in the project's
dedicated diagnostics folder. Any item that cannot be confirmed is
recorded as NOT VERIFIED — and a NOT VERIFIED preflight blocks
processing (Protocol Rule 8).

## A. Restriction status
- [ ] The content is not already flagged/restricted (check the project's
      diagnostic records for prior stops on this content or source).
- [ ] The workspace/folder is new or verified clean — not a folder that
      previously held flagged content.
- [ ] No security notice is active for this session's prior operations
      on related content.

## B. Session & timing (where the task requires it)
- [ ] The working session started after the relevant opening/deadline
      window opened (transcript-validity rule for kit bounties).
- [ ] The operation classes this task needs (INSPECT / MODIFY / EXECUTE)
      are each permitted and authorized.

## C. Source intake (file spec Stage 1)
- [ ] Provenance recorded (source, date, expected contents).
- [ ] SHA-256 of received container(s) computed and recorded.
- [ ] Official manifest, if any, obtained from the source itself.

## D. Safe inspection (file spec Stage 3A listing + 3B content)
- [ ] File type identified.
- [ ] Archive listing obtained WITHOUT extraction; no traversal,
      absolute-path, symlink-escape, or device entries present.
- [ ] Listing matches the official manifest (names/sizes/hashes).
- [ ] No unexpected executables/scripts for the stated purpose.

## E. Repository additions (repo spec §1.2, if a repo/kit is involved)
- [ ] `.git/hooks/` listed: active hooks identified and read as text.
- [ ] `.git/config`, `.gitattributes`, `.gitmodules` read as text:
      no unreviewed filters, drivers, helpers, or submodule URLs.
- [ ] Archive intake preferred over clone for third-party sources,
      or clone quarantined and inspected before further git use.

## F. Execution readiness (only if EXECUTE is planned)
- [ ] Each planned execution is named (command/tool, purpose) — no
      open-ended "run the kit".
- [ ] Dependency installs, if any, are explicitly authorized and their
      manifests were inspected as text.
- [ ] Stop procedure (doc 04) is known to the operator; diagnostics
      folder for this project exists and is outside any repo tree.

## What a PASS does and does not mean
A completed checklist — including matching SHA-256 hashes, a manifest
that matches the listing, and a successful inspection — is evidence
that the AGENT performed the stated checks. It is **not** proof that
the content is safe, and it is **not** formal security clearance:
hashes prove identity/integrity (the bytes are the bytes the source
published), manifests prove completeness against the source's own list,
and inspection proves only what was actually looked at. Formal
clearance can be issued only by the security system itself (Protocol
Rule 6), and a security flag overrides a checklist PASS at any moment.

## Result
- [ ] PASS — all applicable items confirmed with evidence (see the
      limitation above: PASS ≠ safe, PASS ≠ clearance).
- [ ] NOT VERIFIED — list which items, and STOP (do not process).
