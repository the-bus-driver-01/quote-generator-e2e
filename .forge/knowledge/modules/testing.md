# Testing Module

## Test Layers

```mermaid
graph LR
    Unit["Unit Tests (Vitest)"] --> Integration["Integration Tests (Vitest)"]
    Integration --> E2E["E2E Tests (Playwright)"]
    E2E --> Production["Production Smoke (Playwright)"]
```

## Unit & Integration Tests (Vitest)

- **Config:** `vitest.config.ts` (extends vite config, jsdom env)
- **Setup:** `src/tests/setup.ts` (jest-dom matchers)
- **Unit:** `src/tests/*.test.ts` — isolated logic tests
- **Integration:** `src/__tests__/*.test.ts` — component + data tests
- **Coverage:** 86% statements, excludes main.tsx and test files
- **Run:** `pnpm test` | `pnpm test:coverage`

## E2E Tests (Playwright)

- **Config:** `playwright.config.ts`
- **Files:** `tests/cross-browser.spec.ts`, `tests/mobile-responsive.spec.ts`, `tests/production.spec.ts`
- **Browsers:** Chromium, Firefox, WebKit, Edge
- **Devices:** iPhone 14, iPad Mini, Pixel 5
- **Server:** Auto-builds and serves via `vite preview` on port 4173
- **Run:** `npx playwright test`

## Production Testing

- Set `PRODUCTION_URL` env var to test against a live deployment
- Without it, falls back to local preview server
- Run: `npx playwright test --project=production`
