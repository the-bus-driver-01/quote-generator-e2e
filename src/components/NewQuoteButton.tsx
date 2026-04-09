import './NewQuoteButton.css';

interface NewQuoteButtonProps {
  onClick: () => void;
}

export function NewQuoteButton({ onClick }: NewQuoteButtonProps) {
  return (
    <button className="new-quote-btn" onClick={onClick}>
      New Quote
    </button>
  );
}
