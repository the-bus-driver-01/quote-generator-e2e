import { quotes } from "../data/quotes";
import { useRandomQuote } from "../hooks/useRandomQuote";
import { NewQuoteButton } from './NewQuoteButton';
import "./QuoteGenerator.css";

export function QuoteGenerator() {
  const { quote, next } = useRandomQuote(quotes);

  if (!quote) return null;

  return (
    <div className="quote-generator">
      <blockquote className="quote-text">
        <p>{quote.text}</p>
        <footer className="quote-author">&mdash; {quote.author}</footer>
      </blockquote>
      <NewQuoteButton onClick={next} />
    </div>
  );
}
