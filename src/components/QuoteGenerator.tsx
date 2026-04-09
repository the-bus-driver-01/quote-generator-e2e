import { useRandomQuote } from '../hooks/useRandomQuote';
import { NewQuoteButton } from './NewQuoteButton';
import './QuoteGenerator.css';

export function QuoteGenerator() {
  const { quote, newQuote } = useRandomQuote();

  return (
    <div className="quote-generator">
      <blockquote className="quote-text">{quote.text}</blockquote>
      <p className="quote-author">&mdash; {quote.author}</p>
      <NewQuoteButton onClick={newQuote} />
    </div>
  );
}
