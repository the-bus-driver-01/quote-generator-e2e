import { useCallback, useState } from "react";
import type { Quote } from "../types/Quote";
import { getRandomQuote } from "../utils/randomQuote";

export function useRandomQuote(quotes: Quote[]) {
  const [quote, setQuote] = useState<Quote | undefined>(() =>
    getRandomQuote(quotes),
  );

  const next = useCallback(() => {
    setQuote((current) => getRandomQuote(quotes, current));
  }, [quotes]);

  return { quote, next };
}
