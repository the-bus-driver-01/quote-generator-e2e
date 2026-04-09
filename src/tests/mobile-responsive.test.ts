import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Unit tests that validate mobile-responsive CSS rules are present and correct.
 * These complement the Playwright E2E tests by checking the raw CSS source.
 */

const dir = dirname(fileURLToPath(import.meta.url));

function readCss(relativePath: string): string {
  return readFileSync(resolve(dir, relativePath), "utf-8");
}

describe("Responsive CSS rules", () => {
  const responsiveCss = readCss("../styles/responsive.css");

  it("defines a small-phone breakpoint at 480px", () => {
    expect(responsiveCss).toContain("max-width: 480px");
  });

  it("defines a tablet breakpoint range", () => {
    expect(responsiveCss).toContain("min-width: 481px");
    expect(responsiveCss).toContain("max-width: 1024px");
  });

  it("defines a desktop breakpoint at 1025px", () => {
    expect(responsiveCss).toContain("min-width: 1025px");
  });

  it("makes the button full width on small phones", () => {
    expect(responsiveCss).toContain(".new-quote-btn");
    expect(responsiveCss).toContain("width: 100%");
  });

  it("constrains quote-generator max-width on desktop", () => {
    expect(responsiveCss).toContain("max-width: 700px");
  });
});

describe("Mobile CSS rules", () => {
  const mobileCss = readCss("../styles/mobile.css");

  it("includes touch-target sizing for coarse pointers", () => {
    expect(mobileCss).toContain("pointer: coarse");
    expect(mobileCss).toContain("min-height: 48px");
  });

  it("disables tap highlight color for touch devices", () => {
    expect(mobileCss).toContain("-webkit-tap-highlight-color: transparent");
  });

  it("includes text-size-adjust for iOS", () => {
    expect(mobileCss).toContain("-webkit-text-size-adjust: 100%");
  });

  it("handles landscape orientation", () => {
    expect(mobileCss).toContain("orientation: landscape");
  });

  it("supports safe-area insets for notched devices", () => {
    expect(mobileCss).toContain("env(safe-area-inset-bottom)");
  });

  it("includes active state feedback for buttons", () => {
    expect(mobileCss).toContain(":active");
    expect(mobileCss).toContain("scale(0.97)");
  });
});

describe("Global CSS mobile readiness", () => {
  const indexCss = readCss("../index.css");

  it("uses svh/dvh or min-height: 100vh for full-height layout", () => {
    const hasViewportHeight =
      indexCss.includes("100svh") || indexCss.includes("100vh");
    expect(hasViewportHeight).toBe(true);
  });

  it("sets a minimum body width to prevent collapse", () => {
    expect(indexCss).toContain("min-width: 320px");
  });

  it("uses max-width: 100% on root to prevent overflow", () => {
    expect(indexCss).toContain("max-width: 100%");
  });

  it("scales font size down for smaller screens", () => {
    expect(indexCss).toContain("font-size: 16px");
    expect(indexCss).toContain("font-size: 15px");
  });
});

describe("HTML viewport meta tag", () => {
  const html = readFileSync(resolve(dir, "../../index.html"), "utf-8");

  it("has a viewport meta tag", () => {
    expect(html).toContain('name="viewport"');
  });

  it("sets width=device-width", () => {
    expect(html).toContain("width=device-width");
  });

  it("sets initial-scale=1.0", () => {
    expect(html).toContain("initial-scale=1.0");
  });
});
