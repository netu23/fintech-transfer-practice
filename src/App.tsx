import { TransferDetail } from "./components/TransferDetail/TransferDetail";
import { TransferTimeline } from "./components/TransferTimeline/TransferTimeline";
import { useFetch } from "./hooks/useFetch";
import styles from "./App.module.css";
import type { Transfer } from "./types/transfer";

export default function App() {
  const transferState = useFetch<Transfer>("/api/transfers/transfer-001");

  return (
    <main className={styles.page}>
      <section className={styles.shell} aria-labelledby="page-title">
        <div className={styles.header}>
          <p className={styles.eyebrow}>Transfer case</p>
          <h1 id="page-title">International transfer review</h1>
        </div>

        {transferState.status === "idle" || transferState.status === "loading" ? (
          <p className={styles.state}>Loading transfer...</p>
        ) : null}

        {transferState.status === "error" ? (
          <p className={styles.error} role="alert">
            {transferState.error.message}
          </p>
        ) : null}

        {transferState.status === "success" ? (
          <div className={styles.grid}>
            <TransferDetail transfer={transferState.data} />
            <TransferTimeline steps={transferState.data.timeline} />
          </div>
        ) : null}
      </section>
    </main>
  );
}
