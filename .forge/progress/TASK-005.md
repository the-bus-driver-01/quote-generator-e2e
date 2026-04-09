## TASK-005: Build Main Quote Component
**Author**: T | **Completed**: 2026-04-09

### What was done
- Created `src/data/quotes.ts` with a `Quote` interface and an array of 10 inspirational quotes
- Created `src/hooks/useRandomQuote.ts` custom hook that manages random quote selection with guaranteed no-repeat
- Created `src/components/QuoteGenerator.tsx` component displaying quote text, author, and "New Quote" button
- Created `src/components/QuoteGenerator.css` with styles using existing CSS custom properties
- Modified `src/App.tsx` to render the QuoteGenerator as the main app content, replacing the Vite starter template

### Key decisions
- **Quotes data as a separate module**: Placed in `src/data/quotes.ts` so it can be imported independently (e.g., for testing or other components)
- **Custom hook pattern**: Encapsulated quote selection logic in `useRandomQuote` hook to keep the component focused on rendering
- **No-repeat guarantee**: The `getRandomIndex` function excludes the current index so clicking "New Quote" always shows a different quote
- **Reused design tokens**: Styled the component using existing CSS custom properties (`--accent`, `--text-h`, etc.) for visual consistency with the existing theme

### Information for future tasks
- The `Quote` interface is exported from `src/data/quotes.ts` — use it for any quote-related typing
- The `useRandomQuote` hook returns `{ quote, newQuote }` — `quote` is the current Quote object, `newQuote` is a callback to select a new one
- CSS lives in `src/components/QuoteGenerator.css` and uses project-level custom properties from `src/index.css`
- The old Vite starter content (hero images, counter, docs/social links) was removed from App.tsx
