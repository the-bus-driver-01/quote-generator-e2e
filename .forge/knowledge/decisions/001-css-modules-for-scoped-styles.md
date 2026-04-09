# ADR-001: CSS Modules for Scoped Component Styles

## Context
The project uses plain CSS files co-located with components. As QuoteCard was added (TASK-010), there was risk of class name collisions between the card wrapper and other components.

## Decision
Use CSS Modules (`.module.css`) for the QuoteCard component, alongside existing plain CSS files for other components. Both approaches coexist — CSS Modules for components needing isolation, plain CSS for simpler cases.

## Consequences
- **Positive:** Scoped class names prevent collisions; Vite supports CSS Modules natively
- **Positive:** No migration needed — existing plain CSS components are unaffected
- **Negative:** Two styling patterns in one project (minor cognitive overhead)
- **Task:** TASK-010
