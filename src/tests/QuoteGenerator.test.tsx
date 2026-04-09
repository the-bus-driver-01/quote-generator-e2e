import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QuoteGenerator } from "../components/QuoteGenerator";
import { quotes } from "../data/quotes";

afterEach(cleanup);

describe("QuoteGenerator", () => {
  it("displays a quote on initial render", () => {
    const { container } = render(<QuoteGenerator />);
    const blockquote = container.querySelector("blockquote");
    expect(blockquote).not.toBeNull();
  });

  it("displays quote text from the quotes data", () => {
    const { container } = render(<QuoteGenerator />);
    const allTexts = quotes.map((q) => q.text);
    const paragraph = container.querySelector("blockquote p");
    expect(paragraph).not.toBeNull();
    expect(allTexts).toContain(paragraph!.textContent);
  });

  it("displays an author", () => {
    const { container } = render(<QuoteGenerator />);
    const footer = container.querySelector("blockquote footer");
    expect(footer).not.toBeNull();
    expect(footer!.textContent).toBeTruthy();
  });

  it("renders a New Quote button", () => {
    const { container } = render(<QuoteGenerator />);
    const view = within(container as HTMLElement);
    expect(
      view.getByRole("button", { name: /new quote/i }),
    ).toBeInTheDocument();
  });

  it("changes the displayed quote when New Quote is clicked", async () => {
    const user = userEvent.setup();
    const { container } = render(<QuoteGenerator />);
    const view = within(container as HTMLElement);

    const button = view.getByRole("button", { name: /new quote/i });
    const getQuoteText = () =>
      container.querySelector("blockquote p")!.textContent;

    const initialText = getQuoteText();

    let changed = false;
    for (let i = 0; i < 10; i++) {
      await user.click(button);
      if (getQuoteText() !== initialText) {
        changed = true;
        break;
      }
    }
    expect(changed).toBe(true);
  });

  it("always shows a valid quote after multiple clicks", async () => {
    const user = userEvent.setup();
    const { container } = render(<QuoteGenerator />);
    const view = within(container as HTMLElement);

    const button = view.getByRole("button", { name: /new quote/i });
    const allTexts = quotes.map((q) => q.text);

    for (let i = 0; i < 5; i++) {
      await user.click(button);
      const text = container.querySelector("blockquote p")!.textContent;
      expect(allTexts).toContain(text);
    }
  });
});
