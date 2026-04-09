# ADR-002: ES2023 Build Target (Modern Browsers Only)

## Context
During build optimization (TASK-015), a decision was needed on browser support scope. Supporting legacy browsers increases bundle size and complexity.

## Decision
Target `es2023` in Vite build config. Disable the module preload polyfill. This drops IE and older browser support entirely.

## Consequences
- **Positive:** Smaller bundles — no polyfills or transpilation for modern syntax
- **Positive:** Can use modern APIs directly (optional chaining, nullish coalescing, etc.)
- **Negative:** Users on older browsers will not be supported
- **Task:** TASK-015
