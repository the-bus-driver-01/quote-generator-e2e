import { test, expect } from '@playwright/test';

test.describe('Quote Generator — cross-browser', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('page loads with correct title', async ({ page }) => {
    await expect(page).toHaveTitle('Quote Generator');
  });

  test('heading is visible', async ({ page }) => {
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText('Quote Generator');
  });

  test('displays a quote with text and author', async ({ page }) => {
    const blockquote = page.locator('blockquote.quote-text');
    await expect(blockquote).toBeVisible();

    const quoteText = blockquote.locator('p');
    await expect(quoteText).not.toBeEmpty();

    const author = blockquote.locator('footer.quote-author');
    await expect(author).toBeVisible();
    await expect(author).not.toBeEmpty();
  });

  test('"New Quote" button is visible and clickable', async ({ page }) => {
    const button = page.locator('button.new-quote-btn');
    await expect(button).toBeVisible();
    await expect(button).toHaveText('New Quote');
    await expect(button).toBeEnabled();
  });

  test('clicking "New Quote" changes the displayed quote', async ({ page }) => {
    const quoteText = page.locator('blockquote.quote-text p');
    const initialText = await quoteText.textContent();

    const button = page.locator('button.new-quote-btn');

    // Click multiple times to ensure at least one change (randomness may repeat once)
    let changed = false;
    for (let i = 0; i < 10; i++) {
      await button.click();
      const newText = await quoteText.textContent();
      if (newText !== initialText) {
        changed = true;
        break;
      }
    }
    expect(changed).toBe(true);
  });

  test('gradient background is applied', async ({ page }) => {
    const bgImage = await page.locator('body').evaluate(
      (el) => getComputedStyle(el).backgroundImage,
    );
    expect(bgImage).toContain('gradient');
  });

  test('page is responsive at mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });

    const heading = page.locator('h1');
    await expect(heading).toBeVisible();

    const button = page.locator('button.new-quote-btn');
    await expect(button).toBeVisible();

    const blockquote = page.locator('blockquote.quote-text');
    await expect(blockquote).toBeVisible();
  });

  test('page is responsive at tablet viewport', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });

    const heading = page.locator('h1');
    await expect(heading).toBeVisible();

    const button = page.locator('button.new-quote-btn');
    await expect(button).toBeVisible();
  });

  test('external links have target="_blank"', async ({ page }) => {
    const externalLinks = page.locator('a[href^="http"]');
    const count = await externalLinks.count();

    for (let i = 0; i < count; i++) {
      const target = await externalLinks.nth(i).getAttribute('target');
      expect(target).toBe('_blank');
    }
  });

  test('favicon and meta viewport are present', async ({ page }) => {
    const favicon = page.locator('link[rel="icon"]');
    await expect(favicon).toHaveAttribute('href', '/favicon.svg');

    const viewport = page.locator('meta[name="viewport"]');
    await expect(viewport).toHaveAttribute(
      'content',
      'width=device-width, initial-scale=1.0',
    );
  });
});
