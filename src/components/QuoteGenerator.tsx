import { quotes } from "../data/quotes";
import { useRandomQuote } from "../hooks/useRandomQuote";

export function QuoteGenerator() {
  const { quote, next } = useRandomQuote(quotes);

  if (!quote) return null;

  return (
    <div className="quote-generator">
      <blockquote>
        <p>{quote.text}</p>
        <footer>&mdash; {quote.author}</footer>
      </blockquote>
      <button onClick={next}>New Quote</button>
    </div>
  );
}
