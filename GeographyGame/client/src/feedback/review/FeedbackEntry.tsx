import { Link } from "react-router-dom";
import type { FeedbackItem } from "../../api/feedback";
import { KIND_LABELS, when } from "./labels";
import type { FeedbackAction } from "./useFeedbackReview";

type Props = { item: FeedbackItem; busy: boolean; onAct(action: FeedbackAction): void };

/** One note: who sent it and when, the message, where it was sent from, and buttons to resolve, reopen or delete it. */
export function FeedbackEntry({ item, busy, onAct }: Props) {
  return (
    <li className={`fr-item${item.resolvedOn ? " resolved" : ""}`}>
      <div className="fr-item-head">
        <span className={`fr-kind fr-kind-${item.kind}`}>{KIND_LABELS[item.kind]}</span>
        <span className="fr-from">
          {item.name || "No name"} <small title={item.userId}>· {item.userId.slice(0, 8)}</small>
        </span>
        <time dateTime={item.createdOn.toISOString()}>{when(item.createdOn)}</time>
      </div>
      <p className="fr-message">{item.message}</p>
      <div className="fr-item-foot">
        <span className="fr-context">
          {item.place && (
            <>
              📍 <b>{item.placeName ?? item.place}</b> ({item.deck} · {item.place.replace("$", "")}){" "}
            </>
          )}
          {item.page && (
            <>
              from <Link to={item.page}>{item.page}</Link>
            </>
          )}
          {item.resolvedOn && <> · resolved {when(item.resolvedOn)}</>}
        </span>
        <span className="fr-actions">
          {item.resolvedOn ? (
            <button type="button" className="btn-ghost" disabled={busy} onClick={() => onAct("reopen")}>
              Reopen
            </button>
          ) : (
            <button type="button" className="btn-gold" disabled={busy} onClick={() => onAct("resolve")}>
              ✓ Resolve
            </button>
          )}
          <button type="button" className="btn-ghost" disabled={busy} onClick={() => onAct("remove")}>
            Delete
          </button>
        </span>
      </div>
    </li>
  );
}
