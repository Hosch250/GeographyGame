import type { CSSProperties } from "react";

/** A player's colour and initial, beside their name: decoration, so screen readers skip it. */
export function FriendDot({ name, color }: { name: string; color: string }) {
  return (
    <span className="fr-dot" style={{ "--c": color } as CSSProperties} aria-hidden="true">
      {name.trim().charAt(0).toUpperCase() || "?"}
    </span>
  );
}
