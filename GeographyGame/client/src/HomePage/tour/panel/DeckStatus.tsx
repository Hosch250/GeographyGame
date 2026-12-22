import type { Status, Tour, TourNode } from "../model";
import { PLAN_WAVES } from "../tourDecks";

const list = (names: string[]) =>
  names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : (names[0] ?? "");

type Props = { tour: Tour; deck: TourNode; status: Status };

/** The deck's standing: planned, free play, stamped, open, or the visa it still needs and why. */
export function DeckStatus({ tour, deck: d, status }: Props) {
  const kids = tour.childrenOf(d.id);
  const nextVisas = kids.length ? "; winning earns the next visas" : "";
  const parentNames = d.parents.map((q) => tour.byId[q].name);

  if (d.kind === "region") {
    return (
      <div className="p-status open">
        <h4>🗺️ A region</h4>
        It groups the decks of the past set in its lands, and gives no visa. Every empire inside is open to start.
      </div>
    );
  }

  switch (status) {
    case "planned": {
      const built = kids.filter((k) => !k.planned);
      const deep = d.kind === "trail" || d.kind === "journey";
      return (
        <div className="p-status planned">
          <h4>🛠 Planned</h4>
          Not built yet, part of {PLAN_WAVES[d.planned ?? "world"]}.{deep && ` It will open with a win on ${list(parentNames)}.`}
          {built.length > 0 &&
            ` Until it is, ${built.map((k) => k.name).join(" and ")} keep${built.length > 1 ? "" : "s"} ${parentNames.join(" and ")}'s visa.`}
        </div>
      );
    }
    case "free":
      return (
        <div className="p-status free">
          <h4>🎲 Free play</h4>
          Open to everyone, and anyone can join. Free play games don't earn passport stamps, visas or achievements.
        </div>
      );
    case "stamped": {
      const next = !d.won && kids.length ? ` Win here to open ${kids.map((k) => k.name).join(", ")}.` : "";
      return (
        <div className="p-status ok">
          <h4>🛂 Stamped</h4>
          {d.played} game{d.played > 1 ? "s" : ""} played{d.won ? `, ${d.won} won ★` : ", none won yet"}.{next}
        </div>
      );
    }
    case "open":
      return d.kind === "continent" ? (
        <div className="p-status open">
          <h4>🌍 Open to everyone</h4>
          Continents need no visa. Playing stamps your passport{nextVisas}.
        </div>
      ) : tour.isStart(d.id) ? (
        <div className="p-status open">
          <h4>⏳ Open to everyone</h4>
          No deck of the past sits above it, so it needs no visa. Playing stamps your passport{nextVisas}.
        </div>
      ) : (
        <div className="p-status open">
          <h4>✈️ Visa granted</h4>
          You can play {d.name}. Playing stamps your passport{nextVisas}.
        </div>
      );
    default:
      return (
        <div className="p-status">
          <h4>🔒 Visa needed</h4>
          <ul className="req">
            {tour.requirement(d.id).map((r) => (
              <li key={r.text} className={r.done ? "done" : ""}>
                {r.text}
              </li>
            ))}
          </ul>
          <p className="p-blurb">Until then you can't start or join a Grand Tour game on {d.name}.</p>
        </div>
      );
  }
}
