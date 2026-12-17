import { useEffect, useId, useRef, useState, type FormEvent, type InputHTMLAttributes } from "react";
import { accountApi, PASSWORD_MIN_LENGTH, USERNAME_LENGTH, type SignedIn } from "../api/account";
import { useUser } from "../user/userContext";
import "./dialog.css";

export type AuthMode = "login" | "register" | "password";

const USERNAME_PATTERN = /^[A-Za-z0-9_.-]+$/;

const usernameProblem = (username: string) =>
  username.length < USERNAME_LENGTH.min || username.length > USERNAME_LENGTH.max
    ? `${USERNAME_LENGTH.min} to ${USERNAME_LENGTH.max} characters`
    : !USERNAME_PATTERN.test(username)
      ? "Letters, numbers, dots, dashes and underscores only"
      : undefined;

const TEXT: Record<AuthMode, { title: string; lead: string; submit: string }> = {
  login: {
    title: "Log in",
    lead: "Play as your account in this browser. Games played here as a guest stay with the guest.",
    submit: "Log in",
  },
  register: {
    title: "Create an account",
    lead: "Keep your stats and stamps, and play on any device. Games you've played in this browser come with you.",
    submit: "Create account",
  },
  password: {
    title: "Change password",
    lead: "Other browsers you're logged in on stay logged in.",
    submit: "Change password",
  },
};

/** A labelled field; its hint is described by, not part of, the field's name. */
function Field({
  label,
  hint,
  alert = false,
  ...input
}: { label: string; hint?: string; alert?: boolean } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} aria-describedby={hint ? `${id}-hint` : undefined} aria-invalid={alert || undefined} {...input} />
      {hint && (
        <small id={`${id}-hint`} className={alert ? "auth-hint bad" : "auth-hint"}>
          {hint}
        </small>
      )}
    </div>
  );
}

/**
 * Log in, sign up or change the password. Opened from the home page and the account page; the mode can be switched
 * between log in and sign up from inside. Remount it (a new key) to start with empty fields.
 */
export default function AuthDialog({
  open,
  mode: initialMode,
  onDone,
  onClose,
}: {
  open: boolean;
  mode: AuthMode;
  /** Called after it worked, with a short message for a toast. */
  onDone(message: string): void;
  onClose(): void;
}) {
  const { me, switchTo } = useUser();
  const ref = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState(initialMode);
  const [username, setUsername] = useState("");
  const [current, setCurrent] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  const name = username.trim();
  const nameProblem = mode === "register" && name ? usernameProblem(name) : undefined;
  const passwordShort = mode !== "login" && password.length > 0 && password.length < PASSWORD_MIN_LENGTH;
  const ready =
    mode === "password"
      ? !!current && password.length >= PASSWORD_MIN_LENGTH
      : !!name && !!password && !nameProblem && !passwordShort;

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setError(undefined);
  };

  const signIn = (signed: SignedIn) => {
    switchTo({ userId: signed.userId, name: signed.name, color: signed.color, username: signed.username });
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (busy || !ready || !me) return;
    const api = accountApi(me.userId);
    setBusy(true);
    setError(undefined);
    try {
      if (mode === "register") {
        const signed = await api.register(name, password);
        // the server can't read this browser's name, so it falls back to the username: keep the name played under
        const kept = me.name.trim();
        if (kept && kept !== signed.name) {
          api.saveProfile({ name: kept }).catch(() => {
            // the account page saves it the next time it opens
          });
        }
        signIn({ ...signed, name: kept || signed.name, color: me.color ?? signed.color });
        onDone(`You're signed up as ${signed.username}`);
      } else if (mode === "login") {
        const signed = await api.login(name, password);
        signIn(signed);
        onDone(`Welcome back, ${signed.name || signed.username}`);
      } else {
        await api.changePassword(current, password);
        onDone("Password changed");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "That didn't work");
    } finally {
      setBusy(false);
    }
  };

  const text = TEXT[mode];
  const passwordType = show ? "text" : "password";

  return (
    <dialog
      ref={ref}
      className="acct-dialog auth-dialog"
      aria-label={text.title}
      onClose={onClose}
      onClick={(ev) => {
        // a click on the backdrop lands on the dialog element itself
        if (ev.target === ref.current) onClose();
      }}
    >
      <form onSubmit={submit}>
        <h3>{text.title}</h3>
        <p>{text.lead}</p>
        {mode !== "password" && (
          <Field
            label="Username"
            value={username}
            maxLength={USERNAME_LENGTH.max}
            autoComplete="username"
            autoCapitalize="off"
            spellCheck={false}
            onChange={(ev) => setUsername(ev.target.value)}
            autoFocus
            hint={mode === "register" ? (nameProblem ?? "Only you see it. Your name in games stays as it is.") : undefined}
            alert={!!nameProblem}
          />
        )}
        {mode === "password" && (
          <Field
            label="Current password"
            type={passwordType}
            value={current}
            autoComplete="current-password"
            onChange={(ev) => setCurrent(ev.target.value)}
            autoFocus
          />
        )}
        <Field
          label={mode === "password" ? "New password" : "Password"}
          type={passwordType}
          value={password}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          onChange={(ev) => setPassword(ev.target.value)}
          hint={mode === "login" ? undefined : `${PASSWORD_MIN_LENGTH} characters or more`}
          alert={passwordShort}
        />
        <label className="auth-show">
          <input type="checkbox" checked={show} onChange={(ev) => setShow(ev.target.checked)} />
          Show password
        </label>
        {error && (
          <p className="acct-dialog-error" role="alert">
            {error}
          </p>
        )}
        <div className="acts">
          <button type="button" className="abtn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="abtn gold" disabled={busy || !ready || !me}>
            {busy ? "…" : text.submit}
          </button>
        </div>
        {mode === "login" && (
          <p className="auth-switch">
            New here?{" "}
            <button type="button" className="linkish" onClick={() => switchMode("register")}>
              Create an account
            </button>
          </p>
        )}
        {mode === "register" && (
          <p className="auth-switch">
            Already have one?{" "}
            <button type="button" className="linkish" onClick={() => switchMode("login")}>
              Log in
            </button>
          </p>
        )}
      </form>
    </dialog>
  );
}
