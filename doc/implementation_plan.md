# Atari Tetris Web Application Implementation Plan

## Goal Description
Recreate the classic 1988 Atari Arcade Tetris experience as a premium, browser‑only web app. The game runs completely client‑side (no backend) and will be hosted on Vercel.

## User Review Required
> [!IMPORTANT]
> **Sound assets**: The plan includes background music (BGM) and effect sounds using the Web Audio API. Please confirm that using royalty‑free sounds is acceptable.

## Open Questions
- None (all previously open questions have been answered).

## Proposed Changes
---
### Project Setup
- **[NEW]** `vite.config.js` – Vite configuration for development and production builds.
- **[NEW]** `package.json` – Includes scripts:
  ```json
  {
    "scripts": { "dev": "vite", "build": "vite build", "preview": "vite preview" }
  }
  ```
- **[NEW]** `index.html` – HTML skeleton with `<canvas id="gameCanvas"></canvas>` and links to CSS/JS.
- **[NEW]** `src/main.js` – Entry point that initializes the Canvas and game engine.
- **[NEW]** `src/gameEngine.js` – Core logic: board, tetromino classes, movement, rotation, collision, line clear, scoring, level speed.
- **[NEW]** `src/render.js` – Rendering utilities (pixel‑perfect, imageSmoothing disabled, neon glow CSS).
- **[NEW]** `src/input.js` – Keyboard mapping (arrow keys, Z/X/C for rotate/hold) – hold disabled.
- **[NEW]** `src/sound.js` – Web Audio API module loading BGM loop and effect sounds (line clear, drop, game over).
- **[NEW]** `src/ui.js` – UI components: side panel (score/level/next piece), start/pause buttons, game‑over overlay.
- **[NEW]** `src/style.css` – CSS3 with:
  - Black background, neon grid (`#1a1a2e`), CRT scanline overlay via repeating linear‑gradient.
  - Retro font `'Press Start 2P', monospace`.
  - Neon glow for UI text (`#00ffcc`).
  - Block colors per piece (Cyan, Yellow, Purple, Orange, Blue, Green, Red).

---
### Asset Integration
- **[NEW]** `public/audio/bgm.mp3` – Royalty‑free looped background music.
- **[NEW]** `public/audio/clear.wav`, `drop.wav`, `gameover.wav` – Effect sounds.
- **[NEW]** `public/images/scanline.png` – Optional overlay for CRT effect.

---
### Build & Deployment
- Add `vercel.json` specifying the output directory (`dist`) for static hosting.
- Create `README.md` with project description and Vercel deployment badge.
- Configure Vercel project (via CLI or dashboard) – will be done manually by the user after push.

---
### Milestones (aligned with target.md)
1. **Week 1** – Engine core (Canvas init, tetromino logic, collision detection).
2. **Week 2** – Line clear, scoring, level speed, next‑piece preview.
3. **Week 3** – Apply retro design (fonts, neon, CRT overlay), integrate sound module.
4. **Week 4** – Start/pause UI, game‑over screen, bug fixing, Vite production build.
5. **Week 5** – Cross‑browser testing, Vercel deployment, README.

## Verification Plan
- **Automated Tests**: Run unit tests for `gameEngine` functions (collision, line clear) using Jest.
- **Manual Verification**: Play the game in Chrome/Firefox/Safari, confirm sound plays, neon UI renders, controls work, no mobile touch UI appears.
- **Deployment Check**: Verify Vercel preview URL loads correctly and assets (audio, CSS) are served.

---
*Implementation plan prepared.*
