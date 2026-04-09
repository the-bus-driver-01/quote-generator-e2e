# Architecture

## Tech Stack
- **Build tool**: Vite 6
- **Framework**: React 19 with TypeScript
- **Language**: TypeScript 5.7 (strict mode)

## Project Structure
```
quote-generator/
├── index.html              # HTML entry point (Vite SPA)
├── package.json
├── vite.config.ts          # Vite config with React plugin
├── tsconfig.json           # Root TS config (project references)
├── tsconfig.app.json       # App source TS config (src/)
├── tsconfig.node.json      # Build tool TS config (vite.config.ts)
├── public/
│   └── vite.svg            # Static asset
└── src/
    ├── main.tsx            # App entry — renders <App /> into #root
    ├── App.tsx             # Root component
    ├── App.css             # Component styles
    ├── index.css           # Global styles
    ├── vite-env.d.ts       # Vite type declarations
    ├── types/
    │   └── Quote.ts        # Quote interface (text, author)
    ├── data/
    │   └── quotes.ts       # Hardcoded array of 10 inspirational quotes
    └── assets/
        └── react.svg       # Imported asset
```

## Key Patterns
- **Entry flow**: `index.html` → `src/main.tsx` → `src/App.tsx`
- **Styling**: Plain CSS (per-component + global)
- **Assets**: Static files in `public/`, imported files in `src/assets/`
- **TypeScript**: Strict mode with project references for separate app/node configs

## Scripts
| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (localhost:5173) |
| `npm run build` | Type-check + production build → `dist/` |
| `npm run preview` | Preview production build locally |
