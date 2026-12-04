# QA REPORT — BEYOND THE VOID v0.5.1 (N1 fix only)

**Date:** 2026-12-04 · **Authorization:** Rama, 2026-12-04 — implement N1 only
(1440×900 dashboard clipping, from `audit-v050/AUDIT-REPORT.md` §4/N1).
**Build:** `v051/game-v051.html` — **200,185 bytes**,
SHA-256 `197abd6e9c378a89ec95d008c3307ef5933bcf3a8bab88e754057f71e3d7f5fd`.
**Baseline:** frozen v0.5.0 (`game/index.html` and `beyond-the-void-v050.html`),
SHA-256 `abb68bb67b793e53f642f59c50490ddb0e0e210989175a1f6e6df4271abba99f` —
**verified byte-identical BEFORE and AFTER all work** (hash checked at start
and at end; the staging package was never touched, written, or re-served for
editing — all work happened on the copy in `v051/`).
**Method:** automated headless Chromium (chrome-headless-shell, Playwright,
SwiftShader) — **emulated/automated testing only, NOT a manual playtest, NOT
physical hardware.** Local only: no git, no upload, no bounty repo, no
submission. Status: **READY — awaiting Rama's separate approval.**

---

## 1. The fix (CSS only — 3 diff hunks, all inside the dash's own rules)

Root cause (measured, not assumed): `#dash` had a fixed height
(`height:21.5vh`) that is smaller than its content's natural height at most
viewport heights. The Flight Controls panel is the tallest panel; its content
(h4 + 4-row button grid + switch row ≈ 218–234 px) overflows the dash's
content box, and `.dpanel{overflow:hidden}` clips the excess. Ground-truth
measurement of the **frozen v0.5.0** build at all four matrix resolutions
showed the problem is broader than the audit's 1440×900 finding: the switch
row is clipped at **every** tested height (bottom 1092.8 vs 1080 viewport at
1920×1080; 810 vs 768 at 1366×768), and at 900/864/768 the last button row
(`btnInfo`/`btnDock`) also falls below the viewport. The audit's 1440×900
figures (944 / 969) were reproduced exactly (943.5 / 968.5).

Changes (full diff in §6):
1. **Base `#dash` rule:** `height:21.5vh;min-height:158px` →
   `height:auto;min-height:max(158px,21.5vh)`. The dash is now content-sized
   with the original design height as a floor — never smaller than v0.5.0's
   design, growing only as much as its content needs. No visual change at
   heights where v0.5.0 already fit (≥ ~1214 px viewport height the dash is
   pixel-identical).
2. **Short-viewport band extended:** `@media(max-height:820px)` →
   `@media(max-height:1100px)`, and its `#dash` rule `height:25vh` →
   `height:auto` (keeping its existing compaction: padding 24px 14px 8px,
   min-height 182px, `.cbtn` padding 4px, h4 margin, `#auraTxt` min-height).
   Added to the same rule: `clip-path` wedge 16% → 11%, because a taller
   dash moves the clip-path's slanted top edge down in absolute terms
   (16% of 251 px = 40 px > the 24 px top padding) and would slice the
   panel headers — verified in the first iteration's screenshot and fixed;
   headers now clear the wedge line at all four resolutions (measured).
3. **New `@media(max-height:800px)` sub-band** (dash-internal compaction
   only: `.dpanel` padding 6px, h4 margin 2px, `.btnGrid` gap 4px, `.cbtn`
   padding 2px 1px, `.switchRow` margin 3px, `.sw` padding 2px). Reason:
   with the dash correctly sized at 1366×768 (223 px), the fixed-position
   target readout (`#tgtBox`, `bottom:23.4vh`, designed against a 21.5vh
   dash) would otherwise cover the first button row (measured overlap
   19.3 px before this sub-band, 0 px after). `#tgtBox` itself was NOT
   moved — it is a HUD element outside the authorized dash scope.

**Version-string decision:** the in-game version string (`__BTV.VERSION`,
menu footer) remains `0.5.0`. "v0.5.1" is the provisional build name from
the authorization; the diff discipline (CSS-only) and regression check A00
(which asserts version `0.5.0`) both argue against bumping it inside this
fix. Flagged for Rama's decision at approval time.

**Prohibited areas — untouched (proven by the byte diff, §6):** no JavaScript
changed at all; gameplay/progression, horror/D6/Fear/AURA, THREAT, Void Heart,
economy/contracts/upgrades, save format, galaxy map and rendering systems are
byte-identical to v0.5.0. N2/R2/R3/`__BTV` were not touched.

---

## 2. Resolution matrix — dash bounds (automated measurement)

Criterion: every measured `#dash` descendant's bounding-box bottom ≤ viewport
height, and every dash button/switch additionally inside its panel box
(panel containment verified: e.g. at 1440×900 switchRow bottom 883 ≤ flight
panel bottom 892).

| Resolution | Dash height before → after | btnInfo/btnDock bottom before → after | switchRow bottom before → after | All controls in viewport | Hit-test (elementFromPoint at centre) |
|---|---|---|---|---|---|
| **1440×900** (primary) | 193.5 → **251** | 943.5 → **858** | 968.5 → **883** | BEFORE: NO · **AFTER: YES** | BEFORE: fail · **AFTER: PASS (all 12 controls)** |
| 1920×1080 | 232.2 → 234 | 1067.8 → 1038 | 1092.8 → **1063** | BEFORE: NO (switch row) · **AFTER: YES** | BEFORE: fail · **AFTER: PASS** |
| 1536×864 | 185.8 → 251 | 915.3 → 822 | 940.3 → 847 | BEFORE: NO · **AFTER: YES** | BEFORE: fail · **AFTER: PASS** |
| 1366×768 | 192 → 223 | 785 → 732 | 810 → 753 | BEFORE: NO · **AFTER: YES** | BEFORE: fail · **AFTER: PASS** |

Console/page errors and failed requests during every matrix run: **0 / 0**.
Raw measurements: `v051/before-<res>.json`, `v051/after-<res>.json`
(driver `v051/tools/measure.js`).

## 3. Functional verification at 1440×900 (real mouse clicks, driver `v051/tools/interact.js`) — 20/20 PASS

- **btnInfo click** → Object Data overlay (`#objOv`) opens; Esc closes it. PASS
- **btnDock click** (ship positioned at a station via the standard QA pathway)
  → Station panel (`#stationOv`) opens. PASS
- **swScan click** → `S.scanOn` true→false and the switch's `.on` class follows;
  second click restores both. PASS · **swShield click** toggles. PASS
- **btnCam click** cycles camera mode. PASS
- Every dash button/switch (8 buttons + 4 switches) hit-test at its centre
  returns the control itself. PASS (see §2)

## 4. Targeted interaction sweep at 1440×900 — PASS

Launch → New Expedition → cockpit; panels Board (B), Lab (L), Archive (G),
Galaxy Map (M) each open and close (Esc); Esc opens pause (`S.paused=true`),
Esc resumes (`S.paused=false`). **0 console/page errors, 0 failed requests,
only the local page requested.** (All checks in §3–§4 are one driver run:
20/20 PASS, raw results `v051/interact-results.json`.)

## 5. Regression comparison vs v0.5.0 — IDENTICAL

The exact suites that produced v0.5.0's evidence were re-run against v0.5.1
(driver copies in `v051/regression/`, outputs redirected there; originals
untouched). Comparison is check-by-check against the stored v0.5.0 result
JSONs — **0 name-level differences in any suite**:

| Suite | v0.5.0 baseline | v0.5.1 | Verdict |
|---|---|---|---|
| Driver A (story/contracts/upgrades/save) | 41/41 | **41/41** | PASS |
| Driver B (systems/audio/FPS/HUD overlap) | 33/33 | **33/33** | PASS |
| Migration (dual-generation saves) | 15/15 | **15/15** | PASS |
| **v0.4.0 regression total (A+B+migration 6-equiv.)** | **80/80** | **80/80** | **PASS** |
| H1a (T-H1-01…06) | 17/17 | 17/17 | PASS |
| H1b (T-H1-10/11/13, static audits) | 37/37 | 37/37 (see note) | PASS |
| H1c | 16/16 | 16/16 | PASS |
| H1d | 12/12 | 12/12 | PASS |
| H1e (live tier/effect observation) | 5/5 | 5/5 | PASS |
| **H1 tests T-H1-01…T-H1-14** | **14/14** | **14/14** | **PASS** |
| **Acceptance criteria (33)** | **33/33** | **33/33** (see note) | **PASS** |

Notes:
- **H1b flake (run 1):** the first H1b run scored 36/37 — check T-H1-13e
  (a real-time distortion-scheduler timing assertion: "no D1 restart within
  400 s" under REDUCED) recorded one restart. That run executed while other
  browser measurements were running concurrently on this shared-CPU VM.
  Re-run solo on an idle machine: **37/37**. The failing assertion concerns
  JS scheduler timing, which a CSS-only diff cannot influence; the solo
  re-run result is the recorded one (`qa-results-h1b.json`; run 1 preserved
  as `qa-results-h1b-run1.json`).
- **Acceptance criteria:** criteria 1–27 and 29–33 are evidenced by the
  drivers above (all re-run PASS, including H1b's static audits run against
  the v0.5.1 file itself: T-H1-10 protected texts byte-identical, T-H1-11a
  zero `http` strings) and by Driver B's HUD-overlap checks at 1536×864 /
  1366×768 (criterion 30 — this pass adds 1440×900 coverage in §2).
  Criterion 31 (showcase-frame composition at 1920×1080): verified by
  screenshot inspection — the only compositional difference vs v0.5.0 is the
  intended one (switch row visible; dash +1.8 px). **Criterion 28 (soak) was
  NOT re-run in this pass** (not part of the authorized verification list);
  the v0.5.0 soak evidence (937 s, 0 errors) stands for the unchanged
  JavaScript — recorded here as NOT TESTED for v0.5.1 rather than claimed.
- The qa-v040 original drivers were not re-run: their A00 asserts
  `VERSION==='0.4.0'` and they are superseded by the carried-forward
  A050/B050/migration050 suites above (the same suites v0.5.0's own QA used
  for the 80/80 regression figure).

## 6. Source diff inventory (complete)

`diff beyond-the-void-v050.html v051/game-v051.html` — 3 hunks, all CSS,
all inside `#dash` rules / dash-internal classes. Nothing else differs.

- **Hunk 1 (line 63, base `#dash` rule):**
  `height:21.5vh;min-height:158px;` → `height:auto;min-height:max(158px,21.5vh);`
- **Hunk 2 (lines 205–206, short-viewport media block):**
  `@media(max-height:820px){ #dash{height:25vh;min-height:182px;padding:24px 14px 8px}` →
  `@media(max-height:1100px){ #dash{height:auto;min-height:182px;padding:24px 14px 8px;clip-path:polygon(4% 11%,96% 11%,100% 100%,0 100%)}`
  (the block's other rules — `.cbtn` padding, h4 margin, `#auraTxt` — unchanged)
- **Hunk 3 (lines 210–217, new block appended after it):**
  `@media(max-height:800px){ .dpanel{padding:6px 10px} .dpanel h4{margin-bottom:2px}
  .btnGrid{gap:4px} .cbtn{padding:2px 1px} .switchRow{margin-top:3px} .sw{padding:2px 0} }`

File size delta: 199,940 → 200,185 bytes (+245). No unrelated changes exist;
none had to be removed.

## 7. Save compatibility spot check — PASS

On a single origin: v0.5.0 wrote a save (serialized `saveVer:4`, res seeded
25→148 via `saveGame()`), the same browser page then loaded v0.5.1 —
Continue was offered, `loadSave()` returned true, and the restored state was
identical (res 148, sysId, story, `settings.horror`, `dreadPeak` all equal).
The save format is byte-untouched code; this proves it end-to-end anyway.
(Dual-generation v0.3.0/v0.4.0 saves also re-verified by the migration suite,
§5.)

## 8. Known cosmetic notes (not defects introduced into any control)

- **Target-readout adjacency:** `#tgtBox` is anchored at `bottom:23.4vh`
  (designed against the old 21.5vh dash). With the dash correctly sized, the
  readout's translucent box can overlap the Flight Controls panel *title*
  area at viewport heights ≤900 px while a target is selected (measured:
  0 px overlap with any button/switch at all four resolutions — first-row
  buttons clear it by 11.6 px at 900, 3.2 px at 864, 5.7 px at 768).
  `#tgtBox` is `pointer-events:none`, so clicks pass through regardless.
  Moving `#tgtBox` would be a HUD change outside the authorized N1 scope —
  flagged here for Rama instead of done.
- **Pre-existing, out of scope:** at viewport heights ≥ ~1300 px, v0.5.0's
  own geometry already lets the dash wedge (16% of a 21.5vh dash) reach the
  panel-header text zone; v0.5.1 does not change the dash at those heights
  (min-height floor = original design) and does not make it worse. Not in
  the authorized matrix; noted for completeness.

## 9. Screenshots (in `v051/`)

- `v051-before-1440x900.png` — frozen v0.5.0 at 1440×900: Flight Controls cut
  after PHOTO/CAMERA row; switch row and last button row off-screen.
- `v051-after-1440x900.png` — v0.5.1 at 1440×900: all 8 buttons + switch row
  fully visible.
- `v051-after-1920x1080.png`, `v051-after-1536x864.png`,
  `v051-after-1366x768.png` — v0.5.1 cockpit at the regression resolutions.
- `v051-sweep-1440x900.png` — end state of the interaction sweep.

## 10. Not tested / limitations

- No manual or physical-hardware testing (automated headless Chromium only);
  FPS was not re-measured (unchanged JS/rendering; Driver B's render checks
  passed).
- Soak test not re-run (criterion 28 — see §5 note).
- Viewport heights >1100 px and <768 px were not in the authorized matrix;
  geometry there is argued from the same rules (§1, §8) but not measured.
- Audio not re-verified by listening (never human-listened in any pass;
  Driver B's signal-level audio checks passed unchanged).
