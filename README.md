# Boom Word Blitz

Boom Word Blitz is a fast-paced party word game built with React + TypeScript. Players take turns answering prompts while a hidden timer counts down. When the bomb goes off, one player is eliminated and the game continues until a winner remains.

## Features

- Add and remove players before starting a match
- Choose one or more topic categories for each game
- Randomized player order each game
- Randomized timer duration each round
- Round flow with setup, round start, playing, boom, and winner screens
- Session storage support for saved players and selected categories

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui components
- TanStack Query

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

The app will be available at the local URL shown in the terminal (usually `http://localhost:5173`).

## Available Scripts

- `npm run dev` – Start local development server
- `npm run build` – Create production build
- `npm run preview` – Preview production build locally
- `npm run lint` – Run ESLint checks
- `npm run test` – Run Vitest tests once
- `npm run test:watch` – Run Vitest in watch mode

## Project Structure

```text
src/
  components/      # game screens and UI components
  hooks/           # game state hook
  lib/             # topic data and helpers
  pages/           # routed pages
```

## Gameplay Overview

1. Add at least two players.
2. Select topic categories.
3. Start the game to randomize order and choose a topic.
4. Pass turns until the timer expires.
5. Select the eliminated player after the boom.
6. Continue rounds until one winner remains.
