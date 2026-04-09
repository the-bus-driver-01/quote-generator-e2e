import { test, expect } from '@playwright/test';

const PRODUCTION_URL = process.env.PRODUCTION_URL ?? '/';

test.describe('Production smoke tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(PRODUCTION_URL);
  });

  test('page loads successfully with correct title', async ({ page }) => {
    await expect(page).toHaveTitle('Quote Generator');
  });

  test('page loads within acceptable time', async ({ page }) => {
    const start = Date.now();
    await page.goto(PRODUCTION_URL, { waitUntil: 'networkidle' });
    const loadTime = Date.now() - start;

    // Page should load within 5 seconds
    expect(loadTime).toBeLessThan(5000);
  });

  test('no console errors on page load', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.goto(PRODUCTION_URL, { waitUntil: 'networkidle' });
    expect(errors).toEqual([]);
  });

  test('heading is visible', async ({ page }) => {
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText('Quote Generator');
  });

  test('quote is displayed with text and author', async ({ page }) => {
    const blockquote = page.locator('blockquote.quote-display');
    await expect(blockquote).toBeVisible();

    const quoteText = blockquote.locator('p.quote-text');
    await expect(quoteText).not.toBeEmpty();

    const author = blockquote.locator('footer.quote-author');
    await expect(author).toBeVisible();
    await expect(author).not.toBeEmpty();
  });

  test('"New Quote" button works correctly', async ({ page }) => {
    const button = page.locator('button.new-quote-btn');
    await expect(button).toBeVisible();
    await expect(button).toHaveText('New Quote');
    await expect(button).toBeEnabled();

    const quoteText = page.locator('blockquote.quote-display p.quote-text');
    const initialText = await quoteText.textContent();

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

  test('static assets load correctly', async ({ page }) => {
    const failedRequests: string[] = [];
    page.on('response', (response) => {
      if (response.status() >= 400) {
        failedRequests.push(`${response.status()} ${response.url()}`);
      }
    });

    await page.goto(PRODUCTION_URL, { waitUntil: 'networkidle' });
    expect(failedRequests).toEqual([]);
  });

  test('favicon is present', async ({ page }) => {
    const favicon = page.locator('link[rel="icon"]');
    await expect(favicon).toHaveAttribute('href', '/favicon.svg');
  });

  test('meta viewport is set correctly', async ({ page }) => {
    const viewport = page.locator('meta[name="viewport"]');
    await expect(viewport).toHaveAttribute(
      'content',
      'width=device-width, initial-scale=1.0',
    );
  });

  test('gradient background is rendered', async ({ page }) => {
    const bgImage = await page.locator('body').evaluate(
      (el) => getComputedStyle(el).backgroundImage,
    );
    expect(bgImage).toContain('gradient');
  });

  test('hero images load', async ({ page }) => {
    const heroImages = page.locator('.hero img');
    const count = await heroImages.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      await expect(heroImages.nth(i)).toBeVisible();
    }
  });

  test('documentation section is present', async ({ page }) => {
    const docsSection = page.locator('#docs');
    await expect(docsSection).toBeVisible();

    const docsHeading = docsSection.locator('h2');
    await expect(docsHeading).toHaveText('Documentation');
  });

  test('social links section is present', async ({ page }) => {
    const socialSection = page.locator('#social');
    await expect(socialSection).toBeVisible();

    const socialHeading = socialSection.locator('h2');
    await expect(socialHeading).toHaveText('Connect with us');
  });

  test('external links have target="_blank"', async ({ page }) => {
    const externalLinks = page.locator('a[href^="http"]');
    const count = await externalLinks.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const target = await externalLinks.nth(i).getAttribute('target');
      expect(target).toBe('_blank');
    }
  });

  test('JavaScript bundle executes without errors', async ({ page }) => {
    const rootEl = page.locator('#root');
    // React should have rendered content into the root div
    const childCount = await rootEl.evaluate((el) => el.children.length);
    expect(childCount).toBeGreaterThan(0);
  });

  test('page is responsive at mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });

    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('button.new-quote-btn')).toBeVisible();
    await expect(page.locator('blockquote.quote-display')).toBeVisible();
  });
});
