import type { Quote } from "../types/Quote";

/**
 * Returns a random quote from the array, avoiding the currently displayed quote.
 * If the array has fewer than 2 items, returns the first quote (or undefined).
 */
export function getRandomQuote(
  quotes: Quote[],
  currentQuote?: Quote,
): Quote | undefined {
  if (quotes.length === 0) return undefined;
  if (quotes.length === 1) return quotes[0];

  let next: Quote;
  do {
    const index = Math.floor(Math.random() * quotes.length);
    next = quotes[index];
  } while (next === currentQuote);

  return next;
}
