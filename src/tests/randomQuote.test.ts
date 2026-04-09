import { describe, expect, it } from "vitest";
import { getRandomQuote } from "../utils/randomQuote";
import type { Quote } from "../types/Quote";

const sampleQuotes: Quote[] = [
  { text: "Quote one", author: "Author A" },
  { text: "Quote two", author: "Author B" },
  { text: "Quote three", author: "Author C" },
];

describe("getRandomQuote", () => {
  it("returns undefined for an empty array", () => {
    expect(getRandomQuote([])).toBeUndefined();
  });

  it("returns the only quote when array has one element", () => {
    const single = [sampleQuotes[0]];
    expect(getRandomQuote(single)).toBe(single[0]);
  });

  it("returns a quote from the array", () => {
    const result = getRandomQuote(sampleQuotes);
    expect(result).toBeDefined();
    expect(sampleQuotes).toContain(result);
  });

  it("avoids returning the current quote", () => {
    const current = sampleQuotes[0];
    for (let i = 0; i < 50; i++) {
      const result = getRandomQuote(sampleQuotes, current);
      expect(result).not.toBe(current);
    }
  });

  it("still returns the only quote even when it matches current", () => {
    const single = [sampleQuotes[0]];
    expect(getRandomQuote(single, single[0])).toBe(single[0]);
  });

  it("returns different quotes over multiple calls (randomness check)", () => {
    const results = new Set<string>();
    for (let i = 0; i < 100; i++) {
      const result = getRandomQuote(sampleQuotes);
      if (result) results.add(result.text);
    }
    expect(results.size).toBeGreaterThan(1);
  });
});
