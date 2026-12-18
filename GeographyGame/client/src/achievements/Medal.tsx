import type { CSSProperties } from "react";
import { categoryOf, type AchievementDef } from "./catalog";

/** An achievement's badge: a round stamp (square for trip achievements), greyed until earned, a "?" while secret. */
export default function Medal({ def, locked = false }: { def: AchievementDef; locked?: boolean }) {
  const hidden = def.secret && locked;
  const cls = ["medal", def.sq ? "sq" : "", hidden ? "secret" : locked ? "locked" : ""].filter(Boolean).join(" ");
  return (
    <span className={cls} style={{ "--c": categoryOf(def).color } as CSSProperties} aria-hidden="true">
      {hidden ? "?" : def.icon}
    </span>
  );
}
