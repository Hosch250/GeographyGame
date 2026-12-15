import { useState } from "react";
import { Link } from "react-router-dom";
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
    <div className="player-pill">
      <span className="avatar" aria-hidden="true">
        {(name[0] ?? "?").toUpperCase()}
      </span>
      <span className={name ? "name" : "name unset"}>{name || "No name yet"}</span>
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

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Brand />
      <PlayerPill />
    </header>
  );
}
