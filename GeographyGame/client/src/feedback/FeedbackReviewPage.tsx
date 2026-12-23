import { useState } from "react";
import type { FeedbackKind, FeedbackStatus } from "../api/feedback";
import { FeedbackEntry } from "./review/FeedbackEntry";
import { KeyForm } from "./review/KeyForm";
import { ReviewFilters } from "./review/ReviewFilters";
import { useFeedbackReview } from "./review/useFeedbackReview";
import "./feedback.css";

/**
 * The owner's view of the feedback players have sent: open notes first, newest first, each with where it was sent
 * from. Needs the review key configured on the server (Feedback:ReviewKey).
 */
export default function FeedbackReviewPage() {
  const [status, setStatus] = useState<FeedbackStatus>("open");
  const [kind, setKind] = useState<FeedbackKind>();
  const { hasKey, data, loading, error, busy, load, act, saveKey, forgetKey } = useFeedbackReview(status);

  if (!hasKey) return <KeyForm error={error} onSubmit={saveKey} />;

  const items = data?.items.filter((item) => !kind || item.kind === kind) ?? [];

  return (
    <main id="main" className="feedback-review">
      <div className="fr-head">
        <h1>Feedback</h1>
        <div className="fr-tools">
          <button type="button" className="btn-ghost" onClick={load} disabled={loading}>
            {loading ? "Refreshing…" : "↻ Refresh"}
          </button>
          <button type="button" className="btn-ghost" onClick={() => forgetKey()}>
            Forget key
          </button>
        </div>
      </div>
      <ReviewFilters status={status} onStatus={setStatus} kind={kind} onKind={setKind} counts={data} />
      {error && (
        <p className="feedback-error" role="alert">
          {error}
        </p>
      )}
      {!data ? (
        <p className="fr-empty">Loading…</p>
      ) : items.length === 0 ? (
        <p className="fr-empty">{status === "open" ? "Nothing open. All caught up." : "No feedback here."}</p>
      ) : (
        <ul className="fr-list">
          {items.map((item) => (
            <FeedbackEntry key={item.id} item={item} busy={busy === item.id} onAct={(action) => act(item, action)} />
          ))}
        </ul>
      )}
    </main>
  );
}
