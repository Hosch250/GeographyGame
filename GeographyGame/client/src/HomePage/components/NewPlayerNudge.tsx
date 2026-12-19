import { useState } from "react";
import { Link } from "react-router-dom";
import { guideSeen, markGuideSeen } from "../../guide/guideSeen";

/** A first visit's nudge towards the guide, until it's opened or dismissed. */
export default function NewPlayerNudge() {
  const [hidden, setHidden] = useState(guideSeen);
  if (hidden) return null;
  return (
    <div className="guide-nudge" role="note">
      <span>
        <b>New here?</b> The guide explains a turn and the kinds of deck in a couple of minutes.
      </span>
      <Link to="/guide" className="guide-nudge-go">
        Read the guide
      </Link>
      <button
        type="button"
        className="guide-nudge-x"
        aria-label="Dismiss"
        onClick={() => {
          markGuideSeen();
          setHidden(true);
        }}
      >
        ×
      </button>
    </div>
  );
}
