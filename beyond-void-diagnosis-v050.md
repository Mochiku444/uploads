# BEYOND THE VOID v0.5.0 — Visual Diagnosis (shots 31 & 38)

**Date:** 2026-12-03 · **Scope:** diagnosis only — no build changes made.
**Frozen build integrity:** `game/index.html` and `beyond-the-void-v050.html` SHA-256 verified
`abb68bb67b793e53f642f59c50490ddb0e0e210989175a1f6e6df4271abba99f` **before and after** this work — identical.
**Method:** read `qa-v050/QA-REPORT.md` + `qa-v050/tools/shots050.js` + the frozen source; replicated both
captures exactly in a fresh headless session (`diagnosis-v050/diag.js`), dumped live state at the capture
instant, replicated the game's own `proj()` math in the driver, sampled pixel values from the original and
reproduction PNGs, and re-framed the Void Heart using the standard `lib.gotoObj` aiming convention.
0 page errors during diagnosis. All evidence files are in this folder (`diag-state.json`, `diag-log.txt`).

---

## VERDICTS (up front)

| Problem | Verdict | Root cause in one sentence |
|---|---|---|
| Shot 31 grey fog | **(i) Capture artifact** | The wash is the **arrival flash** (`S.arriveFlash`, a full-screen pale overlay) still mid-decay at the capture instant — not D6, not a nebula, not a render failure. |
| Shot 31 "no visible Dread" | **(ii) Real design weakness (for stills, by design)** | D6's only visual is a subtle dark-violet edge vignette (centre transparent, peak effective alpha ≈0.19 at the corners, element opacity cap 0.35) — it is **measurably near-invisible in any still frame**; its dread lives in motion + audio. The QA report's claim that shot 31 shows "the D6 veil visibly washing the viewport" is a **misattribution** of the arrival flash. |
| Shot 31 Threat = NONE at T3 | **(ii) Design gap, not a bug** | The threat indicator's only data sources are black-hole tier and meteor timer; it has **no input from fear tier** — the code does exactly what it was written to do, but the HUD contradicts the horror scene's intent. |
| Shot 38 empty centre | **(i) Capture artifact** | The capture driver placed the ship 2,396 u from the Void Heart but **never aimed the camera** — with `arriveSystem`'s default yaw the object was **behind the camera** (projection cz = −927) and was never rendered at all; the violet spiral in shot 38 is the fixed screen-space galaxy backdrop, not the object. Correctly framed, the Void Heart fills the frame and reads monumental. |

---

## PROBLEM 1 — Shot 31: cockpit T3 / D6 (Veath, Pale Expanse)

### Answers, with evidence

**a) Was Horror Intensity ON? — YES.**
`shots050.js` sets `S.settings.horror='on'` in its T1 step (same page session; the T3 step does not touch
it and no new game is started in between). My replication dumped `settings.horror === 'on'` at capture.
Note the T3 step *itself* doesn't set it — it silently depends on the earlier T1 step having run.

**b) Was Fear Tier actually T3? — YES, genuinely computed (from seeded inputs).**
The driver reset `HORROR.tier/score` to 0 and called the game's own `FEAR.tick()`. Score recomposed as
GAL_DEPTH[4] = 50 (Pale Expanse) + story 2 × 3 = 6 + first-arrival +6 = **62 → tier 3 (DREAD)**.
The tier was *computed*, not written; the inputs (story = 2, first arrival) were seeded, which is normal
QA practice. At the capture instant my dump read `tier = 3, score = 62` — matching QA-REPORT §3.

**c) Was D6 ACTIVE at the capture instant? — YES.**
Driver: `B.forceDistort('D6', 60)` → `DISTORT.start('D6', 60)`. At the +700 ms capture point my dump read:
`DISTORT.active = 'D6'`, **59.38 s remaining**, `#distortFx` style opacity `0.35`, computed opacity `0.304`
(the element has a 1.1 s CSS fade-in, so it was still ramping). The filename's `d6` claim matches live state.

**d) Is the grey fog D6 rendering as a full-screen wash? — NO. It is the arrival flash.**
D6's entire visual is the `#distortFx` div (game/index.html line 38): a radial gradient that is
**transparent out to 46%** of the ellipse, reaching only `rgba(24,8,48,.55)` at the corners, plus faint
concentric rings at alpha .05 — multiplied by element opacity `.35 × strength()` (strength = 1 at T3/T4).
It is a **dark edge vignette**; it cannot lighten the centre of the screen, and it draws no fog.
Pixel proof (centre box 760–1160 × 340–740, mean RGB):

| Frame | Centre | Corner |
|---|---|---|
| Repro, D6 at peak (opacity 0.35, flash decayed) | [13, 20, 28] | [13, 20, 36] |
| Repro, D6 ended (opacity 0) | [13, 20, 28] | [12, 20, 35] |
| **Original shot 31** | **[59, 68, 77]** | **[22, 30, 45]** |
| Repro with `arriveFlash` pinned at 0.46 | [52, 61, 71] | [21, 29, 44] |
| Repro with `arriveFlash` pinned at 0.85 | [85, 95, 105] | [27, 35, 51] |

D6 on-vs-off changes the centre by **0** and corners by ~1 — invisible. Pinning `arriveFlash ≈ 0.46`
reproduces the original's centre, upper-right **and** corner values within ~7 points in both scenes.
The render loop draws `rgba(235,245,255, arriveFlash × .45)` over the full screen (line 2130);
`arriveSystem()` sets `arriveFlash = 1` and it decays at 1.1/s of *game* time (dt is clamped to 0.05 s/frame,
so under SwiftShader load the game clock runs slower than real time — which is why a nominal 700 ms wait
still caught the flash at ≈0.5 in the original session; in my faster session it had nearly decayed by the
actual screenshot). Contributing ambience: the screen-space galaxy backdrop's grey-blue glow (Pale Expanse
`neb[0] = #4a6b8a`) in the upper right and the region `#tint` — both present with or without D6.
**The timed D6 sequence** (`diag-A1` as-captured → `diag-A2` peak → `diag-A3` off) confirms: **no frame of
the sequence shows a readable Dread effect**; D6's peak is a barely perceptible corner darkening.

**e) Why Threat = NONE at T3? — By code design; a gap vs. intent, not a malfunction.**
`refreshHUD()` (lines 2221–2226) sets THREAT solely from `S.bhTier` (2 → CRITICAL, 1 → CAUTION) or
`S.meteorT > 0` (LOW); otherwise NONE / "space is quiet". Fear tier, distortion and anomaly proximity are
not inputs (anomaly proximity only tints the HUD frame via `hud-danger`). At capture: `bhTier = 0`,
`meteorT = 0`, `anomNear = false` → NONE is exactly what the code must produce in Veath (its black hole was
behind the camera and out of tier range). The H1 plan never specified wiring fear into this indicator.

### Capture-state values — original vs reproduction

| Value | Shot 31 (original, per QA-REPORT + driver source) | Reproduction (measured) |
|---|---|---|
| settings.horror | 'on' (set in T1 step) | 'on' |
| Fear score / tier | 62 / T3 | 62 / T3 |
| DISTORT.active | D6 (forced 60 s) | D6, 59.38 s left at capture |
| #distortFx opacity | (not recorded) | style 0.35, computed 0.304 @700 ms → 0.35 at peak |
| arriveFlash at capture | ≈0.5 (inferred from pixels) | 0.322 at dump, ~0 by screenshot; pinned 0.46 reproduces original pixels |
| Threat / bhTier / meteorT | NONE / — / — | NONE / 0 / 0 |
| Camera | pos = star + (1500, 200, 600), yaw 2.35 (arriveSystem default), pitch −0.02 | identical; star behind camera (cz −641), only 1 of 7 objects on screen |

### Proposed fixes — Problem 1

1. **[capture-method only — no build change]** Re-capture the T3/D6 evidence shot only after the arrival
   flash has decayed: wait until `S.arriveFlash ≤ 0.02` (assert in the driver) before screenshotting any
   post-arrival scene. *Expected:* the grey wash disappears; the scene reads as the dark Veath cockpit it is.
   *Risk:* none.
2. **[capture-method only — no build change]** Correct the QA evidence wording in any future QA pass:
   shot 31 proves D6 *active* (state dump), not D6 *visible*; do not describe the flash wash as the veil.
   *Expected:* honest evidence trail. *Risk:* none. (Frozen QA-REPORT.md is not edited by this diagnosis.)
3. **[capture-method only — no build change]** For a *readable* still of Dread, capture a distortion whose
   signature is spatial (e.g. D5 star-duplication or D8 geometry at T4) with a subject in frame, or capture
   D6 as a short before/during pair. *Expected:* the screenshot itself carries the effect. *Risk:* low —
   must not mislabel which effect is shown.
4. **[build change — presentation only]** *(new version, needs Rama's approval)* Give D6 a still-readable
   signature: raise its peak opacity and/or add a faint drifting veil texture inside the gradient, keeping
   the centre readable and keeping Horror Intensity REDUCED/OFF behaviour and the presentation-only
   invariant intact. *Expected:* a screenshot can show the veil. *Risk:* over-darkening could hurt HUD
   readability; must be re-QA'd at all three intensity settings.
5. **[build change — logic]** *(new version, needs Rama's approval)* Feed fear into the HUD: either extend
   THREAT (T3 → "UNSEEN PRESENCE", T4 → "THE WATCHING") or — lower-risk — add a separate DREAD readout so
   THREAT keeps meaning physical hazards. *Expected:* HUD stops contradicting a T3/T4 scene.
   *Risk:* changes indicator semantics players may already read as hazard-only; the separate-readout
   variant avoids that.

---

## PROBLEM 2 — Shot 38: Void Heart T4 (sysVoid)

### Answers, with evidence

**a) Is the Void Heart rendered in shot 38? — NO. It is never drawn.**
`objVoidHeart` (type `structure`, `final: true`, pos (0,0,900), r = 210) renders via `drawStructure`'s
final branch: a 10-point wireframe (fill alpha .05), a violet glow of diameter `p.s × r × 3.4`, and a
pulsing ring at radius `p.s × r × ~1.5`. But rendering starts with `proj()`, which returns null when the
object is behind the camera. Replicating `proj()` with the capture camera (below) gives the Heart
**cz = −927 → behind the camera → culled**. The Void Star (cz +127 but screen x ≈ 23,939) and the violet
nebula (cz −730) are also out of frame: **shot 38 contains zero objects from its own system.** The faint
violet glow + dotted spiral in the upper right is `drawGalaxyBackdrop()` — a screen-space decoration drawn
at fixed (0.74·W, 0.26·H) in every system.

**b) Are its particles/light/distortion gated? — No distance/scan gating exists in the final branch.**
The only cull is `p.s × o.r < 2` (extreme range, ~90,000 u). There are **no particles** in the final branch
at any distance — wireframe + glow + ring only, whether scanned or not, before or after the ending choice.
So nothing was "switched off" in shot 38; the object simply wasn't in front of the camera.

**c) Was the camera too far / facing the wrong way? — Both.**
The driver set `S.pos = heart.pos + (2200, 300, 900)` (distance **2,396 u** — matching the HUD readout) but
**never set yaw/pitch**, so the camera kept `arriveSystem`'s default yaw 2.35 rad, which points *away* from
the object. Reference distances: the game's own warp-to stop distance for this object is `r + 320 = 530 u`;
the standard capture helper `lib.gotoObj` uses ≈433 u **and aims** (`yaw = atan2(dx, dz)`). Even if it had
been centred at 2,396 u, the wireframe radius would project to only ≈79 px (glow ≈268 px) — small and faint.

**d) Reproduction, correctly framed (T4, score 100, tier asserted from FEAR.tick):**

| Capture | Distance | Wireframe radius (proj.) | Glow diameter (proj.) | Centre-box mean RGB | File |
|---|---|---|---|---|---|
| As captured (orig. method) | 2,396 u, unaimed | — (behind camera) | — | [15, 16, 31] (repro) / [61, 63, 79] (orig., flash-lifted) | `diag-B1…png` |
| gotoObj convention, aimed | 433 u | ≈438 px (Ø ≈876 px) | ≈1,490 px | [83, 64, 137] | `diag-C1…png` |
| Centred, farther | 903 u | ≈209 px (Ø ≈420 px) | ≈710 px | [56, 42, 97] | `diag-D1…png` |

**Honest judgment of the pixels:** correctly framed, the Void Heart **does read as monumental and
mysterious** — at 433 u the violet wireframe megastructure + core glow + enclosing ring fill the viewport
edge to edge; at 903 u it sits as a large, clearly deliberate geometric structure (~420 px across, glow
~710 px) with the Impossible Star flaring at the frame edge. It is *sparse in texture* — thin 1-px
wireframe lines, a 5%-alpha fill, no particles — so its menace is quiet/geometric rather than rich, and at
multi-thousand-unit distances it thins to almost nothing. But the emptiness of shot 38 is **not** the
object's fault: it was never in the picture.

### Capture-state values — original vs reproductions

| Value | Shot 38 (original) | Repro as-captured | Repro aimed (C / D) |
|---|---|---|---|
| story / voidRevealed / tier | 6 / true / T4 (score 100) | same, T4 = 100 | same, T4 |
| Ship pos | heart + (2200, 300, 900) | identical | heart + ≈(400, 40, 160) / + ≈(835, 84, 334) |
| yaw / pitch | 2.35 / −0.02 (arriveSystem default, never aimed) | identical | aimed at object (atan2) |
| Distance to Heart | 2,395 u (HUD) | 2,396 u | 433 u / 903 u |
| Heart projection | not recorded | **cz −927 (behind)** | (960, 623) r≈438 px / (960, 540) r≈209 px |

### Proposed fixes — Problem 2

1. **[capture-method only — no build change]** Re-capture the Void Heart showcase with the standard
   `gotoObj` convention — aim the camera (`yaw = atan2(dx, dz)`, pitch to centre) at ≈430–900 u, T4
   asserted, after the arrival flash decays (fix 1.1). *Expected:* the frame-filling structure shown in
   `diag-C1`/`diag-D1`. *Risk:* none.
2. **[capture-method only — no build change]** Add a driver assertion for every object-showcase capture:
   project the subject and require it to be in-frame (cz > 0, centre within the viewport) before
   screenshotting. *Expected:* this failure mode cannot recur silently. *Risk:* none.
3. **[build change — presentation only]** *(only if Rama wants more menace; NOT recommended as necessary)*
   Enrich the final-structure render (orbiting motes/shards, a second ring, stronger core pulse).
   *Expected:* richer long-range presence. *Risk:* touches the Void Heart visuals that were deliberately
   left untouched in v0.4.0/v0.5.0; purely cosmetic — framing already fixes the actual problem.
4. **[build change — logic]** None proposed — no rendering or gating bug exists here.

---

## Systemic check — Dyson Sphere / black hole / station / Margin Note shots

Read-only check, per instructions. **The same root cause does not affect them.** Those captures were made
with `lib.gotoObj`, which explicitly aims the camera at the subject and closes to `min(r + 520, 400)` u —
their frames are centred and detailed. The no-aim flaw is specific to `shots050.js` (the H1 set), which set
raw position offsets and never set yaw for shots 31 and 38 (its shot 32 *did* aim at its star). The Margin
Note shot is an overlay panel, where camera aim is irrelevant. One shared *minor* exposure: any capture
taken within ~1.5 game-seconds of `arriveSystem` can inherit the arrival-flash wash (fix 1.1 covers this);
in the Dyson/BH/station frames no such wash is evident. **No changes proposed for any of them.**

## Evidence files (this folder)

- `diag.js`, `diag-flash.js`, `sample-orig.js` — drivers used (read-only vs the frozen build).
- `diag-state.json`, `diag-log.txt` — full state dumps and projection tables.
- `diag-A1/A2/A3` — shot-31 replication: as-captured / D6 peak / D6 off. `diag-A4/A5` — flash pinned 0.46 / 0.85.
- `diag-B1` — shot-38 replication as captured (empty centre). `diag-B2` — same framing, flash pinned 0.46.
- `diag-C1` — Void Heart aimed at 433 u. `diag-D1` — Void Heart centred at 903 u.

*No build, staging, baseline, repo or submission files were modified. Any build change above would be a
new version requiring Rama's explicit approval; frozen v0.5.0 stays untouched regardless.*
