# INDEPENDENT AUDIT — BEYOND THE VOID v0.5.0 "The Listening Dark"

**Date:** 2026-12-04 · **Auditor role:** independent verification prompted by an external (ChatGPT) source review.
**Subject:** a COPY of the frozen staging build (`audit-v050/game-copy.html`), served locally. The frozen originals were never modified, served, or overwritten.
**Frozen-build integrity:** SHA-256 of `game/index.html` and `beyond-the-void-v050.html` verified **before** all work and **after** all work — identical both times:
`abb68bb67b793e53f642f59c50490ddb0e0e210989175a1f6e6df4271abba99f` (the audit copy carries the same hash).
**Method (honest labelling):** ALL testing in this audit is **automated, headless Chromium** (chrome-headless-shell, CDP/Playwright, SwiftShader software rendering) driving the real game through DOM clicks, real keyboard/mouse events, and the game's exposed state. **No manual/human playtest was performed. No physical hardware was used.** Headless FPS figures are **not representative** of real desktop hardware; they are reported for relative comparison only.
**Independence note:** all test drivers in `audit-v050/tools/` (`alib.js`, `auditA.js`, `auditAfix.js`, `auditB.js`, `auditB2.js`, `auditB3.js`, `auditB4.js`, `auditC.js`, `auditFps.js`, `soak.js`) were written fresh for this audit. No prior QA driver was re-run; where a check necessarily uses the same *game* pathways the H1 suite used (e.g. `DISTORT.force`, positioning the ship via state to reach a scan target), that is stated per-check. Three audit-driver bugs of my own were found and fixed during the audit (a `waitFor` argument-forwarding bug that falsely failed warp/jump/routeJump; a `setCamMode` name-vs-index misuse; a story-scan method flaw) — each is documented where it occurred, and every affected check was re-run cleanly. Driver bugs are NOT game bugs and are not counted against the build.

---

## 1. Results by test-matrix area

### 1. Launch & resolutions — PASS, with one FAIL (new finding at 1440×900)
| Check | Verdict | Evidence |
|---|---|---|
| Launch 1920×1080, console/page errors | PASS | 0 errors, 0 failed requests |
| Offline: all network requests | PASS | Exactly **1 request** per session — the local page itself; zero external requests in every session including the 16-minute soak |
| HUD panel overlaps 1920×1080 | PASS | No panel pair overlaps >400 px² |
| Launch + play 1440×900, errors/overlaps | PASS | 0 errors; no panel overlaps |
| **Dash controls fully inside 1440×900 viewport** | **FAIL** | **NEW FINDING (see §4, Bug N1).** `#dash` box is top 707 / bottom 900 (height 194), but children overflow it: `btnInfo` bottom=944, `btnDock` bottom=944, `switchRow` bottom=969 — i.e. dash buttons/switches render 44–69 px **below the viewport bottom** at 900 px window height and are visually clipped (confirmed in screenshot `a08`: the FLIGHT CONTROLS second row and the dash switch row are cut mid-height). At 1920×1080 (1080 px height) the same content fits. Prior QA resolutions (1920×1080, 1536×864, 1366×768) did not catch this because a short-viewport treatment covers ≤864 px heights and 1080 fits — **900 px falls in an uncovered gap**. |

### 2. FPS (headless SwiftShader — NOT representative of real hardware)
| Scene | 1920×1080 | 1440×900 |
|---|---|---|
| Main menu | 59.3 | 59.9 |
| Cockpit cruise | 46.7 | 56.3 |
| Dense scene (black hole) | 48.4 | 53.1 |
| Galaxy map (overlay open) | **9.8** | **14.3** |
| Soak session samples (cruise/mixed) | 33.2–49.6 across 16 min | — |
Relative signal only: the **galaxy map is by far the heaviest scene measured** (~5× slower than cockpit under software rendering). On real GPU hardware the absolute numbers will differ substantially; the ordering (map ≫ cockpit cost) is a legitimate optimisation lead, not a verdict. **Verdict: PASS (measured and reported); map cost flagged as Risk R3.**

### 3. Interaction sweep — PASS (all re-runs clean)
| Check | Verdict | Evidence |
|---|---|---|
| Keyboard flight W / Shift boost / Ctrl brake | PASS | W moved ship 61.2 u; boost speed 183.0 → brake 0.2 |
| Mouse drag free-look | PASS | Δyaw 0.768 rad |
| Scanning (planet, repeated `tryScan` + repositioning — scanner targets nearest in range) | PASS | obj3 (planet) scanned |
| In-system warp | PASS (on corrected re-run `auditAfix`) | obj6: 5,885 u → 381 u stop distance |
| Hyperspace jump | PASS (re-run) | sys1 → sys10 |
| All 12 camera modes (numeric API 0–11, label asserted per mode) | PASS | 12/12 |
| Galaxy map overlay (M), filter, canvas live | PASS | `mapOv` opens; `setMapFilter('planet')` executes |
| Route planner: add leg + `routeJump()` executes it | PASS (re-run) | sys10 → sys1 through the real route function (leg added via `targetSys`, the same state a map click sets — QA pathway, documented) |
| Overlays: missions board (B), research lab (L), archive (G), object data (Q) | PASS | All open and close |
| Photo mode (P → camMode 10), capture via Enter and via `#phSnap` | PASS | Photos 0 → 1 → 2, collection grows |
| Pause (Esc opens `pauseOv` + `S.paused`; Esc closes) | PASS | Both transitions asserted |
| H hide-HUD toggle | PASS | `#hud.hidden` true → false |
| Stations ×2: dock panel, repair, fuel | PASS | Station 1 & 2 both: repair hull 60→100 costing exactly 10 ⬡ (225→215, 397→387); fuel 30→65 costing exactly 18 ⬡-equivalent path (fuel purchase executed) |
| Errors accumulated across all sweep sessions | PASS | 0 console/page errors in every final run |

### 4. Horror Intensity modes — PASS
| Check | Verdict | Evidence |
|---|---|---|
| OFF suppresses distortion + psych events | PASS | Under `settings.horror='off'`, forced D6 + forced ev01 produced: `DISTORT.active=null`, `#distortFx` opacity `0`, `PSYCH.sessionCount=0` |
| REDUCED eligibility | PASS | D5/D8 ineligible, D6 eligible (source: `DISTORT.eligible`) |
| REDUCED vs ON D6 strength (state-asserted) | PASS | At confirmed tier 1 (score 15, anomaly proximity): strength ON 0.5 → overlay opacity **0.175** (= 0.35 × 0.5, exactly the source formula `.35*strength()`); REDUCED strength 0.25 → opacity **0.0875**, exactly half of ON. Note: `strength()` is tier-scaled (`base=[0,.5,.8,1,1][tier]`), so at T0 the D6 veil is 0 and at T1 it is half the headline 0.35 cap — by design per source, and it compounds the already-known still-frame weakness of D6 (see §5 known items). My first two attempts at this check used wrong absolute expectations (0.35) and a tier-0 session (strength 0, vacuous) — both are documented in the raw logs; the final non-vacuous measurement is `auditB4`. |
| Mode screenshots (same scene type) | — | `b02` ON (D6 active), `b05` REDUCED, `b06` OFF |

### 5. Fear Tiers & D1–D8 — PASS
- **Tiers reached through `FEAR.tick`'s own computation** (inputs were legitimate: story progression via real scans, proximity positioning; the tier value itself was never written by the driver):
  T0 at fresh spawn (score 5) · T1 at start-system proximity (score 15–20) · T2 after Transmission III (score 35) · T3 after Transmission V (score 60; score 75 after VI, tier held at 3 by the dwell/hysteresis rule, as designed) · **T4 in the Void Heart system (score 100)**.
- **Story chain caveat (method):** story scans require close-in positioning (≤~150 u) and dismissing the story modal after each transmission, because the modal pauses the update loop and `tryScan` only targets the *nearest* object — a nearer already-scanned object silently blocks a story scan from 433 u. With that method, all six transmissions scanned in order through the real `tryScan` path. (The blocking behaviour itself is the previously-diagnosed obj244/story5 proximity quirk — see §5 known items; it affects players too, not just drivers.)
- **D1–D8:** each effect started via the QA force pathway (`DISTORT.force`, the pathway the H1 suite used — labelled as such) and was asserted active; **presentation-only invariant spot-checks for D1, D5, D6, D8 (and, in the event, all eight)**: ship position, fuel, target and system identical before/after each effect. **PASS for all eight.**

### 6. D6 HUD readability — PASS (programmatic)
At D6 peak (ON, tier 1): `#distortFx` is a full-screen overlay (1920×1080, z-index 6) with **`pointer-events: none`** (cannot intercept HUD input); the dash's computed style is unaffected (opacity 1, text colour rgb(232,246,255)); the overlay's own opacity is capped by formula at 0.35 × tier-base (measured 0.175 at T1) and its gradient is centre-transparent, so central HUD text sits over the transparent region. **No HUD element is covered by an opaque layer.** Caveat: this is a programmatic/geometry verification, not a human legibility judgement; the separate, already-known design point — that D6 is *too weak* to read as an effect in stills — stands (see §5).

### 7. Void Heart — PASS
Reached via the full story chain (nothing seeded; transmissions I–VI scanned in order). Framing asserted from game state: **distance 754 u, facing dot product 1.00 (dead ahead), Fear Tier T4 (score 100), `arriveFlash` 0 (decayed naturally), `voidRevealed` true**. Screenshot `b03` visually confirms the wireframe structure filling the centre of the frame (~700 px glow extent), target panel reading "THE VOID HEART — 754 u · IN SCAN RANGE", contract at 6/6. Scan through the real `tryScan` path completed → **ending fired (`storyDone=true`) and `hc_heart` recorded** (final codex: hc_voice, hc_silence, hc_cage, hc_heart). Screenshot `b04` (post-scan/ending).

### 8. Save / Reload / Continue robustness — PASS, one LOW finding
| Scenario | Verdict | Observed behaviour |
|---|---|---|
| (a) Normal save → reload → Continue | PASS | Continue enabled; state restored exactly (res 148 = 25 + seeded 123) |
| (e) v0.4.0-format save (saveVer 3, no horror fields) | PASS with finding | Loads (`loadSave()=true`), res 777 restored, horror codex defaults `[]`. **Finding N2 (LOW):** the legacy `settings.distort` → `settings.horror` migration branch (source line 1640) is **effectively dead code**: the default state already initialises `settings.horror:"on"` (line 736), so the branch's `===undefined` guard never fires, and a hypothetical save carrying only `distort:'reduced'` loads with horror reset to `'on'`. No shipped build ever wrote a `distort` key (v0.4.0 had no horror setting), so **no real player's save is affected**; it is a latent code-quality defect in a defensive branch, reported for completeness. |
| (c) Corrupted save JSON (`{corrupt json,,,`) | PASS | `loadSave()` returns `false` (JSON.parse throw caught), no page error, menu fully functional, New Expedition starts normally |
| (b/d) `localStorage.setItem` always throws (quota/disabled simulation via prototype stub) | PASS with note | Game launches and plays normally; `saveGame()`'s internal try/catch swallows the throw — **no crash, but also no user-facing warning**: saving fails *silently* (see Risk R2) |
| (b) `localStorage.getItem` throws (blocked storage) | PASS | `loadSave()` returns `false` via its try/catch; New Expedition works; 0 errors |

### 9. `window.__BTV` QA hooks — ANALYSIS ONLY (no change made or recommended as implemented)
**Enumeration (49 members, from `auditC-btv.json`):** the full mutable state object `S`, `GALAXIES`, `CAMS`, the audio object `AU`, the horror systems `FEAR`, `DISTORT`, `PSYCH`, `PSYCH_EVENTS`, `HORROR`, `AURA`, `AURA_UNC`, `HORROR_CODEX`, `UNC_BAGS`, and functions including `startGame`, `tryScan`, `startJump`, `startWarpTo`, `arriveSystem`, `setCamMode`, `saveGame`, `loadSave`, `unlockCodex`, `fireEvent`, `triggerSupernova`, plus QA-only backdoors `forceDistort`, `forcePsych`, and `setPlaySecs`.
**Gating:** none. The hook object is assigned unconditionally at the end of the script (comment: "QA / automation hooks"). No build flag, no key combination, no localhost check.
**Demonstrated exposure (on the audit copy):** from the console, `__BTV.S.res=999999`, `__BTV.S.story=6`, and `__BTV.unlockCodex('hc_heart')` all took effect immediately — i.e. **anyone with DevTools, and any third-party script injected into the page, can skip all progression, forge resources/story/codex state, and then persist it with `saveGame()`**.
**Risk rating: MEDIUM-LOW for this game's context.** This is a single-player, client-only, offline game with no server, no economy, and no competitive integrity surface inside the game itself — console tampering harms no other player. The realistic risks are: (i) a player trivially spoiling their own progression (their choice); (ii) **bounty-specific**: screenshots/claims of achievements become cheap to fake, and — more relevantly — a judge or reviewer poking the console finds an obvious QA backdoor, which can read as unfinished; (iii) if the file is ever embedded on a page with other scripts, the hook is a ready-made tamper surface.
**Options (for Rama's decision; NOTHING was changed):**
1. **Keep as-is** — zero cost; our own QA (including this audit) depends on it; standard practice in many jam/bounty builds.
2. **Gate it** — e.g. only expose `__BTV` when a URL flag (`?qa=1`) or a localStorage flag is present. Small change, keeps QA working with the flag, removes the casual-tamper surface. Small risk: forgetting the flag in a future QA run (mitigated by documenting it in the QA report header).
3. **Strip for the submission build** — cleanest public surface; but every future QA cycle on the exact submission file loses its hooks, so the tested file and the shipped file would diverge unless stripping is the *only* diff and is itself verified.
**Recommendation:** option 2 (gate) if a v0.6.0 is ever built; option 1 is acceptable if no further build is planned. This audit makes no change.

### 10. Soak test — PASS
**980 s (16 min 20 s) real-time** continuous automated play on the copy, Horror Intensity ON: **85 action cycles** — 85 scans, 28 warps, 17 hyperspace jumps, 170 camera switches, 85 panel open/close operations, 21 photo captures, periodic saves. **0 console/page errors, 0 failed requests, exactly 1 network request total (the page itself).** JS heap flat at **10 MB** at every sample (start/mid×5/end — no growth trend). FPS samples 49.6 / 48.5 / 48.9 / 46.7 / 48.3 / 33.2 (one mid dip, during a jump+panel sequence) / 49.3 (SwiftShader, non-representative absolutes). Final frame: `s01-soak-end-1920x1080.png`. Raw data: `logs/soak-results.json`, `logs/soak-console.log`.

---

## 2. Consolidated tally
- Matrix areas fully PASS: launch/errors/offline, interaction sweep, stations, horror modes, fear tiers, D1–D8 + invariant, D6 readability, Void Heart, save robustness, soak.
- **FAIL: 1** — dash controls clipped below the viewport at **1440×900** (Bug N1, NEW).
- **PASS-with-finding: 2** — v0.4.0-save migration (dead legacy branch, N2, LOW); throwing-storage save (silent failure, R2).
- NOT TESTED: see §6.

## 3. FPS summary
See §1.2. Headline: menu ~59, cockpit 47–56, dense 48–53, **galaxy map 9.8 @1920 / 14.3 @1440** (SwiftShader; relative signal only).

## 4. Bugs & risks
**NEW findings from this audit:**
- **N1 (MEDIUM — visual/usability, resolution-specific):** at **1440×900**, dash controls overflow the viewport bottom (`btnInfo`/`btnDock` bottom 944, `switchRow` bottom 969 vs 900 px height) and are clipped mid-height in the actual render. A player on a 1440×900 window cannot fully see/reliably click the bottom dash row. Not seen at 1080 (fits) or ≤864 heights (short-viewport treatment). Fix direction (not implemented): extend the short-viewport dash treatment to cover ≤950 px heights or make the dash scale/compact by height.
- **N2 (LOW — latent code defect, no real-world save affected):** legacy `settings.distort` migration branch in `loadSave()` is dead code because defaults pre-initialise `settings.horror`. See §1.8.
- **R2 (RISK, LOW):** when storage writes fail (quota/private-mode), saving fails **silently** — the player gets no signal that progress isn't being persisted. Behaviour is stable (no crash), so this is a UX risk, not a stability bug.
- **R3 (RISK, informational):** galaxy-map rendering is the heaviest scene measured under software rendering (~10–14 FPS headless). Real-hardware impact unknown; worth a profiling look only if map smoothness is ever reported poor on real machines.
- **R4 (RISK):** `window.__BTV` ungated — see §1.9 (MEDIUM-LOW, recommendation: gate if a future build happens).

**Already-known items (NOT new; confirmed still present, not re-litigated):**
- K1: D6's still-frame signature is very weak (vignette-only, tier-scaled strength) — the diagnosis's design-weakness verdict stands; this audit's measurements (opacity 0.175 at T1) are consistent with it.
- K2: HUD THREAT reads only BH/meteor state, not Fear Tier (THREAT: NONE visible even in the T4 Void Heart frame `b03`) — known design gap from the diagnosis.
- K3: `tryScan` nearest-only targeting can be silently blocked by a nearer already-scanned object (obj244/story5 case) — reproduced in driver form during this audit's first story attempt; players can hit the same wall and must simply fly closer, with no on-screen explanation.

## 5. Screenshot inventory — exactly 15 PNGs
`a01-launch-1920x1080.png` · `a02-cockpit-1920x1080.png` · `a03-telescope-1920x1080.png` · `a04-galaxymap-1920x1080.png` · `a05-blackhole-1920x1080.png` · `a06-photomode-1920x1080.png` · `a07-pause-1920x1080.png` · `a08-cockpit-1440x900.png` · `b01-station-1920x1080.png` · `b02-horror-ON-d6-1920x1080.png` · `b03-voidheart-T4-1920x1080.png` · `b04-voidheart-ending-1920x1080.png` · `b05-horror-REDUCED-1920x1080.png` · `b06-horror-OFF-1920x1080.png` · `s01-soak-end-1920x1080.png`
(All in `audit-v050/`; count verified by directory listing = 15.)

## 6. Not tested / limitations
- **No manual or physical-hardware testing** — everything is automated headless Chromium (SwiftShader). FPS absolutes, real GPU behaviour, real monitor legibility, and audio *perception* are all untested by this audit (audio was not re-measured; prior signal-level verification stands as-is).
- **1440×900 coverage is cockpit-focused**: launch, cockpit HUD, FPS (menu/map/dense) were measured there; the full interaction sweep and horror suite ran at 1920×1080 only. The N1 clipping was found in the dash; other 900 px-height screens (e.g. overlays) were not exhaustively re-audited at that height.
- **Fear-tier organic path:** tiers were reached with legitimate game inputs (story scans, proximity) but with driver positioning of the ship (QA pathway) rather than stick-flown travel; a purely hand-flown tier climb is NOT TESTED (and cannot be, in an automated audit).
- **D1–D8 organic triggering** (waiting for the game's own scheduler to fire each effect in normal play) was NOT TESTED for every effect; the force pathway was used, as labelled. The psych-event scheduler itself was exercised organically in prior QA, not re-run here except implicitly during the soak (no error resulted).
- **localStorage failure scenarios** were simulated by stubbing `Storage.prototype` methods — an approximation of real quota/private-mode behaviour, not the browser's native quota enforcement.
- The v0.4.0-format save used in §1.8 was **synthesised** to the v0.4.0 field shape (saveVer 3); a save file produced by literally running the v0.4.0 build was used in prior QA's migration test, not re-produced here.
- Soak duration 980 s exceeds the 15-minute minimum but is not a multi-hour endurance test; heap was sampled via `performance.memory` (Chromium-only, coarse).

## 7. Raw evidence
`audit-v050/logs/`: `auditA-results.json`, `auditA-1440.json`, `auditAfix-results.json`, `auditB-results.json`, `auditB2-results.json`, `auditB3-results.json`, `auditB4-results.json`, `auditC-results.json`, `auditC-btv.json` (full `__BTV` enumeration), `auditFps-results.json`, `soak-results.json`, `soak-console.log`. Drivers: `audit-v050/tools/`. Frozen-build hash re-verified after all work: **identical** (`abb68bb6…ba99f`).
