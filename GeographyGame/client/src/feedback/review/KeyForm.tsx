import { useState, type FormEvent } from "react";

/** Asks for the review key before the list can load. */
export function KeyForm({ error, onSubmit }: { error?: string; onSubmit(key: string): void }) {
  const [value, setValue] = useState("");
  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    if (value.trim()) onSubmit(value.trim());
  };
  return (
    <main id="main" className="feedback-review">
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
