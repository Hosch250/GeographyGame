import { Link } from "react-router-dom";

/** Same mark and wordmark as the site header, so the game reads as the same product. */
export function Brand() {
  return (
    <Link to="/" className="brand" title="Back to the lobby">
      <svg viewBox="0 0 32 32" fill="none" stroke="var(--accent-ink)" strokeWidth="2" aria-hidden="true">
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
