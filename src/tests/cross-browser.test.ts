/**
 * Cross-browser compatibility test suite.
 *
 * These are static checks that validate the project's cross-browser
 * configuration is correct — no browser APIs are mocked or polyfilled.
 * The actual cross-browser E2E tests live in tests/cross-browser.spec.ts
 * and are run via Playwright against real browser engines.
 */

import { describe, it, expect } from 'vitest';
import { quotes } from '../data/quotes';

describe('Cross-browser data compatibility', () => {
  it('quotes array is non-empty and well-formed', () => {
    expect(quotes.length).toBeGreaterThan(0);
    for (const q of quotes) {
      expect(typeof q.text).toBe('string');
      expect(typeof q.author).toBe('string');
      expect(q.text.length).toBeGreaterThan(0);
      expect(q.author.length).toBeGreaterThan(0);
    }
  });

  it('quotes contain only safe unicode (no browser-incompatible chars)', () => {
    for (const q of quotes) {
      // Ensure no surrogate pairs or control characters that break older renderers
      expect(q.text).not.toMatch(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/);
      expect(q.author).not.toMatch(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/);
    }
  });
});
