# Journal & Piggy Bank

A premium, animated personal journal and gratitude jar web app. All data stays in your browser — no backend, no accounts, completely private.

## Features

### Journal
- **Book metaphor** — each year is a leather-bound book on a wooden bookshelf
- **Two-page spread** — flip through days with animated page turns
- **Month tabs** — quick navigation between months with divider pages featuring seasonal themes and colors
- **Mood tracking** — tag each day with a mood emoji
- **Handwriting font** — entries rendered in Caveat for a personal feel
- **Clear pages** — delete any entry with a two-click confirmation

### Piggy Bank
- **Gratitude jar** — a glass jar that fills with colorful notes as you add happy moments
- **7 note colors** — gold, rose, sky, mint, lavender, peach, cream
- **Drop animation** — notes fall into the jar with spring physics and a particle explosion
- **Note viewer** — click any note to expand and read it
- **Year-wise jars** — each year gets its own jar on the shelf

### Design
- Warm brown and gold color palette
- Floating ambient golden particles
- CSS-generated textures (leather, paper, wood, glass)
- Smooth Framer Motion animations throughout
- Responsive layout

## Tech Stack

- **React 19** + TypeScript
- **Vite** for dev/build
- **Framer Motion** for animations
- **Tailwind CSS v4** for styling
- **IndexedDB** for persistent local storage
- **React Router** for client-side routing
- **date-fns** for date utilities
- **Lucide React** for icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

## Data Storage

All data is stored in your browser's IndexedDB. Nothing leaves your device. To back up your data, use your browser's DevTools (Application > IndexedDB > `journal-piggybank`).
