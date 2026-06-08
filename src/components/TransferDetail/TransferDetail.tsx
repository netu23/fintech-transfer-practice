import { useState } from "react";
import { useTransferActions } from "../../hooks/useTransferActions";
import type { Transfer } from "../../types/transfer";
import styles from "./TransferDetail.module.css";

interface TransferDetailProps {
  transfer: Transfer;
}

export function TransferDetail({ transfer }: TransferDetailProps) {
  const [currentTransfer] = useState(transfer);
  const { cancel, cancelState } = useTransferActions(currentTransfer.id);

  function handleCancel() {
    void cancel();
  }

  return (
    <article className={styles.card} aria-labelledby="transfer-title">
      <div className={styles.heading}>
        <div>
          <p className={styles.label}>Recipient</p>
          <h2 id="transfer-title">{currentTransfer.recipient.name}</h2>
        </div>
        <span className={styles.badge}>{currentTransfer.status}</span>
      </div>

      {/* TODO: compliance_review status should show a compliance banner. */}
      {/* TODO: Format amount with formatCurrency using sourceCurrency. */}
      {/* TODO: Status badge should be color-coded by TransferStatus. */}
      {/* TODO: Hide cancel button entirely when cancellable === false. */}
      {/* TODO: Disable cancel button while cancelState.status === "loading". */}
      {/* TODO: After successful cancel, update displayed status to "cancelled" without refetching. */}
      {/* TODO: If failureReason === "limit_exceeded", render <TransferLimits />. */}

      <dl className={styles.summary}>
        <div>
          <dt>Amount</dt>
          <dd>
            {currentTransfer.amount} {currentTransfer.sourceCurrency}
          </dd>
        </div>
        <div>
          <dt>Bank</dt>
          <dd>{currentTransfer.recipient.bank}</dd>
        </div>
        <div>
          <dt>Country</dt>
          <dd>{currentTransfer.recipient.country}</dd>
        </div>
        {currentTransfer.recipient.iban ? (
          <div>
            <dt>IBAN</dt>
            <dd>{currentTransfer.recipient.iban}</dd>
          </div>
        ) : null}
      </dl>

      <div className={styles.actions}>
        <button className={styles.cancelButton} onClick={handleCancel} type="button">
          {cancelState.status === "loading" ? "Cancelling..." : "Cancel transfer"}
        </button>
      </div>
    </article>
  );
}
