# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Block Party** is a kids-friendly Tetris game built as a single self-contained HTML file (`index.html`). It targets 6-year-olds and runs by opening the file directly in a browser — no build step, server, package manager, or dependencies of any kind.

## Running the App

Open `index.html` in any modern browser. That's it.

There are no build commands, no `npm install`, no tests, and no linting configuration.

## Architecture

Everything lives in `index.html` (~634 lines), organized in three logical sections:

1. **HTML** (lines ~1–249): Game layout — canvas element, side panel with score/next-piece/controls, on-screen emoji control buttons, and a game-over modal overlay.
2. **CSS** (embedded `<style>`, ~200 lines): Gradient background, kid-friendly Comic Sans/Chalkboard SE fonts, animations (star burst on line clear), responsive layout.
3. **JavaScript** (embedded `<script>`, ~384 lines): All game logic.

### JS Game Logic Structure

- **Constants**: `COLS=10`, `ROWS=20`, `TICK=700ms` (deliberately slower than standard Tetris for children), piece definitions (`PIECES`) with emoji faces per piece type.
- **State**: `board` (2D array), `currentPiece`, `nextPiece`, `score`, `highScore` (persisted via `localStorage`).
- **Rendering**: Canvas API (`240×480px`). `drawBoard()` and `drawPiece()` handle all rendering. Ghost piece (landing preview) is drawn in a separate dimmed pass.
- **Game loop**: `setInterval` at `TICK` ms driving `gameLoop()`.
- **Input**: Keyboard (`keydown`), touch (swipe detection via `touchstart`/`touchend`), and on-screen buttons all map to the same movement functions.
- **Audio**: Web Audio API oscillator-based sound effects (no audio files) — distinct tones for rotate, land, line clear, and game over.
- **Scoring**: 100/300/600/1000 points for 1/2/3/4 lines cleared simultaneously.

## Key Conventions

- The entire game is intentionally a single file — do not split into separate JS/CSS files unless explicitly asked.
- No external libraries or CDN links are used; keep it dependency-free.
- Game speed (`TICK`) is set lower than standard Tetris by design for the target audience.
