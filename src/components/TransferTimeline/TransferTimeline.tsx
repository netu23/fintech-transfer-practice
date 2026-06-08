import type { TimelineStep as TimelineStepType } from "../../types/transfer";
import { TimelineStep } from "./TimelineStep";
import styles from "./TransferTimeline.module.css";

interface TransferTimelineProps {
  steps: TimelineStepType[];
}

export function TransferTimeline({ steps }: TransferTimelineProps) {
  return (
    <aside className={styles.card} aria-labelledby="timeline-title">
      <h2 id="timeline-title">Timeline</h2>
      <ol className={styles.list}>
        {steps.map((step, index) => (
          <TimelineStep
            key={`${step.status}-${step.timestamp}`}
            isCurrent={index === steps.length - 1}
            step={step}
          />
        ))}
      </ol>
    </aside>
  );
}
