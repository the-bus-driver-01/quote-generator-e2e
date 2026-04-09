## TASK-008: New Quote Button
**Author**: T | **Completed**: 2026-04-09

### What was done
- Created `src/components/NewQuoteButton.tsx` — a styled, reusable button component that accepts an `onClick` prop to trigger new quote selection.
- Created `src/components/NewQuoteButton.css` — button styles extracted from QuoteGenerator (accent-colored with hover/focus states, uses CSS custom properties for theme support).
- Modified `src/components/QuoteGenerator.tsx` to import and render `NewQuoteButton` instead of an inline `<button>`.
- Removed the `.new-quote-btn` styles from `QuoteGenerator.css` (moved to `NewQuoteButton.css`).
- Updated architecture docs to reflect the new component.

### Key decisions
- Extracted the button into its own component with its own CSS file, following the existing pattern of co-located component + CSS files.
- The component accepts a simple `onClick` callback prop, keeping it decoupled from the quote selection logic.

### Information for future tasks
- `NewQuoteButton` is a presentational component — all logic lives in `useRandomQuote` hook and is wired through `QuoteGenerator`.
- The button uses CSS custom properties (`--accent`, `--accent-bg`, `--accent-border`, `--sans`) defined in `index.css`, so it automatically supports dark mode.
