# FEATURES — BEYOND THE VOID v0.5.0 "The Listening Dark" (Cosmic Horror H1)

Build: `game/index.html`, 199,940 bytes,
SHA-256 `abb68bb67b793e53f642f59c50490ddb0e0e210989175a1f6e6df4271abba99f`.
Byte-identical copy: `beyond-the-void-v050.html` (same SHA-256).
Baseline preserved: `backup/game-v040-stable.html` (SHA-256
`0706d7d8…`, untouched) and `backup/game-v030-stable.html`
(SHA-256 `2ae60e9f…`, untouched).

Verification environment for everything marked VERIFIED: automated
headless Chromium (emulated) at 1920×1080 / 1536×864 / 1366×768, real
DOM clicks + keyboard events + the game's own functions via
`window.__BTV`. **Regression Driver A 41/41, Driver B 33/33, migration
driver 15/15, H1 drivers 17/17 + 37/37 + 16/16 + 12/12 + 5/5, 15m37s
soak with 0 errors and 0 external requests.** See `QA-REPORT.md` for
the 33-criterion checklist, method, bugs found/fixed, and the honest
untested list. This is automated/emulated testing — NOT a manual
playtest and NOT physical-hardware testing. Audio is verified by
signal analysis only (AnalyserNode), never by human listening.

## NEW IN v0.5.0 — COSMIC HORROR H1 (presentation layer only)

- **Fear Tier system (VERIFIED):** T0 SERENE · T1 UNEASE · T2 DREAD ·
  T3 THE HOLLOW · T4 THE WATCHING, computed once per second from
  galaxy depth, story progress, codex knowledge, explorer rank and
  transient proximity signals; ≥8-point/20 s downgrade hysteresis,
  10 s minimum dwell. Score arithmetic verified against the plan §2.3
  formula in scripted scenarios plus exact boundary cases
  (12/15/34/35) and a live-play transition log.
- **Reality Distortion D1–D8 (VERIFIED):** star vanish–return, nebula
  drift, compass jitter, radar phantom, UNVERIFIED map marker, light
  misbehaviour (D6 veil), stardate shimmer, audio detune veil. The
  complete-gameplay-state invariant (deep snapshot of state, stats,
  every system object, routes, missions, story) held for every effect
  individually and in sequence at T1–T4; the DISTORT section passes a
  12-pattern static audit. Phantoms are never targetable and the map
  phantom yields no route/fuel value when clicked. Numeric readouts
  are never falsified (compass heading stays truthful during D3).
- **Psychological Events (VERIFIED):** 14 gated events with per-event
  cooldowns (600–3600 s), 75 s global gap, rolling 4-per-30-min cap,
  10-per-session ceiling, no-consecutive-repeat rule, and zero fires
  across all 9 suppression contexts (warp, BH tier 2, supernova,
  overlay open, paused, story-modal grace, fresh game, post-arrival,
  photo mode, menu). Simulated 3 h runs at T2 and T4 respect every cap.
- **AURA Uncertainty (VERIFIED):** 24 interpretive lines in 7
  categories via per-category shuffle-bags (no repeat before pool
  exhaustion, no adjacent repeats across 140 interleaved calls),
  1-per-45 s cap (90 s REDUCED), drop-if-queue-≥3, queue never
  exceeds 4 in a forced 14-event storm. Gradual-change markers fire
  exactly once at exposure 1/4/8 and never re-fire after save/load.
  AURA's operational/factual channel is untouched and stays accurate
  at T4 (warp/scan/dock sequences emit zero uncertainty lines).
- **Horror Intensity setting (VERIFIED):** Settings → ON / REDUCED /
  OFF governing the whole horror layer. REDUCED measurably halves all
  four channels — distortion (strength ×0.5, gaps ×2, cooldowns ×2,
  D5/D8 disabled), events (gap 150 s, rolling 2/30 min, ceiling 5),
  uncertainty dialogue (1/90 s), and tier-driven ambience (filter
  offset, pad gain multiplier, rumble floor all halved per tier —
  all 15 mode×tier cells measured exact). OFF suppresses every horror
  channel, ends in-flight effects immediately, silences pending
  uncertainty lines, and persists across save/load (as does REDUCED).
- **Margin Notes codex (VERIFIED):** 6 notes in the Archive story
  tab below the transmissions; locked notes read "Not yet
  encountered." Unlocks verified through their real mechanisms:
  Transmission III → hc_voice, V → hc_silence, VI → hc_cage
  (explicitly labelled UNVERIFIED speculation), first derelict
  black-box recovery → hc_names, first observatory scan →
  hc_answered; hc_heart's hook verified in the final-object scan
  branch with the ending itself regression-verified end-to-end.
- **Save compatibility (VERIFIED):** 7 new persisted fields +
  `settings.horror`, saveVer 3→4. Genuine saves produced by playing
  the real v0.3.0 and v0.4.0 builds load with all prior state intact
  and H1 fields at defaults; round-trip re-save yields saveVer 4.
  Fresh expeditions start with all H1 fields at defaults, tier T0.
- **Preset independence (VERIFIED, R2):** graphics presets scale
  rendering cost only — preset cycling leaves `settings.horror`
  bit-identical at every Horror Intensity value, ULTRA re-enables
  nothing when OFF, distortion strength is identical across presets
  within a mode, and at LOW the D1/D2 effects remain eligible for
  every qualifying object with measurably applied effect (star alpha
  0.06; nebula drift matching the latched formula) — only the update
  rate is latched to the 1 s tick.

## UNCHANGED FROM v0.4.0 (regression-verified 80/80)

All v0.4.0 content and systems: 6 transmissions, describe() texts,
events, missions, upgrades, achievements, rewards, ending text —
byte-identical to the v0.4.0 baseline (11 protected regions diffed).
Dyson Sphere, black holes, stations, Ship Evolution, route planner,
photo mode, cameras — Driver A 41/41 + Driver B 33/33 re-run
unchanged; the five showcase frames are compositionally unchanged
at T0 (thumbnail correlation 0.970–1.000).

## NOT VERIFIED / NOT TESTED

- Audio is signal-verified only (frequency signatures, gain caps,
  ambience quantities via debug readout) — never human-listened.
- No physical-hardware or real-browser playtest; headless FPS under
  parallel test load is not representative of real machines.
- hc_heart's unlock was verified by hook inspection plus the
  regression ending run, not by a dedicated scripted final-object
  scan assertion.
- In the 15m37s soak, 0 psychological events fired organically
  (13 distortion effects did; tier reached T4). The soak's play
  pattern is suppression-heavy (warps, panels, arrivals); event
  firing machinery is proven by the scripted cap/suppression suites.
