import type { ReactNode } from "react";
import styles from "../styles/QuoteCard.module.css";

interface QuoteCardProps {
  children: ReactNode;
}

export function QuoteCard({ children }: QuoteCardProps) {
  return <div className={styles.card}>{children}</div>;
}
