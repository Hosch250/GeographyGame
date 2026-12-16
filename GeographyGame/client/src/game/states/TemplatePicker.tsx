import type { Destination, Game } from "../../api/types";
import { templateLetter } from "../destination";
import { Avatar } from "../primitives/Avatar";

type Props = {
  game: Game;
  destination: Destination;
  /** Null when watching: the cards show the choices but can't be picked. */
  onPick: ((template: number) => void) | null;
  busy: boolean;
  /** Before joining: the template the viewer will join with, if they've picked one. Players' own picks come from the game. */
  joining?: { template: number | null };
};

const dayList = (days: number[]) => {
  const n = days.map((d) => d + 1);
  return n.length > 1 ? `${n.slice(0, -1).join(", ")} and ${n.at(-1)}` : `${n[0]}`;
};

/**
 * Destination games, before the start: the three itinerary templates as cards, each a strip of the trip's days (a full
 * day is one block, a split day a morning and an afternoon), with the players who picked it.
 */
export function TemplatePicker({ game, destination, onPick, busy, joining }: Props) {
  const me = game.players.find((p) => p.isMe);
  const mine = joining ? joining.template : (me?.template ?? null);
  const fullDays = destination.templates[0]?.length ?? 0;

  return (
    <section className="tpl-picker" aria-labelledby="tpl-title">
      <div className="tpl-head">
        <h3 id="tpl-title">Pick your itinerary</h3>
        <span>
          {destination.title} · {destination.tripDays} days · {fullDays} full
        </span>
      </div>
      <p className="tpl-note">
        A template fixes which days are full days; every other day has a morning and an afternoon.{" "}
        {joining
          ? "Pick one to join; you can change it until the game starts."
          : `It's locked when the game starts${me && mine == null ? ", and you get template A if you don't pick" : ""}.`}
      </p>
      <div className="tpls" role="radiogroup" aria-labelledby="tpl-title">
        {destination.templates.map((full, t) => {
          const pickers = game.players.map((p, i) => ({ ...p, i })).filter((p) => p.template === t);
          const selected = mine === t;
          return (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={selected}
              className={`tpl ${selected ? "sel" : ""}`}
              disabled={!onPick || busy}
              onClick={() => onPick?.(t)}
            >
              <span className="tpl-name">
                Template {templateLetter(t)}
                <small>{full.length === 1 ? "Day" : "Days"} {dayList(full)} full</small>
              </span>
              <span className="tpl-strip" aria-hidden="true">
                {Array.from({ length: destination.tripDays }, (_, d) => (
                  <span key={d} className={`tpl-day ${full.includes(d) ? "f" : "s"}`}>
                    <b>{d + 1}</b>
                  </span>
                ))}
              </span>
              <span className="tpl-who">
                {pickers.length ? (
                  pickers.map((p) => <Avatar key={p.i} name={p.name} index={p.i} size="sm" title={p.isMe ? "You" : p.name} />)
                ) : (
                  <i>No one yet</i>
                )}
              </span>
            </button>
          );
        })}
      </div>
      <div className="tpl-legend" aria-hidden="true">
        <span>
          <i className="f" /> Full day
        </span>
        <span>
          <i className="s" /> Morning and afternoon
        </span>
      </div>
    </section>
  );
}
