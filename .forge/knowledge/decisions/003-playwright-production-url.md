# ADR-003: Dual-Mode Production Testing (Local + Remote)

## Context
Production smoke tests (TASK-017) needed to run both locally during development and against a real deployed URL in CI/staging.

## Decision
Use a `PRODUCTION_URL` environment variable. When set, Playwright tests hit the remote URL and skip local server startup. When unset, tests build the app and serve it locally via `vite preview`.

## Consequences
- **Positive:** Same test suite validates both local builds and live deployments
- **Positive:** CI pipelines can point tests at staging/production without code changes
- **Negative:** Tests must not assume local-only behavior (e.g., localhost-specific checks)
- **Task:** TASK-017
