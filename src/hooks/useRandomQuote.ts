import { useCallback, useState } from 'react';
import { quotes } from '../data/quotes';
import type { Quote } from '../data/quotes';

function getRandomIndex(excludeIndex: number): number {
  if (quotes.length <= 1) return 0;
  let next: number;
  do {
    next = Math.floor(Math.random() * quotes.length);
  } while (next === excludeIndex);
  return next;
}

export function useRandomQuote(): { quote: Quote; newQuote: () => void } {
  const [index, setIndex] = useState(() => Math.floor(Math.random() * quotes.length));

  const newQuote = useCallback(() => {
    setIndex((prev) => getRandomIndex(prev));
  }, []);

  return { quote: quotes[index], newQuote };
}
