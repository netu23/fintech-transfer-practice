import type { TimelineStep as TimelineStepType } from "../../types/transfer";
import styles from "./TransferTimeline.module.css";

interface TimelineStepProps {
  step: TimelineStepType;
  isCurrent: boolean;
}

export function TimelineStep({ step }: TimelineStepProps) {
  // TODO: The LAST step in the array is the current step. Apply a CSS module
  // class to highlight it with bold text and a colored dot.
  // TODO: Format timestamp with Intl.DateTimeFormat as "2 Jun, 14:32".
  return (
    <li className={styles.step}>
      <span className={styles.dot} aria-hidden="true" />
      <div>
        <p className={styles.status}>{step.status}</p>
        <p className={styles.description}>{step.description}</p>
        <time className={styles.timestamp} dateTime={step.timestamp}>
          {step.timestamp}
        </time>
      </div>
    </li>
  );
}
