import { useRandomQuote } from '../hooks/useRandomQuote';
import './QuoteGenerator.css';

export function QuoteGenerator() {
  const { quote, newQuote } = useRandomQuote();

  return (
    <div className="quote-generator">
      <blockquote className="quote-text">{quote.text}</blockquote>
      <p className="quote-author">&mdash; {quote.author}</p>
      <button className="new-quote-btn" onClick={newQuote}>
        New Quote
      </button>
    </div>
  );
}
