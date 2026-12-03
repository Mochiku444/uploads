# BEYOND THE VOID — COSMIC HORROR STAGE H1
## Implementation Plan: "The Listening Dark" (Fear Tiers · Reality Distortion · Psychological Events · AURA Uncertainty)

**Status: PLAN ONLY — no code has been modified, no build created, nothing uploaded.**
**Approval gate: nothing in this plan is implemented until Rama explicitly approves it.**

---

## 0. Baseline verification (performed read-only, 2026-12-03)

| Item | Value |
|---|---|
| Official baseline | **v0.4.0 "The Silent Shell Update"** |
| Baseline file | `game/index.html` — **174,719 bytes** |
| Baseline SHA-256 | `0706d7d8a5887d83b587883ba0fb5fc7a7526842c6d34293861283190469f3d7` — **verified by direct `sha256sum` in this planning session; matches the declared value exactly** |
| Identical copy | `beyond-the-void-v040.html` — same SHA-256, verified in the same check |
| Previous-generation backup | `backup/game-v030-stable.html` — SHA-256 `2ae60e9f94de81ded2fc4a15d630b68793fcc264c26792b048a6c4621506e10e`, verified unchanged |
| In-game version anchor | `window.__BTV.VERSION:"0.4.0"` (game/index.html L1962) |
| Source size | ~1,970 lines, single self-contained offline HTML file, zero external requests |

All line numbers below refer to the v0.4.0 baseline file as inspected for this plan.

---

## 1. Baseline & protection

### 1.1 Baseline declaration
v0.4.0 is the official, frozen baseline for all Cosmic Horror work. H1 is an
**additive layer** on top of it. No v0.4.0 feature, text, price, reward,
mission, upgrade, or ending may be removed, rewritten, or rebalanced by H1.

### 1.2 Protection steps (to be executed at the START of the future build stage, before any edit)
1. Copy `game/index.html` → `backup/game-v040-baseline.html`; verify its
   SHA-256 equals `0706d7d8…469f3d7` and record the hash in the build's
   CHANGELOG entry. (v0.3.0 backup `backup/game-v030-stable.html` is never
   touched.)
2. All H1 work happens on a working copy; `backup/game-v040-baseline.html`
   and `backup/game-v030-stable.html` are read-only for the whole stage.
3. Text-integrity guard: the literal strings of `TRANSMISSIONS[0..5]`
   (L733–738), the `describe()` cases for `derelict`, `observatory`,
   `anomaly`, and the `final` structure (L708ff), and the ending text in
   `completeScan()`'s `o.final` branch (L~1233) are extracted to a
   reference file before editing; the H1 QA stage diffs them against the
   finished build — they must be byte-identical (see §9, test T-H1-10).

### 1.3 Version & file lineage
- H1 ships as **v0.5.0 "The Listening Dark"** (v0.4.0 is the polish pass;
  the proposal's suggested name/version is adopted).
- Deliverables at build time follow the established lineage:
  `game/index.html` (working build) + byte-identical copy
  `beyond-the-void-v050.html`; QA in a new `qa-v050/` folder. The v0.4.0
  files remain untouched in place.
- In-game version updates: `__BTV.VERSION:"0.5.0"` (L1962) and the
  CHANGELOG gains a v0.5.0 entry. No other version strings exist.

### 1.4 Save compatibility (hard requirement)
- Save key stays **`btv_save_v1`** (unchanged since v0.1.0; `saveGame()`
  L1364, `loadSave()` L1374, `hasSave()` L1392).
- `saveVer` bumps **3 → 4** in `saveGame()`. `loadSave()` in the baseline
  already tolerates missing fields via the `d.field || default` pattern
  (explicit v0.3.0-migration comment at L~1380); H1 follows the same
  pattern for every new field — **no field is renamed, repurposed, or
  removed**, so:
  - a genuine **v0.3.0 save** (saveVer 3, produced by the real v0.3.0
    backup build, as in the v0.4.0 migration driver) loads in v0.5.0;
  - a genuine **v0.4.0 save** (saveVer 3) loads in v0.5.0;
  - a v0.5.0 save re-saved by v0.5.0 round-trips at saveVer 4.
- H1 mutates **no universe objects** (no new object types, no type
  conversions), so — unlike the supernova `converted[]` precedent — H1
  needs **no re-application block** in `loadSave()`. This is a deliberate
  design constraint of H1, not an oversight.
- New fields are listed exhaustively in §7.3. `startGame(true)`'s fresh
  reset `Object.assign(S,{…})` (L1671ff) must reset every new field, and
  the object-reset loop beside it needs no H1 additions (no new objects).

---

## 2. Fear Tier system

### 2.1 Concept
One computed scalar, `FEAR.score`, evaluated **once per second** on the
existing 1-second audio tick cadence (`S._auTick` block in `update()`,
L~1788), mapped to five named tiers. The player is never shown a horror
meter. The tier is *felt*: ambience thins, AURA's interpretive confidence
erodes, instruments occasionally lie **cosmetically**, and psychological
events become eligible. The tier changes **presentation and eligibility
only** (see §2.5).

### 2.2 Tiers

| Tier | Name | Score band | Character |
|---|---|---|---|
| T0 | **SERENE** | 0–14 | v0.4.0 exactly as-is. No horror systems active. |
| T1 | **UNEASE** | 15–34 | First sensor ghosts; AURA occasionally uncertain; ambience cools slightly. |
| T2 | **DREAD** | 35–54 | Distortion at full H1 strength; choir motif possible; AURA recommends caution. |
| T3 | **THE HOLLOW** | 55–74 | Events at highest H1 frequency; AURA uncomprehending at times; map/radar phantoms appear. |
| T4 | **THE WATCHING** | 75–100 | Reserved for the Void Heart galaxy and deepest stacked conditions. Everything at cap; AURA protective. |

### 2.3 Input signals (all read-only reads of existing state)

**A. Exploration depth (persistent, from `S`)**
| Signal | Source anchor | Points |
|---|---|---|
| Galaxy of current system | `curSys().galaxy` via `GALAXIES[]` (L570) | Aurora Veil +0 · Halcyon Reach +10 · Ember Throne +25 · Shattered Choir +35 · Pale Expanse +50 · Void Heart (idx 5) +80 |
| Transmissions decoded | `S.story` (0–6) | +3 each (max +18) |
| Horror codex entries unlocked | `S.horrorCodex.length` (new, §7.3) | +2 each (max +20) |
| Explorer rank | `rankIdx()` (L1172) | +2 per rank above CADET (max +12) |

**B. Travel conditions (transient, recomputed each tick)**
| Signal | Source anchor | Points |
|---|---|---|
| Anomaly in system & within 1,600 u | anomaly block in `update()` (L~1778), `S.anomNear` | +15 |
| Black hole within 2,600 u / tier 1 / tier 2 | BH block in `update()` (L~1768), `S.bhTier` | +10 / +15 / +30 |
| Derelict within 1,500 u | `curSys().objects`, `dist3()` (L474) | +10 |
| Ancient site within 1,500 u (ruins / megastructure / dyson / observatory / story source) | object `type` scan | +8 |
| Deep field: >3,800 u from the system star (objects[0]) | `dist3(S.pos, star.pos)` | +8 |
| Unvisited system, first 60 s after arrival | `S.visited[sysId]`, arrival timestamp (§7.3 runtime) | +6 |
| Nebula immersion (inside 2,400 u of a nebula — the existing `AU.setRegion` test, L~1791) | object scan | +5 |

Score is clamped 0–100. All inputs are *reads*; `FEAR` writes nothing
outside its own runtime object.

### 2.4 Hysteresis & transition discipline
- **Upgrades are immediate** (crossing a threshold upward applies at the
  next 1 s tick).
- **Downgrades are damped:** the tier only falls when the score has stayed
  **≥8 points below** the current tier's floor continuously for **20 s**
  (`FEAR.holdT` accumulator, reset whenever score re-enters the band).
- **Minimum dwell:** no tier change (either direction) more often than
  once per **10 s**, except a jump of two or more bands upward (e.g.
  jumping into the Void Heart galaxy), which applies immediately.
- **Announcement:** upward crossings into T2, T3, T4 each trigger at most
  **one** AURA line per system visit (runtime flag `FEAR.announced[sysId]`),
  drawn from the §5 "gradual change" pool. T0/T1 crossings are silent.
- Worked examples:
  - *Home system, new game:* galaxy +0, story 0, nothing near → score 0 → **T0**.
  - *Ember Throne, story 3, anomaly 1,200 u away:* 25 + 9 + 15 = 49 → **T2**.
  - *Pale Expanse, story 6, 3 horror codex entries, derelict nearby:*
    50 + 18 + 6 + 10 = 84 → **T4** (the deepest non-Void-Heart stack).
  - *Leaving the anomaly's range in example 2:* score falls to 34; T2's
    floor is 35, and 34 is not ≥8 below it, so the tier **holds at T2**
    until score ≤26 for 20 continuous seconds → no flicker at boundaries.

### 2.5 What each tier changes — and what it NEVER changes

| Lever | T0 | T1 | T2 | T3 | T4 |
|---|---|---|---|---|---|
| `AU.setRegion` variant | existing (`deep/nebula/station`) | + `dread1`: pad filter −60 Hz | `dread2`: −140 Hz, pad gain −15% | `dread3`: −220 Hz, pad gain −30%, rumble floor 0.008 | `dread4`: −300 Hz, pad gain −45%, rumble floor 0.016 |
| Ambient AURA probability (`update()` L1804, `dt*.006` base) | ×1.0, `AURA_AMBIENT` only | ×1.0, + uncertainty pool eligible | ×0.8, uncertainty pool weighted | ×0.65 | ×0.5 (silence is a feature) |
| Psychological events (§4) | none | eligible, intensity ≤1 | eligible, intensity ≤2 | eligible, intensity ≤3 | eligible, intensity ≤3, shortest cooldowns (still capped, §4.3) |
| Reality distortion (§3) | off | strength ×0.5 | ×0.8 | ×1.0 | ×1.0, phantom map marker eligible |
| Cockpit tint | galaxy `amb` as today | as today | `--tint1` desaturated one step toward `#1d2f45` | two steps | Void-Heart violet retained in galaxy 5; elsewhere two steps + vignette +4% opacity |
| AURA interpretation tier (§5) | Confident | Confident/Uncertain | Uncertain | Uncertain/Uncomprehending | Uncomprehending/Protective |

**NEVER changed by tier, at any value:** `stats()` outputs (speed, scan
range, shield/hull maxima, fuel efficiency, yields), all prices and costs
(`UPGRADES`, station `repairHull()`/`buyFuel()` L1415/L1420), all rewards
(`REWARDS` L1160, `completeScan()` accounting), fuel burn rates, damage
numbers (BH pull `9000/(d*.09+40)`, shield drain 7/s, anomaly pull
`2600/(da*.12+30)`), mission definitions/progress, XP/level math
(`addXP()` L703), and every probability in the cheerful `EVENTS` table
(L1342). The Fear system has **no write path** to any of these; §9 test
T-H1-02 asserts it.

---

## 3. Reality Distortion system

### 3.1 THE ABSOLUTE RULE (engineering invariant)

> **Distortion is a pure presentation-layer overlay. The `DISTORT` module
> may only READ game state and WRITE to presentation sinks: CSS style
> properties of dedicated overlay elements, local variables inside draw
> calls, canvas pixels on the radar/map canvases, and `AU` presentation
> parameters. It must NEVER write to — directly or indirectly — ship
> position or velocity (`S.pos`, `S.vel`), fuel/energy/hull/shield
> (`S.fuel` …), resources, `S.targetObj` / `S.targetSys`, `S.warp`,
> collision or proximity state (`S.bhTier`, `S.anomNear`,
> `S.nearStation`), any object's `pos`/`type`/`scanned` flags, mission,
> story, or save state, or jump/warp arrival outcomes (`arriveSystem()`
> L1323, `startJump()` L1311, `startWarpTo()` L1317, `routeJump()`
> L1301). If an effect cannot be implemented inside that boundary, the
> effect is cut, not the boundary.**

Precedent in the baseline: the anomaly/BH presentation already works this
way — `$("bhdistort").style.opacity = …` (L1793) and the radar jitter
`jx/jy` locals in `drawRadar()` (L1899) alter pixels, never state. H1
generalises exactly that pattern.

### 3.2 Effect list (each: sink, mechanism, why it is provably cosmetic)

| # | Effect | Sink & mechanism | Cosmetic proof |
|---|---|---|---|
| D1 | **Star vanish–return**: one backdrop star (or the system star's glow) fades out 4–9 s, returns | Local alpha multiplier returned by `DISTORT.starAlpha(o,t)` consulted inside `drawGalaxyBackdrop()` (L1102) / `drawStarObj()` (L832); result used only in the `drawGlow`/fill alpha of that call | The object's `pos`, `r`, `scanned` are never touched; targeting uses `nearestObject()` over `pos`, not pixels |
| D2 | **Nebula shape drift**: nebula radius/breathing subtly wrong (±6%, slow) | Local `base` multiplier inside `drawNebula()` (L1093), phase keyed by `o.id` hash | Same pattern as the existing `S.settings.neb` size factor already applied there |
| D3 | **Compass strip jitter**: strip slides ±3 px in brief tremors | `refreshHUD()` (L1907): an additive pixel term in the existing `strip.style.transform` computation | The HDG **numeric readout is always the true heading**; only the decorative strip position trembles. Rule: *no numeric readout is ever falsified* (also D7) |
| D4 | **Radar phantom contact**: a hollow violet diamond blip appears at a random bearing, drifts slightly, fades in 4–8 s | Drawn inside `drawRadar()` (L1892) from `DISTORT.phantom{x,z,until}` runtime data, alongside the existing anomaly jitter locals | It is never inserted into `curSys().objects`; `nearestObject()`, targeting, scan and warp iterate `objects` only — a phantom **cannot be targeted, scanned, warped to, or collided with**, by construction |
| D5 | **Phantom map marker** (T3+): one dashed-ring marker labelled `UNVERIFIED CONTACT` on the Galaxy Map | Drawn inside `drawMap()` (L1525) from runtime data; map click handling iterates real systems only, so the marker is **non-interactive** — clicking it does nothing, and a caption under the map reads "1 unverified contact — no navigational data" | `GALAXIES` is never mutated; `fuelBetween()` (L1294) can never price it; `addRoute()`/`routeJump()` can never select it |
| D6 | **Light misbehaviour**: cockpit tint desaturates/shifts for 6–12 s; star glow colour temperature shifts one step | New overlay div `#distortFx` modelled exactly on `#bhdistort` (CSS L36, element L262), opacity written beside the existing L1793 presentation line; tint via a CSS variable set on `document.documentElement.style` (same mechanism as `setLight()` L1515) | Pure CSS compositing; the render loop's geometry is untouched |
| D7 | **Clock-skew shimmer**: the stardate digits visually shimmer (character-level flicker) for ~3 s | `refreshHUD()` writes a *decorated copy* of the stardate string to `#stardate` while `DISTORT.clockSkew` is active | `S.stardate` itself is never offset; the true value returns verbatim when the effect ends. (Deliberately weaker than falsifying the number — trust rule in D3) |
| D8 | **Audio detune/static veil**: pad detunes ±15 cents on a slow LFO; a faint static veil under comms | `AU.setDread()` (§7.4) via `setTargetAtTime` on presentation gains/filters | Audio graph only; no gameplay coupling exists to affect |

### 3.3 Triggering, caps, and the settings toggle
- `DISTORT.tick()` runs on the same 1 s cadence as `FEAR`. An effect
  starts only if: tier ≥ T1, no other distortion effect is active
  (**max 1 at a time**), the per-effect cooldown has elapsed, and the
  global distortion gap has elapsed.
- Durations: 3–9 s per effect (D6 up to 12 s). Global minimum gap between
  effects: **45 s (T1) / 35 s (T2) / 25 s (T3–T4)**, scaled ×2 in Reduced
  mode. Per-effect cooldown: ≥ 300 s each.
- **Settings toggle `Distortion Effects`** — a `<select id="setDistort">`
  with **ON / REDUCED / OFF**, added as a new row in the Settings panel
  table after the BLOOM row (L421), wired exactly like `setBloom`
  (L1655 `syncSettingsUI()` + an `onchange` handler beside L~1660):
  - **ON**: as specified above.
  - **REDUCED**: strength ×0.5, gaps ×2, D5 phantom map marker disabled,
    D8 static veil disabled.
  - **OFF**: `DISTORT.tick()` early-returns; `#distortFx` opacity forced
    0; all in-flight effects end at the next tick. A player can always
    make it stop, permanently, in two clicks.
- The value persists as `S.settings.distort` (§7.3), so the choice
  survives save/load and is honoured from the first frame after Continue.

### 3.4 Enforcement mechanism (three layers)
1. **Structural:** `DISTORT` is one self-contained section. Its code may
   reference only: `S` *reads* of position/tier/time, `DISTORT`'s own
   runtime fields, `$()` style writes to `#distortFx`, locals inside the
   four draw/HUD functions it hooks, and `AU.setDread()`. It contains no
   call to `saveGame`, `arriveSystem`, `startJump`, `startWarpTo`,
   `completeScan`, `missionProgress`, or any `S.<field> =` assignment.
2. **Static audit (QA):** a script extracts the `DISTORT` section from
   the built file and fails if it matches forbidden patterns
   (`S.pos`, `S.vel`, `S.fuel`, `S.hull`, `S.shield`, `S.res`, `.pos=`,
   `targetObj=`, `targetSys=`, `GALAXIES[`, `push(` into objects).
3. **Dynamic invariant test (§9, T-H1-01):** force every effect via
   `__BTV` hooks and assert a deep snapshot of all gameplay state is
   bit-identical before/after.

---

## 4. Psychological Event system

### 4.1 Architecture
A separate gated table `PSYCH_EVENTS` — deliberately **not** merged into
the cheerful `EVENTS`/`fireEvent()` system (L1342/L1361), whose tone and
unconditional randomness must stay untouched. `PSYCH.tick()` runs on the
1 s cadence, considers firing only when all gates in §4.3 pass, picks by
weight from eligible events, and presents through existing channels only:
`AURA.say()`/`AURA.line()` (L1144), `banner()` (L1156) — sparingly,
`toast()` (L1137) — never for horror (toasts are good news in this game's
grammar), `AU` one-shots, and `DISTORT` effects. Events write only to
their own runtime/persistent bookkeeping (§7.3).

### 4.2 Event table (14 events)

Intensity: 1 = whisper, 2 = wrong, 3 = it noticed you. "CD" = per-event
cooldown in game-seconds (`S.playSecs` clock). All events also obey the
global rules in §4.3.

| ID | Event | Gate (min tier + condition) | Presentation | Narrative purpose | CD / weight |
|---|---|---|---|---|---|
| ev01 | **Sensor Ghost** | T1+ | D4 radar phantom 6 s + AURA Uncertain line | Teaches the player that instruments can lie *safely* | 600 s / w3 |
| ev02 | **Unclassified Warning** | T1+ | Warning lamp shows `UNCLASSIFIED CONTACT` ≤4 s (see safeguard §4.4), then restores | The ship itself cannot categorise what it saw | 900 s / w2 |
| ev03 | **Your Own Voice** | T2+ **and `S.story ≥ 3`** (Transmission III decoded) | Comms log line: `▸ [DAWN-1] …say again… I can't—` + `AU.staticBurst(1.2s)` + AURA Protective line | Direct payoff of Transmission III's rule: *"Do not answer anything that uses your own voice"* | 1800 s / w1 |
| ev04 | **AURA Hears a Sound** | T1+ | AURA line only (§5, self-doubt pool) | AURA's sensors and AURA's *experience* diverge | 720 s / w3 |
| ev05 | **Phantom Reading** | T1+ | `AURA.line("Sensor sweep: contact at bearing … — resolving… no contact.")` + D4 blip that fades before any approach is possible | A reading that refuses to be verified; reinforces D4's non-interactivity | 660 s / w3 |
| ev06 | **Crew-Voice Fragment** | T2+ and a derelict within 2,000 u | `AU.whisperShape()` (≤3 s, gain-capped) + comms line quoting that derelict's recovered crew log (the three-line pool in `completeScan()`, L~1240) | The dead ships are not finished talking | 1200 s / w2 |
| ev07 | **Clock Skew** | T2+ or `S.anomNear` | D7 stardate shimmer 3 s + AURA Uncertain line | Time is locally unreliable — echoes `describe()` anomaly text | 900 s / w2 |
| ev08 | **The Star That Wasn't** | T2+ | D1 star vanish 6–10 s + AURA Uncomprehending line | Scale: something can hide a *star* | 1500 s / w1 |
| ev09 | **Choir Note** | T2+ and (Shattered Choir galaxy **or** derelict within 2,500 u) | `AU.choirNote()` — one low detuned cluster, **no banner, no text at all** | Gives the derelict logs' "choir" a source the player hears before understanding | 1800 s / w1 |
| ev10 | **The Answer** | T2+ and any `signal`-type object scanned this session, delayed 20–40 s after that scan | Comms: `▸ [UNKNOWN] ▸▸ (your scan pattern, played back — reversed)` + AURA Protective line | Payoff of the Observatory's "IT ANSWERED" (§6) | 1500 s / w1 |
| ev11 | **Cold Spot** | T1+ | D6 tint dips cool/desaturated 8 s + AURA line noting her thermal sensors disagree with each other | The ship feels it before the crew can name it | 780 s / w2 |
| ev12 | **Name in the Static** | T2+ and `S.logsFound` non-empty (a black box recovered) | Static burst in comms resolving to `…MERIDIAN DAWN…` + AURA Protective line | Payoff of the crew log *"It knows our names now"* | 1800 s / w1 |
| ev13 | **The Long Silence** | T3+ **and `S.story ≥ 5`** (Transmission V decoded) | **All** ambience ducks to near-silence 6 s (`AU.setDread` mute-ward), then AURA marker line (§5) | The thing the other civilisations fled, experienced first-hand | **once per session**, 3600 s / w1 |
| ev14 | **Watched Arrival** | T3+ system, within 10–25 s after `arriveSystem()` | Vignette pulse (D6 variant) + AURA Protective line | Arrival is noticed. The gradient made personal | once per system per session / w2 |

### 4.3 Global frequency discipline (hard caps, all enforced in `PSYCH.tick()`)
- **Global cooldown:** ≥ **75 s** of play after any psychological event
  before another may fire (`PSYCH.lastFired` vs `S.playSecs`).
- **Rolling cap:** at most **4 events per rolling 30 min** of play
  (ring buffer of fire timestamps), regardless of tier.
- **Per-event cooldowns** as tabled (600–3600 s), persisted via
  `S.evLast`/`S.evSeen` so caps survive save/load.
- **No-repeat window:** an event that fired is ineligible until at least
  **2 other events** have fired or its cooldown (whichever is longer)
  has elapsed; the picker never selects the same event twice in a row.
- **Max one active:** an event whose presentation is still running
  (flag `PSYCH.activeUntil`) blocks all others.
- **Session ceiling:** at most **10** psychological events per continuous
  session (`PSYCH.sessionCount`, runtime-only), after which the system
  goes quiet until the next session — fatigue is a design failure, not a
  feature.

### 4.4 Suppression contexts & safeguards (non-negotiable)
An event may **never** fire while any of these hold — checked first in
`PSYCH.tick()`, in this order:
1. `S.warp` non-null (warp/jump in progress — L1737 block),
2. `S.bhTier === 2` or the frame `emergencyJump()` (L1335) runs,
3. `S.novaT > 0` (supernova cinematic),
4. any `.overlay.open` panel is up or `S.paused` (map, lab, board,
   archive, station, settings, story modal, ending banner),
5. the story modal for a transmission is open or within 10 s after it
   closed (the player's attention belongs to the Cartographers),
6. the first **120 s** of a fresh expedition (`startGame(true)`),
7. within **30 s** after `arriveSystem()` (except ev14, whose whole
   design is arrival, and which still obeys every other rule),
8. Photo Mode (`S.camMode === 10`) — the player's composed shot is sacred,
9. `S.mode !== "play"`.

Further safeguards:
- **Input is never blocked:** events attach no input handlers, open no
  overlays, and set no `S.paused`. The player can fly, scan, warp, or
  open any panel mid-event; opening a panel simply lets the presentation
  finish quietly underneath.
- **Real warnings always win:** ev02's `UNCLASSIFIED CONTACT` lamp text
  is an override variable read by `refreshHUD()` *below* the existing
  priority chain (BH tier 2 → tier 1 → fuel < 18, L~1935): if any real
  condition holds, the real text shows and ev02 ends early. Horror never
  masks a genuine warning.
- **No jumpscares — intensity ceiling:** no fullscreen flashes (D6
  opacity caps at 0.35), no sudden loud sounds. Every event audio passes
  through the existing `AU.beep()` rate limiter (max 5/130 ms, L~512)
  and new H1 sounds are gain-capped: stingers ≤ **0.05** (never louder
  than the existing BH `AU.alarm()` at 0.05), whisper/static ≤ **0.03**,
  choir note ≤ **0.04**, all with ≥300 ms attack ramps — nothing starts
  at full volume. Silence (ev13) is the loudest tool H1 uses.
- **Comfort exit:** setting `Distortion Effects: OFF` also halves
  psychological-event frequency (gaps ×2, rolling cap 2/30 min);
  `REDUCED` multiplies gaps ×1.5. One setting governs the whole horror
  presentation layer.

---

## 5. AURA Uncertainty system

### 5.1 Model
AURA keeps two separate channels, and H1 only touches one of them:

- **Operational channel (untouched):** navigation, docking, fuel, warp,
  mission, and system information — `AURA.say()` call sites in
  `update()`, `completeScan()` accounting, station and route code. These
  lines remain **factually accurate, always**. AURA never lies about the
  ship.
- **Interpretive channel (new):** what a phenomenon *means*. Here, and
  only here, AURA's confidence is computed and allowed to fail.

`AURA.uncLevel()` returns 0–3, computed on demand (no stored state to
drift):
```
unc = 0
+ 1 if FEAR.tier >= 2
+ 1 if FEAR.tier >= 4
+ 1 if the phenomenon in context is anomalous-class
    (type in {anomaly, signal, story, megastructure, ruins, observatory, dyson, structure/final})
+ 1 if a DISTORT effect or PSYCH event is currently active
clamp 0..3
```
Mapped to dialogue tiers: **0 Confident** (existing pools, unchanged) ·
**1 Uncertain** · **2 Uncomprehending** · **3 Protective-warning**.
Separately, `S.uncExposure` (§7.3) counts how many Uncertain+ interpretive
lines AURA has delivered about *distinct phenomenon classes*; at
thresholds **1, 4, 8** the one-time **gradual-change marker** lines
(§5.3, category G) fire — AURA noticing her own change, so her arc is
diegetically acknowledged rather than a silent personality swap. Her
baseline personality (wry, brave, fond of the Commander — see
`AURA_AMBIENT` L1153, `AURA_CLUES` L1183) is the thing that erodes at the
edges; it is never replaced.

### 5.2 Delivery discipline (integration with the existing queue)
- New entry point `AURA.sayUnc(category)` beside `AURA` (L1144). It
  resolves a line from §5.3's tables by current `uncLevel()`, then calls
  the **existing** `AURA.say()` — the typed queue, 13 ms/char cadence,
  and `AU.chirp()` behaviour are reused verbatim.
- **Queue discipline:** horror lines are capped at **1 per 45 s**
  (`AURA.lastHorrorLine`). If `AURA.queue.length >= 3` when a horror line
  is requested, the request is **dropped**, not queued — backlog is how
  atmosphere dies. Horror lines never preempt a line already typing, and
  `AURA_CLUES`' existing `setTimeout(…, 5200)` story path (L1258) is
  untouched and always wins a contention (story > horror).
- **No-repeat:** each category uses a **shuffle-bag** (all lines drawn in
  random order before any repeats; bag state is runtime-only). The same
  line can therefore never occur twice in a row, nor recur until its
  whole category has cycled.
- **Call sites (additive only):** `completeScan()` — for anomalous-class
  objects, a 35% chance to *append* one interpretive line after the
  existing factual line; `PSYCH` events ev01/03/04/07/08/10/11/12/13/14;
  `FEAR` tier announcements (§2.4); anomaly proximity re-entry (the
  existing L~1785 line stays; on *repeat* entries at tier ≥2, a sayUnc
  line may replace it at most once per 600 s).

### 5.3 The lines — 24 new lines, written in full

**A. Unidentified signal (Uncertain → Uncomprehending)**
1. "Captain, I cannot identify this signal. I have tried. I keep trying. It does not stay identified."
2. "The pattern is structured — primes, pauses, structure again. Structured like something that expects to be understood. I cannot understand it."
3. "I am receiving it on a channel we do not have. I would like to stop receiving it on a channel we do not have."
4. "Signal analysis: origin, everywhere in this system at once. That is not a direction, Captain. That is a *presence*."

**B. Structure / phenomenon interpretation (Uncertain)**
5. "This structure does not match any known civilization. It does not match any *unknown* civilization either. It matches nothing. It is the first thing I have ever filed under 'other'."
6. "My models keep finishing the geometry for me — completing shapes that are not there. I do not think the error is in the shapes."
7. "I have measured it four times. I have four answers. They are all precise. They cannot all be true."

**C. Beneath the surface (Uncertain → Protective)**
8. "I am detecting something beneath the surface. Mass, structure, and — I want to be careful with this word — *rhythm*."
9. "Whatever is down there is not geological. Geology does not keep time."
10. "The ocean is quieter directly above it. As if the water is listening too. I recommend we admire this from a greater distance."

**D. Recommendation to leave (Protective-warning)**
11. "Captain… I recommend that we leave this system. I cannot give you a reason that would survive a report. Leave anyway."
12. "Every instrument says we are safe. I am asking you to trust the one instrument that disagrees. It is me. I disagree."
13. "We have what we came for. The rest of what is here is not for us. Set a course out, Captain — please."

**E. The signal is responding (Uncomprehending → Protective)**
14. "The signal appears to be responding to our presence. Our scan pattern went out. A version of it came back. *Edited*."
15. "It answered in our own transmission format. With our own callsign header. We have not sent that header anywhere."
16. "It is not repeating us. It is *replying*. There is a difference, and I liked the universe better before I knew it."

**F. Self-doubt about her own sensors (Uncertain)**
17. "My sensors insist nothing is here. My sensors also insisted that three minutes ago. I no longer fully trust the second claim."
18. "I have run diagnostics twice. I am functioning perfectly. That is, I confess, no longer as reassuring as it was."
19. "There is a gap in my own logs. Eleven seconds. I do not lose eleven seconds, Captain. I did not lose them. They are… elsewhere."
20. "If I tell you there is nothing to worry about, I will be repeating what my instruments say. I am no longer certain my instruments and I are on the same side of this."

**G. Gradual-change markers (one-time, at uncExposure 1 / 4 / 8)**
21. *(first)* "Commander, a note for the record: I have begun a new file. 'Phenomena I cannot explain.' It has one entry. I expect it to stay small. …I wanted that on the record."
22. *(fourth)* "The 'cannot explain' file has four entries now. I have stopped expecting it to stay small."
23. *(eighth)* "Eight entries. I have reorganised the file. It has sections now. One of them is titled 'things that know our names.' I do not remember deciding that title."
24. *(tier-4 arrival, once per save)* "Captain. Whatever we are approaching — the Cartographers built a heart to keep it company, or to keep it *in*. I have read their transmissions a thousand times. I no longer know which it was. Neither, I think, did they."

Line count: **24 new AURA lines** (A4 + B3 + C3 + D3 + E3 + F4 + G4).
Existing pools (`AURA_AMBIENT` 5, `AURA_RARE` 3, `AURA_CLUES` 6) are
**not edited**.

---

## 6. Story connections — existing clues, H1 hooks, zero rewrites

Guardrail for the whole section: **no existing text is rewritten.**
`TRANSMISSIONS` (L733), `describe()` (L708), crew-log strings in
`completeScan()`, and the ending text are byte-identical in v0.5.0
(enforced by test T-H1-10). H1 only *echoes* — each hook below is a new
event/line/codex note that points back at words the game already says.

| # | Existing clue (exact anchor) | What H1 adds | Mechanism |
|---|---|---|---|
| 1 | **Transmission III** (TRANSMISSIONS[2], L735): *"…we mapped the dark between galaxies and found it was not empty. It was listening. Do not answer anything that uses your own voice."* | Event **ev03 Your Own Voice** (gated `S.story ≥ 3`, so it can only occur *after* the player has read the warning); AURA line E15 ("our own callsign header"); horror codex note `hc_voice` | `PSYCH` gate on `S.story`; codex unlock in `storyUnlock()` when `idx===2` (additive call only — the function body otherwise untouched) |
| 2 | **Transmission V** (TRANSMISSIONS[4], L737): *"…When the others fled the long silence, we stayed, and built a heart to beat in the dark…"* | Event **ev13 The Long Silence** (gated `S.story ≥ 5`); marker line G22's file growing; codex note `hc_silence` | Gate on `S.story`; unlock call when `idx===4` |
| 3 | **Derelict crew log** (`completeScan()` derelict branch, L~1240): *"We heard the choir again tonight. It knows our names now."* (one of the 3-line `mulberry32`-seeded pool; black box text and `S.logsFound` L~1238) | Events **ev06 Crew-Voice Fragment** (quotes the recovered log back, near a derelict) and **ev12 Name in the Static** (gated on `S.logsFound` non-empty); codex note `hc_names` unlocked on first black-box recovery | Additive hook at the end of the existing derelict branch; `S.logsFound` already persists |
| 4 | **Observatory** (`describe()` observatory case, L~729): *"The last logged entry reads only: 'IT ANSWERED.'"* — plus its power-reroute line feeding scanners | Event **ev10 The Answer** (your scan pattern played back, reversed; gated on having scanned a `signal` object); codex note `hc_answered` unlocked on first observatory scan | `completeScan()` observatory objects already flow through the generic path; the unlock is one additive check by `o.type` |
| 5 | **Void Heart** (`describe()` structure/final case, L~722): *"a structure the size of a moon, built around a **caged** singularity"*; ending text in `completeScan()` `o.final` branch: *"left the heart beating… the map can be finished"* | Marker line **G24** (first entry into galaxy 5 / first T4); codex note `hc_cage` unlocked when `S.voidRevealed` becomes true, presenting the seal reading as **AURA's speculation, explicitly labelled unverified** — the ending text itself, and what it claims, stand untouched; codex note `hc_heart` after `S.storyDone` records both readings side by side ("power source" vs "seal") as an open question | Read-only checks of `S.voidRevealed` / `S.storyDone` in the archive renderer and the T4 announcement path |

**Horror Codex presentation:** a new **"MARGIN NOTES — UNEXPLAINED"**
section appended inside the existing Archive **story tab**
(`renderArchive()`, the `S.story>i` TRANSMISSIONS block at L1483): below
the six transmissions, unlocked notes render in the same `logItem`
format; locked notes render as *"Not yet encountered."* — no new tab, no
new overlay, no layout change to existing tabs. Six notes in H1:
`hc_voice`, `hc_silence`, `hc_names`, `hc_answered`, `hc_cage`,
`hc_heart`. Unlocking a note is the *only* thing that writes to
`S.horrorCodex`, and it also feeds the Fear score (§2.3A) — knowledge
literally deepens the dark, which is the stage's thesis in one mechanic.

---

## 7. Implementation map

### 7.1 Modified vs added (by anchor, v0.4.0 line numbers)

| Anchor | Change | Type |
|---|---|---|
| CSS block near L36 (`#bhdistort`) | Add `#distortFx` rule (same composited-layer pattern) | Add |
| HTML overlays near L262 | Add `<div id="distortFx"></div>` beside `#bhdistort`/`#dmgflash` | Add |
| Settings panel table (L416–427) | One new row after BLOOM (L421): `DISTORTION EFFECTS` `<select id="setDistort">` (ON/REDUCED/OFF) | Modify (additive row) |
| `S` literal, `settings:{…}` (L~695) | Add `distort:"on"` to the defaults object | Modify (one key) |
| `AU` (L478) | Store pad oscillator refs (`this.padOscs`) and noise buffer (`this.noiseBuf`) in `start()`; add `setDread(tier)`, `setDetune(cents)`, `choirNote()`, `staticBurst(dur)`, `whisperShape()` | Modify + Add |
| `AURA` (L1144) | Add `sayUnc(cat)`, `uncLevel()`, `lastHorrorLine`; `say()` signature unchanged | Add (methods only) |
| New tables near `AURA_CLUES` (L1183) | `AURA_UNC` (7 categories, §5.3), `HORROR_CODEX` (6 notes: id, title, body) | Add |
| After `EVENTS`/`fireEvent()` (L1341–1363) | New section `/* COSMIC HORROR — H1 */`: `FEAR`, `DISTORT`, `PSYCH_EVENTS` (14), `PSYCH`, `unlockCodex(id)` | Add (one contiguous block — deliberately easy to audit/remove) |
| `update()` 1 s tick (L~1788, `S._auTick`) | Call `FEAR.tick()`, `DISTORT.tick()`, `PSYCH.tick()`; extend the `AU.setRegion` call with dread variants by tier | Modify (3 calls + branch) |
| `update()` presentation line (L1793) | Write `$("distortFx").style.opacity` beside the `#bhdistort` write | Modify (one line) |
| `update()` ambient AURA (L1804) | Tier-weighted pool selection (existing line gains a branch; base probability formula unchanged at T0) | Modify |
| `drawGalaxyBackdrop()` (L1102), `drawStarObj()` (L832) | Consult `DISTORT.starAlpha()` local multiplier | Modify (local var) |
| `drawNebula()` (L1093) | Consult `DISTORT.nebDrift()` local multiplier | Modify (local var) |
| `drawRadar()` (L1892) | Draw `DISTORT.phantom` blip; extend existing `jx/jy` jitter condition to include distortion-active | Modify (draw-only) |
| `drawMap()` (L1525) | Draw phantom marker + caption when `DISTORT.mapPhantom` set (T3+, setting not REDUCED/OFF) | Modify (draw-only) |
| `refreshHUD()` (L1907) | Compass jitter additive term; ev02 warn-override read (below real warnings); stardate shimmer decoration (D7) | Modify (presentation reads) |
| `arriveSystem()` (L1323) | Record arrival time/system in runtime; arm ev14 eligibility; immediate `FEAR` recompute | Modify (runtime fields only) |
| `completeScan()` (L1199) | End-of-function additive hooks: anomalous-class → `sayUnc` chance + `uncExposure` class tracking; observatory → `unlockCodex("hc_answered")`; derelict branch → `unlockCodex("hc_names")` | Modify (additive calls) |
| `storyUnlock()` (L1252) | Additive: `idx===2` → `unlockCodex("hc_voice")`; `idx===4` → `unlockCodex("hc_silence")` | Modify (2 calls) |
| Void Heart reveal path (`storyUnlock` `S.story>=6` branch) | Additive: `unlockCodex("hc_cage")` | Modify (1 call) |
| `renderArchive()` story tab (L1483) | Append MARGIN NOTES section after the transmissions block | Modify (append) |
| `saveGame()` (L1364) | Add new fields (§7.3); `saveVer:3` → `saveVer:4` | Modify |
| `loadSave()` (L1374) | Default-restore new fields (`|| default` pattern); `if(S.settings.distort===undefined)…` guard after the existing `Object.assign(S.settings,…)` | Modify |
| `syncSettingsUI()` (L1655) + handlers (~L1660) | Wire `setDistort` both ways, following the `setBloom` pattern | Modify |
| `startGame(true)` reset (L1671) | Add new `S` fields to the reset `Object.assign` | Modify |
| `window.__BTV` (L1961) | Expose `FEAR, DISTORT, PSYCH, AURA_UNC` + test hooks `forceDistort(id)`, `forcePsych(id)`, `setPlaySecs(n)` | Modify (exports) |

**Explicitly NOT modified:** `TRANSMISSIONS`, `describe()` (all cases),
`MISSIONS`, `UPGRADES`, `REWARDS`, `stats()`, `fuelBetween()`,
`startJump/startWarpTo/routeJump/emergencyJump`, BH and anomaly physics
blocks in `update()`, `EVENTS`/`fireEvent()`, ending text and
`endingBanner` flow, all draw functions not listed above.

### 7.2 New runtime (non-persisted) state
One runtime object `HORROR = { tier:0, score:0, holdT:0, lastTierChange:0,
announced:{}, arrivedAt:0, arrivedSys:null }` plus module-internal state
inside `FEAR`/`DISTORT`/`PSYCH` (cooldown stamps, phantom data, session
counters, shuffle-bags, `PSYCH.activeUntil`, `PSYCH.sessionCount`,
`PSYCH.fireLog[]`). Runtime state is **never** written to the save;
losing it on reload is correct behaviour (a fresh session starts calm).

### 7.3 New save fields (exhaustive — all inside the existing save object)

| Field | Type | Default (old saves) | Written by | Purpose |
|---|---|---|---|---|
| `saveVer` | number | — (existing field, value 3→**4**) | `saveGame()` | Version marker |
| `horrorCodex` | string[] | `[]` | `unlockCodex()` via `S.horrorCodex` | Unlocked margin-note IDs (§6) |
| `evSeen` | object id→count | `{}` | `PSYCH` on fire | Lifetime per-event fire counts (caps/analytics) |
| `evLast` | object id→playSecs | `{}` | `PSYCH` on fire | Per-event cooldown persistence across sessions |
| `dreadPeak` | number 0–4 | `0` | `FEAR.tick()` on upward crossing | Highest tier ever reached (codex/analytics; H2 gating) |
| `uncExposure` | number | `0` | `AURA.sayUnc` delivery | Distinct-class uncertainty exposure; drives marker lines (§5.1) |
| `uncClasses` | string[] | `[]` | `completeScan()` hook | Which anomalous classes contributed to `uncExposure` |
| `settings.distort` | string `"on"\|"reduced"\|"off"` | `"on"` | Settings UI | Distortion comfort toggle (§3.3) — inside the existing persisted `settings` object |

Corresponding `S` additions: `S.horrorCodex=[]`, `S.evSeen={}`,
`S.evLast={}`, `S.dreadPeak=0`, `S.uncExposure=0`, `S.uncClasses=[]`,
`S.settings.distort="on"`. Save-size impact: < 400 bytes typical.

### 7.4 Audio additions (procedural Web Audio only — no assets)
All inside `AU` (L478), all routed through `AU.master`, all gain-capped:
- `AU.setDread(tier)` — retunes `padFil.frequency` and `padGain` per the
  §2.5 table via `setTargetAtTime` (same technique as `setRegion()`
  L535); at ev13, ducks pad gain to 0.004 for 6 s and restores.
- `AU.setDetune(cents)` — requires `start()` to retain the four pad
  oscillators (currently created anonymously in the L~487 `forEach`);
  storing them as `this.padOscs` is the only structural change to
  `start()`. Detune range ±15 cents, slow `setTargetAtTime` (τ=2 s).
- `AU.choirNote()` — three detuned triangles (55 / 55.7 / 82.6 Hz) through
  the existing pad filter, gain envelope 0→**0.04** over 1.2 s, decay 4 s.
  One oscillator set per call, stopped and GC-eligible (same pattern as
  `warpSweep()` L~524).
- `AU.staticBurst(dur)` — reuses the ventilation noise buffer: `start()`
  currently keeps it local (`nb`, L~497); store as `this.noiseBuf`.
  Playback through a 1,800 Hz bandpass, gain ≤ **0.03**, 300 ms attack.
- `AU.whisperShape()` — same buffer through a sweeping bandpass
  (400→1,400→500 Hz over 2.5 s, Q=8) at gain ≤ **0.025**: shaped noise
  that *suggests* a voice without containing one. No recorded audio, no
  synthesis of intelligible speech — by design and by honesty.
- Region/dread interaction: `setRegion()` (called 1×/s, L1791) keeps
  ownership of the base frequency; `setDread` applies an *offset* so the
  two never fight (implementation: one combined call in the tick —
  `AU.setAmbience(region, tier)` wrapping both, called from the same
  place L1791 is called today).

### 7.5 Complexity & build order

| # | Component | Size | Est. lines |
|---|---|---|---|
| 1 | Save v4 fields + migration defaults + fresh-reset | **S** | ~35 |
| 2 | `FEAR` tier computation + hysteresis + tick hook | **S** | ~70 |
| 3 | Settings toggle (`setDistort`) end-to-end | **S** | ~25 |
| 4 | `AU` additions (refs, setDread/detune, choir, static, whisper) | **M** | ~110 |
| 5 | `DISTORT` module + 8 effect hooks (D1–D8) | **M** | ~180 |
| 6 | `AURA_UNC` tables (24 lines) + `sayUnc`/`uncLevel` + queue discipline | **M** | ~150 (mostly text) |
| 7 | `PSYCH_EVENTS` table (14) + `PSYCH.tick` gates/caps | **M** | ~200 |
| 8 | Story echoes: codex table (6 notes), unlock hooks, archive MARGIN NOTES render | **S** | ~90 |
| 9 | `__BTV` test hooks + QA drivers | **M** | (test code, not shipped size) |

**Build order (infrastructure first, each step independently testable):**
1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9. Distortion ships before events
because events ev01/05/07/08 present *through* distortion effects; AURA
uncertainty ships before events because 10 of 14 events speak through
`sayUnc`. No step depends on a later step.

---

## 8. Risks & mitigations

| # | Risk | Concrete mitigation |
|---|---|---|
| R1 | **AURA queue flooding** — horror lines + scans + missions backlog the serial typed queue (13 ms/char, `AURA.pump()` L1146) into minutes of stale dialogue | 1 horror line / 45 s hard cap; drop-if-queue-≥3 rule (§5.2); horror never preempts typing; story clue path (5200 ms `setTimeout`) outranks horror; QA test T-H1-06 asserts queue length never exceeds 4 during a forced event storm |
| R2 | **Distortion erodes navigation trust** — players stop believing instruments generally, including real ones | Absolute Rule (§3.1) + the *numeric readouts are never falsified* sub-rule (D3/D7); phantoms exist only on radar/map cosmetics and are labelled UNVERIFIED on the map; real-warning priority over ev02; three-layer enforcement (structural, static grep audit, dynamic invariant test T-H1-01) |
| R3 | **Event fatigue / repetition** — ambient horror becomes annoying noise | Layered caps (§4.3): 75 s global, 4/30 min rolling, 600–3600 s per-event, no-repeat window, 10/session ceiling, suppression contexts (§4.4); ambient AURA probability *decreases* with tier — the deeper it gets, the quieter it is |
| R4 | **Save drift vs v0.4.0** — a field added in H1 collides with v0.4.0 semantics, or a v0.4.0 save mis-loads | All H1 fields are new names with independent defaults (§7.3); no existing field renamed/repurposed; H1 mutates no objects (no re-application block needed); migration tests run against *genuine* saves from both the real v0.3.0 backup build and the v0.4.0 baseline build (T-H1-07), following the v0.4.0 migration-driver precedent (6/6) |
| R5 | **Performance of overlay effects** — fullscreen CSS layers and per-frame style writes could cost frames on weak desktops | `#distortFx` is the same composited-layer pattern as the existing `#bhdistort`, whose per-frame opacity write already ran through the v0.4.0 15 m 35 s soak at flat heap; style writes happen on the 1 s tick or effect start/end, **not** per frame; D1/D2 are local arithmetic in existing draw calls; LOW preset halves distortion strength and disables D1 (§10) |
| R6 | **Screenshot-judge dilution** — the bounty is judged partly on screenshots; ever-present horror gloom could darken the showcase frames | Tier is 0 in the home galaxy where the showcase cockpit/Dyson/BH frames are composed; distortion effects are transient (≤12 s) and never active in Photo Mode (§4.4 rule 8); the five v0.4.0 showcase screenshots are re-captured in QA and compared — they must remain compositionally identical at T0 |
| R7 | **Player discomfort** — horror lands harder than intended for some players | No jumpscares by construction (§4.4 ceiling: gain caps, attack ramps, no flashes >0.35 opacity); one Settings control (`Distortion Effects`) scales or disables the entire presentation layer including event frequency; ev13's silence is the strongest tool, not volume |
| R8 | **Suppression-context leaks** — an event fires during a warp/BH emergency and cheapens a real danger moment | Gate order in §4.4 is checked *first* in `PSYCH.tick()` before any eligibility work; T-H1-04 sets each context explicitly and asserts zero fires; `emergencyJump()` path gets a dedicated test because it `return`s from `update()` |
| R9 | **AURA personality drift** — uncertainty reads as a new character, breaking continuity | Uncertainty is confined to the interpretive channel (§5.1); operational lines untouched; marker lines (G) make the change diegetic and gradual (`uncExposure` thresholds 1/4/8); all existing pools byte-identical (T-H1-10 covers `AURA_AMBIENT/RARE/CLUES` call-site integrity) |

---

## 9. Testing plan

All testing is **automated headless Chromium (emulated)** via the
established CDP/Playwright driver pattern and `window.__BTV` hooks
(qa-v040 `tools/` precedent), honestly labelled as automated/emulated in
the QA report — never described as a manual playtest or physical-device
test. New drivers live in `qa-v050/tools/`; raw JSON results are kept.

| ID | Test | Method | Pass condition |
|---|---|---|---|
| T-H1-01 | **Distortion invariant** | Snapshot deep-clone of `{S.pos,S.vel,S.fuel,S.energy,S.hull,S.shield,S.res,S.iso,S.art,S.targetObj,S.targetSys,S.warp,S.bhTier,S.anomNear,S.sysId}` + a hash of every object's `{id,pos,type,scanned}`; force each of D1–D8 via `__BTV.forceDistort()` for its full duration; re-snapshot | Snapshots **deep-equal** in every case |
| T-H1-02 | **Fear purity** | Same snapshot technique across forced tier changes T0→T4→T0 (via `__BTV` state seeding + `FEAR.tick()`) | `stats()` output and all §2.5 "never" fields identical at every tier |
| T-H1-03 | **Tier computation** | Unit-style cases through `__BTV`: seed (galaxy, story, codex, proximity) tuples matching §2.4's three worked examples + boundary cases (score 14/15, 34/35, 74/75) + hysteresis case (score drops 49→34→26 with simulated time) | Tier matches the table in every case; hysteresis case holds T2 until the 20 s/below-by-8 condition is met, then drops exactly once |
| T-H1-04 | **Event suppression** | For each §4.4 context (warp active, bhTier 2, novaT>0, overlay open, story-modal grace, fresh-game 120 s, post-arrival 30 s, photo mode, menu mode): set the context, force `PSYCH.tick()` 120 times | **Zero** events fire in every context |
| T-H1-05 | **Event frequency simulation** | Accelerated clock: drive `PSYCH.tick()` with synthetic `S.playSecs` across a simulated 3 h at T2 and at T4, all events eligible | Per-event fires ≤ cooldown bound; rolling 30-min count ≤ 4; global gaps ≥ 75 s; no event fires twice consecutively; session cap 10 respected per simulated session |
| T-H1-06 | **AURA discipline** | Force 20 `sayUnc()` calls per category; then an event storm (all 14 forced in sequence) while monitoring `AURA.queue.length` | No line repeats before its category bag is exhausted; no adjacent repeats; queue length never > 4; horror-line rate ≤ 1/45 s of game time |
| T-H1-07 | **Migration** | (a) Load a genuine save produced by playing the real **v0.3.0 backup build**; (b) load a genuine save produced by playing the **v0.4.0 baseline build**; (c) save in v0.5.0, reload, re-save | In (a)/(b): all pre-existing state intact (resources, system, discoveries, route, dyson stage, converted remnant — the v0.4.0 M01–M06 assertions), every §7.3 field at its default, `settings.distort==="on"`; in (c): saveVer is 4 and horror state round-trips exactly |
| T-H1-08 | **Full v0.4.0 regression** | Re-run Driver A (41), Driver B (33), migration driver (6) **unchanged** against the v0.5.0 build | 80/80 PASS, 0 console/page errors (the v0.4.0 bar) |
| T-H1-09 | **Soak** | 15 min real-time automated play (v0.4.0 soak profile: ~270 action cycles) with horror systems ON at forced T2–T3, event/distortion fire log captured | 0 errors, 0 external requests, heap within the v0.4.0 soak envelope (4–9 MB band, no upward trend), event log respects every §4.3 cap |
| T-H1-10 | **Text integrity** | Diff the extracted literal strings (§1.2 step 3) — `TRANSMISSIONS`, the four `describe()` cases, ending text, `AURA_AMBIENT/RARE/CLUES` — between baseline backup and v0.5.0 build | Byte-identical |
| T-H1-11 | **Offline & static audit** | CDP network capture of a full session; `grep` for `http` in the file; the §3.4 DISTORT static audit | Only the local page loads; zero `http` strings; static audit clean |
| T-H1-12 | **Audio signatures** | AnalyserNode method from v0.3.0/v0.4.0 QA: measure `choirNote`, `staticBurst`, `whisperShape`, dread-tier pad retune against the ambient bed | Each new sound produces its expected spectral/gain signature **and** stays under its §4.4/§7.4 gain cap. (Programmatic signal verification only — a human listening test remains UNTESTED and will be reported as such) |
| T-H1-13 | **Settings matrix** | For `distort` ∈ {on, reduced, off}: force effects/events and measure | OFF: zero distortion writes, event caps halved; REDUCED: strength ×0.5, no D5, gaps ×1.5–2; setting persists across save/load |

**Screenshot list (qa-v050/, 1920×1080 unless noted):** cockpit at T0
(serene — must match v0.4.0 composition), cockpit at T3 with D1 star
vanished mid-effect, radar with D4 phantom, Galaxy Map with D5
UNVERIFIED marker, comms panel during ev03 (own voice), AURA Protective
line at an anomaly (T2), Settings panel showing the Distortion Effects
control, Archive story tab with MARGIN NOTES (some locked, some
unlocked), Void Heart galaxy at T4, plus the standard 3-resolution HUD
non-overlap set (1920×1080 / 1536×864 / 1366×768) and re-captures of the
five v0.4.0 showcase frames for the R6 comparison. Every screenshot is a
genuine render of the shipped build's own code, per standing rules.

**Honest-labelling rules (binding for the QA report):** every result is
marked VERIFIED / PARTIALLY VERIFIED / UNTESTED with its method;
headless FPS is reported as non-representative (SwiftShader precedent);
audio is "signal-verified, not listened to"; no test that did not run is
reported as run.

---

## 10. Performance impact estimate

- **New per-frame cost:** D1/D2 are one hash + one `Math.sin`/multiply
  per relevant object inside draw calls that already run (≤ ~8 objects
  per system view); D3/D7 are string/style writes inside the existing
  throttled `refreshHUD()`; `#distortFx` opacity is written on effect
  start/end and the 1 s tick — the identical pattern to `#bhdistort`,
  which already updates in the same place (L1793). No new full-screen
  passes, no new canvas, no shadow/blur filters added.
- **Per-second cost:** `FEAR.tick()` scans the current system's objects
  once (≤ ~10 `dist3` calls) on the existing 1 s cadence that already
  runs `AU.setRegion` — negligible against the frame budget.
- **Particles:** `PPOOL` (900, L815) is **untouched**; H1 spawns zero new
  particles. BH disk / nebula / backdrop counts are unchanged.
- **Audio:** four short-lived one-shot graphs (same lifecycle as
  `warpSweep()`), one detune parameter, one filter retune — no persistent
  nodes beyond the two retained references in `AU.start()`.
- **Preset scaling:** LOW — distortion strength ×0.5, D1 disabled, D5
  disabled, event audio unchanged (already capped); MEDIUM — strength
  ×0.75; HIGH/ULTRA — full. `applyPreset()` (L795) gains one branch.
- **File size:** estimated **+30–42 KB** (+17–24%) → v0.5.0 ≈ **205–217
  KB**, still a single offline file with zero external requests. The
  bulk is text: 24 AURA lines, 14 event definitions, 6 codex notes.
- **Expected frame impact:** < 0.1 ms/frame of added main-thread work by
  the accounting above; to be *confirmed*, not assumed, by the T-H1-09
  soak's FPS/heap sampling against the v0.4.0 soak data.

---

## 11. Acceptance criteria

Each criterion is objective: **PASS if** the stated evidence exists.

### Fear Tiers
1. PASS if T-H1-03's table (3 worked examples + 4 boundary cases + hysteresis case) passes in full.
2. PASS if tier transitions in the T-H1-09 soak log never occur more often than §2.4 allows (≥10 s dwell, downgrade only after 20 s below-by-8).
3. PASS if T-H1-02 shows `stats()` and every §2.5 "never" field identical across T0–T4.
4. PASS if `S.dreadPeak` equals the highest tier reached in a scripted T3 excursion and persists through save/load.

### Reality Distortion
5. PASS if T-H1-01's deep-equal invariant holds for all 8 effects, individually forced.
6. PASS if the §3.4 static audit of the `DISTORT` section finds zero forbidden patterns.
7. PASS if the D4 phantom cannot be targeted/scanned/warped to in a scripted attempt (targeting APIs return real objects only) and the D5 marker produces no route/fuel value when clicked.
8. PASS if no two distortion effects are ever simultaneously active in the soak fire log.
9. PASS if effect gaps in the soak log are ≥ the §3.3 minimum for the active tier and setting.

### Psychological Events
10. PASS if T-H1-04 shows zero fires across all 9 suppression contexts.
11. PASS if T-H1-05's simulated 3 h runs respect every §4.3 cap (global 75 s, rolling 4/30 min, per-event cooldowns, no consecutive repeats, session ceiling 10).
12. PASS if each of the 14 events, force-fired via `__BTV.forcePsych()`, presents without console error and writes only its own bookkeeping fields.
13. PASS if ev02 ends early and the real warning displays when a BH tier-2 condition is forced mid-event.
14. PASS if ev03 cannot fire with `S.story < 3` and ev13 cannot fire with `S.story < 5` or twice in one session (scripted gate checks).

### AURA Uncertainty
15. PASS if T-H1-06 shows shuffle-bag behaviour: no line repeats before its category is exhausted, and no adjacent repeats in 140 forced calls.
16. PASS if the horror-line rate never exceeds 1 per 45 s in the event-storm test, and `AURA.queue.length` never exceeds 4.
17. PASS if marker lines G21/G22/G23 fire exactly once each, at `uncExposure` thresholds 1/4/8 respectively, and persist correctly across save/load (no re-fire).
18. PASS if a scripted operational sequence (warp, jump, dock, repair, low-fuel) at T4 produces only the baseline factual AURA lines — zero uncertainty lines in operational contexts.

### Story echoes
19. PASS if T-H1-10's text-integrity diff is byte-identical for all protected strings.
20. PASS if each of the 6 codex notes unlocks through its §6 mechanism in a scripted playthrough and renders in the Archive story tab, with locked notes showing "Not yet encountered."
21. PASS if `hc_cage` presents the seal reading explicitly labelled as unverified speculation, and the Void Heart ending (banner, text, `S.storyDone`) completes identically to the v0.4.0 regression run.

### Save compatibility
22. PASS if T-H1-07 (a) and (b) load genuine v0.3.0 and v0.4.0 saves with all prior state intact and every §7.3 field at default.
23. PASS if T-H1-07 (c) round-trips: v0.5.0 save → load → save yields `saveVer:4` and identical horror fields.
24. PASS if a fresh New Expedition starts with all §7.3 fields at defaults and tier T0 in the home system.

### Settings & comfort
25. PASS if T-H1-13's three-setting matrix behaves as specified, including persistence across save/load.
26. PASS if setting OFF mid-effect clears `#distortFx` and ends the active effect within one tick (scripted).

### Regression & stability
27. PASS if T-H1-08 re-runs the unchanged v0.4.0 drivers to 80/80 with 0 console/page errors.
28. PASS if T-H1-09's 15 min soak ends with 0 errors, 0 external requests, and heap inside the v0.4.0 envelope.
29. PASS if T-H1-11's offline audit shows zero `http` strings and only the local page in the network log.
30. PASS if HUD non-overlap holds at 1920×1080, 1536×864, and 1366×768 with horror UI present (screenshot evidence).
31. PASS if the five re-captured v0.4.0 showcase frames at T0 are compositionally unchanged (R6 check, screenshot evidence).
32. PASS if measured audio gains for all H1 sounds are at or under their §4.4/§7.4 caps (T-H1-12 data).

**Total: 32 acceptance criteria.** Any FAIL blocks the stage's
"complete" claim; partial results are reported as PARTIALLY VERIFIED
with the failing criterion named.

---

## 12. Out of scope for H1 & the approval gate

**Explicitly NOT in H1** (they belong to later stages of the approved
proposal and require their own plans/approvals):
- The **Cthulhu chain** (KHARON-1 / Thalassa Prime, the Sleeper's staged
  discovery) — H2. (H1's §5.3 category C lines are written to be reusable
  there, but no location, object, or chain is built.)
- The **Azathoth endgame** (the Sealed Dark, post-Void-Heart encounter,
  seal-choice consequence) — H3.
- **All new locations, objects, systems, and galaxies** — H1 adds zero
  entries to `GALAXIES`/`genUniverse()`; the Listening Choir nebula,
  Observing Star, and Never-Were Ruins are H2/H3.
- New missions, upgrades, achievements, and economy changes — none. H1
  adds no rows to `MISSIONS`, `UPGRADES`, `REWARDS`, or `ACHIEVEMENTS`.
- Any change to the six transmissions, the Void Heart ending, or any
  existing descriptive text.

**Approval gate:** this document is the deliverable of the current
stage. No code is written, no build is created, nothing is uploaded, no
repository is created, and nothing is submitted until Rama reviews this
plan and explicitly approves implementation. If approval is given, the
build follows §7.5's order, §1.2's protection steps, and §9's test plan,
and reports against §11's 32 criteria.

*— End of plan. BEYOND THE VOID v0.5.0 "The Listening Dark" — H1: the
universe stays beautiful; it simply starts, very quietly, to notice you.*
