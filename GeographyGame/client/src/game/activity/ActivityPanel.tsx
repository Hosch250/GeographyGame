import { useActivity } from "../hooks/GameSessionContext";
import { CollapseToggle } from "../primitives/CollapseToggle";
import { ActivityFeed, EventDot } from "./ActivityFeed";

type Props = { open: boolean; onToggle(): void; limit: number };

/** Collapsed: the latest event on one line. Expanded: the feed. Expands downward, so it collapses up. */
export function ActivityPanel({ open, onToggle, limit }: Props) {
  const log = useActivity();
  const last = log.at(-1);

  return (
    <div className={`fpanel ${open ? "open" : ""}`}>
      <div className="fp-head" onClick={onToggle}>
        <span className="fp-title">Activity</span>
        {open ? (
          <span className="fp-count">
            {log.length} event{log.length === 1 ? "" : "s"}
          </span>
        ) : (
          <span className="fp-last">
            {last ? (
              <>
                <EventDot event={last} />
                <span className="fp-txt">{last.text}</span>
              </>
            ) : (
              <span className="fp-txt">No moves yet</span>
            )}
          </span>
        )}
        <CollapseToggle open={open} direction="up" onToggle={onToggle} label="activity" size="sm" />
      </div>
      {open && <ActivityFeed limit={limit} />}
    </div>
  );
}
