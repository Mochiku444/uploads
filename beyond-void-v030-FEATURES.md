# FEATURES — BEYOND THE VOID v0.3.0

Build: `game/index.html`, 168,366 bytes,
SHA-256 `2ae60e9f94de81ded2fc4a15d630b68793fcc264c26792b048a6c4621506e10e`.
Verification environment for everything marked VERIFIED: headless
Chromium (emulated) at 1920×1080 / 1536×864 / 1366×768, real DOM clicks
+ keyboard events + the game's own functions via `window.__BTV`,
**66/66 scripted checks passed, zero console errors**. See
`QA-REPORT.md` for method, evidence and the untested list.

## NEW IN v0.3.0 — VERIFIED WORKING

- **Space stations (×2):** proximity detection, X-to-dock panel, hull
  repair at ceil(missing/4) ⬡ (40→100 for exactly 15 ⬡), fuel brokerage
  (+35 for exactly 18 ⬡), contract-desk and upgrade-fitting links.
- **Dyson Sphere:** Deep-Field-Scanner gate, two-stage investigation
  (partial +30 ⬡ → full discovery + shell-fragment artifact), unique
  shell rendering, Object Data investigation stage.
- **Supernova event:** progenitor deep-scan triggers the cinematic
  (banner, flash, `stats.nova`), converts to a scannable Supernova
  Remnant; remnant scan verified. Contract m14 completes from it.
- **Ancient megastructure "The Cartographer Gate"** (Shattered Choir,
  r=290) + guaranteed megastructure contract path (m12).
- **Ancient ruins (×2)** with Cartographer lore descriptions.
- **Derelict expansion:** black-box + crew-log records generated per
  derelict, stored in `logsFound`, shown in the Discovery Log and
  Object Data panel; first derelict hides a secret (+1 artifact).
- **Cosmic anomalies (effects):** gravitational pull, spacetime shimmer
  overlay, radar jitter/interference, AURA warning on entry.
- **Binary star systems:** 12 in data; companion star orbits the
  barycentre with its own gradient glow + orbit ellipse (screenshot).
- **Deep planet scans:** second scan yields composition, atmosphere,
  life signs and surface feature (deterministic per planet), shown in
  the Object Data panel [Q] and rewarded (+10 ⬡ / +3 ◆).
- **Object Data panel [Q]** for any target: classification, rarity,
  status, BH range table, station docking info, Dyson stage, deep
  profile, recovered derelict records.
- **Discovery Rarity:** COMMON / RARE ×1.3 / EXOTIC ×1.6 / MYTHIC ×2.0
  research multipliers, recorded per discovery and shown in the log
  (artifact verified EXOTIC).
- **Explorer Rank:** CADET → MASTER CARTOGRAPHER by discovery count;
  PATHFINDER verified in-driver; +10% yield perk from PATHFINDER;
  rank shown in HUD, map, hangar and codex.
- **Ship Evolution:** stage 1 verified in-driver (wingtip beacons,
  +8 max velocity/stage in `stats()`); stages 2–3 same code path.
- **Cosmic Codex** archive tab: per-galaxy completion %, overall %,
  rarity explainer, Exploration Milestones checklist.
- **Route planner:** multi-leg queue with per-leg + total fuel, Jump
  Next Leg (executes and dequeues on arrival), Clear Route; **travel
  history** (last 12 arrivals) in the Galaxy Map.
- **Galaxy Map filters:** All / Planets / Anomalies / Phenomena /
  Discovered Only — actually filter system-chart markers.
- **Mission Control:** board summary (active/completed/rank),
  difficulty pills (EASY→EPIC), progress bars on available contracts.
- **Research tree presentation:** Tier I/II pills, tree connectors,
  parent-requirement labels (all 12 upgrades' effects re-verified).
- **4 new special contracts** (m11–m14) — all completed in-driver.
- **Adaptive HUD:** danger (BH tier 2 / anomaly), scanning and
  navigation emphasis classes, verified at BH tier 2.
- **Smooth camera transitions:** all 12 modes now ease through a
  smoothed camera state (snap on system change); warp adds FOV
  distortion + radial streaks; arrivals flash.
- **Planet rendering:** aurorae (habitable/frozen/crystal), moon
  shadows, crater fields (rocky/desert/rogue), second storm cell.
- **Nebula dust layer** (deterministic speckles) and ULTRA black-hole
  disk density (210 particles).
- **AURA expansion:** transmission clue lines after each unlock, rare-
  discovery lines keyed to rarity, anomaly warning, station/Dyson/
  ruins lines.
- **Audio expansion:** discovery arpeggio, scan-done two-tone,
  wormhole reverse-sweep, BH rumble oscillator, region-adaptive
  ambience (nebula/station/deep pad retuning), SFX rate limiter —
  all signal-verified programmatically (not listened to).
- **Save migration:** v0.2.0-format saves load with state intact; new
  fields default; deep-scan/Dyson-stage/remnant-conversion state
  persists across saves.

## PRESERVED FROM v0.2.0 — RE-VERIFIED IN v0.3.0 QA

Everything in the v0.2.0 FEATURES-WORKING list remains present and was
regression-tested where the v0.3.0 drivers touched it: menu/Continue/
Hangar/Archive/Settings/Credits, inertial flight, dash buttons and all
4 switches, scan→discovery loop, in-system warp (stop distance
re-measured), hyperspace jumps, Galaxy Map dossiers and jump costs,
all 12 cameras, Photo Mode capture, the original 10 contracts, the
Research Lab, Transmissions I (and now II–VI), black-hole tiers +
emergency jump, all 5 original archive tabs, hangar themes/lights,
settings incl. live ULTRA switch, pause/save, save→reload→Continue,
HUD, toasts, offline behaviour (zero external requests, zero `http`
strings in file).

## NOT VERIFIED / NOT TESTED

See QA-REPORT.md "NOT tested / unfinished" — headline items: human
listening, physical hardware, full-codex completion run, long soak,
Ship Evolution stages 2–3 visuals, Station 2 docking, routes >2 legs,
AURA clue lines II–VI individually asserted.
