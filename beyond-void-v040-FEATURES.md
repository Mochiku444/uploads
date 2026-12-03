# FEATURES — BEYOND THE VOID v0.4.0 "The Silent Shell Update"

Build: `game/index.html`, 174,719 bytes,
SHA-256 `0706d7d8a5887d83b587883ba0fb5fc7a7526842c6d34293861283190469f3d7`.
Verification environment for everything marked VERIFIED: automated
headless Chromium (emulated) at 1920×1080 / 1536×864 / 1366×768, real
DOM clicks + keyboard events + the game's own functions via
`window.__BTV`. **Driver A 41/41, Driver B 33/33, migration driver 6/6
scripted checks passed, zero console/page errors, zero external
network requests.** See `QA-REPORT.md` for method, soak results and
the honest untested list. This is automated/emulated testing — NOT a
manual playtest and NOT physical-hardware testing.

## CHANGED IN v0.4.0 — VISUAL POLISH (verified by before/after screenshots)

- **Dyson Sphere rendering rebuilt:** captive-star core glowing in the
  polar aperture, orbiting inner collector swarm (130 panels at HIGH,
  70 LOW / 190 ULTRA), three segmented energy-collector panel rings at
  distinct tilts and rotation speeds with cyan energy seams, 12 spokes
  with animated energy pulses travelling to lit collector hubs,
  counter-rotating dashed construction scaffold with lit arm tips,
  inner-face light spill. The two-stage gated scan interaction is
  unchanged and re-verified (Driver A A12/A13).
- **Black hole:** banded accretion disk (4/6/8 bands by preset) with
  doppler brightness asymmetry, hot inner edge ring, double photon
  ring, 16/26/36 lensing arcs + faint Einstein ring + animated wobble
  rings, jets with streaming particles. Tiers + emergency jump
  re-verified (A18–A21).
- **Space stations:** rotating habitat ring with lit windows, solar
  wings with panel seams, four docking arms with blinking beacons,
  stronger glow. Docking interface and services unchanged.
- **Cockpit/HUD:** lighter dash panels, wider spacing, softer HUD
  borders/transparency, wider meter values, larger AURA/ship/threat
  text; zero HUD-box overlaps at all three resolutions (B23 ×2, plus
  Driver A/B full-session play at 1920×1080).
- **Void Heart:** deliberately untouched (visual benchmark preserved);
  ending re-verified end-to-end (A02/A03).

## NEWLY VERIFIED IN v0.4.0 (were untested in v0.3.0)

- **Station 2 — Halcyon Dockyards:** proximity, docking panel (name in
  header), hull repair 60→100 for exactly 10 ⬡, fuel 40→75 for exactly
  18 ⬡ (B01b–B04b, panel screenshot).
- **Route planner with 3 legs:** per-leg list + TOTAL ROUTE FUEL,
  three sequential `routeJump()` executions each dequeuing on arrival,
  travel history grew by 3 (B09/B10).
- **Ship Evolution stages 2 and 3:** reached in-driver by seeding the
  discovery ledger to just below each threshold (24 / 39) and then
  completing one genuine scan through `tryScan`/`completeScan`, so the
  evolution trigger, toast, `stats()` and ship renderer ran through
  real game code. Stage 2: maxSpeed 138→146 (+8), violet core glow;
  Stage 3: 146→154 (+8), halo ring; chase-view screenshots for both
  stages (stage 3 shot also shows the evolution toast + VOIDWALKER
  rank). Stage 1 re-verified the same way (130→138, B15b).
- **Genuine v0.3.0 save migration:** a save produced by actually
  playing the backed-up v0.3.0 build (real scan, saveVer 3) loads in
  v0.4.0 via Continue with resources/system/discoveries intact and new
  fields valid (migration driver M01–M06). The v0.2-format migration
  was also re-verified (A30/A31).
- **Soak test:** see QA-REPORT.md (real-time automated session,
  ≥15 min, error/FPS/heap sampling).

## PRESERVED FROM v0.3.0 — RE-VERIFIED IN v0.4.0 QA

Everything in the v0.3.0 FEATURES-WORKING list remains present and was
regression-tested: full story chain I→VI + Void Heart ending, wormhole
round-trip, all 14 contracts completed, all 12 upgrades with exact
costs and measured stat deltas, warp stop-distance consistency
(431.4 u vs expected 430.8 u), black-hole tiers + emergency jump,
save → reload → Continue exact restore, stations ×2 services, Dyson
two-stage scan, supernova → remnant chain, deep planet scans + Object
Data panel, map filters, Mission Control, Cosmic Codex, tiered
research tree, all 12 camera modes, Photo Mode, adaptive HUD danger
state, audio signal signatures (bed/discovery/scan/wormhole/rumble/
region retune — programmatic, not listened to), offline behaviour
(zero external requests, zero `http` strings in file).

## NOT VERIFIED / NOT TESTED

See QA-REPORT.md — headline items: human listening test, physical
desktop hardware, full 398-object codex completion, AURA clue lines
II–VI individually text-asserted, deep scans on every planet type.
Known cosmetic quirks (unchanged from v0.3.0): the dash REACTOR value
("3.6 TW") and the O₂ LIFE label wrap to two lines at the dash panel
width.
