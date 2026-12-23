import type { Status, Tour, TourNode } from "../model";

type Props = { tour: Tour; deck: TourNode; status: Status };

/** The deck's standing: free play, stamped, open, or the visa it still needs and why. */
export function DeckStatus({ tour, deck: d, status }: Props) {
  const kids = tour.childrenOf(d.id);
  const nextVisas = kids.length ? "; winning earns the next visas" : "";

  if (d.kind === "region") {
    return (
      <div className="p-status open">
        <h3>🗺️ A region</h3>
        It groups the decks of the past set in its lands, and gives no visa. Every empire inside is open to start.
      </div>
    );
  }

  switch (status) {
    case "free":
      return (
        <div className="p-status free">
          <h3>🎲 Free play</h3>
          Open to everyone, and anyone can join. Free play games don't earn passport stamps, visas or achievements.
        </div>
      );
    case "stamped": {
      const next = !d.won && kids.length ? ` Win here to open ${kids.map((k) => k.name).join(", ")}.` : "";
      return (
        <div className="p-status ok">
          <h3>🛂 Stamped</h3>
          {d.played} game{d.played > 1 ? "s" : ""} played{d.won ? `, ${d.won} won ★` : ", none won yet"}.{next}
        </div>
      );
    }
    case "open":
      return d.kind === "continent" ? (
        <div className="p-status open">
          <h3>🌍 Open to everyone</h3>
          Continents need no visa. Playing stamps your passport{nextVisas}.
        </div>
      ) : tour.isStart(d.id) ? (
        <div className="p-status open">
          <h3>⏳ Open to everyone</h3>
          No deck of the past sits above it, so it needs no visa. Playing stamps your passport{nextVisas}.
        </div>
      ) : (
        <div className="p-status open">
          <h3>✈️ Visa granted</h3>
          You can play {d.name}. Playing stamps your passport{nextVisas}.
        </div>
      );
    default:
      return (
        <div className="p-status">
          <h3>🔒 Visa needed</h3>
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
