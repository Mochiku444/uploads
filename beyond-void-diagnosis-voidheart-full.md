# BEYOND THE VOID v0.5.0 — Void Heart Deep-Dive Diagnosis (Parts A–D)

**Scope:** diagnosis and proposals ONLY. No source was modified, no build was created, nothing was uploaded, no git/repo/submission action was taken.
**Frozen build integrity:** `game/index.html` and `beyond-the-void-v050.html` SHA-256 = `abb68bb67b793e53f642f59c50490ddb0e0e210989175a1f6e6df4271abba99f` — verified identical **before and after** this pass.
**Builds on:** `diagnosis-v050/DIAGNOSIS.md` (first pass: shot 31 flash verdict, D6 weakness, shot 38 framing). This pass goes deeper on the Void Heart and adds a fully organic reproduction.
**Evidence files (all in `diagnosis-v050/`):** `diag-state.json` (replicated capture state + projection), `pixel-analysis.json` (PIL masks, 4 frames), `vh-repro.js` / `vh-repro-log.txt` / `vh-repro-state.json` (organic playthrough driver + record), `vh-repro-legit-1920x1080.png` (= `vh-repro-legit-767u-1920x1080.png`, the Part B frame), `pixel-analysis-767.json` / `pixel-analysis-767b.json` (Part B pixel measurements), `probe-sys240.js` (story5 neighbourhood), `analyze38.py`, `analyze767.py`, `analyze767b.py`.

---

## PART A — The Void Heart in the original screenshot `qa-v050/38-voidheart-T4-1920x1080.png`

### A1. Projection proof: the object is NOT rendered — it is behind the camera

The original capture state (recovered from the original QA driver `qa-v050/tools/shots050.js` step 38 and replicated exactly in `diag-state.json` §B): the driver placed the ship at heart + (2200, 300, 900) and never aimed. Replicated state:

| Quantity | Value |
|---|---|
| Ship position | (2200, 300, 1800) |
| Void Heart position | (0, 0, 900), r = 210, `final: true` |
| Camera distance to Heart | **2,396 u** |
| Camera yaw / pitch | 2.35 rad / −0.02 rad (`arriveSystem` defaults — never aimed at the object) |
| Fear tier / score | T4 / 100 (computed by `FEAR.tick`, genuine) |
| Horror Intensity | ON |

Projecting all three sysVoid objects through the game's own projection (`proj()`, focal = (1080/2)/tan(62°/2) ≈ 898.7):

| Object | dist (u) | cz (u) | Screen position | Rendered? |
|---|---|---|---|---|
| **objVoidHeart** | 2,396 | **−927** | — (behind camera plane) | **NO** |
| objVoidStar | 3,270 | +127 | x ≈ 23,939, y ≈ 2,641 | NO (off-frame) |
| objVoidNeb | 3,744 | **−730** | — | NO |

`proj()` returns null for cz < 4 (line ~867), so the renderer never issues a single draw call for the Heart. **Zero of the three sysVoid objects are in frame.** The emptiness of shot 38 is total: it is a photograph of empty space in the right system, taken facing away from everything in it.

### A2. Rendered size in the original screenshot: **0 px** — and what the purple spiral actually is

**The Void Heart's rendered size in shot 38 is 0 px**, proven by A1 (cz = −927 → culled before drawing).

Pixel analysis (Python PIL, masks in `analyze38.py` → `pixel-analysis.json`) of what IS visible:

1. **The bright centre feature is text, not the object.** The identical bright bounding box **x 808–1099 × y 346–585 (292 × 240 px)** appears in the original and in every replication frame, in both the `lavenderBright` and `backdropSpeck` masks. Direct visual inspection identifies it: the **"VOID HEART" arrival banner + subtitle + centre reticle** (DOM/canvas UI), not a rendered object.
2. **The purple spiral (upper right) is the screen-fixed galaxy backdrop.** It is drawn by `drawGalaxyBackdrop()` (line ~1143), a screen-space decoration, not a world object:
   - Centre fixed at cx = 0.74·W = **1421**, cy = 0.26·H = **281**; radius R = min(W,H)·0.46 ≈ **497 px** — identical in every system and every frame.
   - It paints a glow sprite using `neb[0]` of the current galaxy definition (galaxy 5 nebula palette `["#8b5cf6","#4c1d95","#312e81"]`) into rect **[1173,1669] × [132,430]**, plus a 460-dot spiral field (non-LOW presets) with measured dot-field bbox **[924,1918] × [0,589]**.
   - The visibly dotted spiral arc in the PNG spans ≈ **x 1150–1530 × y 130–440** — matching the backdrop geometry, not any world projection.
   - Violet-pixel counts in the upper-right region (900–1920 × 0–620): **26,512** in the original vs **17,116** in the flash-decayed replication — the original's `arriveFlash` was still mid-decay and lifted dim backdrop pixels over the measurement threshold. Centre-box mean RGB: original **[60, 61, 76]** vs flash-decayed **[13, 13, 27]** — the original frame is flash-lifted throughout.
3. The HUD itself confirms the story: shot 38's own target readout reads "THE VOID HEART — The Final Discovery · **2,395 u** · F warp" — the game knew the object was 2,395 u away; the camera simply never looked at it.

### A3. Full condition audit of the original capture

| Condition | Finding |
|---|---|
| Camera distance | 2,396 u (for reference: even perfectly aimed, the wireframe would span only ≈157 px at this distance) |
| Yaw/pitch vs object bearing | Yaw 2.35 / pitch −0.02 are arrival defaults; the object's bearing puts it **behind** the camera (cz −927). Angular error is not a few degrees — it is >90° |
| Ship target state | Target = Void Heart (HUD readout shows it, 2,395 u); targeting ≠ aiming in this capture — the driver set the target but never performed the game's aim behaviour |
| Lighting in the `final` render branch | `drawStructure` final branch (lines ~1100–1106): `drawGlow` radial gradient `#8b5cf6`, alpha 0.65, size = sc·r·3.4; wireframe fill alpha 0.05; a pulsing ring at radius sc·r·(1.5 + 0.1·sin 2t). No distance or scan gating — the branch would draw at any range if projected |
| Particles | **None.** The final branch contains **zero particle code at any distance** — no motes, no embers, no drift. (Particles exist elsewhere in the game, never here.) |
| "Shader" equivalents | Canvas radial gradients (`drawGlow`) and composite operations only; no WebGL shaders anywhere in the build |
| Distortion | DISTORT effects were *eligible* in sysVoid (D1 targets the star — the Heart Star qualifies; D2 targets the nebula — the Void Nebula qualifies), but **no DISTORT effect draws on or around the final structure**: all eight effects are screen-space overlays, radar/map distortion, star-alpha, nebula-drift, audio detune, or clock skew. Even an active D-effect could not have made the Heart visible or altered its silhouette |
| Other culls checked | The only culls are cz < 4 and sc·r < 2 (≈90,000 u). Neither is a bug; the cz cull is exactly what fired |

---

## PART B — Faithful reproduction through legitimate gameplay only

### B1. Method (what the driver did and did not do)

Driver: `vh-repro.js` (full log: `vh-repro-log.txt`, state record: `vh-repro-state.json`). **The driver never writes ship position/velocity/yaw/pitch, FEAR/HORROR/DISTORT state, story progress, or save data.** Everything went through the game's own paths:

- **Inter-system travel:** `startJump()` — the same function the Jump button and route planner call. Jump costs priced from the game's own `fuelBetween()` table.
- **In-system travel:** thruster cruise — `W` key held (the game's flight input), steering via the **real mouse-drag look handler** (closed-loop drag deltas), braking via `Ctrl` (the game's brake input), plus low-speed creep taps for final approach.
- **Scanning:** `E` key → `tryScan()`; story modals closed via their real `[data-close]` buttons.
- **Economy, all real UI buttons:** contract m4 accepted via the Mission Board's `acceptMission('m4')` button; `nav1`, `rea1`, `rea2` bought via Research Lab `buyUpgrade(…)` buttons; fuel bought via the station panel's `buyFuel()` button while docked at Halcyon (station 687 u from the sys117 arrival point — dock range is set by the game's own proximity code).
- **Route economics (organic, no seeding):** jumps total 190.2 fuel raw vs 100 starting fuel, so the route earns its way: story scans pay 110 res each (55 × MYTHIC rarity 2×), m4 pays +150 res at 3 story scans, nav1 (−22% travel) is bought after story 1, rea1+rea2 (fuelEff 0.66) after story 4, and two fuel buys (+35 each, 18 res) are taken at Halcyon. Every jump of the story route sys1→sys27→sys64→sys117→sys146→sys240→sys322→sysVoid was paid from this economy. Hull stayed 100; **0 page errors** in the entire run.
- **Tier T4 came only from `FEAR.tick`:** at capture, score 100 = depth 80 + story 6×3 = 18 + codex 3×2 = 6 + nebula proximity 5, clamped to 100. Horror Intensity asserted `"on"` (the game's default, never written). `arriveFlash` **decayed naturally to 0** (polled, never pinned). DISTORT.active at capture: null (organic — no effect happened to be running).

**One genuine gameplay finding along the way:** in sys240, planet **obj244 sits only 301 u from story5**. Because `tryScan()` only ever selects the *single nearest* object, scans from ~350–900 u kept selecting obj244 (scanned once, then refused as already-archived) and story5 was unreachable until the ship closed to **139 u**, where story5 becomes the nearest object. A human player would do exactly this (fly closer), but the friction is real and worth knowing: *nearest-only scan selection + a neighbour 301 u away = a story gate that silently refuses until you are very close.* (Evidence: `probe-sys240.js`, driver log.)

**Distance honesty:** the final approach stopped at **767 u**, not the 530 u warp-stop distance (`startWarpTo` stop = r + 320 = 530, line ~2008). Reason: the creep phase hit its iteration cap after braking overshoot; the remaining closure would have needed a second session, and the playthrough's autosave could not be resumed because the headless browser profile is ephemeral (verified: a continuation attempt found "No saved expedition found" — `vh-repro2-state.json`). 767 u is a normal flight-approach framing — a distance a player passes through and can stop at on the way in — and is reported as-is rather than dressed up as the warp framing. Projection-math extents for the canonical 530 u warp framing are given alongside for comparison.

### B2. Capture state (asserted from game state at the shutter)

| Quantity | Value |
|---|---|
| System / story | sysVoid / story 6 of 6, `voidRevealed: true` |
| Distance to Void Heart | **767 u** (flight approach, braked to rest, spd 0) |
| Fear tier / score | **T4 / 100** (FEAR.tick) |
| Horror Intensity | **ON** |
| arriveFlash | **0** (naturally decayed) |
| Codex | hc_voice, hc_silence, hc_cage (all three) |
| Fuel / hull | 4.1 / 100 |
| Page errors | 0 |

### B3. Pixel extents — projection math vs measured pixels (1920×1080 frame)

Projected centre: (961, 544). Projection (focal 898.7, sc = 1.172):

| Feature | Projection math | Measured in PNG | Agreement |
|---|---|---|---|
| Wireframe diameter | 492 px | right equatorial vertex x=1195 vs predicted 1207 | Δ12 px (~1%) |
| Pulse-ring diameter | 738 px | left ring crossing x=605 vs predicted 592 | Δ13 px (~2%) |
| Apex span (vertical) | 738 px | top apex y=162 vs predicted 175 (bottom apex is under the HUD band) | Δ13 px |
| Glow diameter | 837 px | violet-dominance falloff ≥356 px radius on the clean (left) side; right side contaminated by the Void Star's own glow | soft radial gradient — threshold-dependent; order-of-magnitude agreement with the 418 px radius |
| Centre 100×100 px mean RGB | — | **[120, 108, 165]** (saturated violet core) | — |

For the canonical warp-stop framing at 530 u, projection math gives: wireframe Ø ≈ **713 px**, glow Ø ≈ **1,211 px**, pulse ring Ø ≈ **1,068 px**.

Cross-check verdict: the hard-edged features (wireframe vertex, ring, apex) land within ~1–2% of the game's own projection math. **The renderer is drawing exactly what the math says it should.**

### B4. Visual judgment (from the pixels of `vh-repro-legit-1920x1080.png`)

- **Monumental? Yes.** Even at 767 u the lattice fills the centre of the frame (Ø ~490 px wireframe inside a ~840 px glow, ring Ø ~740 px); at the 530 u warp framing it would dominate the viewport (Ø ~713 / ~1,211 px). The Void Star and the backdrop spiral sit in-frame as supporting elements.
- **Mysterious? Yes.** The 10-point wireframe lattice (8 ring points + 2 apexes) reads as an impossible constructed object, not a natural body; the violet core glow and the "Unknown Cosmic Structure" readout reinforce it.
- **Threatening? Weakly.** In a still, the object is static geometry: no particles, no motion cues, a soft friendly-violet glow, and — in this very frame — the HUD still reads **THREAT: NONE** at Fear Tier T4. The menace exists in the tier system and the codex, not in the object's pixels.
- **Present:** wireframe lattice, core glow, pulse ring, backdrop spiral, Void Star, full HUD context. **Absent:** particles/motes of any kind, surface texture or detail on the lattice, any animation cue a still can convey, any distortion halo.
- Capture hygiene note: a transient "DISTANT SUPERNOVA" random-event banner crosses the centre of this frame (organic event, ~6 game-seconds). It does not falsify anything, but an official screenshot should wait banners out (see D3 capture convention).

---

## PART C — Verdict

**Classification: predominantly a capture artifact (~80%), with a secondary visual-design weakness (~20%). There is NO rendering bug.**

- **Capture artifact (dominant):** shot 38's emptiness is fully explained by driver behaviour — the ship was placed 2,396 u away and never aimed; the object was behind the camera (cz −927) and correctly culled. The same applies to shot 31's "fog" in the first pass (arrival flash, not D6). Nothing in the render pipeline misbehaved in either frame.
- **No rendering bug:** in the Part B reproduction, every measurable feature of the correctly-framed object matches the game's own projection math within ~1–2%. The final branch draws whenever projected; its culls are correct; its glow/ring/wireframe all appear as coded.
- **Visual-design weakness (secondary, real):** the final object's *texture* is thin for the game's climax — a 10-point wireframe, a flat 0.05-alpha fill, one glow gradient, one ring, and **zero particles**. Correctly framed it is big and mysterious, but at the 530 u showcase distance its sparseness is visible: long straight edges, empty faces, nothing in motion. It is **strong enough to serve as the final-discovery showcase screenshot** — size and silhouette carry it — but it is the weakest-textured set piece in the game relative to its narrative weight, and it does not read as *threatening* at T4.
- The THREAT: NONE at T4 visible in both shot 38 and the Part B frame is a **design gap, not a bug** (see D2): `refreshHUD()` reads only `S.bhTier` and `S.meteorT`; the Fear Tier has no HUD presence at all.

---

## PART D — Recommendations (proposals only — nothing implemented)

All three require a **new version (v0.6.0)**. All three are presentation-layer only and **preserve save compatibility**: no new persisted fields, no `saveVer` bump; any new toggle rides the existing `settings.horror` field.

### D1. Give D6 a still-readable spatial signature

- **Change:** D6 currently manifests only as a dark-violet edge vignette on `#distortFx` (centre transparent to 46%, element opacity capped at 0.35) — invisible in the centre of any still. Add a *spatial* component inside the existing presentation-only invariant and caps philosophy: (a) thin violet edge-tendrils creeping inward from the frame edges (same element, same opacity cap), and (b) a star-field dimming pattern — stars behind the veil dim in slow patches, so a still shows an unnaturally patchy sky. Both scale with Horror Intensity (ON full / REDUCED subtle / OFF absent) and stay under the existing gain/opacity caps.
- **Expected result:** horror reads in gameplay *and* in screenshots; the QA-report misattribution (flash mistaken for D6) becomes impossible because D6 has a recognisable shape.
- **Gameplay impact:** none — presentation-only invariant (T-H1-01) is preserved; no state, physics, or economy touched.
- **Regression risk:** touches the DISTORT render section and the H1 invariant tests (T-H1-01 complete-state invariant; the D-effect tests among the **14 H1 tests**). The **80-check regression** and **33 criteria** do not inspect D6 pixels; risk is concentrated in H1 and is testable. REDUCED-mode behaviour must be re-verified measurably (T-H1-13-style check across the new signature).
- **Scope:** **M — ~120–180 LOC**, single file, DISTORT render + one new/updated H1 test.
- **Verification if implemented:** H1 suite 14/14, regression 80/80, criteria 33/33, plus a still-frame pixel check (tendril/dimming signature measurable in a captured PNG at ON, absent at OFF) and the standard soak.

### D2. Reconcile HUD THREAT with Fear Tier — add a separate DREAD readout (recommended)

Options analysis:

| Option | Assessment |
|---|---|
| Merge fear into THREAT | **Rejected.** THREAT reports real, actionable danger (black-hole tier, meteor timer). Folding an atmospheric score into it would falsify real-danger information — a player who learns "THREAT lies" stops trusting it when a black hole is actually killing them. Violates the H1 plan's trust rule. |
| Tier-aware THREAT label (rename by tier) | **Rejected.** Same trust problem in softer form: the label would change meaning with context, and at T4 + real BH danger the two signals would collide in one field. |
| **Separate DREAD readout (recommended)** | THREAT stays exactly as-is (real danger only). A second, clearly-labelled line — `DREAD` — shows the Fear Tier label (SERENE … THE WATCHING) under/next to THREAT. Two honest signals, no falsification, and the T4-vs-NONE contradiction visible in shot 38 and the Part B frame disappears. |

- **Change:** one additional HUD line driven by `HORROR.tier` in `refreshHUD()`; styling matches the existing THREAT block; hidden at Horror OFF? No — DREAD shows the tier whenever horror is not OFF; at OFF the line hides (horror system inert).
- **Expected result:** players and screenshot viewers can see both truths at once: "space is quiet" (no physical danger) and "THE WATCHING" (maximal dread).
- **Gameplay impact:** none — display only; no danger information changes.
- **Regression risk:** `refreshHUD()` is exercised by the **80-check regression** (HUD text assertions may need one additive update if they do exact-match on the threat block); **14 H1 tests** unaffected (no horror logic changes); **33 criteria** unaffected. Low risk.
- **Scope:** **S — ~30–50 LOC** (one DOM node + one line in `refreshHUD()` + CSS), single file.
- **Verification if implemented:** regression + H1 + criteria suites; screenshot check at T0 and T4 confirming both readouts coexist; confirm THREAT values byte-identical to v0.5.0 for BH/meteor scenarios.

### D3. Enrich the Void Heart + adopt an official capture convention

- **Change (render):** enrich the `final` branch of `drawStructure` while preserving its silhouette identity (same 10-point lattice, same palette): (a) a pooled mote/particle field drifting slowly around the lattice (particle counts scaled by graphics preset, pooled per the project's no-per-frame-allocation rule); (b) a second, counter-rotating wireframe ring at ~0.7× radius; (c) core animation — the glow's alpha/radius breathing on the existing pulse phase; (d) a subtle distortion halo at T3–T4 only (a faint refraction-style ring drawn from the existing DISTORT palette, presentation-only). All animation is time-based, so motion exists in gameplay; the still-frame gains texture (motes + second ring) even frozen.
- **Expected result:** at the 530 u showcase framing the object reads monumental *and* textured *and* — with the halo at T4 — faintly wrong/threatening.
- **Gameplay impact:** none — the branch is draw-only; scan/story/ending logic untouched.
- **Regression risk:** touches `drawStructure` (shared by all structures — changes must be fenced inside the `final:` branch) and the render loop's particle budget (soak test is the guard). The **80-check regression** includes structure rendering checks; **14 H1 tests** unaffected except any that screenshot the Heart; **33 criteria** include the hc_heart final-scan check — scan logic untouched, but its screenshot evidence would change (expected, re-capture). Medium-low risk, fenced.
- **Scope:** **M — ~150–220 LOC**, single file, `drawStructure` final branch + particle pool reuse.
- **Capture convention (process, no code):** for all official bounty screenshots — (1) subject-in-frame assertion before capture: projected cz > 0 and projected centre inside the frame (the check whose absence caused shot 38); (2) `arriveFlash` decayed to ≤0.02 naturally; (3) no transient event banner in frame (wait it out); (4) record distance + tier + horror setting alongside each shot. Cost: a few lines in the screenshot driver; prevents the entire class of artifact diagnosed here.
- **Verification if implemented:** full suites (80/80, 14/14, 33/33), 15-minute soak with the Heart on screen (particle pooling), pixel-extent re-measurement against projection math (the Part B3 method), and a fresh legit-playthrough screenshot at the 530 u warp stop using the capture convention.

---

## Appendix — Incidental findings (not part of the three requested areas)

1. **Nearest-only scan selection** (`tryScan` picks the single nearest object; obj244 at 301 u from story5 silently blocks story scans until ~139 u). Minor gameplay friction; a "scan cycles to next-nearest unscanned object" behaviour would fix it, but it is a gameplay change — flagged for a separate decision, not bundled into D1–D3.
2. **QA-evidence hygiene:** the v0.5.0 QA report's "D6 veil washing the viewport" line (first pass) and shot 38 both came from trusting captures without in-frame/flash assertions — the D3 capture convention closes this permanently.

*End of report. Frozen build hash re-verified after all work: `abb68bb67b793e53f642f59c50490ddb0e0e210989175a1f6e6df4271abba99f` (both files).*
