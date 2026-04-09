import { quotes } from "../data/quotes";
import { useRandomQuote } from "../hooks/useRandomQuote";
import { QuoteCard } from "./QuoteCard";
import { QuoteDisplay } from "./QuoteDisplay";
import { NewQuoteButton } from './NewQuoteButton';
import "./QuoteGenerator.css";

export function QuoteGenerator() {
  const { quote, next } = useRandomQuote(quotes);

  if (!quote) return null;

  return (
    <div className="quote-generator">
      <QuoteCard>
        <QuoteDisplay quote={quote} />
      </QuoteCard>
      <NewQuoteButton onClick={next} />
    </div>
  );
}
