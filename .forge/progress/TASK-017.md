## TASK-017: Production Testing
**Author**: T | **Completed**: 2026-04-09

### What was done
- Created `tests/production.spec.ts` — 16 Playwright E2E smoke tests for production environment covering:
  - Page load and title verification
  - Load time performance check (< 5 seconds)
  - Console error detection
  - Quote display and "New Quote" button functionality
  - Static asset loading (no 404s)
  - Favicon and meta viewport presence
  - Gradient background rendering
  - Hero images visibility
  - Documentation and social sections presence
  - External link target="_blank" verification
  - React bundle execution verification
  - Mobile responsive viewport test
- Created `src/tests/production.test.ts` — 6 Vitest unit tests for production data integrity:
  - Quotes data validation (count, non-empty fields, no duplicates)
  - Random quote selection correctness, duplicate avoidance, and variety
- Modified `playwright.config.ts` — Added `production` project that:
  - Uses `PRODUCTION_URL` env var when set (for real deployments)
  - Falls back to local preview server when no URL is set
  - Skips webServer startup when testing against a real production URL

### Key decisions
- Production Playwright tests run against `PRODUCTION_URL` env var or fall back to local preview server, so the same tests work for both local verification and real production smoke testing
- Used `testMatch: 'production.spec.ts'` to isolate production tests from cross-browser tests
- webServer config is conditional — disabled when `PRODUCTION_URL` is set to avoid starting a local server unnecessarily

### Information for future tasks
- Run production tests: `npx playwright test --project=production`
- Run against real deployment: `PRODUCTION_URL=https://example.com npx playwright test --project=production`
- The cross-browser tests in `tests/cross-browser.spec.ts` use selectors (`blockquote.quote-text`) that don't match the current component markup (`blockquote.quote-display`). Those tests may need updating.
