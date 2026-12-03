# QA REPORT — BEYOND THE VOID v0.3.0 "The Cartographer Update"

**Date:** 2026-12-03 · **Build:** `game/index.html` — **168,366 bytes**,
SHA-256 `2ae60e9f94de81ded2fc4a15d630b68793fcc264c26792b048a6c4621506e10e`,
single self-contained offline file, in-game version string `0.3.0`
(menu footer + `window.__BTV.VERSION`). Byte-identical copy delivered as
`beyond-the-void-v030.html` (same SHA-256, verified above).
**Status:** local preparation build only. No GitHub repository created,
nothing submitted (official bounty repo must not exist before Fri
2026-12-04 19:00 WIB).

## Method (honest labeling)

- **Automated testing only:** headless Chromium (`chrome-headless-shell`,
  Playwright/CDP) driving the real game over a local HTTP server at
  1920×1080, plus 1536×864 and 1366×768 viewport passes. This is
  **emulated/headless testing — NOT a physical-device test**, and headless
  frame rates are not representative of real desktop hardware.
- Two scripted drivers played the game through its real code paths: DOM
  clicks on real buttons, keyboard events (X, Q), and the game's own
  functions (`tryScan`, `startJump`, `buyUpgrade`, `arriveSystem`…) via
  `window.__BTV`. To reach distant content the drivers **teleported the
  ship** (set `S.pos` next to a target) — travel itself was *not* faked:
  scanning, unlock logic, mission accounting, purchases, wormhole transit
  checks, warp sequencing and save/load all executed through real game
  code. Seeded state is documented per-check below.
- **66 scripted checks: 66 PASS, 0 console/page errors in every run.**
  Raw results: `qa-results-driverA.json`, `qa-results-driverB.json`.
- Screenshots (25) were visually inspected by the developer agent.

## Phase 1 — completing v0.2.0 (Driver A, 40 checks)

- **Full story chain end-to-end:** Transmissions I→VI decoded **in order**
  (each via arrive → approach → real scan), Void Heart galaxy revealed,
  final structure scanned, ending banner shown, `storyDone=true`.
- **Wormhole:** transit sys10 → sys291 and return, through the real
  proximity check in `update()`.
- **All 14 contracts completed** (the original 10 + 4 new special
  missions): First Survey, Heart of Darkness (12.1 s cumulative BH
  observation), Cold Fire (Neutron Star), Signal Path, Ghost Fleet,
  Cartographer's Eye (3 photos), Isotope Harvest, New Shores (18 systems
  visited organically), Relic Hunter, Map the Veil (4 nebulae), The
  Silent Shell, Gate of the Cartographers, Answer the Mayday (2
  derelicts), Heart of the Storm (supernova). *Documented seeds:*
  Isotope Harvest's 60-isotope threshold was seeded (`S.iso=65`) and then
  completed through the real `missionProgress()` accounting; all other
  contracts completed through organic gameplay actions.
- **All 12 upgrades purchased** through the real `buyUpgrade()` path
  (funds seeded, purchases real): every cost deducted **exactly**, and
  measured stat deltas verified — maxSpeed +45/+70, scanRange +450/+650,
  shieldMax +40/+50, hullMax +50, yieldMul +0.5, teleMax +5,
  fuelEff −0.22/−0.12.
- **Black hole tiers:** tier 1 at ~1,000 u, tier 2 at ~700 u with
  adaptive-HUD danger state, emergency jump fired inside 330 u.
- **Warp consistency:** after `startWarpTo`, ship stopped at
  433.3 u from target centre vs expected r+320 = 430.8 u (Δ ≈ 2.6 u).
- **Save/load/Continue:** state restored **exactly** (res, iso, story,
  discoveries, system, upgrades, route, history compared from the saved
  JSON to avoid event-timer races).
- **v0.2.0 save migration:** a save with all v0.3.0 fields stripped
  (simulating a genuine v0.2.0 save) loaded with story/discoveries/
  upgrades intact and new fields (`route`, `history`, `logsFound`,
  `secretFound`) defaulting cleanly. Same `btv_save_v1` key retained.

## Phases 2–7 — new systems (Driver B, 26 checks)

- **Stations:** proximity detection <1,000 u; X opens the docking panel;
  hull repair 40→100 for exactly 15 ⬡ (ceil(missing/4)); fuel 50→85 for
  exactly 18 ⬡; contract desk / upgrade fitting links render.
- **Anomaly:** proximity state activates (pull + instrument interference
  + AURA warning path) within 1,600 u.
- **Binary stars:** 12 binary systems in data; companion rendering
  verified by screenshot.
- **Dyson Sphere:** scan blocked without Deep-Field Scanner (gate
  verified in code path during Driver A setup), stage-1 partial scan
  (+30 ⬡, not yet catalogued), stage-2 full investigation (+artifact).
- **Supernova:** progenitor deep-scan triggered the event
  (`stats.nova=1`, `novaT=8.9` at capture), object converted to a
  scannable Supernova Remnant, remnant scanned successfully.
- **Deep planet scans:** second scan sets the deep profile; Object Data
  panel [Q] shows composition/atmosphere/life-signs/surface-feature.
- **Route planner:** 2 legs queued with per-leg fuel and a TOTAL ROUTE
  FUEL line; `routeJump()` executed leg 1 and dequeued it on arrival;
  travel history recorded.
- **Map filters:** Planets filter applied to the system chart (redraw
  verified + screenshot).
- **Mission Control:** summary line, difficulty pills (incl. EPIC),
  progress bars for available contracts.
- **Cosmic Codex:** per-galaxy completion %, Explorer Rank, milestones.
- **Research tree:** Tier I/II pills + tree connectors render.
- **All 12 camera modes** re-verified after the smooth-transition
  refactor (names match `CAMS` exactly).
- **Adaptive HUD:** danger class at BH tier 2; scan/nav classes wired.
- **HUD overlap:** zero bounding-box overlaps among the five HUD boxes
  at 1920×1080, 1536×864 and 1366×768.

## Audio — programmatic signal verification (NOT human listening)

AnalyserNode tapped on the master gain, game paused to isolate the
measurements from the game's own per-second region retuning:

| Sound | Result |
|---|---|
| Ambient bed | RMS 0.0142 — continuous non-silent signal |
| Discovery arpeggio (new) | Spectral peak 1,055 Hz, +121 above bed |
| Scan-done two-tone (new) | Spectral peak 1,055 Hz, +114 above bed |
| Wormhole sweep (new) | Broadband sweep signature, +143 above bed |
| BH rumble (new) | Gain node measured at 0.059 (target 0.06); 21.5 Hz bin energy 124 → 165 |
| Region ambience | Pad filter retunes: deep ≈465 Hz → nebula ≈667 Hz (targets 390/760, ramp in progress at read time) |

**This proves the audio graph produces the intended signals. It is NOT
a listening test** — perceived balance/mix quality remains untested.

## Offline audit

CDP/Playwright request capture across both drivers: every request was
for the local page itself; **zero external requests**. Static audit:
the file contains **zero occurrences of `http`**, no external
`src`/`href`/`@import`, no CDN, no fonts, no images.

## Performance (headless, caveat)

rAF-measured ~32–37 fps at HIGH and ~33–37 fps at ULTRA in the cockpit
scene under headless software rendering (SwiftShader). Real GPU hardware
will differ substantially; treat only as "renders continuously".

## Resource balance (computed from live game data)

Universe: 398 objects, 55+1 systems, 6 galaxies. Total scan income
≈10,419 ⬡ / 2,121 ◆ plus contract income 1,685 ⬡ / 193 ◆, vs total
upgrade cost 1,565 ⬡ / 195 ◆. Starting purse (25 ⬡) cannot buy anything
outright (cheapest upgrade 70 ⬡); the first Tier-I upgrade is affordable
after ~3–5 scans; everything is earnable well before full codex
completion. No dead-end economy found.

## Bugs found and fixed

**Game bugs (found by v0.3.0 QA, fixed, re-verified):**
1. **Save migration dropped a discovery.** Loading a save made after the
   supernova conversion deleted the progenitor's discovery entry
   (discovery count fell 19 → 18 across a reload). Fix: the migration
   now keeps the discovery record and only resets `scanned`, so the
   remnant can be re-scanned. Re-verified by Driver A A29/A30 (exact
   restore + migration) after the fix.

**Test-harness bugs (not game bugs; fixed in the drivers):**
2. Playwright evaluate closures don't capture local variables — several
   waits rewritten to `waitForFunction` with explicit args.
3. Two driver calls destructured a wrapper object instead of the target
   object's position (ship position became NaN; wormhole/station probes
   failed until corrected).
4. Scan success conditions raced pre-existing state (Dyson stage>0,
   already-scanned planet) — waits now target the exact end state.
5. Single-sample RMS proved too noisy for the 29 Hz rumble — replaced
   with averaged low-band spectral energy + gain-node readback.
6. The game's own per-second region-ambience update raced the audio
   region test — game paused during that measurement (documented above).

No other game bugs were found: the story chain, wormhole, all contracts,
all upgrades, BH physics and save/load passed on the first
correct-driver run.

## NOT tested / unfinished (honest list)

- **Human listening test** — audio is signal-verified only.
- **Physical desktop hardware** — all testing is headless/emulated.
- **Full 398-object codex completion** and a >10-minute continuous soak
  were not performed; the drivers' sessions ran ~3–4 minutes each.
- **Ship Evolution stages 2–3 visuals** — stage 1 verified in-driver
  (19 discoveries, PATHFINDER rank); stages 2/3 share the same code
  path and thresholds (25/40) but were not reached in a driver session.
- **AURA clue lines for Transmissions II–VI** — delivered through the
  same verified say-queue after each unlock during the full story run,
  but their text was not individually asserted.
- **Station 2 (Halcyon Dockyards) services** — same `renderStation()`
  path as Station 1 (fully verified); Station 2 itself was not docked.
- **Routes longer than 2 legs** — planner verified with 2 legs.
- **Deep scans on other planet types** — same code path; verified on
  one planet in the home system.
- **Each of the 7 space-weather event types individually forced** —
  event system is unchanged from v0.2.0 (where firing was observed);
  the new supernova event *is* individually verified (A15–A17).
- The dash "REACTOR 3.6 TW" value wraps to two lines at 1920×1080 — a
  pre-existing v0.2.0 cosmetic quirk, unchanged.

## Screenshots in this folder (1920×1080 unless noted)

`01-menu`, `02-cockpit`, `03-binary-system`, `04-dyson-sphere`,
`05-megastructure`, `06-station-approach`, `07-station-panel`,
`08-anomaly`, `09-supernova-flash`, `10-galaxymap-route`,
`11-mission-control`, `12-codex`, `13-object-data`, `14-research-tree`,
`15-telescope`, `16-blackhole-tier1`, `17-photomode`, `18-observatory`,
`19-galaxymap-filter-planets`, `21-cockpit-1366x768`,
`22-voidheart-ending`, `23-chase`, `24-chase-shipevolution`,
`25-ruins`, `26-cockpit-1536x864`.
