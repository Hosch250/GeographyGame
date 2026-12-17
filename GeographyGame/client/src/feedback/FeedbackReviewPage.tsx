import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ApiError } from "../api/http";
import { feedbackReviewApi, type FeedbackItem, type FeedbackKind, type FeedbackStatus } from "../api/feedback";
import "./feedback.css";

/** The review key is kept in this browser so the page opens straight to the list next time. */
const KEY_STORAGE = "feedback-review-key";

const KIND_LABELS: Record<FeedbackKind, string> = {
  Bug: "🐞 Bug",
  WrongFact: "📍 Wrong fact",
  Idea: "💡 Idea",
  Other: "💬 Other",
};

const STATUSES: { id: FeedbackStatus; label: string }[] = [
  { id: "open", label: "Open" },
  { id: "resolved", label: "Resolved" },
  { id: "all", label: "All" },
];

const when = (date: Date) =>
  date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

/**
 * The owner's view of the feedback players have sent: open notes first, newest first, each with where it was sent
 * from. Needs the review key configured on the server (Feedback:ReviewKey).
 */
export default function FeedbackReviewPage() {
  const [key, setKey] = useState(() => localStorage.getItem(KEY_STORAGE) ?? "");
  const api = useMemo(() => (key ? feedbackReviewApi(key) : undefined), [key]);
  const [status, setStatus] = useState<FeedbackStatus>("open");
  const [kind, setKind] = useState<FeedbackKind>();
  const [data, setData] = useState<{ items: FeedbackItem[]; open: number; resolved: number }>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState<number>();

  const forgetKey = useCallback((message?: string) => {
    localStorage.removeItem(KEY_STORAGE);
    setKey("");
    setData(undefined);
    setError(message);
  }, []);

  const load = useCallback(async () => {
    if (!api) return;
    setLoading(true);
    try {
      setData(await api.list(status));
      setError(undefined);
    } catch (e) {
      if (e instanceof ApiError && (e.status === 401 || e.status === 404)) {
        forgetKey(e.status === 404 ? "Feedback review isn't set up on the server: set Feedback:ReviewKey." : e.message);
      } else {
        setError(e instanceof Error ? e.message : "Couldn't load feedback");
      }
    } finally {
      setLoading(false);
    }
  }, [api, status, forgetKey]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetches external data
    load();
  }, [load]);

  const act = async (item: FeedbackItem, action: "resolve" | "reopen" | "remove") => {
    if (!api) return;
    if (action === "remove" && !confirm("Delete this feedback for good?")) return;
    setBusy(item.id);
    try {
      await api[action](item.id);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "That didn't work");
    } finally {
      setBusy(undefined);
    }
  };

  if (!api) return <KeyForm error={error} onSubmit={(k) => (localStorage.setItem(KEY_STORAGE, k), setKey(k))} />;

  const items = data?.items.filter((item) => !kind || item.kind === kind) ?? [];

  return (
    <main className="feedback-review">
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
      <div className="fr-filters">
        <div className="feedback-kinds" role="group" aria-label="Status">
          {STATUSES.map((s) => (
            <button key={s.id} type="button" className="feedback-kind" aria-pressed={status === s.id} onClick={() => setStatus(s.id)}>
              {s.label}
              {data && s.id !== "all" && <span className="fr-count">{s.id === "open" ? data.open : data.resolved}</span>}
            </button>
          ))}
        </div>
        <div className="feedback-kinds" role="group" aria-label="Kind">
          {(Object.keys(KIND_LABELS) as FeedbackKind[]).map((k) => (
            <button key={k} type="button" className="feedback-kind" aria-pressed={kind === k} onClick={() => setKind(kind === k ? undefined : k)}>
              {KIND_LABELS[k]}
            </button>
          ))}
        </div>
      </div>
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
            <li key={item.id} className={`fr-item${item.resolvedOn ? " resolved" : ""}`}>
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
                    <button type="button" className="btn-ghost" disabled={busy === item.id} onClick={() => act(item, "reopen")}>
                      Reopen
                    </button>
                  ) : (
                    <button type="button" className="btn-gold" disabled={busy === item.id} onClick={() => act(item, "resolve")}>
                      ✓ Resolve
                    </button>
                  )}
                  <button type="button" className="btn-ghost" disabled={busy === item.id} onClick={() => act(item, "remove")}>
                    Delete
                  </button>
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

function KeyForm({ error, onSubmit }: { error?: string; onSubmit(key: string): void }) {
  const [value, setValue] = useState("");
  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    if (value.trim()) onSubmit(value.trim());
  };
  return (
    <main className="feedback-review">
      <form className="fr-key" onSubmit={submit}>
        <h1>Feedback review</h1>
        <p>Enter the review key set on the server as Feedback:ReviewKey. It's remembered in this browser.</p>
        <input
          type="password"
          autoComplete="current-password"
          aria-label="Review key"
          value={value}
          onChange={(ev) => setValue(ev.target.value)}
          autoFocus
        />
        {error && (
          <p className="feedback-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn-gold" disabled={!value.trim()}>
          Open
        </button>
      </form>
    </main>
  );
}
