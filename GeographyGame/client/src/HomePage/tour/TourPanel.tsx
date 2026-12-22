import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { destinationFor } from "../destinations";
import { regionFor } from "../regions";
import { KIND_NAME, yearText, type Tour, type TourMode } from "./model";
import { atlasLink } from "./panel/atlasLink";
import { ChipSection } from "./panel/ChipSection";
import { DeckStatus } from "./panel/DeckStatus";
import { PanelActions } from "./panel/PanelActions";
import { CONTINENT_LOOKS } from "./tourDecks";

type Props = {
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
};

/**
 * The picked deck: what it is, its visa or stamp, the decks it opens, its highlights, and the buttons to play it. A
 * locked deck says what its visa needs; a planned one says which wave builds it.
 */
export default function TourPanel({ tour, mode, id, ...actions }: Props) {
  const d = tour.byId[id];
  const status = tour.status(id, mode);
  const kids = tour.childrenOf(id);
  const continents = [...new Set(d.parents.map((p) => tour.continentOf(tour.byId[p]).name))];
  const then = tour.era === "then";
  const kicker =
    d.kind === "continent" || d.kind === "region"
      ? KIND_NAME[d.kind]
      : `${KIND_NAME[d.kind]} · ${then ? "inside " : ""}${continents.join(then && continents.length > 2 ? ", " : " and ")}`;
  // the past's regions share today's continent ids, but they're no deck
  const continent = !then && CONTINENT_LOOKS[d.id] ? regionFor(CONTINENT_LOOKS[d.id].tileSet) : undefined;
  const destination = d.tileSet !== null ? destinationFor(d.tileSet) : undefined;
  const atlas = atlasLink(continent, destination);
  const kidsTitle = status === "free" ? "Inside" : d.kind === "continent" ? "Visas for" : "Opens";

  return (
    <div className="panel-body" aria-live="polite">
      <div className="p-cover" style={{ background: `linear-gradient(135deg, ${tour.colorOf(d)}55, var(--surface-2))` } as CSSProperties}>
        <span aria-hidden="true">{d.icon}</span>
        {d.year != null && <span className="p-year">⏳ {yearText(d.year)}</span>}
      </div>
      <div>
        <div className="p-kicker">{kicker}</div>
        <h2 className="p-name">{d.name}</h2>
        <p className="p-blurb">{d.blurb}</p>
        <div className="p-links">
          {d.tileSet !== null && (
            <Link className="p-details" to={`/deck/${d.tileSet}`}>
              Explore every tile →
            </Link>
          )}
          {atlas && (
            <Link className="p-details" to={atlas}>
              See {d.name} on the atlas →
            </Link>
          )}
        </div>
      </div>
      {/* near the top, so a long list of visas below never pushes it off the screen; a region is no deck to play */}
      {d.kind !== "region" && <PanelActions name={d.name} status={status} {...actions} />}
      <DeckStatus tour={tour} deck={d} status={status} />
      {kids.length > 0 && (
        <ChipSection title={kidsTitle}>
          {kids.map((k) => (
            <span key={k.id} className={`chip ${tour.status(k.id, mode)}`}>
              {k.icon} {k.name}
            </span>
          ))}
        </ChipSection>
      )}
      {continent && (
        <ChipSection title="In the deck">
          <span className="chip">{continent.countries} countries</span>
          <span className="chip">sea and transport links</span>
        </ChipSection>
      )}
      {d.thin && (
        <div className="p-thin">
          <b>? Thin sources.</b> {d.thin}
        </div>
      )}
      {d.today && (
        <ChipSection title="Today">
          <span className="chip now">🧭 {d.today}</span>
        </ChipSection>
      )}
      {d.src && (
        <ChipSection title="Sources">
          <span className="p-src">{d.src}</span>
        </ChipSection>
      )}
      {destination && (
        <ChipSection title="Highlights">
          {destination.highlights.map(([icon, name]) => (
            <span key={name} className="chip">
              {icon} {name}
            </span>
          ))}
        </ChipSection>
      )}
    </div>
  );
}
