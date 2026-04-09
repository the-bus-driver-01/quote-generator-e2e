# ADR-004: ESLint 9 Flat Config

## Context
ESLint 9 (shipped with Vite 8) introduced the flat config format (`eslint.config.js`), deprecating the legacy `.eslintrc.*` format.

## Decision
Use flat config exclusively. Configured TypeScript-ESLint recommended rules, React Hooks plugin, React Refresh plugin, and `eslint-config-prettier` for Prettier compatibility.

## Consequences
- **Positive:** Future-proof — flat config is the only supported format going forward
- **Positive:** Simpler extends/override model
- **Negative:** Some older ESLint plugins may not support flat config yet
- **Task:** TASK-003
