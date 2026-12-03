# FEATURES — BEYOND THE VOID v0.2.0

Build: `game/index.html`, 132,963 bytes,
SHA-256 `fe6ffc9e0551e9656fa0e708dbbeae1519280884133be6e329b8eb815bbf4434`.
Verification environment for everything marked VERIFIED: headless Chromium
(emulated) at 1920×1080 / 1366×768, real DOM clicks + real input events,
zero console errors. See `QA-REPORT.md` for evidence and method.

## VERIFIED WORKING (executed in the running game)

- Main menu: New Expedition, Continue (incl. honest "no save" toast),
  Hangar, Archive, Settings, Credits — all open/close correctly.
- Flight: W thrust, mouse-drag look (real input events), inertial physics.
- Cockpit dash: Scan / Warp / Hyperspace / Galaxy Map / Photo / Camera
  buttons — all functional.
- Dash switches: SHIELD (regen + BH damage routing), SCANNER (now gates
  scanning), COMMS (chirp + comms-log gating), FLOOD (glass/flood light).
- Scan → discovery loop on planets and stars; rewards (Research/Isotopes/XP).
- In-system warp to targeted object; hyperspace jumps (dash, map button,
  and J key path via `startJump`).
- Galaxy Map: galaxy switching (5 galaxies), system click → dossier +
  fuel cost, System Chart view, wheel zoom both levels, route/targeting,
  jump from map.
- All 12 camera modes with correct names; Camera button full cycle;
  telescope wheel zoom (3 → 3.6 measured, up to ×4 used in screenshots);
  camera panel auto-dim + click-collapse.
- Photo Mode: P entry, exposure slider, filter select, FOV, CAPTURE
  button stores photo in collection, Exit returns to cockpit camera.
- Missions: board lists 10 contracts; Accept works; *First Survey*
  completed end-to-end (3 scans → rewards + toast + AURA line).
- Research Lab: Install button purchases upgrade; stat effect measured
  (maxSpeed 130 → 175 for Ion Drive Tuning).
- Story: Ancient Transmission I scanned → decoded → modal → close;
  out-of-sequence protection retained from v0.1.0.
- Black holes: tier 1 observation at 1,000 u, tier 2 danger at 700 u
  (threat = CRITICAL), gravitational pull, emergency jump inside 330 u
  (hull 100 → 91, system changed).
- Discovery Archive: log (real entries), photos, achievements, story
  timeline, encyclopedia — all 5 tabs render.
- Hangar: ship stats table, cockpit theme buttons (accent colour change
  verified), interior light buttons (pillar light change verified).
- Settings: graphics preset (live, incl. ULTRA), bloom toggle, nebula
  density, volume, mute on/off, mouse sensitivity, invert-Y, theme —
  all verified to change live state.
- Pause menu: Esc open, Save (localStorage written), Settings, Resume.
- Save → reload → Continue: state restored exactly (resources,
  discoveries, system, story progress, upgrades).
- HUD: resources, system info, contract tracker, ship bars, compass,
  threat indicator, target tracker — all live; enlarged fonts verified
  in computed style; no collisions at 1920×1080 or 1366×768.
- Toasts: right-edge dock, camera toasts replace (max 1), stack cap 4.
- Offline: zero external network requests in a full instrumented
  session; zero external references in the file.
- Audio (programmatic signal verification only): ambient bed, engine
  hum, scan ping (~1,292 Hz), warp sweep, alarm, AURA chirp all produce
  measured, correctly-placed signal through an AnalyserNode tap.
- Universe: 6 galaxies (5 + hidden Void Heart), 55 systems, 391 objects.

## NOT VERIFIED / NOT TESTED (honest list)

- **Human listening test of audio** — signal-measured only; mix quality
  by ear is unknown.
- **Physical desktop hardware** — all testing is headless/emulated;
  real-Chrome-on-PC behaviour and true GPU frame rates unverified.
- **Full story chain end-to-end** — Transmissions II–VI, Void Heart
  reveal, final-structure scan and ending banner were not played
  through in this round (step 1 executed; remainder code-reviewed).
- **Wormhole transit** — not executed in the v0.2.0 runs (verified in
  v0.1.0-era code review only; unchanged code).
- **All 10 contracts to completion** — only *First Survey* completed
  end-to-end; others verified for listing/acceptance/progress plumbing.
  (BH-time and photo contracts' counters were exercised incidentally.)
- **All 12 upgrades** — only Ion Drive Tuning purchased in-driver;
  others verified as rendered with correct cost/lock states.
- **Long-session soak** (>3 min continuous) and full fuel-economy
  balance over a complete expedition.
- Space-weather events beyond those that fired naturally during runs
  (event system fired toasts/AURA lines were observed; each of the 7
  event types was not individually forced).
