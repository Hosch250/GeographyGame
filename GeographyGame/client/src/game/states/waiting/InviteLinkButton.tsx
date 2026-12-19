import { useState } from "react";

/** Copies the game's address to invite others, and says so for a moment. */
export function InviteLinkButton() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked: the address bar still has the link
    }
  };
  return (
    <button type="button" className="btn" onClick={copy}>
      {copied ? "Link copied" : "Copy invite link"}
    </button>
  );
}
