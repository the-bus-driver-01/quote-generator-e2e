# Architecture

## Tech Stack
- **Build Tool**: Vite 8
- **Framework**: React 19 with TypeScript 6
- **Linting**: ESLint 9 (flat config)
- **Formatting**: Prettier 3
- **Module System**: ESM (`"type": "module"`)

## Project Structure
```
quote-generator/
├── index.html              # HTML entry point (Vite SPA)
├── package.json
├── vite.config.ts          # Vite config with React plugin
├── eslint.config.js        # ESLint flat config
├── .prettierrc             # Prettier config
├── tsconfig.json           # Root TS config (project references)
├── tsconfig.app.json       # App source TS config (src/)
├── tsconfig.node.json      # Build tool TS config (vite.config.ts)
├── public/
│   ├── favicon.svg         # Favicon
│   └── icons.svg           # Icon sprites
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
    ├── utils/
    │   └── randomQuote.ts  # getRandomQuote() — random selection avoiding consecutive duplicates
    ├── hooks/
    │   └── useRandomQuote.ts # useRandomQuote() — React hook for quote state + next()
    ├── components/
    │   └── QuoteGenerator.tsx # Quote display with "New Quote" button
    └── assets/
        ├── react.svg       # React logo
        ├── vite.svg        # Vite logo
        └── hero.png        # Hero image
```

## Key Patterns
- **Entry flow**: `index.html` → `src/main.tsx` → `src/App.tsx`
- **Styling**: Plain CSS (per-component + global) with CSS custom properties
- **Assets**: Static files in `public/`, imported files in `src/assets/`
- **TypeScript**: Strict mode with project references for separate app/node configs

## NPM Scripts
| Script | Command | Purpose |
|--------|---------|---------|
| `dev` | `vite` | Start dev server |
| `build` | `tsc -b && vite build` | Type-check and build for production |
| `preview` | `vite preview` | Preview production build |
| `lint` | `eslint .` | Lint all files |
| `lint:fix` | `eslint . --fix` | Auto-fix lint issues |
| `format` | `prettier --write "src/**/*.{ts,tsx,css,json}"` | Format source files |
| `format:check` | `prettier --check "src/**/*.{ts,tsx,css,json}"` | Check formatting |
| `typecheck` | `tsc -b --noEmit` | Type-check without emitting |
