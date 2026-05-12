# Tic Tac Toe

A classic 3×3 tic-tac-toe game built with [React](https://react.dev/) and [Vite](https://vite.dev/).

<img width="489" height="409" alt="Screenshot 2026-05-12 at 11 00 57 PM" src="https://github.com/user-attachments/assets/2d0b4ce4-1868-4dcc-a175-1be4025f6026" />

## Features

- Two players on one device: **X** and **O** alternate turns
- **Win detection** for all eight winning lines (rows, columns, diagonals)
- **Draw** when the board is full with no winner
- **Status** message for current turn, winner, or draw
- **Reset** button to start a new game

## Project structure

- `src/App.jsx` — mounts the game UI
- `src/components/game.tsx` — board, cells, status, and reset control
- `src/hooks/useTicTacToe.tsx` — game state, move handling, winner/draw logic, status text

## Getting started

**Prerequisites:** Node.js (version compatible with your Vite/React setup)

Install dependencies:

```bash
npm install
```

Run the dev server (with HMR):

```bash
npm run dev
```

Production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Lint:

```bash
npm run lint
```
