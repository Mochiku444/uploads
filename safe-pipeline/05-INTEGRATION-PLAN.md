# Integration Plan — Safe File & Repository Processing Pipeline

**Status: DESIGN READY — NOT IMPLEMENTED — NOT PUBLISHED.**
This plan describes how the pipeline documents (01–04) WOULD integrate
with the existing system if Rama approves implementation in a separate
decision. Nothing below is authorized by this plan itself.

## 1. Where each piece would live (single-source rule preserved)
- **makefun-competitive-agent (controller)** — owns the pipeline, exactly
  as it owns the Security Protocol. The file spec (01), repo spec (02),
  and preflight checklist (03) would be added as a pipeline section
  referenced from the Protocol and from Iteration Workflow step 0
  (Security preflight). The stop procedure (04) would be referenced from
  Protocol Rules 4–8, not duplicated.
- **makefun-game-development** — one pointer only: game builds that
  intake kits/assets follow the controller's pipeline (its §15 gains the
  same security exception pattern it received in v2.1.4). No pipeline
  text duplicated.
- **makefun-winner-research** — one pointer only: source investigation
  of competitor repositories (§3 of that skill) is INSPECT under repo
  spec §1.2/§1.3 — listing and text reading, with clone/execute
  boundaries stated. Research gates (Activation A/B) unchanged.
- **muse-3d-art-craft** — one pointer only: 3D asset intake (models,
  textures, archives) follows file spec Stages 1–3 before any tool
  loads a file. Its quality gates unchanged.
- **MAKEFUN_KNOWLEDGE_BASE.md** — dated append only: the design's
  evidence base (docs audit result, inert validation results) and, if
  implementation is approved, a record of the integration. No existing
  KB content edited.

## 2. Versioning (following the v1.0/v1.1 discipline)
- **Before any implementation, verify the canonical current versions**
  against the installed files themselves (and the private skills repo
  manifest, where it is the publication of record) — never from memory,
  summaries, or this plan. At design time the installed versions read:
  competitive-agent 2.3.0, winner-research 2.1.3, game-development
  2.1.4, muse-3d-art-craft 1.2.0. If any has moved by implementation
  time, the plan's version arithmetic is recomputed from the verified
  values.
- Pipeline integration would be a new competitive-agent minor/major
  step decided at implementation time (the v1.1 proposal, if implemented
  first, lands as CA v2.4.0; the pipeline would follow as its own
  version with its own approval).
- Header-only pointer updates in winner-research, game-development, and
  muse-3d-art-craft; KB dated append only (append-only is preserved:
  no existing KB content is edited by the integration); single-source
  rule preserved (pipeline text lives only in competitive-agent; the
  other skills point to it).
- Regression verification that **Protocol Rule 6 and all anti-bypass
  wording are preserved verbatim** (paragraph-hash comparison before
  and after, as done for v1.0 corrections).
- Publication to the private skills repo remains a separate approval,
  as with v1.0.

## 3. Limitations this design cannot fix through skills
Recorded honestly (Phase 2):
1. **No documented clearance channel exists.** Skills can define stop
   and reporting behavior; they cannot create a platform review
   procedure. Only the product feedback route (v1.1 P2/Rule 13) is
   available, and it promises nothing.
2. **Flags carry no cause.** The system does not identify the triggering
   file/line, so no agent procedure can guarantee a future intake will
   not be flagged — the pipeline reduces exposure (listing-first,
   hook/config inspection, quarantine) but cannot eliminate it.
3. **Inspection is not immunity.** Reading content as text is the
   safest documented posture, yet the 2026-12-04 second stop occurred
   on a plain read — even INSPECT operations can be flagged, and this
   design treats that as a NEW STOP rather than a problem skills can
   solve.
4. **Platform behavior is undocumented.** Archive unpacking in the
   workspace is documented; hook/filter semantics, extraction safety,
   and isolation guarantees are not. Any claim beyond the docs would be
   invention, so the specs deliberately rely on agent-side controls.

## 4. Approval path
1. Rama reviews this design package (docs 01–05).
2. Separate explicit decision: implement, revise, or shelve.
3. If implemented: follow §2 versioning + verification, then a further
   separate approval for any publication.
Until step 2, the status remains: DESIGN READY — NOT IMPLEMENTED.
