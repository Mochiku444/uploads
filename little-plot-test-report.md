# Little Plot — Test Report (2026-12-01)

## Experiment frame
- Purpose: build a complete gardening game from scratch in a **brand-new workspace** using the three saved skills (makefun-competitive-agent v2.1.2 as controller, makefun-game-development v2.1.3 for design/build/QA; makefun-winner-research **not activated** — standalone experiment, no bounty), and observe whether the execution-risk workspace warning previously seen on another project recurs.
- Workspace: `~/workspace/little-plot/` (created fresh 2026-12-01 10:37 WIB). The old `~/workspace/whispering-grove` workspace was never accessed, copied, executed, or modified.
- Nothing was published or submitted anywhere.

## Security checkpoint observation
- **No execution-risk warning appeared at any step**: workspace creation (mkdir), file writes (CHANGELOG.md, index.html), dependency install (playwright-core in qa/), local HTTP server start, and repeated headless-browser test runs all completed normally.
- Operations performed in the new workspace: shell file/directory operations, npm install, python http.server, Node test scripts. No git operations were needed (standalone experiment, no publication).

## Build
- `index.html` — single file, 37,046 bytes, zero external dependencies. Cozy gardening loop: select seed → plant → water (moisture-gated growth) → harvest → coins/score → buy seeds, unlock plots (9 → 16), upgrades (Bigger Watering Can ×3, Golden Watering), 6 quests with rewards, 5 gardener ranks, 75-second day cycle with dawn refill, localStorage save/Continue/Restart.
- Pastel palette per the saved skills' Pastel Color System (Nature/Farming family, adapted): sage, mint, cream, sky blue, blush pink; no orange primary/accent.
- Controls: mouse/touch + full keyboard (arrows, Enter, 1–4, P, M). Web Audio synthesized SFX with stereo pan and mute. Graphics presets Low/Medium/High in the main menu only.

## Automated QA (Playwright, Chromium headless, real UI interactions)
- Script: `qa/test.mjs`; raw results: `qa/test-results.txt`.
- **Final run: 33 PASS / 0 FAIL. Console/page errors captured: 0.**
- Covered: page load & menu, Continue hidden on fresh profile, quality preset switching, New Garden start state (30 coins, 10/10 water), buying a seed (coins 30→26, stock ×3→×4), planting (sprout, stock drops), watering (wet soil, moisture 100%), full growth to maturity with re-watering, READY tag, harvest (+9 coins, +9 score, plot empties), keyboard cursor + '2'/Enter tulip planting, pause/resume, mute toggle, locked plot display with price, Restart Garden reset, desktop 1920×1080 no horizontal overflow, mobile 360×800 tap planting, no overflow, grid inside viewport.
- Audio: synthesized via Web Audio API; verified by construction and by the absence of errors — actual listening is not possible in a headless environment and is therefore NOT claimed as verified.

## Defects found and fixed
1. **Favicon 404 (console noise)** — first run: 3 console errors, all `GET /favicon.ico 404` (browser default request; the game loads no external resources). Fixed by adding an inline SVG data-URI favicon. Re-run: 0 errors.
2. **Locked-plot innerHTML churn (found in code review before testing)** — locked plots rewrote their inner markup every animation frame. Fixed to rewrite only when the displayed price changes.
3. **Stale `locked` class after unlocking (found in code review before testing)** — the class that styles locked plots would have persisted on a newly bought plot. Fixed by removing the class and rebuilding the plot's inner structure on unlock.
4. Test-script bug (not a game defect): the QA script shadowed the global `URL` constructor; renamed the constant and re-ran.

## Screenshots (in this folder)
- `shot-desktop-menu.png` — main menu, 1920×1080.
- `shot-desktop-mature.png` — gameplay with a mature READY lettuce, 1920×1080.
- `shot-desktop-game.png` — gameplay after restart, 1920×1080.
- `shot-mobile-game.png` — gameplay, 360×800 portrait (3-column grid, wrapped HUD, no clipping).

## Project structure
```
little-plot/
├── CHANGELOG.md
├── index.html            (the complete game, single file)
└── qa/
    ├── test.mjs          (Playwright test script)
    ├── test-results.txt  (raw results of the final run)
    ├── TEST-REPORT.md    (this file)
    └── shot-*.png        (screenshots)
```

---

# v0.2.0 — Quality Improvement & Gameplay Audit (2026-12-01)

Scope per Rama's brief: preserve identity (theme, palette, grid, core loop, 6 quests, 5 ranks, single-file); improve save safety, keyboard accessibility, watering feedback, long-term progression, mobile usability, and balance. Changes were committed locally only — NOT pushed (no authorization to publish this update yet).

## Bugs discovered (all fixed)
1. **Seed-card keydown hijacked the Buy button's keys.** The card's Enter/Space handler (event bubbling + preventDefault) silently cancelled Space-activation of the focused inner Buy button — keyboard users could not buy seeds with Space. Fix: the card handler now ignores events whose target is not the card itself. (Found by Playwright test D, first run.)
2. **Keyboard cursor and DOM focus could disagree.** Plots became focusable in v0.2.0 while mouse clicks also set focus; after clicking plot A, arrow keys moved the virtual cursor to plot B, but Enter acted on the still-focused plot A. Fix: arrow-key navigation now moves DOM focus together with the cursor, so they can never diverge. (Found by the v0.1.0 regression suite.)
3. **Corrupt/wrong-shape saves were unsafe.** A malformed JSON save silently vanished; a valid-JSON-but-wrong-shape save was merged unchecked and could break the game. Fix: full validation/sanitization on load (types, ranges, clamping); unusable data is preserved under a separate backup key and never silently overwritten; the menu shows an explanation note.
4. **New Garden / Restart silently destroyed progress.** Both now require an explicit in-page confirmation dialog explaining exactly what will be lost; Cancel leaves the garden untouched (verified by test).
5. **Toast spam** — identical messages could stack on repeated clicks; identical toasts are now suppressed within 2.5 s.

## Improvements implemented
- **Save system (A):** schema version field; sanitize-on-load with clamping; corrupt-data backup key; save after every state-changing action (already present) plus save on tab-hide and beforeunload; Continue/New Garden kept distinct (New Garden confirms when a save exists).
- **Keyboard (B):** seed cards and plots are focusable with Enter/Space support and visible `:focus-visible` outlines; global shortcuts ignore form fields and never double-fire against focused buttons/cards/plots; column count for arrow navigation is read from the actual rendered grid (correct at 4-col desktop and 3-col mobile); stronger cursor ring; aria-labels on plots, seed cards, and buy buttons that describe state ("Lettuce, 40% grown, needs water", etc.).
- **Watering feedback (C):** permanent water legend above the grid ("Plants grow only while their soil is moist…"); thirst badge now appears at moisture < 35 (early warning, not only at 0); the HUD water pill turns blush and pulses when the can is empty; growth/moisture bars unchanged visually.
- **Progression (D):** Garden Journal panel (per-crop harvest counts, ⭐ Mastery at 10 harvests of a crop with a one-time 🪙50 bonus — encourages trying every crop); three long-term quests (Harvest 40 crops 🪙120 · Earn 1,000 coins 🪙150 · Reach 1,500 score 🪙200); one-time 🪙75 bonus for unlocking all 16 plots; rank-up celebration banner (fires once per rank, never re-fires for ranks a loaded save already had).
- **Performance:** HUD text and journal/quest labels are now written only when their values change (the render loop still runs per-frame for smooth bars).

## Balance changes (F) — only two, both measured against a computed bottleneck
Water throughput was the one real bottleneck: with 9+ plots growing, demand (~1 water per 7 s per plant) far exceeded supply (regen 1/2.5 s), so mid-game growth stalled constantly. Adjustments:
- Moisture duration per watering: ~7 s → **~9 s** (drain 100/7 → 100/9).
- Water regeneration: 1 per 2.5 s → **1 per 2 s**.
Everything else was reviewed and deliberately kept: crop margins per moist-second are already graduated (lettuce 0.36 → strawberry 0.43 coins/s), plot costs (25–190) and quest rewards are reachable without grinding, the Bigger Can stays worthwhile for burst watering, and no exploit was found (no sell-back, no negative states, rewards fire exactly once — verified by test).

## Testing (Playwright, Chromium headless, real UI interactions)
- **New comprehensive suite `qa/test2.mjs` — final run: 72 PASS / 0 FAIL, 0 console/page errors.** Raw results: `qa/test2-results.txt`. Covers all 15 brief scenarios: new game, exact coin deductions, planting all 4 crops, moisture changes, growth only while moist (stage stays 0 while dry), harvest rewards, plot unlock + upgrade purchase, quest rewards exactly once (net-delta assertion), rank milestone + banner, pause/resume/mute/restart, restart confirmation (cancel + confirm paths), save → refresh → Continue restoration, malformed JSON + wrong-shape + dirty-but-recoverable saves, mouse/touch/keyboard incl. Tab reachability and focus outline, mobile 360×800 / 390×844 / 412×915 (tap, overflow, plot size ≥ 60 px, pause + confirm dialogs fit), desktop 1366×768 + 1920×1080.
- **Regression suite `qa/test.mjs` (v0.1.0) — final run: 34 PASS / 0 FAIL, 0 errors** (one step updated for the new restart confirmation).
- First comprehensive run had exactly 2 failures (bugs 1 and a test-side cursor assumption); both were fixed at the root and the full suites re-run green. Bug 2 was caught by the regression suite and likewise fixed and re-verified.
- Reviewed by code only (not separately exercised): tab-inactive behavior (RAF halts, dt clamp prevents time jumps), interval/listener audit (builders rebuild DOM nodes rather than stacking listeners; one global keydown, one 5 s save interval), no external network requests (single file, data-URI favicon).
- Audio: synthesized Web Audio, construction-verified; actual listening is not possible headless and is not claimed.

## Screenshots (v0.2.0, in this folder)
- `shot2-desktop-journal.png` — gameplay, 4 crops watered, legend visible (1920×1080).
- `shot2-desktop-journalcard.png` — quest list incl. long-term quests + Garden Journal card.
- `shot2-mobile-390-game.png` — clean gameplay at 390×844.
- `shot2-mobile-390.png` — pause dialog fitting a 390×844 screen.
- `shot2-mobile-360.png` — 360×800.

## Remaining known limitations
- Mastery (10 harvests of one crop), the three long-term quests, and the all-16-plots bonus are implemented and code-reviewed, and their building blocks (per-crop counters, quest engine, unlock flow) are test-covered — but a full organic playthrough to those late milestones was not performed in this session (it would take ~15+ minutes of real-time play per milestone).
- Save data lives in one browser's localStorage; clearing browser data removes it (the corrupt-backup key protects against damaged data, not deletion).
- No physical-device touch testing was performed — mobile results are from Chromium device emulation with touch enabled.
