# QA REPORT — BEYOND THE VOID v0.2.0

**Date:** 2026-12-03 · **Build:** `game/index.html` — **132,963 bytes**,
SHA-256 `fe6ffc9e0551e9656fa0e708dbbeae1519280884133be6e329b8eb815bbf4434`,
single self-contained file, in-game version string `0.2.0`.
**Status:** local preparation build only. No GitHub repository created,
nothing submitted (official bounty repo must not exist before Fri
2026-12-04 19:00 WIB).

## Method (honest labeling)

- **Headless Chromium** (`chrome-headless-shell`, CDP protocol) driving the
  real game over a local HTTP server at **1920×1080** (plus a 1366×768
  device-metrics pass). This is **emulated/headless testing — NOT a
  physical-device test**, and headless frame rates are not representative
  of real desktop hardware.
- A scripted driver played the game through its own UI: real DOM clicks on
  buttons/switches/selects/sliders, real keyboard/mouse events for flight,
  canvas mouse events for the Galaxy Map. Console errors, page exceptions
  and network requests were captured via CDP throughout.
- Screenshots were visually inspected by the developer agent (before/after
  comparison against `qa/` v0.1.0 shots).
- Raw machine-readable results: `qa-results.json` (main 68-check run),
  `qa-results-supplement.json` (9-check supplement).

## Results — summary

| Run | Checks | Passed | Console/page errors |
|---|---|---|---|
| Main interaction run | 68 | 64 (4 flagged — all resolved below) | **0** |
| Supplement (archive tabs, scanner gate, spectral audio, clock) | 9 | 9 | **0** |
| Toast-cap re-run (rapid camera cycling, telescope + BH re-shots) | 3 assertions | 3 | **0** |
| Exact-sequence scanner-gate re-run (after scanT fix) | 1 | 1 | **0** |
| 1366×768 dash-fit re-run (after short-viewport fix) | 1 | 1 | **0** |

The 4 flags in the main run, and how each was resolved with evidence:

1. *"Archive: all 5 tabs render content"* — threshold artifact: the Photos
   tab's honest empty-state text is 47 characters (my check demanded >60).
   Supplement verified every tab renders its own content (log 105, photos
   47 "No photographs yet…", achievements 586, story 796, encyclopedia
   1,619 chars). **Not a game bug.**
2. *"SCANNER switch OFF blocks scanning"* — the gate actually worked
   (scanOn=false, no scan started, discoveries unchanged); the check failed
   because the game's scan timer rested at **−0.016** after a completed
   scan instead of 0. **Real micro-bug, fixed** (timer now clamps to 0);
   exact-sequence re-run passes with `scanT=0`.
3. *"Scan ping audible-band"* — measurement-method artifact: the continuous
   ambient pad dominates a raw FFT peak (43 Hz). Spectral-difference
   measurement (see Audio) shows the ping clearly at **1,292 Hz**, +153
   spectrum units above the bed. **Not a game bug.**
4. *"Extended session t>60"* — my threshold ignored that the test itself
   reloads the page mid-run (the session clock resets on reload by design).
   Post-reload the clock advanced continuously (t=29 s and rising at check
   time; supplement confirms continuous advance). **Not a game bug.**

## Improvement verification (Rama's items 1–5, before → after)

1. **Cockpit object size** — v0.1.0 spawn frame: ice giant ≈55 px dot.
   v0.2.0 (`02-cockpit`): the same ice giant is a ~230 px sphere filling the
   centre of the panoramic view, moons and system star clearly visible;
   planets/stars/black holes/nebulae all scaled up (factors in CHANGELOG).
2. **HUD fonts** — verified in computed style (`#resBox` = 15 px) and
   visually in every screenshot; 1366×768 pass confirms no HUD collisions
   (resBox/compass, resBox/sysBox, objBox/shipBox all non-overlapping) and,
   after the short-viewport fix, every dash button/switch inside the
   viewport (Photo/Camera bottom = 735/768 px, switches = 760/768 px).
3. **Telescope** — teleUI now docked at the left edge (rect left = 14 px);
   geometric check confirms teleUI, camera panel and toasts all stay
   outside the central 300×300 px object area; `08-telescope` shows the
   ice giant huge and fully unobstructed. Camera panel auto-dims after
   3.5 s and collapses on click (both verified).
4. **Galaxy Map** — design unchanged; names now bold 12.5 px and visibly
   legible in `09-galaxymap` (compare v0.1.0 `qa/06-galaxymap`), object
   labels 12 px, side panel 13.5 px.
5. **Black hole** — `21-blackhole-tier1`: event horizon + photon ring +
   lensing arcs + jets now span ~350 px at 1,000 u (was ~90 px in v0.1.0);
   `22-blackhole-tier2` shows the danger tier. Toasts dock at the right
   edge (rect left = 1,556 px) and camera toasts can no longer stack —
   after 12 rapid camera changes exactly 1 camera toast exists and the
   stack never exceeds 4.

## What was genuinely tested (all in headless Chromium, real game)

- **Every clickable control in the game**, by real DOM click: menu
  (New/Continue/Hangar/Archive/Settings/Credits), hangar theme + interior
  light buttons (verified `--accent` change and pillar-light colour),
  archive's 5 tabs, settings (preset select incl. live ULTRA switch,
  bloom, nebula, volume, sensitivity, invert-Y, theme, mute on/off),
  dash buttons (Scan, Warp, Jump, Map, Photo, Camera), all 4 dash
  switches, Mission Board Accept buttons, Research Lab Install button,
  Galaxy Map galaxy buttons / canvas system click / System Chart /
  wheel zoom / back button / Hyperspace Jump button, Photo Mode
  exposure + filter + Capture + Exit, pause menu (Save, Settings,
  Resume), story modal close, ending-path scan, all overlay ✕ buttons.
- **Gameplay paths end-to-end:** flight (W thrust + mouse-drag look via
  real input events), scan ×3 → contract *First Survey* accepted →
  **completed**, in-system warp, hyperspace jump via map button
  (sys1 → sys46), story Transmission I decoded + modal, black-hole
  tier 1 → tier 2 → emergency jump (hull 100 → 91), upgrade purchase with
  real stat change (maxSpeed 130 → 175), photo capture stored.
- **All 12 camera modes** selectable with correct names; dash Camera
  button cycles 1→11→0 in order.
- **Save integrity:** save → page reload → load → state restored exactly
  (res 575, discoveries 5, system, story 1, upgrades 1 all matched).
- **Console:** zero errors / zero exceptions across all runs.
- **Offline audit:** CDP Network capture for a full session recorded
  exactly **2 requests, both for the local page itself** (initial load +
  reload); **zero external requests**. Static audit: the file contains
  zero occurrences of `http`, zero external `src`/`href`/`@import`.
- **Performance (headless, caveat):** rAF-measured 39 fps at HIGH and
  33 fps at ULTRA in the cockpit scene inside headless Chromium with
  software rendering. Real GPU hardware will differ substantially;
  treat these numbers only as "renders continuously, no death spiral".

## Audio — programmatic signal verification (NOT human listening)

Method: an `AnalyserNode` was tapped onto the game's master gain in the
running page. Two measurement styles were used: time-domain RMS/peak, and
spectral difference (FFT minus the ambient bed's spectrum, 2048-pt FFT @
44.1 kHz). Measured results:

| Sound | Result |
|---|---|
| Ambient bed (pad + reactor hum + ventilation) | RMS 0.0154, peak 0.026 — continuous non-silent signal |
| Engine hum (setEngine 220, boost) | RMS 0.0137 combined with bed; low-frequency content present (<600 Hz) |
| Scan ping | Spectral peak **1,292 Hz**, +153 units above bed (design: 1,320 Hz sweep) |
| Warp sweep | Strong broadband energy, +158 units above bed, peak diff at 172 Hz during sweep |
| Alarm | Spectral peak **883 Hz**, +110 units (design: 520 Hz square ×2 — measured peak includes harmonic content) |
| AURA chirp | Spectral peak **668 Hz**, +94 units (design: 660/880/1,174 Hz sequence) |

**This proves the audio graph produces the intended signals. It is NOT a
listening test** — no human (or agent) has heard this build; perceived
balance, harshness and mix quality remain **untested**.

## Bugs found in v0.2.0 QA and fixed

1. **Toast pile-up** (found by screenshot inspection): rapid camera
   changes stacked 15+ toasts down the right edge. Fixed: camera toasts
   replace, global stack capped at 4. Re-verified.
2. **1366×768 dash overflow** (found by screenshot inspection): enlarged
   fonts pushed Photo/Camera buttons and switches below the fold.
   Fixed with a ≤820 px-height media query (taller dash, tighter
   padding). Re-verified geometrically.
3. **Scan timer resting at −0.016** (found by the gate check): clamped
   to 0 on completion. Re-verified.
4. (From the improvement work itself) **Warp button** previously fired a
   synthetic keyboard event — rewired to call the warp routine directly;
   **SCANNER/COMMS switches** were decorative — now functional.

## Remaining limitations / NOT tested

- **No physical-hardware test.** Everything above is headless/emulated.
  A human opening the file in desktop Chrome on a real PC remains the
  final pre-submission check.
- **Audio not listened to** (see above) — signal-verified only.
- **Headless FPS is not representative** of real desktop performance.
- Long-session soak beyond ~3 minutes of continuous play not performed;
  warp/jump economy over a full multi-hour expedition not simulated.
- The Void Heart endgame (Transmissions II–VI → reveal → final scan) was
  not played end-to-end in this round; Transmission I, the reveal logic
  path and the final-object scan handler were code-reviewed and the
  chain's first step executed. (v0.1.0 QA likewise verified step 1.)
- Screenshots are from emulated Chromium rendering; pixel-identical
  output on real Chrome/GPU is expected but not proven.

## Screenshots in this folder (all 1920×1080 unless noted)

`01-menu`, `02-cockpit`, `02b-cockpit-after-reload`, `03-freelook`,
`04-chase`, `05-cinematic`, `06-inspection`, `07-panoramic`,
`08-telescope`, `09-galaxymap`, `10-galaxymap-system`, `11-planetobs`,
`12-flyby`, `13-photomode`, `14-observatory`, `15-missions`, `16-lab`,
`17-archive`, `18-hangar`, `19-settings`, `20-pause`,
`21-blackhole-tier1`, `22-blackhole-tier2`, `23-cockpit-1366x768`.
