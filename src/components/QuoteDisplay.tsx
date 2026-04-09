import type { Quote } from "../types/Quote";
import "./QuoteDisplay.css";

interface QuoteDisplayProps {
  quote: Quote;
}

export function QuoteDisplay({ quote }: QuoteDisplayProps) {
  return (
    <blockquote className="quote-display">
      <p className="quote-text">{quote.text}</p>
      <footer className="quote-author">{quote.author}</footer>
    </blockquote>
  );
}
