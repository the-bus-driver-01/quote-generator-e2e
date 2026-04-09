## TASK-014: Mobile Responsiveness Testing
**Author**: T | **Completed**: 2026-04-09

### What was done
- Created `src/styles/mobile.css` with mobile-specific styles:
  - Touch target sizing (48px min) for coarse pointers (WCAG 2.5.8)
  - Tap highlight suppression and active state feedback (scale)
  - iOS text-size-adjust fix
  - Landscape phone layout adjustments
  - Safe area inset support for notched devices
- Imported `mobile.css` in `src/main.tsx`
- Created `playwright.config.ts` with 5 device projects: iPhone 14, iPhone 14 landscape, iPad Mini, Pixel 5, Desktop Chrome
- Created `tests/mobile-responsive.spec.ts` — 11 Playwright E2E tests covering:
  - Page load/quote display on mobile
  - Button visibility and touch target size
  - Tap interaction changing quotes
  - Text readability at small viewports
  - No horizontal overflow
  - Full-width button on small phones
  - Vertical stacking layout on mobile
  - Responsive heading sizing
  - Viewport meta tag presence
  - Content scrollability
  - Link tappability in next-steps section
- Created `src/tests/mobile-responsive.test.ts` — 20 Vitest unit tests validating CSS rules:
  - Responsive breakpoints (480px, 481–1024px, 1025px+)
  - Mobile CSS touch targets, tap highlight, text-size-adjust, landscape, safe-area
  - Global CSS mobile readiness (viewport units, min-width, font scaling)
  - HTML viewport meta tag
- Modified `vitest.config.ts` to exclude `tests/` dir (Playwright) from Vitest runs
- Added `"node"` to `tsconfig.app.json` types for Node API usage in tests

### Key decisions
- Used CSS `@media (pointer: coarse)` for touch-specific styles rather than viewport width — correctly targets touch devices
- Playwright webServer config builds and serves via `pnpm preview --port 4173` for realistic E2E testing
- Vitest tests validate CSS source content (static analysis) while Playwright tests validate rendered behavior
- Excluded Playwright `tests/` directory from Vitest to avoid import conflicts

### Information for future tasks
- Playwright is installed as a dev dependency; chromium browser is installed locally
- Run `npx playwright test --project=mobile` for mobile-specific E2E tests
- All 5 Playwright projects (mobile, mobile-landscape, tablet, small-android, desktop) are available
- The `src/styles/mobile.css` is imported after `responsive.css` in `main.tsx` for correct cascade order
