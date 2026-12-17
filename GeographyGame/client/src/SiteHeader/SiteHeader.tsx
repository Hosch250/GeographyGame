import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import AuthDialog, { type AuthMode } from "../account/AuthDialog";
import { useUser } from "../user/userContext";
import NameDialog from "./NameDialog";
import "./SiteHeader.css";

function Brand() {
  return (
    <Link to="/" className="brand">
      <svg viewBox="0 0 32 32" fill="none" stroke="var(--accent)" strokeWidth="2" aria-hidden="true">
        <circle cx="16" cy="16" r="13" />
        <ellipse cx="16" cy="16" rx="6" ry="13" />
        <path d="M3 16h26M5 9h22M5 23h22" />
      </svg>
      <span>
        Geo.<b>Games</b>
      </span>
    </Link>
  );
}

function PlayerPill() {
  const { me, setName } = useUser();
  const [editing, setEditing] = useState(false);

  if (!me) return null;

  const name = me.name.trim();

  return (
    <div className={me.username ? "player-pill" : "player-pill guest"}>
      <Link to="/account" className="pill-account" title="Your account: stats and stamps">
        <span className="avatar" aria-hidden="true" style={me.color ? ({ background: me.color } as CSSProperties) : undefined}>
          {(name[0] ?? "?").toUpperCase()}
        </span>
        <span className={name ? "name" : "name unset"}>{name || "No name yet"}</span>
      </Link>
      <button type="button" onClick={() => setEditing(true)} aria-label="Edit your name">
        Edit
      </button>
      {/* keyed so the input starts from the current name each time it opens */}
      <NameDialog
        key={editing ? "open" : "closed"}
        open={editing}
        name={me.name}
        onSave={setName}
        onClose={() => setEditing(false)}
      />
    </div>
  );
}

/** Guests can log in or sign up from any page; once signed in only the player pill shows. */
function AuthButtons() {
  const { me } = useUser();
  const [mode, setMode] = useState<AuthMode>();
  const [notice, setNotice] = useState<string>();

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(undefined), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  if (!me) return null;

  return (
    <>
      {!me.username && (
        <>
          <button type="button" className="header-auth login" onClick={() => setMode("login")}>
            Log in
          </button>
          <button type="button" className="header-auth signup" onClick={() => setMode("register")}>
            Sign up
          </button>
        </>
      )}
      <AuthDialog
        key={mode ?? "closed"}
        open={!!mode}
        mode={mode ?? "login"}
        onDone={(message) => {
          setMode(undefined);
          setNotice(message);
        }}
        onClose={() => setMode(undefined)}
      />
      {notice && (
        <div className="header-toast" role="status" onClick={() => setNotice(undefined)}>
          {notice}
        </div>
      )}
    </>
  );
}

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Brand />
      <div className="header-end">
        <AuthButtons />
        <PlayerPill />
      </div>
    </header>
  );
}
