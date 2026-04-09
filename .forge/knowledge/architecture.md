# Architecture

## Component Diagram

```mermaid
graph TD
    index.html --> main.tsx
    main.tsx --> App.tsx
    App.tsx --> QuoteGenerator.tsx

    QuoteGenerator.tsx --> QuoteCard.tsx
    QuoteGenerator.tsx --> NewQuoteButton.tsx
    QuoteCard.tsx --> QuoteDisplay.tsx

    QuoteGenerator.tsx --> useRandomQuote.ts
    useRandomQuote.ts --> randomQuote.ts
    randomQuote.ts --> quotes.ts
    quotes.ts --> Quote.ts

    subgraph Components
        QuoteGenerator.tsx
        QuoteCard.tsx
        QuoteDisplay.tsx
        NewQuoteButton.tsx
    end

    subgraph Data & Logic
        useRandomQuote.ts
        randomQuote.ts
        quotes.ts
        Quote.ts
    end

    subgraph Styles
        globals.css
        gradient.css
        responsive.css
        mobile.css
        QuoteCard.module.css
    end

    main.tsx --> globals.css
    main.tsx --> gradient.css
    main.tsx --> responsive.css
    main.tsx --> mobile.css
```

## Components

### App
- **Files:** `src/App.tsx`, `src/App.css`
- **Purpose:** Root component, renders QuoteGenerator
- **Key interfaces:** None (top-level)
- **Added by:** TASK-001, updated TASK-005/007/009

### QuoteGenerator
- **Files:** `src/components/QuoteGenerator.tsx`, `src/components/QuoteGenerator.css`
- **Purpose:** Orchestrates quote display — connects hook state to child components
- **Key interfaces:** Uses `useRandomQuote(quotes)` → `{ quote, next }`
- **Added by:** TASK-005/006, updated TASK-008/010

### QuoteCard
- **Files:** `src/components/QuoteCard.tsx`, `src/styles/QuoteCard.module.css`
- **Purpose:** Card wrapper with white background, shadow, hover effect (CSS Modules)
- **Key interfaces:** `{ children: ReactNode }`
- **Added by:** TASK-010

### QuoteDisplay
- **Files:** `src/components/QuoteDisplay.tsx`, `src/components/QuoteDisplay.css`
- **Purpose:** Renders quote text (blockquote) and author (footer with em-dash)
- **Key interfaces:** `{ quote: Quote }`
- **Added by:** TASK-007

### NewQuoteButton
- **Files:** `src/components/NewQuoteButton.tsx`, `src/components/NewQuoteButton.css`
- **Purpose:** Button to trigger new random quote selection
- **Key interfaces:** `{ onClick: () => void }`
- **Added by:** TASK-008

## Data & Logic

### Quote Type
- **Files:** `src/types/Quote.ts`
- **Purpose:** TypeScript interface `{ text: string; author: string }`
- **Added by:** TASK-004

### Quotes Dataset
- **Files:** `src/data/quotes.ts`
- **Purpose:** Array of 14 inspirational quotes
- **Added by:** TASK-004, expanded TASK-005

### Random Quote Utility
- **Files:** `src/utils/randomQuote.ts`
- **Purpose:** `getRandomQuote(quotes, current?)` — selects random quote, avoids consecutive duplicates
- **Added by:** TASK-006

### useRandomQuote Hook
- **Files:** `src/hooks/useRandomQuote.ts`
- **Purpose:** React hook managing quote state. Returns `{ quote, next }`
- **Added by:** TASK-005/006

## Styles

### Global Styles
- **Files:** `src/styles/globals.css`, `src/index.css`
- **Purpose:** CSS reset, custom properties (`--bg`, `--accent`, `--text`, etc.)
- **Added by:** TASK-001/009

### Gradient Background
- **Files:** `src/styles/gradient.css`
- **Purpose:** Purple-to-blue gradient (135deg, `#7b2ff7` → `#2a7bff`), fixed attachment
- **Added by:** TASK-009

### Responsive Layout
- **Files:** `src/styles/responsive.css`
- **Purpose:** Three breakpoints: ≤480px (phone), 481–1024px (tablet), ≥1025px (desktop)
- **Added by:** TASK-011

### Mobile Optimizations
- **Files:** `src/styles/mobile.css`
- **Purpose:** Touch targets (48px min), tap highlight, safe-area insets, landscape
- **Added by:** TASK-014

## Build Configuration

- **Files:** `vite.config.ts`
- **Target:** es2023 (modern browsers)
- **JS minification:** esbuild (Vite default)
- **CSS minification:** LightningCSS
- **Chunk splitting:** React vendor chunk for long-term caching
- **Module preload polyfill:** disabled
- **Added by:** TASK-001, optimized TASK-015

## Testing

### Unit Tests (Vitest)
- **Files:** `vitest.config.ts`, `src/tests/setup.ts`, `src/tests/*.test.ts`, `src/__tests__/*.test.ts`
- **Coverage:** 86% statements, jsdom environment
- **Added by:** TASK-012, expanded TASK-014/017

### E2E Tests (Playwright)
- **Files:** `playwright.config.ts`, `tests/cross-browser.spec.ts`, `tests/mobile-responsive.spec.ts`, `tests/production.spec.ts`
- **Browsers:** Chromium, Firefox, WebKit, Edge + mobile devices
- **Production mode:** `PRODUCTION_URL` env var or local preview server fallback
- **Added by:** TASK-013/014/017

## NPM Scripts

| Script          | Command                                | Added by |
|-----------------|----------------------------------------|----------|
| `dev`           | `vite`                                 | TASK-001 |
| `build`         | `tsc -b && vite build`                 | TASK-001 |
| `preview`       | `vite preview`                         | TASK-001 |
| `build:preview` | `tsc -b && vite build && vite preview` | TASK-015 |
| `lint`          | `eslint .`                             | TASK-003 |
| `lint:fix`      | `eslint . --fix`                       | TASK-003 |
| `format`        | `prettier --write ...`                 | TASK-003 |
| `format:check`  | `prettier --check ...`                 | TASK-003 |
| `typecheck`     | `tsc -b --noEmit`                      | TASK-003 |
| `test`          | `vitest run`                           | TASK-012 |
| `test:watch`    | `vitest`                               | TASK-012 |
| `test:coverage` | `vitest run --coverage`                | TASK-012 |
| `test:e2e`      | `playwright test`                      | TASK-013 |
