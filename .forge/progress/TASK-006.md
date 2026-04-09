## TASK-006: Random Quote Selection
**Author**: T | **Completed**: 2026-04-09

### What was done
- Created `src/utils/randomQuote.ts` with `getRandomQuote()` function that selects a random quote from an array while avoiding consecutive duplicates
- Created `src/hooks/useRandomQuote.ts` with `useRandomQuote()` hook that manages quote state and exposes a `next()` function to get a new random quote
- Created `src/components/QuoteGenerator.tsx` component that displays the current quote in a blockquote and provides a "New Quote" button

### Key decisions
- Used a `do...while` loop with reference equality check to guarantee the next quote differs from the current one (no consecutive duplicates)
- Kept `getRandomQuote` as a pure utility function (no React dependency) for testability
- The hook initializes with a random quote on mount via lazy `useState` initializer
- `QuoteGenerator` component imports quotes directly from the data module for simplicity

### Information for future tasks
- `getRandomQuote(quotes, currentQuote?)` is the core random selection API — pass the current quote to avoid repeats
- `useRandomQuote(quotes)` returns `{ quote, next }` — call `next()` to get a new random quote
- The `QuoteGenerator` component is ready to be integrated into `App.tsx` (not yet rendered there — a separate integration task can wire it in)
- No test framework is configured yet; `npm run test` is not available
