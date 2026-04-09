## TASK-009: Gradient Background Styling
**Author**: T | **Completed**: 2026-04-09

### What was done
- Created `src/styles/globals.css` with box-sizing reset
- Created `src/styles/gradient.css` with a purple-to-blue gradient (`#7b2ff7` → `#2a7bff`, 135deg) applied to `body` with `background-attachment: fixed`
- Updated `src/main.tsx` to import both new stylesheets before `index.css`
- Updated `src/index.css` to remove the flat `background: var(--bg)` from `:root` and the `border-inline` from `#root` so the gradient shows through
- Updated `src/App.tsx` to wrap content in a `.gradient-bg` div for full-viewport flex layout
- Updated `src/App.css` with `.gradient-bg` styles and white heading text with subtle text-shadow for contrast against the gradient

### Key decisions
- Used `background-attachment: fixed` so the gradient stays stable when scrolling
- Chose 135deg angle (top-left to bottom-right) for visual interest
- Made heading white with text-shadow for readability on the gradient
- Kept gradient styling in a dedicated `src/styles/gradient.css` file for easy theming

### Information for future tasks
- The `src/styles/` directory now exists for global/shared stylesheets
- The gradient colors are `#7b2ff7` (purple) and `#2a7bff` (blue) — use these as reference for complementary UI elements
- The white quote card (from QuoteGenerator) contrasts well against this gradient backdrop
- Dark mode overrides in `index.css` no longer set a `--bg` background on `:root` since the gradient takes precedence
