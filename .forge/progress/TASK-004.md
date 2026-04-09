## TASK-004: Create Quotes Data Array
**Author**: T | **Completed**: 2026-04-09

### What was done
- Created `src/types/Quote.ts` with a `Quote` interface (`text` and `author` string properties)
- Created `src/data/quotes.ts` with a typed array of 10 inspirational quotes
- Updated architecture docs to reflect new `types/` and `data/` directories

### Key decisions
- Used a named export (`quotes`) rather than default export for better refactoring support
- Used `import type` for the Quote interface import to keep runtime bundle clean
- Quotes sourced from well-known figures for recognizability

### Information for future tasks
- Import the quotes array via `import { quotes } from "../data/quotes"`
- Import the type via `import type { Quote } from "../types/Quote"`
- The array is a simple constant — no fetching or async logic needed
