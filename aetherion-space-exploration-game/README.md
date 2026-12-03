# AETHERION: Echoes of the Architects

Space Exploration Game for the Make.fun Bounty (`best-space-exploration-game-20261204-1200`).

## Structure
- `main.ts`: Submission validation and dossier bundler.
- `game/index.html`, `game/styles.css`, `game/js/*`: Complete offline-ready HTML5 Canvas & Web Audio space exploration game.
- `screenshots/`: Place your 3-4 captured gameplay PNG/JPEG screenshots here (`<= 256 KiB` each, long side `<= 1280px`, short side `>= 480px`).
- `vendor/makefun-game.ts`: Copy the official `makefun-game.ts` from the Make.fun starter kit here (or keep the original in your repo).

## How to Run Locally
```bash
python3 -m http.server -d game 8080
```
Open `http://localhost:8080` in Chrome.
