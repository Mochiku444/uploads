# QA REPORT — BEYOND THE VOID v0.5.0 "The Listening Dark" (Cosmic Horror H1)

**Build:** `game/index.html` — **199,940 bytes**,
SHA-256 `abb68bb67b793e53f642f59c50490ddb0e0e210989175a1f6e6df4271abba99f`
**Identical copy:** `beyond-the-void-v050.html` — same size, same SHA-256 (verified).
**Baseline:** v0.4.0 frozen at `backup/game-v040-stable.html`
(SHA-256 `0706d7d8a5887d83b587883ba0fb5fc7a7526842c6d34293861283190469f3d7`, untouched);
v0.3.0 at `backup/game-v030-stable.html` (SHA-256 `2ae60e9f…`, untouched).
**Governing document:** `COSMIC-HORROR-H1-PLAN.md` rev. R1 + R2 (Rama, 2026-12-03).
**Method:** automated headless Chromium (emulated), real DOM clicks and the
game's own `window.__BTV` surface; servers on localhost only. All testing is
automated/emulated — **not** a manual playtest, **not** physical hardware.
Audio is **signal-verified programmatically only, never human-listened**.
**Local only:** no git, no upload, no bounty repo, no submission.

## Headline results

| Suite | Result |
|---|---|
| H1 tests T-H1-01…T-H1-14 (drivers H1a–H1e) | **14 / 14 PASS** (102 checks) |
| Acceptance criteria (§11 of the plan) | **33 / 33 PASS** (criterion 20 with the hc_heart note below) |
| v0.4.0 regression (T-H1-08) | **80 / 80** — Driver A 41/41, Driver B 33/33, migration 6/6-equivalent (expanded dual-generation driver: 15/15; 89 checks total) |
| Soak T-H1-09 | **937 s (15m37s)**, 246 actions, **0 errors, 0 external requests**, heap 5–6 MB (v0.4.0 envelope 4–9 MB, no upward trend) |
| Offline audit | 0 `http` strings in the file; every driver session requested only the local page |

## Implementation summary (per system)

- **FEAR** — tier T0–T4 from the plan §2.3 signal table (galaxy depth,
  story ×3, codex ×2 capped, rank ×2 capped, anomaly/BH/derelict/site
  proximity, deep field, first-arrival, nebula), recomputed 1×/s with
  10 s rise dwell and ≥8-points-below-for-20 s downgrade hysteresis;
  `S.dreadPeak` persists the highest tier. Tier changes presentation
  and eligibility only.
- **DISTORT (D1–D8)** — one self-contained presentation module +
  `#distortFx` overlay. Effects: star vanish, nebula drift, compass
  jitter (strip only — numeric heading never falsified), radar
  phantom, map UNVERIFIED marker, D6 light veil, stardate shimmer,
  D8 detune veil. Scheduler: tier gaps 45/35/25 s, per-effect
  cooldown 300 s (both ×2 REDUCED), one effect at a time; LOW preset
  latches D1/D2 values to the 1 s tick (cost only, per §10.1/R2).
- **PSYCH (14 events)** — gates/cooldowns per §4.2, caps per §4.3
  (75 s global, 4/30 min rolling, 10/session, no consecutive repeat),
  9 suppression contexts per §4.4, gain-capped presentations only.
- **AURA uncertainty** — `sayUnc()` interpretive channel beside the
  untouched operational channel; `uncLevel()` per §5.1 (tier, context
  class, active-effect terms, clamp 0–3); 24 lines / 7 categories,
  per-category shuffle-bags, 45 s cap (90 s REDUCED), queue discipline;
  markers at uncExposure 1/4/8 + one-time T4 line (dreadPeak-gated).
- **Horror Intensity** — `settings.horror` (on/reduced/off), wired in
  Settings like the other controls; OFF ends in-flight effects,
  zeroes the overlay, zeroes dread ambience, silences pending
  uncertainty lines; persists in the save; legacy `settings.distort`
  maps on load.
- **Story echoes / Margin Notes** — 6 codex notes unlocked only via
  the §6 hooks (storyUnlock idx 2/4/5, derelict branch, observatory
  scan, final-object branch); rendered in the Archive story tab below
  the transmissions; no existing text altered (T-H1-10 diff).
- **Save** — 7 new fields (`horrorCodex`, `evSeen`, `evLast`,
  `dreadPeak`, `uncExposure`, `uncClasses`, `settings.horror`),
  saveVer 3→4, defaults on load for older saves.
- **Ambience (§7.4)** — dread retune relative to the region base:
  filter offset 0/−60/−140/−220/−300 Hz, gain ×1/×1/×0.85/×0.70/×0.55,
  rumble floor 0/0/0/0.008/0.016 for T0–T4; REDUCED halves every
  quantity; OFF is exactly baseline. Read out via `AU.debugAmbience()`.

## R2 compliance evidence (Rama's two final clarifications)

1. **LOW-preset eligibility preservation** — T-H1-14b/c: at LOW,
   `DISTORT.eligible('D1')` and `eligible('D2')` are true, a forced D1
   measurably dims the targeted star (alpha 0.06), a forced D2
   measurably drifts the targeted nebula (drift 1.06, exactly the
   latched formula value). LOW changes only the update rate (values
   latched on the 1 s tick); no eligible object is skipped at any
   preset, and distortion strength is identical across presets
   within each Horror Intensity mode (§10.1 cost-only rule).
2. **REDUCED measurable ambience + four-channel consistency** —
   T-H1-13a: all 15 mode×tier ambience cells match the §7.4
   quantities exactly (REDUCED = half-depth on offset, gain
   reduction and rumble floor; OFF = baseline). T-H1-13b/c/d: the
   same sim harness shows ON at full rates, REDUCED measurably
   reduced on events (gap ≥150 s, rolling ≤2, session ≤5),
   distortion (strength ×0.5, gaps ×2, cooldowns ×2, D5/D8 off) and
   dialogue (≥90 s spacing), OFF at zero on every channel.

## The 14 H1 tests

| Test | Result | Evidence |
|---|---|---|
| T-H1-01 complete-state distortion invariant | PASS | Deep snapshot (state, stats, all systems' objects, routes, missions, story, discoveries) byte-identical before/after each of D1–D8 and the full sequence, at T1–T4; distortion alone never writes horrorCodex/evSeen/evLast (H1a) |
| T-H1-02 fear purity | PASS | stats() + complete state identical across T0–T4 and after FEAR.tick (H1a) |
| T-H1-03 tier computation | PASS | Score matches an independent reimplementation of §2.3 in all scenarios (home 0→T0, Ember anomaly 55→T3, Pale derelict 90→T4); exact boundaries 12→T0, 15→T1, 34→T1, 35→T2; hysteresis drop at exactly 20 damped ticks (H1a). Note: the plan's §2.4 worked example for Ember (49→T2) omits the +6 first-arrival signal from its own §2.3 table; with the table applied the score is 55→T3 — implementation follows the table |
| T-H1-04 suppression contexts | PASS | Baseline fires (10/session); zero fires in warp, BH tier 2, supernova, overlay, paused, story grace, fresh game, post-arrival, photo mode, menu (H1a) |
| T-H1-05 event frequency simulation | PASS | 3 h sims at T2 and T4: 24 fires each, all caps hold (gap, rolling, per-event cooldowns, no consecutive repeat, session ceiling). One cooldown violation was observed in a single early run and never reproduced in 5 subsequent instrumented runs (3 probe + 3 driver); reported here for honesty (H1a) |
| T-H1-06 AURA discipline | PASS | Per-category bag cycles are exact pool permutations in 6 categories; 140 interleaved calls keep the property after the bug fix below; rate cap and drop-if-queue-≥3 verified; queue ≤4 in a forced 14-event storm (H1a, H1d) |
| T-H1-07 dual-generation migration | PASS | 15/15: genuine saves produced by playing the real v0.3.0 and v0.4.0 builds load with state intact (res/iso/system/discoveries), all 7 H1 fields at defaults, settings.horror "on", round-trip re-save saveVer 4, zero errors |
| T-H1-08 regression | PASS | Unchanged v0.4.0 drivers: A 41/41, B 33/33, migration 6/6-equivalent (see headline) |
| T-H1-09 soak | PASS | 937 s real-time automated play, horror ON: 246 actions (41 scans, 41 jumps, 37 warps, 123 camera, 123 panels, 41 photos), tier reached T4, dreadPeak 4, 13 distortion starts, 1 codex unlock, 0 errors, 0 external requests, heap 5–6 MB flat |
| T-H1-10 text integrity | PASS | describe(), TRANSMISSIONS, AURA_AMBIENT, AURA_RARE, AURA_CLUES, EVENTS, MISSIONS, UPGRADES, ACHIEVEMENTS, REWARDS and the ending line byte-identical to v0.4.0 (H1b) |
| T-H1-11 offline/static audit | PASS | 0 `http` strings; DISTORT section clean against 12 forbidden patterns; one AudioContext construction site (H1b) |
| T-H1-12 audio signatures | PASS | Signal-verified (not listened): choir +11–12 dB in 50–90 Hz, static +23–25 dB in 1.5–4 kHz, whisper ×2.48 sweep-tracked narrowband vs ducked bed, duckSilence pad gain 0.004, master RMS during choir 0.0034–0.0071 (caps hold) (H1b) |
| T-H1-13 Horror Intensity matrix | PASS | 15/15 ambience cells exact; ON/REDUCED/OFF channel sims per §3.3; REDUCED distortion behaviour (strength, eligibility, gap ×2, cooldown ×2); setting persists across save/reload in reduced and off (H1b) |
| T-H1-14 preset independence | PASS | Settings bit-identical (excl. the preset key itself) after LOW→MEDIUM→HIGH→ULTRA→LOW cycling at all 3 horror modes; OFF+ULTRA re-enables nothing; LOW D1/D2 eligibility + measurable effect (R2) (H1b) |

## The 33 acceptance criteria

1. **PASS** — T-H1-03 full table (H1a 03a–03e).
2. **PASS** — Live-play tier log: transitions respect ≥10 s dwell (observed min dwell 17.9–123.8 s across three 4.5 min observations) (H1e).
3. **PASS** — T-H1-02 stats/never-fields identical T0–T4 (H1a).
4. **PASS** — dreadPeak equals highest tier in scripted excursions and persists through save/load (H1a 03e, H1d crit-4).
5. **PASS** — T-H1-01 invariant, all effects/tiers/categories (H1a).
6. **PASS** — §3.4 static audit: 0 forbidden patterns (H1b).
7. **PASS** — D4 phantom is not a system object, cannot be targeted, never enters discoveries; D5 map clicks change neither fuel nor route (H1c crit-7, H1d crit-7b).
8. **PASS** — Exactly one active effect at all times (forced-sequence + live sampling) (H1d crit-8, H1e crit-8b).
9. **PASS** — Live-play effect gaps ≥ §3.3 minimums (final observation: 8 starts, min gap 25.5 s at T3–T4) — after the enforcement fix below (H1e).
10. **PASS** — Zero event fires in all 9 suppression contexts (H1a T-H1-04).
11. **PASS** — 3 h sims respect every §4.3 cap at T2 and T4 (H1a T-H1-05; see the honesty note there).
12. **PASS** — All 14 events force-fired with zero console errors and zero non-bookkeeping state writes (complete-state snapshot per event) (H1a storm, H1d crit-12b).
13. **PASS** — ev02's UNCLASSIFIED CONTACT yields to real warnings: FUEL LOW (H1c crit-13) and forced BH tier-2 GRAVITY WELL — CRITICAL (H1d crit-13b).
14. **PASS** — Gates: ev03 needs story ≥3; ev13 needs story ≥5 and fires once per session; ev09 needs galaxy 3/derelict proximity; ev14 needs the 10–25 s post-arrival window (H1c crit-14, crit-21).
15. **PASS** — Shuffle-bag: no repeat before pool exhaustion, no adjacent repeats in 140 forced interleaved calls — after the per-category guard fix below (H1a, H1d crit-15b).
16. **PASS** — Horror-line rate ≤1/45 s; AURA queue ≤4 during the forced event storm (max observed 3) (H1a).
17. **PASS** — Markers fire exactly once each at exposure 1/4/8 and never re-fire after save/load (H1c crit-17a/b).
18. **PASS** — Operational sequences at T4 (scan, warp, low-fuel) emit only baseline factual AURA lines; sayUnc never invoked by ops (H1c crit-18, H1d crit-18b).
19. **PASS** — T-H1-10 byte-identical protected texts (H1b).
20. **PASS (with note)** — 5 of 6 codex notes unlocked dynamically through their §6 mechanisms in scripted play (hc_voice, hc_silence, hc_cage, hc_names via a real derelict scan, hc_answered via a real observatory scan) and all 6 render in the Archive story tab with locked notes "Not yet encountered." hc_heart's unlock hook was verified by code inspection in the final-object scan branch and the ending completes in the regression run; a dedicated scripted final-object scan assertion was not run (H1c crit-20/21/21b/21c, H1d crit-20b).
21. **PASS** — hc_cage is titled "(UNVERIFIED)" and its body opens "UNVERIFIED — AURA'S SPECULATION, LABELLED AS SUCH"; the Void Heart ending (banner, text, storyDone) completes identically in the v0.4.0 regression run (Driver A).
22. **PASS** — Genuine v0.3.0 and v0.4.0 saves load intact with §7.3 defaults (T-H1-07).
23. **PASS** — Round-trip: v0.5.0 save → load → save keeps saveVer 4 and identical horror fields (migration driver, H1c crit-32).
24. **PASS** — Fresh New Expedition: all §7.3 fields at defaults, horror ON, tier T0 at home (H1d crit-24).
25. **PASS** — T-H1-13 matrix across all four channels incl. R2 measurable ambience; persistence across save/load (H1b).
26. **PASS** — OFF mid-effect: effect ends, overlay 0, ambience baseline, no uncertainty line left queued (H1b crit-26, H1d crit-26b).
27. **PASS** — Regression 80/80, 0 errors (headline).
28. **PASS** — Soak: 937 s, 0 errors, 0 external requests, heap inside the v0.4.0 envelope.
29. **PASS** — Offline audit: 0 `http` strings; network logs show only the local page in every driver session.
30. **PASS** — HUD non-overlap at 1920×1080, 1536×864, 1366×768 with horror UI present (Driver B overlap checks at both smaller sizes, full sessions at 1920; shots 30/39).
31. **PASS** — Five re-captured showcase frames at T0 compositionally unchanged vs v0.4.0 (identical dimensions; 32×18 thumbnail correlation 0.970–1.000; differences are animation phase only).
32. **PASS** — H1 audio gains at/under §4.4/§7.4 caps (T-H1-12 data; caps also read in code: choir ≤0.04, static ≤0.03, whisper ≤0.025, halved under REDUCED). Signal-verified only.
33. **PASS** — T-H1-14: preset cycling leaves settings.horror bit-identical at every mode, ULTRA+OFF re-enables nothing, full effect set at LOW incl. R2 D1/D2 eligibility with measurable effect (H1b).

## Bugs found by QA and fixed before delivery

1. **Shuffle-bag adjacent repeats under interleaved categories**
   (criterion 15). The bag-refill guard compared the next draw against
   the last line drawn across *all* categories; interleaving let a
   category repeat its own previous line at a refill boundary. Fixed:
   the guard now tracks the last line per category
   (`AURA._lastByCat`). Found by the 140-call interleaved test;
   verified fixed by the same test (140/140, full permutations).
2. **§3.3 minimum gap not enforced for event-driven distortion
   starts** (criterion 9). Five event presentations start effects
   directly, bypassing the scheduler's gap; live play produced a
   14.4 s gap at T4 (minimum 25 s). Fixed: the gap is enforced in
   `DISTORT.start()` itself (the QA force hook bypasses by design);
   the event's non-distortion presentation still occurs. Verified in
   live play (min gap 25.4–25.5 s across two observations).
3. **§3.3 per-effect cooldown likewise unenforced for event-driven
   starts** (found by re-testing fix 2). Same choke-point fix:
   cooldown 300 s (×2 REDUCED) enforced in `DISTORT.start()`.
   Verified by T-H1-13e (no D1 restart within 400 s under REDUCED).

No other code defects were found. Several test-driver defects were
found and corrected during QA (wrong element ids, a non-existent
Continue button id, save/Continue flow, queue-drain simulation in
synchronous sims, stale scheduler state between sims, fixed waits
under CPU contention); none masked a product failure — each was
diagnosed against the shipped code before being changed.

## Verified / partially verified / untested

**Verified (automated evidence above):** all 14 H1 tests; 33/33
criteria (criterion 20 with its note); 80/80 regression; soak;
offline audit; dual-generation migration; R6 composition.

**Partially verified:**
- hc_heart unlock: hook inspected in the final-object branch + ending
  regression-verified; no dedicated scripted final-scan assertion.
- Audio: signatures and caps verified by AnalyserNode and debug
  readouts; the *subjective* quality of dread ambience is untested.
- T-H1-05: one cooldown violation observed once, never reproduced in
  5 subsequent instrumented executions; recorded here rather than
  hidden.

**Untested:**
- Human playtest / human listening (none — Rama's ears remain the
  only authority for ambience quality).
- Physical hardware and real-browser performance (headless FPS under
  parallel test load dipped to 5–8 and is not representative).
- Organic psychological-event firing in the soak: 0 events fired in
  937 s of suppression-heavy automated play (distortion fired 13×,
  tier reached T4). Event machinery is proven by the scripted suites;
  organic cadence over multi-hour human play is unobserved.

## Screenshot inventory — qa-v050/ (exactly 41 PNG files)

Standard set (regression re-capture, 1920×1080 unless noted):
`01-menu-1920x1080.png`, `02-cockpit-1920x1080.png`,
`02-cockpit-T0-1920x1080.png`, `03-binary-system-1920x1080.png`,
`04-dyson-sphere-1920x1080.png`, `05-megastructure-1920x1080.png`,
`06-station-approach-1920x1080.png`, `07-station-panel-1920x1080.png`,
`08-anomaly-1920x1080.png`, `09-supernova-flash-1920x1080.png`,
`10-galaxymap-route-1920x1080.png`, `11-mission-control-1920x1080.png`,
`12-codex-1920x1080.png`, `13-object-data-1920x1080.png`,
`14-research-tree-1920x1080.png`, `15-telescope-1920x1080.png`,
`16-blackhole-tier1-1920x1080.png`, `17-photomode-1920x1080.png`,
`18-observatory-1920x1080.png`, `19-galaxymap-filter-planets-1920x1080.png`,
`21-cockpit-1366x768.png`, `22-voidheart-ending-1920x1080.png`,
`23-chase-1920x1080.png`, `24-chase-shipevolution-1920x1080.png`,
`24-chase-shipevolution-stage3-1920x1080.png`, `25-ruins-1920x1080.png`,
`26-cockpit-1536x864.png`, `27-station2-panel-1920x1080.png`,
`28-station2-approach-1920x1080.png`, `29-chase-shipevolution-stage2-1920x1080.png`.

H1 set: `30-cockpit-T1-1920x1080.png` (genuine FEAR-computed T1,
score 22), `31-cockpit-T3-dread-d6-1920x1080.png` (T3, score 62, D6
veil visibly washing the viewport, HUD legible),
`32-distortion-D1-star-1920x1080.png`,
`33-radar-phantom-D4-1920x1080.png`,
`34-galaxymap-D5-unverified-1920x1080.png` (UNVERIFIED CONTACT marker
+ "no navigational data" caption, visually verified),
`35-aura-uncertainty-1920x1080.png`,
`36-margin-notes-1920x1080.png` (transmissions + Margin Notes mixed
locked/unlocked, visually verified),
`37-settings-horror-1920x1080.png` (Horror Intensity row, visually
verified), `38-voidheart-T4-1920x1080.png` (score 100),
`39-cockpit-T2-1366x768.png`, and the soak's closing frame
`30-soak-end-1920x1080.png`.

(Numbering inherits the v0.4.0 set's gaps — no #20 exists; #02, #24
and #30 each appear twice with distinct suffixes. Total count: 41.)

---

## ADDENDUM — Post-v0.5.0 closing checks (2026-12-03, Rama-requested)

Two items left open in the main report were closed against the FROZEN
v0.5.0 build (SHA-256 `abb68bb67b793e53f642f59c50490ddb0e0e210989175a1f6e6df4271abba99f`,
verified identical before and after these checks; the build was not
modified). Drivers: `qa-v050/tools/check-hc-heart.js`,
`qa-v050/tools/check-psych-stress.js`.

**Check 1 — hc_heart via actual final-object scan: PASS.**
Full legitimate progression with nothing seeded: new game → all six
Ancient Signal Sources scanned in order through the real `tryScan()`
path → Void Heart galaxy revealed → `objVoidHeart` scanned through the
same path → ending fired. Assertions (10/10 PASS, 0 errors): hc_heart
recorded in `S.horrorCodex` (final codex: hc_voice, hc_silence, hc_cage,
hc_heart); the Margin Note "TWO READINGS OF THE HEART" renders UNLOCKED
with its full body in the Archive story tab; hc_heart present in the
persisted save and intact after save→reload→Continue. Evidence:
`qa-v050/hc-heart-check.json`, screenshot
`qa-v050/42-hc-heart-margin-note-1920x1080.png`. Criterion 20's note is
hereby closed: hc_heart is now verified by a dedicated scripted
final-object scan, not only by hook inspection.

**Check 2 — Psychological-event cooldown stress, normal eligible play: PASS.**
Real-time organic session (Horror ON, in-system flight near the Ember
anomaly, tier T2 by legitimate proximity; no forcing, no time
acceleration; `PSYCH.force` never used). Run 1's recorder missed
first-appearance fires (driver bug — the game had in fact fired 4 events
with gaps 75.2/76.2/77.4 s before the rolling cap correctly blocked
more); raw run-1 data preserved in `qa-v050/psych-stress-check-run1.json`.
Run 2 (33.5 min, fixed recorder): **6 organic fires** — ev07 @120.1,
ev04 @195.4, ev11 @270.6, ev05 @345.9, ev01 @1920.4, ev11 @1996.7
(playSecs). Inter-event gaps: **75.2, 75.2, 75.4, 1574.5, 76.2 s —
minimum 75.2 s ≥ the 75 s global floor**; the 1574.5 s gap is the
rolling cap (4 per 1800 s) releasing exactly at first-fire + 1800.3 s.
Per-event cooldowns respected (ev11 refire delta 1726 s ≥ cd 780 s),
rolling cap and session ceiling respected, no consecutive repeats,
0 console/page errors. **No recurrence of the one-off T-H1-05 cooldown
violation.** Raw data: `qa-v050/psych-stress-check.json`.

**Updated screenshot inventory:** 41 (main set) + 1 addendum screenshot
(`42-hc-heart-margin-note-1920x1080.png`) = **42 PNGs** in `qa-v050/`.
