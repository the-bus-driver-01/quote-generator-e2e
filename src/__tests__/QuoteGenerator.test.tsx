import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QuoteGenerator } from "../components/QuoteGenerator";
import { quotes } from "../data/quotes";

afterEach(cleanup);

describe("QuoteGenerator (integration)", () => {
  it("renders without crashing", () => {
    const { container } = render(<QuoteGenerator />);
    expect(container.querySelector(".quote-generator")).not.toBeNull();
  });

  it("shows a quote from the data set on load", () => {
    const { container } = render(<QuoteGenerator />);
    const allTexts = quotes.map((q) => q.text);
    const text = container.querySelector("blockquote p")!.textContent;
    expect(allTexts).toContain(text);
  });

  it("shows the author with an em-dash prefix", () => {
    const { container } = render(<QuoteGenerator />);
    const footer = container.querySelector("blockquote footer");
    expect(footer!.textContent).toMatch(/^—/);
  });

  it("displays different quotes after clicking New Quote multiple times", async () => {
    const user = userEvent.setup();
    const { container } = render(<QuoteGenerator />);
    const view = within(container as HTMLElement);

    const button = view.getByRole("button", { name: /new quote/i });
    const seenTexts = new Set<string>();

    seenTexts.add(container.querySelector("blockquote p")!.textContent!);

    for (let i = 0; i < 20; i++) {
      await user.click(button);
      seenTexts.add(container.querySelector("blockquote p")!.textContent!);
    }

    expect(seenTexts.size).toBeGreaterThan(1);
  });

  it("does not display an empty state", async () => {
    const user = userEvent.setup();
    const { container } = render(<QuoteGenerator />);
    const view = within(container as HTMLElement);

    const button = view.getByRole("button", { name: /new quote/i });

    for (let i = 0; i < 5; i++) {
      await user.click(button);
      const text = container.querySelector("blockquote p")!.textContent;
      expect(text).toBeTruthy();
      expect(text!.length).toBeGreaterThan(0);
    }
  });
});
