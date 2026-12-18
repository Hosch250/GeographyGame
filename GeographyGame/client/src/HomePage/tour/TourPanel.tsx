import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { destinationFor } from "../destinations";
import { regionFor } from "../regions";
import { KIND_NAME, type Tour, type TourMode } from "./model";
import { CONTINENT_LOOKS, PLAN_WAVES } from "./tourDecks";

/** The atlas deck (public/atlas/decks.json) for each continent's TileSet: the continent's details page. */
const ATLAS_DECKS = ["NorthAmerica", "SouthAmerica", "Europe", "Africa", "Asia", "Oceania"];

const list = (names: string[]) =>
  names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : (names[0] ?? "");

/**
 * The picked deck: what it is, its visa or stamp, the decks it opens, its highlights, and the buttons to play it. A
 * locked deck says what its visa needs; a planned one says which wave builds it.
 */
export default function TourPanel({
  tour,
  mode,
  id,
  openCount,
  disabled,
  creating,
  joining,
  onPlay,
  onQuickJoin,
}: {
  tour: Tour;
  mode: TourMode;
  id: string;
  /** Open games on this deck the player can join, in the current mode. */
  openCount: number;
  disabled: boolean;
  creating: boolean;
  joining: boolean;
  onPlay(): void;
  onQuickJoin(): void;
}) {
  const d = tour.byId[id];
  const st = tour.status(id, mode);
  const kids = tour.childrenOf(id);
  const continents = [...new Set(d.parents.map((p) => tour.continentOf(tour.byId[p]).name))];
  const kicker = d.kind === "continent" ? "Continent" : `${KIND_NAME[d.kind]} · ${continents.join(" and ")}`;

  let status;
  if (st === "planned") {
    const built = kids.filter((k) => !k.planned);
    const deep = d.kind === "trail" || d.kind === "journey";
    status = (
      <div className="p-status planned">
        <h4>🛠 Planned</h4>
        Not built yet, part of {PLAN_WAVES[d.planned ?? "world"]}.
        {deep && ` It will open with a win on ${list(d.parents.map((q) => tour.byId[q].name))}.`}
        {built.length > 0 &&
          ` Until it is, ${built.map((k) => k.name).join(" and ")} keep${built.length > 1 ? "" : "s"} ${d.parents.map((q) => tour.byId[q].name).join(" and ")}'s visa.`}
      </div>
    );
  } else if (st === "free") {
    status = (
      <div className="p-status free">
        <h4>🎲 Free play</h4>
        Open to everyone, and anyone can join. Free play games don't earn passport stamps, visas or achievements.
      </div>
    );
  } else if (st === "stamped") {
    const next = !d.won && kids.length ? ` Win here to open ${kids.map((k) => k.name).join(", ")}.` : "";
    status = (
      <div className="p-status ok">
        <h4>🛂 Stamped</h4>
        {d.played} game{d.played > 1 ? "s" : ""} played{d.won ? `, ${d.won} won ★` : ", none won yet"}.{next}
      </div>
    );
  } else if (st === "open" && d.kind === "continent") {
    status = (
      <div className="p-status open">
        <h4>🌍 Open to everyone</h4>
        Continents need no visa. Playing stamps your passport{kids.length ? "; winning earns the next visas" : ""}.
      </div>
    );
  } else if (st === "open") {
    status = (
      <div className="p-status open">
        <h4>✈️ Visa granted</h4>
        You can play {d.name}. Playing stamps your passport{kids.length ? "; winning earns the next visas" : ""}.
      </div>
    );
  } else {
    status = (
      <div className="p-status">
        <h4>🔒 Visa needed</h4>
        <ul className="req">
          {tour.requirement(id).map((r) => (
            <li key={r.text} className={r.done ? "done" : ""}>
              {r.text}
            </li>
          ))}
        </ul>
        <p className="p-blurb">Until then you can't start or join a Grand Tour game on {d.name}.</p>
      </div>
    );
  }

  const continent = CONTINENT_LOOKS[d.id] ? regionFor(CONTINENT_LOOKS[d.id].tileSet) : undefined;
  const destination = d.tileSet !== null ? destinationFor(d.tileSet) : undefined;
  const playable = st === "free" || st === "open" || st === "stamped";
  // the details page: a continent's atlas deck, or a country picked out on its continent's
  const atlas = continent
    ? `/atlas?deck=${ATLAS_DECKS[continent.tileSet]}`
    : destination?.kind === "Country" && destination.country
      ? `/atlas?deck=${ATLAS_DECKS[destination.region]}&place=${destination.country}`
      : null;

  return (
    <div className="panel-body" aria-live="polite">
      <div className="p-cover" style={{ background: `linear-gradient(135deg, ${tour.colorOf(d)}55, var(--surface-2))` } as CSSProperties} aria-hidden="true">
        {d.icon}
      </div>
      <div>
        <div className="p-kicker">{kicker}</div>
        <h2 className="p-name">{d.name}</h2>
        <p className="p-blurb">{d.blurb}</p>
        {atlas && (
          <Link className="p-details" to={atlas}>
            See {d.name} on the atlas →
          </Link>
        )}
      </div>
      {status}
      {kids.length > 0 && (
        <section className="p-sec" aria-label={st === "free" ? "Inside" : d.kind === "continent" ? "Visas for" : "Opens"}>
          <h3>{st === "free" ? "Inside" : d.kind === "continent" ? "Visas for" : "Opens"}</h3>
          <div className="chips">
            {kids.map((k) => (
              <span key={k.id} className={`chip ${tour.status(k.id, mode)}`}>
                {k.icon} {k.name}
              </span>
            ))}
          </div>
        </section>
      )}
      {continent && (
        <section className="p-sec" aria-label="In the deck">
          <h3>In the deck</h3>
          <div className="chips">
            <span className="chip">{continent.countries} countries</span>
            <span className="chip">sea and transport links</span>
          </div>
        </section>
      )}
      {destination && (
        <section className="p-sec" aria-label="Highlights">
          <h3>Highlights</h3>
          <div className="chips">
            {destination.highlights.map(([icon, name]) => (
              <span key={name} className="chip">
                {icon} {name}
              </span>
            ))}
          </div>
        </section>
      )}
      <div className="p-actions">
        {st === "planned" ? (
          <button type="button" className="btn" disabled>
            Coming later
          </button>
        ) : (
          <>
            <button type="button" className="btn primary" disabled={!playable || disabled} onClick={onPlay}>
              {creating ? "Starting…" : st === "stamped" ? "Play again" : `Play ${d.name}`}
            </button>
            {playable && openCount > 0 && (
              <button type="button" className="btn" disabled={disabled} onClick={onQuickJoin}>
                {joining ? "Finding a seat…" : `Join an open game · ${openCount}`}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
