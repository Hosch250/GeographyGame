import { useGame, useActivity } from "../hooks/GameSessionContext";
import type { ActivityEvent } from "../activity";
import { Avatar } from "../primitives/Avatar";

/** Marker for one event: the player's avatar, or a star for game events. */
export function EventDot({ event }: { event: ActivityEvent }) {
  const game = useGame();
  if (event.player == null) {
    return (
      <span className="av sm" style={{ background: "#8fa3bd" }} aria-hidden="true">
        ★
      </span>
    );
  }
  return <Avatar name={game.players[event.player]?.name ?? "?"} index={event.player} size="sm" />;
}

/** Newest first, up to `limit` events. */
export function ActivityFeed({ limit }: { limit: number }) {
  const log = useActivity();
  const events = log.slice(-limit).reverse();

  return (
    <ul className="feed">
      {events.length === 0 && <li className="empty-feed">Nothing yet. Moves made while you're here show up in this list.</li>}
      {events.map((event) => (
        <li key={event.id}>
          <EventDot event={event} />
          <span>{event.text}</span>
        </li>
      ))}
    </ul>
  );
}
