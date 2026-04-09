# Architecture

## Tech Stack
- **Build Tool**: Vite 8
- **Framework**: React 19 with TypeScript 6
- **Testing**: Vitest 4 + Testing Library (React, jest-dom, user-event) + jsdom; Playwright (E2E, mobile device emulation)
- **Linting**: ESLint 9 (flat config)
- **Formatting**: Prettier 3
- **Module System**: ESM (`"type": "module"`)

## Project Structure
```
quote-generator/
├── index.html              # HTML entry point (Vite SPA)
├── package.json
├── vite.config.ts          # Vite config with React plugin
├── playwright.config.ts    # Playwright E2E config (4 browsers)
├── eslint.config.js        # ESLint flat config
├── .prettierrc             # Prettier config
├── tsconfig.json           # Root TS config (project references)
├── tsconfig.app.json       # App source TS config (src/)
├── tsconfig.node.json      # Build tool TS config (vite.config.ts)
├── tests/
│   ├── cross-browser.spec.ts      # Playwright cross-browser E2E tests
│   ├── mobile-responsive.spec.ts  # Playwright E2E mobile responsiveness tests
│   └── production.spec.ts         # Playwright production smoke tests
├── public/
│   ├── favicon.svg         # Favicon
│   └── icons.svg           # Icon sprites
└── src/
    ├── main.tsx            # App entry — renders <App /> into #root
    ├── App.tsx             # Root component (renders QuoteGenerator)
    ├── App.css             # App-level styles
    ├── index.css           # Global styles & CSS custom properties
    ├── vite-env.d.ts       # Vite type declarations
    ├── components/
    │   ├── QuoteDisplay.tsx # Displays quote text + author (props: Quote)
    │   └── QuoteDisplay.css # QuoteDisplay styles
    ├── types/
    │   └── Quote.ts        # Quote interface (text, author)
    ├── assets/
    │   ├── react.svg       # React logo
    │   ├── vite.svg        # Vite logo
    │   └── hero.png        # Hero image
    ├── styles/
    │   ├── globals.css         # Box-sizing reset & global defaults
    │   └── gradient.css        # Purple-to-blue gradient background
    ├── components/
    │   ├── QuoteGenerator.tsx  # Main quote display & interaction component
    │   ├── QuoteGenerator.css  # QuoteGenerator styles
    │   ├── QuoteCard.tsx       # Card wrapper with white bg, shadow, rounded corners
    │   ├── NewQuoteButton.tsx  # Reusable button to trigger new quote selection
    │   └── NewQuoteButton.css  # NewQuoteButton styles
    ├── data/
    │   └── quotes.ts       # Quote interface & quotes data array
    ├── styles/
    │   ├── QuoteCard.module.css # Card component styles (CSS Module)
    │   ├── responsive.css  # Responsive breakpoints (480px, 1024px, 1025px+)
    │   └── mobile.css      # Mobile touch targets, safe-area insets, landscape
    ├── utils/
    │   └── randomQuote.ts  # getRandomQuote() — random selection avoiding consecutive duplicates
    ├── hooks/
    │   └── useRandomQuote.ts # useRandomQuote() — React hook for quote state + next()
    ├── tests/
    │   ├── setup.ts                  # Test setup (jest-dom matchers)
    │   ├── randomQuote.test.ts       # Unit tests for getRandomQuote
    │   ├── QuoteGenerator.test.tsx   # Component tests for QuoteGenerator
    │   └── mobile-responsive.test.ts # CSS rule validation for mobile/responsive
    └── __tests__/
        ├── randomQuote.test.ts   # Integration tests with real quotes data
        └── QuoteGenerator.test.tsx # User flow tests
```

## Build Optimization
- **Target**: `es2023` (modern browsers only)
- **JS minification**: esbuild (Vite default)
- **CSS minification**: LightningCSS
- **Chunk splitting**: React separated into its own vendor chunk for long-term caching
- **Module preload polyfill**: disabled (not needed for modern browsers)

## Key Patterns
- **Entry flow**: `index.html` → `src/main.tsx` → `src/App.tsx` → `QuoteGenerator` → `QuoteCard` → `QuoteDisplay` + `NewQuoteButton`
- **Component structure**: Components in `src/components/`, hooks in `src/hooks/`, data in `src/data/`
- **Styling**: Plain CSS (per-component + global) with CSS custom properties; CSS Modules (`.module.css`) for scoped component styles
- **Assets**: Static files in `public/`, imported files in `src/assets/`
- **TypeScript**: Strict mode with project references for separate app/node configs

## Testing
- **Unit tests**: Vitest (`pnpm test`) — runs `src/**/*.test.ts`
- **E2E / Cross-browser**: Playwright (`npx playwright test`) — runs `tests/*.spec.ts`
- **Production smoke tests**: Playwright (`npx playwright test --project=production`) — runs `tests/production.spec.ts`
  - Uses `PRODUCTION_URL` env var for real deployments, falls back to local preview server
- **Browsers tested**: Chromium (Chrome), Firefox, WebKit (Safari), Edge
- **Playwright config**: `playwright.config.ts` — builds production bundle then serves via `vite preview` on port 4173; webServer is skipped when `PRODUCTION_URL` is set

## NPM Scripts
| Script | Command | Purpose |
|--------|---------|---------|
| `dev` | `vite` | Start dev server |
| `build` | `tsc -b && vite build` | Type-check and build for production |
| `preview` | `vite preview` | Preview production build |
| `build:preview` | `tsc -b && vite build && vite preview` | Build and preview in one step |
| `lint` | `eslint .` | Lint all files |
| `lint:fix` | `eslint . --fix` | Auto-fix lint issues |
| `format` | `prettier --write "src/**/*.{ts,tsx,css,json}"` | Format source files |
| `format:check` | `prettier --check "src/**/*.{ts,tsx,css,json}"` | Check formatting |
| `typecheck` | `tsc -b --noEmit` | Type-check without emitting |
| `test` | `vitest run` | Run unit tests |
| `test:watch` | `vitest` | Run tests in watch mode |
| `test:coverage` | `vitest run --coverage` | Run tests with coverage report |
| `test:e2e` | `playwright test` | Run cross-browser E2E tests |
