# Quote System Module

## Interface

```typescript
// src/types/Quote.ts
interface Quote { text: string; author: string }

// src/utils/randomQuote.ts
function getRandomQuote(quotes: Quote[], current?: Quote): Quote

// src/hooks/useRandomQuote.ts
function useRandomQuote(quotes: Quote[]): { quote: Quote; next: () => void }
```

## Data Flow

```mermaid
sequenceDiagram
    participant Data as quotes.ts
    participant Hook as useRandomQuote
    participant Gen as QuoteGenerator
    participant Display as QuoteDisplay

    Gen->>Hook: useRandomQuote(quotes)
    Hook->>Data: import quotes array
    Hook-->>Gen: { quote, next }
    Gen->>Display: quote={quote}
    Note over Gen: User clicks "New Quote"
    Gen->>Hook: next()
    Hook->>Hook: getRandomQuote(quotes, current)
    Hook-->>Gen: updated quote (no repeat)
    Gen->>Display: quote={newQuote}
```

## Usage

```tsx
import { quotes } from '../data/quotes';
import { useRandomQuote } from '../hooks/useRandomQuote';

function MyComponent() {
  const { quote, next } = useRandomQuote(quotes);
  return <button onClick={next}>{quote.text}</button>;
}
```

## Key Behaviors
- `getRandomQuote` uses a `do...while` loop to guarantee no consecutive duplicates
- Hook initializes with a random quote via lazy `useState`
- `next` is memoized with `useCallback`
