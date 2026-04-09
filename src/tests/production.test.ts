import { describe, it, expect } from 'vitest';
import { quotes } from '../data/quotes';
import { getRandomQuote } from '../utils/randomQuote';

describe('Production readiness checks', () => {
  describe('quotes data integrity', () => {
    it('has a reasonable number of quotes', () => {
      expect(quotes.length).toBeGreaterThanOrEqual(5);
    });

    it('every quote has non-empty text and author', () => {
      for (const quote of quotes) {
        expect(quote.text.trim().length).toBeGreaterThan(0);
        expect(quote.author.trim().length).toBeGreaterThan(0);
      }
    });

    it('has no duplicate quotes', () => {
      const texts = quotes.map((q) => q.text);
      const unique = new Set(texts);
      expect(unique.size).toBe(texts.length);
    });
  });

  describe('random quote selection', () => {
    it('returns a valid quote from the dataset', () => {
      const quote = getRandomQuote(quotes);
      expect(quote).toBeDefined();
      expect(quotes).toContainEqual(quote);
    });

    it('avoids consecutive duplicates', () => {
      let prev = getRandomQuote(quotes)!;
      let consecutiveDupes = 0;

      for (let i = 0; i < 100; i++) {
        const next = getRandomQuote(quotes, prev)!;
        if (next.text === prev.text) {
          consecutiveDupes++;
        }
        prev = next;
      }

      // With duplicate avoidance, there should be zero consecutive duplicates
      expect(consecutiveDupes).toBe(0);
    });

    it('produces variety over many selections', () => {
      const seen = new Set<string>();
      let prev = getRandomQuote(quotes)!;
      seen.add(prev.text);

      for (let i = 0; i < 100; i++) {
        const next = getRandomQuote(quotes, prev)!;
        seen.add(next.text);
        prev = next;
      }

      // Should see a significant portion of available quotes
      expect(seen.size).toBeGreaterThanOrEqual(Math.min(quotes.length, 5));
    });
  });
});
