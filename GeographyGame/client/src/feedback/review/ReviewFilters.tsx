import type { FeedbackKind, FeedbackStatus } from "../../api/feedback";
import { KIND_LABELS } from "./labels";

const STATUSES: { id: FeedbackStatus; label: string }[] = [
  { id: "open", label: "Open" },
  { id: "resolved", label: "Resolved" },
  { id: "all", label: "All" },
];

type Props = {
  status: FeedbackStatus;
  onStatus(status: FeedbackStatus): void;
  /** Undefined shows every kind; picking the shown kind again clears it. */
  kind: FeedbackKind | undefined;
  onKind(kind: FeedbackKind | undefined): void;
  /** How many are open and resolved, once loaded. */
  counts?: { open: number; resolved: number };
};

/** Filters for the list: open, resolved or all, and one kind of feedback. */
export function ReviewFilters({ status, onStatus, kind, onKind, counts }: Props) {
  return (
    <div className="fr-filters">
      <div className="feedback-kinds" role="group" aria-label="Status">
        {STATUSES.map((s) => (
          <button key={s.id} type="button" className="feedback-kind" aria-pressed={status === s.id} onClick={() => onStatus(s.id)}>
            {s.label}
            {counts && s.id !== "all" && <span className="fr-count">{counts[s.id]}</span>}
          </button>
        ))}
      </div>
      <div className="feedback-kinds" role="group" aria-label="Kind">
        {(Object.keys(KIND_LABELS) as FeedbackKind[]).map((k) => (
          <button key={k} type="button" className="feedback-kind" aria-pressed={kind === k} onClick={() => onKind(kind === k ? undefined : k)}>
            {KIND_LABELS[k]}
          </button>
        ))}
      </div>
    </div>
  );
}
