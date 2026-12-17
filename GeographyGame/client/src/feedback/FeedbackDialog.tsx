import { useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { sendFeedback, type FeedbackContext, type FeedbackKind } from "../api/feedback";
import { useUser } from "../user/userContext";
import "./feedback.css";

const MAX_LENGTH = 2000;

const KINDS: { id: FeedbackKind; label: string }[] = [
  { id: "Bug", label: "🐞 Something's broken" },
  { id: "WrongFact", label: "📍 A fact is wrong" },
  { id: "Idea", label: "💡 Idea" },
  { id: "Other", label: "💬 Other" },
];

type Sending = "idle" | "sending" | "sent";

/**
 * A modal form for sending feedback. `context` names the place it's about when opened from a details sheet. Rendered
 * into the body, so it isn't clipped or restyled by the panel that opened it.
 */
export default function FeedbackDialog({
  open,
  context,
  onClose,
}: {
  open: boolean;
  context?: FeedbackContext;
  onClose(): void;
}) {
  const { me } = useUser();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const [kind, setKind] = useState<FeedbackKind>(context?.place ? "WrongFact" : "Idea");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState<Sending>("idle");
  const [error, setError] = useState<string>();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      textRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const close = () => {
    onClose();
    // a sent note leaves the form fresh for the next one
    if (sending === "sent") {
      setMessage("");
      setSending("idle");
    }
    setError(undefined);
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!me || !message.trim() || sending === "sending") return;
    setSending("sending");
    setError(undefined);
    try {
      await sendFeedback(me.userId, {
        kind,
        message: message.trim(),
        name: me.name,
        page: `${location.pathname}${location.search}`,
        ...context,
      });
      setSending("sent");
    } catch (e) {
      setSending("idle");
      setError(e instanceof Error ? e.message : "Couldn't send your feedback");
    }
  };

  return createPortal(
    <dialog
      ref={dialogRef}
      className="feedback-dialog"
      aria-labelledby="feedback-title"
      onClose={close}
      onClick={(ev) => {
        // a click on the backdrop lands on the dialog element itself
        if (ev.target === dialogRef.current) close();
      }}
    >
      {sending === "sent" ? (
        <div className="feedback-sent">
          <span aria-hidden="true">🙏</span>
          <h2 id="feedback-title">Thanks!</h2>
          <p>Your feedback was sent. It's read by the person who makes Geo.Games.</p>
          <div className="actions">
            <button type="button" className="btn-gold" onClick={close} autoFocus>
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit}>
          <h2 id="feedback-title">Send feedback</h2>
          {context?.place ? (
            <p>
              About <b>{context.placeName ?? context.place}</b>. Tell us what's wrong or missing in its details.
            </p>
          ) : (
            <p>Found a bug, a wrong fact or have an idea? Tell us.</p>
          )}
          <div className="feedback-kinds" role="radiogroup" aria-label="Kind of feedback">
            {KINDS.map((k) => (
              <button
                key={k.id}
                type="button"
                role="radio"
                aria-checked={kind === k.id}
                className="feedback-kind"
                onClick={() => setKind(k.id)}
              >
                {k.label}
              </button>
            ))}
          </div>
          <textarea
            ref={textRef}
            aria-label="Your feedback"
            value={message}
            maxLength={MAX_LENGTH}
            rows={6}
            placeholder={
              kind === "WrongFact"
                ? "What's wrong, and what should it say? A source helps."
                : kind === "Bug"
                  ? "What happened, and what did you expect?"
                  : "What's on your mind?"
            }
            onChange={(ev) => setMessage(ev.target.value)}
          />
          <div className="feedback-meta">
            <span>{me?.name ? `Sent as ${me.name}` : "Sent without a name"}</span>
            <span>
              {message.length} / {MAX_LENGTH}
            </span>
          </div>
          {error && (
            <p className="feedback-error" role="alert">
              {error}
            </p>
          )}
          <div className="actions">
            <button type="button" className="btn-ghost" onClick={close}>
              Cancel
            </button>
            <button type="submit" className="btn-gold" disabled={!me || !message.trim() || sending === "sending"}>
              {sending === "sending" ? "Sending…" : "Send"}
            </button>
          </div>
        </form>
      )}
    </dialog>,
    document.body,
  );
}
