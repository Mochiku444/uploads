# Changelog — Little Plot

All notable changes to Little Plot are recorded here.

## [Unreleased]

### 2026-12-01 — v0.2.0 quality improvement & gameplay audit (local only, not yet published)
- Save safety: validated/sanitized loading with clamping, corrupt-data backup key (never silently overwritten), menu warning note, save on tab-hide/beforeunload; confirmation dialogs before Restart Garden and before New Garden replaces an existing save.
- Keyboard accessibility: seed cards and plots focusable with Enter/Space, visible focus outlines, shortcuts never hijack focused controls or form fields, arrow navigation uses the real rendered column count and keeps DOM focus in sync with the cursor, aria-labels describing plot state.
- Watering feedback: permanent water legend, thirst badge from moisture <35, empty-can HUD alert state, toast de-duplication.
- Progression: Garden Journal with per-crop counts and ⭐ Mastery (10 harvests, one-time 🪙50), three long-term quests (Harvest 40 / Earn 1,000 / Score 1,500), 🪙75 full-garden bonus at 16 plots, rank-up celebration banners.
- Balance: moisture per watering ~7s → ~9s and water regen 1/2.5s → 1/2s (measured water-throughput bottleneck); all other numbers reviewed and kept.
- Fixes found by testing: seed-card keydown no longer cancels the Buy button's Space activation; keyboard cursor and DOM focus can no longer disagree.
- QA: new comprehensive suite 72/72 PASS and v0.1.0 regression suite 34/34 PASS, 0 console errors (qa/TEST-REPORT.md, v0.2.0 section).

### 2026-12-01 — Published to GitHub Pages (at Rama's explicit approval)
- Public repo `Mochiku444/little-plot`; GitHub Pages live at https://mochiku444.github.io/little-plot/ so Rama can play on his Android phone via one link. (The experiment itself was run unpublished; publication happened only after Rama tapped approval.)
- Added README.md with how-to-play, controls, and the live link.

### 2026-12-01 — v0.1.0 (initial build, standalone experiment)
- Created the project from scratch in a fresh workspace (`~/workspace/little-plot/`) as a controlled experiment: build a complete gardening game with the three saved skills (makefun-competitive-agent as controller, makefun-game-development for design/build/QA; makefun-winner-research not activated — no bounty) and observe whether the execution-risk workspace warning seen on a previous project recurs in a brand-new workspace.
- Game: cozy gardening — plant seeds in plots, water plants through growth stages, harvest mature crops, buy seeds, unlock extra plots, buy upgrades, complete quests, earn coins and score, gardener ranks, day cycle with dawn water refill.
- Single-file build (`index.html`), soft pastel palette (sage, mint, cream, sky blue, blush pink), keyboard + mouse/touch controls, Web Audio SFX with mute, Low/Medium/High quality presets in the main menu, localStorage save with Continue / Restart.
- Not published or submitted anywhere.
- QA (Playwright, real UI interactions): 33/33 checks PASS, 0 console/page errors on the final run. Fixed during QA: favicon 404 console noise (added inline SVG favicon); two pre-test code-review fixes (locked-plot markup rewritten only when its price changes; `locked` class removed when a plot is unlocked). Full record in `qa/TEST-REPORT.md`.
- Security experiment result: no execution-risk warning appeared at any step in this fresh workspace (creation, file writes, npm install, local server, browser tests).
