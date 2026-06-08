import styles from "./FXBreakdown.module.css";

interface FXBreakdownProps {
  amount: number;
  sourceCurrency: string;
  targetCurrency: string;
  exchangeRate: number;
  fee: number;
  targetAmount: number;
}

export function FXBreakdown(props: FXBreakdownProps) {
  // TODO: Render the FX calculation clearly:
  // "£1,200.00 × 1.17 = €1,404.00"
  // "Fee: £2.50"
  // "You send: £1,200.00 → Recipient gets: €1,398.54"
  // All amounts should use formatCurrency and all minor units are divided by 100.
  return <div className={styles.card}>FX breakdown coming soon</div>;
}
