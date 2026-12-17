import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import FeedbackLink from "../feedback/FeedbackLink";
import { DECK_GEO, LINK_SUBREGION } from "../game/geo/deckGeo";
import { VEHICLE_VIEWBOX, vehicleFor, vehicleSvg } from "../game/geo/vehicles";
import { AtAGlance } from "./AtAGlance";
import { ClimateSection } from "./Climate";
import { DECK_LABELS, tileSetForDeck } from "./decks";
import { fmtDate, fmtMoney } from "./format";
import { HistorySection } from "./History";
import { LandSection } from "./Land";
import { Missing, YearTag } from "./Missing";
import { PopulationSection } from "./Population";
import { SourceRef } from "./SourceRef";
import type { CountryFacts, Deck, DeckFacts, Figure, Goods, Source, TransportFacts } from "./types";
import { useCountryFactsEntry } from "./useCountryFacts";
import "./details.css";

type Props = {
  /** The facts file: "africa" | "asia" | "europe" | "north-america" | "oceania" | "south-america". */
  deck: string;
  /** The tile's code, as in the deck ("SVK", "$DR"). */
  code: string;
  /** Codes in the viewer's route: their connection chips are green. */
  routeIsos?: string[];
  onClose: () => void;
  /** Optional slot above the title (the map puts a landscape postcard there). */
  header?: ReactNode;
  /** Called when a connection chip is clicked; without it the chips aren't buttons. */
  onSelectPlace?: (code: string) => void;
  /**
   * The codes this place borders or links (a Tile's bordersISOs). The facts files don't carry them, so the
   * "Borders"/"Connects" section only shows when they're given.
   */
  connections?: string[];
  /** Shown under the connections, e.g. when they were pieced together from the tiles seen in a game. */
  connectionsNote?: ReactNode;
};

const isTransportCode = (code: string) => code.startsWith("$");

function subregionOf(deck: string, code: string) {
  if (isTransportCode(code)) {
    return LINK_SUBREGION;
  }
  const geo = DECK_GEO[tileSetForDeck(deck)];
  const place = geo?.places[code];
  return (place && geo.subregions[place[1]]) || { name: "", color: "#8fa3bd" };
}

const WAVES = (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M6 34c14-10 22 10 36 2s20-14 30-8 14 14 22 10" fill="none" stroke="#7fa6d1" strokeWidth="6" strokeLinecap="round" />
    <path d="M6 56c14-10 22 10 36 2s20-14 30-8 14 14 22 10" fill="none" stroke="#4f7cac" strokeWidth="6" strokeLinecap="round" />
    <path d="M6 78c14-10 22 10 36 2s20-14 30-8 14 14 22 10" fill="none" stroke="#7fa6d1" strokeWidth="5" strokeLinecap="round" opacity=".7" />
  </svg>
);

/** A small flag pinned to the outline's corner; it links to where the image comes from. */
function Flag({ facts, name }: { facts: CountryFacts | TransportFacts | undefined; name: string }) {
  const flag = facts && !facts.transport ? facts.profile?.flag : null;
  const source = flag ? facts?.sources[flag.source] : undefined;
  if (!flag) {
    return null;
  }
  const img = <img className="pd-flag" src={flag.image} alt={`Flag of ${name}`} loading="lazy" />;
  return source ? (
    <a className="pd-flagwrap" href={source.url} target="_blank" rel="noopener noreferrer" title={`Flag: ${source.label}`}>
      {img}
    </a>
  ) : (
    <span className="pd-flagwrap">{img}</span>
  );
}

function Emblem({ code, facts, name }: { code: string; facts: CountryFacts | TransportFacts | undefined; name: string }) {
  if (isTransportCode(code)) {
    const vehicle = vehicleFor(code);
    return vehicle ? (
      <svg
        viewBox={VEHICLE_VIEWBOX}
        aria-hidden="true"
        // static artwork from vehicles.ts, never user data
        dangerouslySetInnerHTML={{ __html: vehicleSvg(vehicle) }}
      />
    ) : (
      WAVES
    );
  }
  const outline = facts && !facts.transport ? facts.outline : null;
  if (!outline) {
    return null;
  }
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={`Outline of ${name}`}>
      <path d={outline} className="pd-shape" fillRule="evenodd" />
    </svg>
  );
}

function GoodsBlock({ label, goods, facts }: { label: string; goods: Goods | null; facts: CountryFacts }) {
  if (!goods || goods.items.length === 0) {
    return (
      <>
        <div className="pd-subh">{label}</div>
        <Missing facts={facts} name={facts.name}>
          Not listed by an allowed source.
        </Missing>
      </>
    );
  }
  const maxShare = Math.max(0, ...goods.items.map((item) => item.share ?? 0));
  return (
    <>
      <div className="pd-subh">
        {label} <YearTag year={goods.year} />
        <SourceRef index={goods.source} sources={facts.sources} />
      </div>
      {maxShare > 0 ? (
        <div className="pd-goods">
          {goods.items.map((item) => (
            <div className="pd-good" key={item.name}>
              <span>{item.name}</span>
              <b>{item.share != null ? `${item.share}%` : ""}</b>
              <div className="pd-gbar">
                <i style={{ width: `${((item.share ?? 0) / maxShare) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <ul className="pd-list">
          {goods.items.map((item) => (
            <li key={item.name}>{item.name}</li>
          ))}
        </ul>
      )}
    </>
  );
}

function Stat({ label, figure, sources }: { label: string; figure: Figure; sources: Source[] }) {
  return (
    <div className="pd-stat">
      <div className="pd-meta">
        {label}
        {figure.year != null && ` · ${figure.year}`}
        <SourceRef index={figure.source} sources={sources} />
      </div>
      <div className="v">{fmtMoney(figure.value)}</div>
    </div>
  );
}

/** Population and trade. */
function CountrySections({ facts }: { facts: CountryFacts }) {
  const { sources } = facts;
  return (
    <>
      <PopulationSection facts={facts} />
      <section className="pd-sec">
        <h4>Trade</h4>
        {facts.exports || facts.imports ? (
          <div className="pd-stats">
            {facts.exports ? <Stat label="Exports" figure={facts.exports} sources={sources} /> : <div className="pd-stat pd-meta">Exports not listed</div>}
            {facts.imports ? <Stat label="Imports" figure={facts.imports} sources={sources} /> : <div className="pd-stat pd-meta">Imports not listed</div>}
          </div>
        ) : (
          <Missing facts={facts} name={facts.name}>
            Trade totals not available.
          </Missing>
        )}
        <GoodsBlock label="Main exports" goods={facts.exportGoods} facts={facts} />
        <GoodsBlock label="Main imports" goods={facts.importGoods} facts={facts} />
      </section>
    </>
  );
}

/** The places a tile borders or links, as chips; those on the viewer's route are ticked. */
export function ConnectionsSection({
  heading,
  connections,
  routeIsos,
  nameOf,
  onSelectPlace,
  note,
}: {
  heading: string;
  connections: string[];
  routeIsos?: string[];
  nameOf: (iso: string) => string;
  onSelectPlace?: (code: string) => void;
  note?: ReactNode;
}) {
  const inRoute = new Set(routeIsos ?? []);
  return (
    <section className="pd-sec">
      <h4>
        {heading} <span>{connections.length}</span>
      </h4>
      {connections.length === 0 ? (
        <div className="pd-meta">None.</div>
      ) : (
        <div className="pd-chips">
          {connections.map((iso) => {
            const on = inRoute.has(iso);
            const className = `pd-chip ${on ? "inroute" : ""} ${isTransportCode(iso) ? "link" : ""}`;
            const label = (
              <>
                {nameOf(iso)}
                {on && " ✓"}
              </>
            );
            return onSelectPlace ? (
              <button
                key={iso}
                type="button"
                className={className}
                title={on ? `${nameOf(iso)} is in your route` : `Details about ${nameOf(iso)}`}
                onClick={() => onSelectPlace(iso)}
              >
                {label}
              </button>
            ) : (
              <span key={iso} className={className}>
                {label}
              </span>
            );
          })}
        </div>
      )}
      {note && <p className="pd-meta pd-lines">{note}</p>}
    </section>
  );
}

function Body({
  facts,
  deckFacts,
  routeIsos,
  onSelectPlace,
  connections,
  connectionsNote,
}: Pick<Props, "routeIsos" | "onSelectPlace" | "connections" | "connectionsNote"> & {
  facts: CountryFacts | TransportFacts;
  deckFacts: DeckFacts;
}) {
  const transport = facts.transport === true;
  const country = facts.transport ? null : facts;
  const profile = country?.profile ?? null;
  const blurb = facts.blurb ?? null;
  const summary = transport ? facts.about : facts.culture?.summary ? { summary: facts.culture.summary, source: facts.culture.source } : null;
  const nameOf = (iso: string) => deckFacts.tiles[iso]?.name ?? iso;

  return (
    <>
      {blurb ? (
        <p className="pd-blurb">
          {blurb.text}
          <SourceRef index={blurb.source} sources={facts.sources} />
        </p>
      ) : (
        transport &&
        summary && (
          <p className="pd-blurb plain">
            {summary.summary}
            <SourceRef index={summary.source} sources={facts.sources} />
          </p>
        )
      )}

      {country && profile && <AtAGlance facts={country} profile={profile} onSelectPlace={onSelectPlace} />}
      {!transport && <CountrySections facts={facts} />}
      {country && profile && <LandSection facts={country} profile={profile} />}
      {!transport && <ClimateSection climate={facts.climate} name={facts.name} sources={facts.sources} />}
      {country && profile && <HistorySection facts={country} profile={profile} />}

      {!transport && facts.culture && (facts.culture.sections.length > 0 || (!blurb && facts.culture.summary)) && (
        <section className="pd-sec">
          <h4>Culture</h4>
          {!blurb && facts.culture.summary && (
            <p className="pd-summary">
              {facts.culture.summary}
              <SourceRef index={facts.culture.source} sources={facts.sources} />
            </p>
          )}
          {facts.culture.sections.length > 0 && (
            <div className="pd-chips">
              {facts.culture.sections.map((s) => (
                <a key={s.url} className="pd-chip" href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.title} ↗
                </a>
              ))}
            </div>
          )}
        </section>
      )}
      {!transport && !facts.culture && !blurb && (
        <section className="pd-sec">
          <h4>Culture</h4>
          <Missing facts={facts} name={facts.name}>
            No culture summary from an allowed source.
          </Missing>
        </section>
      )}

      {transport && facts.article && (
        <section className="pd-sec">
          <h4>Read more</h4>
          <a className="pd-chip" href={facts.article.url} target="_blank" rel="noopener noreferrer">
            {facts.article.title} on Wikipedia ↗
          </a>
        </section>
      )}

      {connections && (
        <ConnectionsSection
          heading={transport ? "Connects" : "Borders in this deck"}
          connections={connections}
          routeIsos={routeIsos}
          nameOf={nameOf}
          onSelectPlace={onSelectPlace}
          note={connectionsNote}
        />
      )}

      {facts.sources.length > 0 && (
        <section className="pd-sec">
          <h4>Sources</h4>
          <ol className="pd-sources">
            {facts.sources.map((s, i) => (
              <li key={i}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </section>
      )}
    </>
  );
}

/**
 * The details sheet for one place: outline and flag, blurb, an at-a-glance box, population, trade, land, climate, history,
 * culture, connections and sources, with the date the facts were generated. Fills its container (a side panel or a bottom sheet) and scrolls inside.
 */
export function PlaceDetails({ deck, code, routeIsos, onClose, header, onSelectPlace, connections, connectionsNote }: Props) {
  const { facts: deckFacts, error } = useCountryFactsEntry(deck);
  const facts = deckFacts?.tiles[code];
  const sub = subregionOf(deck, code);
  const transport = isTransportCode(code);
  const name = facts?.name ?? (DECK_GEO[tileSetForDeck(deck)]?.places[code]?.[0] || code);
  const deckLabel = DECK_LABELS[deck as Deck] ?? deck;

  // a new place starts at the top of the sheet
  const bodyRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [code]);

  return (
    <article className="pd-sheet" style={{ "--band": sub.color } as CSSProperties} aria-label={`Details about ${name}`}>
      {header && <div className="pd-header-slot">{header}</div>}
      <header className="pd-head">
        <div className={`pd-outline ${transport ? "link" : ""}`}>
          <Emblem code={code} facts={facts} name={name} />
          {!transport && <Flag facts={facts} name={name} />}
        </div>
        <div className="pd-titles">
          <div className="pd-kicker">{transport ? "Transport link" : sub.name}</div>
          <h2 className="pd-title">{name}</h2>
          <div className="pd-sub">
            {deckLabel} deck · {code.replace("$", "")}
          </div>
        </div>
        <button type="button" className="pd-close" aria-label="Close details" title="Close" onClick={onClose}>
          ✕
        </button>
      </header>
      <div className="pd-body" ref={bodyRef}>
        {facts && deckFacts ? (
          <Body
            facts={facts}
            deckFacts={deckFacts}
            routeIsos={routeIsos}
            onSelectPlace={onSelectPlace}
            connections={connections}
            connectionsNote={connectionsNote}
          />
        ) : error ? (
          <div className="pd-missing">Couldn't load the facts for the {deckLabel} deck. Check your connection and try again.</div>
        ) : deckFacts ? (
          <div className="pd-missing">There are no facts for this place yet.</div>
        ) : (
          <div className="pd-loading" aria-label="Loading">
            <div className="pd-skel" style={{ width: "92%" }} />
            <div className="pd-skel" style={{ width: "86%" }} />
            <div className="pd-skel" style={{ width: "60%" }} />
            <div className="pd-skel tall" />
            <div className="pd-skel" style={{ width: "70%" }} />
          </div>
        )}
      </div>
      <footer className="pd-foot">
        <span>{deckFacts ? <>Facts generated <b>{fmtDate(deckFacts.generatedAt)}</b></> : "Facts"}</span>
        <span>Figures show the year they describe</span>
        <FeedbackLink className="feedback-link" context={{ deck, place: code, placeName: name }}>
          Report a problem
        </FeedbackLink>
      </footer>
    </article>
  );
}
