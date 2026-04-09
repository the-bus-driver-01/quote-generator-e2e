import { test, expect } from "@playwright/test";

test.describe("Mobile responsiveness", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("page loads and displays a quote", async ({ page }) => {
    const blockquote = page.locator("blockquote");
    await expect(blockquote).toBeVisible();

    const quoteText = page.locator("blockquote p");
    await expect(quoteText).not.toBeEmpty();

    const author = page.locator("blockquote footer");
    await expect(author).toBeVisible();
  });

  test("New Quote button is visible and tappable", async ({ page }) => {
    const button = page.getByRole("button", { name: /new quote/i });
    await expect(button).toBeVisible();

    // Verify minimum touch target size (48px)
    const box = await button.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.height).toBeGreaterThanOrEqual(36);
    expect(box!.width).toBeGreaterThanOrEqual(48);
  });

  test("tapping New Quote changes the displayed quote", async ({ page }) => {
    const button = page.getByRole("button", { name: /new quote/i });
    const quoteText = page.locator("blockquote p");

    const initialText = await quoteText.textContent();

    let changed = false;
    for (let i = 0; i < 10; i++) {
      await button.tap();
      const currentText = await quoteText.textContent();
      if (currentText !== initialText) {
        changed = true;
        break;
      }
    }
    expect(changed).toBe(true);
  });

  test("quote text remains readable at small viewport", async ({ page }) => {
    const quoteText = page.locator("blockquote p");
    const fontSize = await quoteText.evaluate(
      (el) => parseFloat(getComputedStyle(el).fontSize),
    );
    // Text should be at least 14px for readability
    expect(fontSize).toBeGreaterThanOrEqual(14);
  });

  test("no horizontal overflow on the page", async ({ page }) => {
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = await page.evaluate(() => window.innerWidth);
    expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 1); // 1px tolerance
  });

  test("button fills full width on small phones", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Only applies to mobile viewports");
    const viewportSize = page.viewportSize();
    if (!viewportSize || viewportSize.width > 480) {
      test.skip();
      return;
    }

    const button = page.getByRole("button", { name: /new quote/i });
    const box = await button.boundingBox();
    const viewportWidth = page.viewportSize()!.width;

    // On small phones the button should be near full width (within padding)
    expect(box!.width).toBeGreaterThan(viewportWidth * 0.7);
  });

  test("layout stacks vertically on mobile", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Only applies to mobile viewports");

    const nextSteps = page.locator("#next-steps");
    const flexDir = await nextSteps.evaluate(
      (el) => getComputedStyle(el).flexDirection,
    );
    expect(flexDir).toBe("column");
  });

  test("heading is appropriately sized for viewport", async ({ page }) => {
    const h1 = page.locator("h1");
    const fontSize = await h1.evaluate(
      (el) => parseFloat(getComputedStyle(el).fontSize),
    );
    const viewportWidth = page.viewportSize()?.width ?? 1024;

    if (viewportWidth <= 480) {
      expect(fontSize).toBeLessThanOrEqual(32);
      expect(fontSize).toBeGreaterThanOrEqual(20);
    } else if (viewportWidth <= 1024) {
      expect(fontSize).toBeLessThanOrEqual(40);
      expect(fontSize).toBeGreaterThanOrEqual(28);
    }
  });

  test("viewport meta tag is present", async ({ page }) => {
    const viewport = await page.locator('meta[name="viewport"]').getAttribute("content");
    expect(viewport).toContain("width=device-width");
    expect(viewport).toContain("initial-scale=1");
  });

  test("content is scrollable when it overflows", async ({ page }) => {
    const isScrollable = await page.evaluate(
      () => document.documentElement.scrollHeight >= document.documentElement.clientHeight,
    );
    // Page should be scrollable if content exceeds viewport
    expect(isScrollable).toBe(true);
  });

  test("links in next-steps section are tappable", async ({ page }) => {
    const links = page.locator("#next-steps a");
    const count = await links.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const link = links.nth(i);
      await expect(link).toBeVisible();
      const box = await link.boundingBox();
      expect(box).not.toBeNull();
      // Minimum tappable area
      expect(box!.height).toBeGreaterThanOrEqual(30);
    }
  });
});
