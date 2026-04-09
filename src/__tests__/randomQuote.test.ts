import { describe, expect, it } from "vitest";
import { getRandomQuote } from "../utils/randomQuote";
import type { Quote } from "../types/Quote";
import { quotes as realQuotes } from "../data/quotes";

describe("getRandomQuote (integration with real data)", () => {
  it("returns a quote from the real quotes array", () => {
    const result = getRandomQuote(realQuotes);
    expect(result).toBeDefined();
    expect(realQuotes).toContain(result);
  });

  it("never returns the same quote consecutively over many iterations", () => {
    let current: Quote | undefined;
    for (let i = 0; i < 100; i++) {
      const next = getRandomQuote(realQuotes, current);
      if (current) {
        expect(next).not.toBe(current);
      }
      current = next;
    }
  });

  it("covers all quotes given enough iterations", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 1000; i++) {
      const result = getRandomQuote(realQuotes);
      if (result) seen.add(result.text);
    }
    // With 14 quotes and 1000 iterations, we should see all of them
    expect(seen.size).toBe(realQuotes.length);
  });
});
