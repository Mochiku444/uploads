# QA REPORT — BEYOND THE VOID v0.4.0 "The Silent Shell Update"

**Date:** 2026-12-03 · **Build:** `game/index.html` — **174,719 bytes**,
SHA-256 `0706d7d8a5887d83b587883ba0fb5fc7a7526842c6d34293861283190469f3d7`,
single self-contained offline file, in-game version string `0.4.0`
(menu footer + `window.__BTV.VERSION`). Byte-identical copy delivered
as `beyond-the-void-v040.html` (same SHA-256, verified). Stable v0.3.0
preserved untouched at `backup/game-v030-stable.html` (SHA-256
`2ae60e9f…1506e10e`, verified before any change was made).
**Status:** local preparation build only. No GitHub repository created,
nothing submitted (official bounty repo must not exist before Fri
2026-12-04 19:00 WIB).

## Method (honest labeling)

- **Automated testing only:** headless Chromium (`chrome-headless-shell`,
  Playwright/CDP) driving the real game over a local HTTP server. This
  is **emulated/headless testing — NOT a manual playtest and NOT a
  physical-device test**; headless frame rates (SwiftShader software
  rendering on a shared VM CPU) are not representative of real desktop
  hardware.
- Drivers played the game through real code paths: DOM clicks, keyboard
  events, and the game's own functions via `window.__BTV`. To reach
  distant content the drivers **teleported the ship** (set `S.pos`);
  scanning, unlock logic, mission accounting, purchases, wormhole
  transit, warp/jump sequencing, evolution triggers and save/load all
  executed through genuine game code. Seeding is documented per-check.
- **Totals: Driver A 41/41 PASS, Driver B 33/33 PASS, migration driver
  6/6 PASS — 80/80 scripted checks, 0 console/page errors in every
  run.** Raw results: `qa-results-driverA.json`,
  `qa-results-driverB.json`, `qa-results-migration.json`,
  `soak-results.json`. Driver sources are kept in `tools/`.
- Screenshots were visually inspected by the developer agent,
  including before/after comparison against `qa-v030/`.

## Visual improvements (detailed, per scene)

1. **Dyson Sphere — rebuilt (highest priority).** v0.3.0 drew a dark
   filled disc (`.8R`) inside a thin ring: the centre read as an empty
   black circle. v0.4.0 renders, back to front: amber starlight glow
   spill; a counter-rotating dashed construction scaffold ring at
   1.16R with six construction arms and lit tips; **three segmented
   energy-collector panel rings** (radii .68R/.85R/1.0R, ellipse tilts
   .42/.62/.82, rotation speeds +.10/−.07/+.05) — 40 panels per ring at
   HIGH (26 LOW / 52 ULTRA), each panel amber-lit with a glowing cyan
   energy seam and time-varying illumination; **12 spokes** carrying
   **animated energy pulses** that travel outward to lit collector
   hubs (cyan every third, amber otherwise); an **inner collector
   swarm** of 130 small orbiting panels (70 LOW / 190 ULTRA) around
   the star; and the **captive star itself** — a bright radial-gradient
   core (white → gold) filling the polar aperture, ringed by a lit
   rim, with an inner-face light-spill arc on the lower shell. The
   before/after screenshots (`qa-v030/04…` vs `qa-v040/04…`) show the
   transformation directly. The gated two-stage scan is unchanged and
   re-verified (A12/A13, contract m11 completed in A24).
2. **Cockpit HUD polish.** Dash panels: background alpha lowered
   (solid `.62` glass → `.46`), border softened, panel gap 8→11 px,
   dash gradient lightened; HUD boxes: background `.78`→`.64` alpha,
   softer border, subtle drop shadow; meter value column widened
   40→50 px with `nowrap`; AURA text 12→12.5 px with brighter colour;
   ship/threat boxes +0.5 px. All information and controls retained —
   nothing was removed. Zero HUD-box overlaps measured at 1920×1080,
   1536×864 and 1366×768 (B23), and the dash fits at all three.
3. **Space stations.** Added in-scene structure: a **rotating habitat
   ring** (ellipse, 24 lit windows at HIGH / 14 LOW, warm window every
   fifth), **solar wings** with panel seams on both sides, **four
   docking arms** ending in blinking red/green beacons, stronger cyan
   glow — layered behind/around the preserved wireframe hull. The
   docking panel, header, and all services are byte-for-byte the
   v0.3.0 behaviour (verified at both stations, see below). The aimed
   approach screenshot (`06…`) shows the full structure.
4. **Black hole.** Accretion disk gained **banded structure**: 6
   tilted bands at HIGH (4 LOW / 8 ULTRA) drawn as split arcs with
   **doppler asymmetry** (approaching/lower side bright cream, far
   side dim red-orange) plus a hot inner-edge ring; **photon ring**
   is now a crisp double ring (white 2.8 px + violet companion);
   **lensing** arcs increased 22 → 26 at HIGH (16 LOW / 36 ULTRA)
   with per-arc alpha/width variation, plus a faint Einstein ring and
   three animated spacetime **wobble rings**; **jets** gained
   streaming particles flowing outward along both cones. Composition
   (centred hole, tilted disk, vertical jets) is preserved; tiers,
   pull and emergency jump re-verified (A18–A21).
5. **Void Heart — preserved.** No rendering change was made to the
   final-structure scene: geometry, purple atmosphere, lighting and
   narrative are exactly v0.3.0, per instructions. The ending was
   re-verified end-to-end (A02/A03, screenshot `22…`).
6. **Consistency.** All new effects scale by graphics preset (panel /
   arc / particle counts and DPR behaviour unchanged), use the
   existing amber/cyan/violet palette, and run inside the same
   clamped-dt render loop — no new per-frame allocations beyond small
   string/gradient construction already present in the v0.3.0
   painters' style.

## Regression tests performed (all automated)

- **Driver A (41 checks):** build version 0.4.0; full story chain
  Transmissions I→VI in order → Void Heart revealed → final scan →
  ending banner; wormhole round-trip through the real proximity check;
  all 14 contracts completed (incl. Dyson m11, megastructure m12,
  supernova m14); all 12 upgrades purchased with exact cost deduction
  and measured stat deltas (+45/+70 speed, +450/+650 scan range,
  +40/+50 shield, +50 hull, +0.5 yield, +5 telescope, −0.22/−0.12
  fuel); BH tiers 1/2 + adaptive-HUD danger + emergency jump; warp
  stop distance 431.4 u vs expected 430.8 u; save → reload → Continue
  exact restore; **v0.2-format save migration**; rank/evolution state;
  zero errors; zero external requests.
- **Driver B (33 checks):** Station 1 dock/repair (40→100, exactly
  15 ⬡)/fuel (50→85, exactly 18 ⬡); **Station 2 dock/repair (60→100,
  exactly 10 ⬡)/fuel (40→75, exactly 18 ⬡)**; anomaly proximity
  effects; 12 binary systems; Dyson/megastructure/ruins scenes; deep
  planet scan + Object Data panel; **route planner with 3 legs**
  (per-leg list + total fuel; all three legs jumped sequentially,
  each dequeued on arrival; history +3); map planets filter; Mission
  Control; Cosmic Codex; tiered research tree; all 12 camera modes;
  **Ship Evolution stages 1/2/3** (below); audio signatures; HIGH/
  ULTRA continuous rendering; HUD overlap at 1536×864 + 1366×768;
  zero errors; zero external requests.
- **Migration driver (6 checks):** the **actual v0.3.0 backup build**
  was served and played (real planet scan, saveVer 3 save with a
  marker resource value of 777 ⬡); that exact save JSON was then
  loaded into v0.4.0 — Continue restored resources, isotopes, system
  and discovery ledger exactly, with route/history/logs fields valid.
  Zero page errors across both builds.
- **Audio (programmatic, NOT listening):** bed RMS 0.0074; discovery
  arpeggio peak 1,055 Hz (+94 over bed); scan-done 883 Hz (+109);
  wormhole sweep 754 Hz (+136); BH rumble gain node 0.06 with low-band
  energy 127→166; region retune deep ≈443 Hz → nebula ≈690 Hz. This
  proves the audio graph produces the intended signals; perceived mix
  quality remains untested (no human has heard this build).

## Soak test (real-time, automated)

A dedicated driver played the game **continuously for 935 seconds
(15 min 35 s) of real time** — not time-accelerated: 270 action cycles
comprising 45 scans, 45 hyperspace jumps, 44 in-system warps, 135
camera switches, 135 panel open/close operations and 45 photo
captures, ending with 44 discoveries catalogued organically. Samples
every ~60 s (16 samples): **0 console/page errors at every sample and
at the end; 0 external requests in the whole session; JS heap flat at
4–9 MB (no growth trend — no leak signal); headless FPS 9–46
(median ≈26)** under SwiftShader on a shared VM CPU that was also
serving the other test browsers at times — reported for continuity
evidence only, not as a performance figure. Final frame screenshot:
`30-soak-end-1920x1080.png`. Raw data: `soak-results.json`,
`soak-progress.json`.

## Ship Evolution stages 2–3 (method, honestly documented)

Seeding the discovery ledger organically to 25/40 would take hours of
scan cycles, so the driver **seeded `S.discOrder`** up to just below
each threshold (24, then 39) by marking real universe objects as
catalogued, then completed **one genuine scan** through
`tryScan`/`completeScan` — the evolution trigger, toast, `stats()`
recomputation and ship rendering all executed through real game code.
Measured: stage 1 at 10 discoveries (maxSpeed 130→138), **stage 2 at
25 (138→146, +8)**, **stage 3 at 40 (146→154, +8)** — exactly +8 per
stage as designed. Chase-view screenshots: stage 2
(`29-chase-shipevolution-stage2…`, violet core glow visible) and
stage 3 (`24-chase-shipevolution-stage3…`, wingtip beacons + violet
core + halo ring + the "SHIP EVOLUTION — STAGE 3" toast and
VOIDWALKER rank in frame).

## Bugs found and fixed

**Game bugs in v0.4.0: none found.** All visual changes rendered as
intended on first verification; the full regression passed without a
game-code fix. (The one real game bug of the v0.3.0 cycle — save
migration dropping the supernova discovery — remains fixed and its
regression checks A29–A31 pass.)

**Test-harness bugs (not game bugs; fixed in the drivers):**
1. Station-2 proximity wait returned the *stale* Station-1 id — the
   wait now targets `nearStation.id==='station2'` specifically.
2. Station-2 name assertion searched `#stationBody` for "Halcyon";
   the name lives in `#stationSub` and is rendered **upper-case**
   ("HALCYON DOCKYARDS · DR MINOR · DOCKING CLAMP ENGAGED" — confirmed
   by direct probe). Assertion corrected; panel open/repair/fuel had
   already passed against the correct station.
3. The 3-leg route check referenced a driver-side variable inside a
   `page.evaluate` closure (Playwright closures don't capture) —
   targets are now passed as an explicit argument.
4. Environment incident: the sandbox service restarted mid-run,
   wiping `/tmp` (drivers + one results file) and killing the local
   servers. All drivers were reconstructed into `qa-v040/tools/`
   (durable), servers restarted, and **every driver was re-run from
   scratch** — all results in this report come from the post-restart
   runs against the final file (hash-verified unchanged).

## Screenshot-count discrepancy (v0.3.0) — RESOLVED

`ls qa-v030/*.png | wc -l` = **25 files**, and the v0.3.0 report's
inventory names all 25. The filenames run 01–19 and 21–26 — **number
20 was never used** (an unused slot in the capture sequence), so a
reader counting the highest number or scanning quickly could arrive
at 24/26 and doubt the total. The v0.3.0 claim of 25 was correct; a
correction note has been appended to `qa-v030/QA-REPORT.md`. For this
report, every screenshot filename is listed below and the count
matches the list exactly.

## Screenshot inventory — qa-v040/ (30 files, 1920×1080 unless noted)

`01-menu-1920x1080.png`, `02-cockpit-1920x1080.png`,
`03-binary-system-1920x1080.png`, `04-dyson-sphere-1920x1080.png`,
`05-megastructure-1920x1080.png`, `06-station-approach-1920x1080.png`,
`07-station-panel-1920x1080.png`, `08-anomaly-1920x1080.png`,
`09-supernova-flash-1920x1080.png`, `10-galaxymap-route-1920x1080.png`,
`11-mission-control-1920x1080.png`, `12-codex-1920x1080.png`,
`13-object-data-1920x1080.png`, `14-research-tree-1920x1080.png`,
`15-telescope-1920x1080.png`, `16-blackhole-tier1-1920x1080.png`,
`17-photomode-1920x1080.png`, `18-observatory-1920x1080.png`,
`19-galaxymap-filter-planets-1920x1080.png`,
`21-cockpit-1366x768.png`, `22-voidheart-ending-1920x1080.png`,
`23-chase-1920x1080.png`, `24-chase-shipevolution-1920x1080.png`,
`24-chase-shipevolution-stage3-1920x1080.png`,
`25-ruins-1920x1080.png`, `26-cockpit-1536x864.png`,
`27-station2-panel-1920x1080.png`,
`28-station2-approach-1920x1080.png`,
`29-chase-shipevolution-stage2-1920x1080.png`,
`30-soak-end-1920x1080.png`.
Count: **30 files** (two share the `24-` prefix — Driver A's evolution
shot and Driver B's stage-3 shot; there is no `20-` file, the same
unused slot inherited from the v0.3.0 naming scheme).

## Verified / partially verified / untested

**VERIFIED (automated evidence above):** all v0.3.0 regression scope;
Dyson rebuilt rendering + two-stage scan; station in-scene rendering +
both stations' full services; BH enhanced rendering + tiers +
emergency jump; Void Heart ending; route planner 3 legs; Evolution
stages 1–3 stats + visuals; save/load/Continue; v0.2-format and
genuine v0.3.0 save migration; 15 m 35 s soak with zero errors; HUD
non-overlap at 3 resolutions; offline audit (zero external requests
in all runs; zero `http` strings in the file); audio signal
signatures.

**PARTIALLY VERIFIED:** performance (continuous rendering proven;
headless FPS not representative of real hardware); Dyson/station/BH
animation smoothness (screenshots are single frames; motion was
observed only through successive automated captures, not human
viewing); Evolution stage visuals (stage 2/3 ship details are small
at chase distance — stats are exact, the halo ring is subtle in
frame).

**UNTESTED:** human listening test (audio is signal-verified only);
physical desktop hardware / real GPU; full 398-object codex
completion run; AURA clue lines for Transmissions II–VI individually
text-asserted (delivered through the verified say-queue during the
story run); deep scans on every planet type (same code path, verified
on one); each of the 7 space-weather types individually forced (the
supernova event is verified; a solar flare fired organically during
the stage-3 screenshot).

**Known cosmetic quirks (unchanged from v0.3.0, documented there
too):** in the bottom dash, the REACTOR value ("3.6 TW") and the
O₂ LIFE label wrap to two lines at the dash panel width. No
functional impact; left untouched in this polish pass to avoid
destabilising the dash layout this close to the bounty window.
