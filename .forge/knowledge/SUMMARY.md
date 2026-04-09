# Quote Generator — Project Summary

## Executive Overview

Quote Generator is a production-ready React web application that displays random inspirational quotes with a polished UI. Built with React 19, TypeScript 6, and Vite 8, it features a gradient background, responsive card-based design, and comprehensive multi-layer testing.

The project was built through 17 incremental tasks (TASK-001 through TASK-017) covering scaffolding, UI components, styling, testing, build optimization, and production readiness.

## Tech Stack

| Layer       | Technology                                      |
|-------------|------------------------------------------------|
| Framework   | React 19 + TypeScript 6                        |
| Build       | Vite 8 (ESM, es2023 target)                    |
| Unit Tests  | Vitest 4 + Testing Library + jsdom             |
| E2E Tests   | Playwright (Chromium, Firefox, WebKit, Edge)   |
| Linting     | ESLint 9 (flat config) + Prettier 3            |
| CSS         | Plain CSS + CSS Modules + LightningCSS minify  |

## Architecture at a Glance

```
App.tsx
└── QuoteGenerator        # Orchestrates quote display
    ├── QuoteCard          # Styled card wrapper (CSS Modules)
    │   └── QuoteDisplay   # Renders quote text + author
    └── NewQuoteButton     # Triggers new random quote
```

**Data flow:** `quotes.ts` (data) → `useRandomQuote` (hook) → `QuoteGenerator` (state) → `QuoteDisplay` (render)

## Key Directories

| Path               | Purpose                                    |
|--------------------|--------------------------------------------|
| `src/components/`  | React components (tsx + co-located css)    |
| `src/hooks/`       | Custom hooks (useRandomQuote)              |
| `src/utils/`       | Pure utilities (getRandomQuote)            |
| `src/data/`        | Quote dataset                              |
| `src/types/`       | TypeScript interfaces                      |
| `src/styles/`      | Global/shared CSS (gradient, responsive)   |
| `src/__tests__/`   | Integration tests (Vitest)                 |
| `src/tests/`       | Unit tests (Vitest)                        |
| `tests/`           | E2E tests (Playwright)                     |

## Testing Strategy

- **Unit tests** (`pnpm test`): 17+ tests, 86% coverage — component rendering, random selection logic
- **Cross-browser E2E** (`npx playwright test`): 40 tests across 4 browsers
- **Mobile E2E**: 11 tests on 5 device profiles (iPhone, iPad, Pixel)
- **Production smoke**: 16 tests with `PRODUCTION_URL` env var support

## Development

```sh
pnpm dev              # Dev server (localhost:5173)
pnpm build            # Type-check + production build
pnpm test             # Unit tests
npx playwright test   # E2E tests
```

## Design

- Purple-to-blue gradient background (135deg, `#7b2ff7` → `#2a7bff`)
- White card with shadow, rounded corners, hover effect
- Responsive: 3 breakpoints (480px, 1024px, 1025px+)
- Touch-optimized: 48px min targets, safe-area insets
- Dark mode support via CSS custom properties

## Status

All 17 roadmap tasks complete. The application is fully functional, tested, and production-ready.
