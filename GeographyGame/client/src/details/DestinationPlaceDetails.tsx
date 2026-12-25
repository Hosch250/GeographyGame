import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import FeedbackLink from "../feedback/FeedbackLink";
import { ConnectionsSection } from "./Connections";
import { useDestinationFactsEntry } from "./useCountryFacts";
import "./details.css";

type Props = {
  /** The destination facts file: "peru", "cusco"… (see HomePage/destinations.ts). */
  deck: string;
  /** "Peru", "Cusco"… */
  deckTitle: string;
  /** The tile's code, as in the deck ("MAP", "$PR"). */
  code: string;
  /** The place's name from the game, shown while the facts load. */
  name: string;
  /** What kind of day the place takes ("Full day", "Morning only"…), or "Transport link". */
  kicker: string;
  /** The band colour for that kind of day. */
  color: string;
  /** The tile's icon from the game, shown while the facts load. */
  icon?: string | null;
  routeIsos?: string[];
  onClose: () => void;
  onSelectPlace?: (code: string) => void;
  /** The codes this place links to (a Tile's bordersISOs). */
  connections: string[];
  connectionsNote?: ReactNode;
  /** Names of places by code, for the connection chips. */
  nameOf: (code: string) => string;
  /** A bar pinned under the sheet's text (a game puts the tile's copies there). */
  bar?: ReactNode;
};

/**
 * The details sheet for a place in a destination deck: its icon, the kind of day it takes, a short blurb and the
 * places it links to. Fills its container (a side panel or a bottom sheet) and scrolls inside, like PlaceDetails.
 */
export function DestinationPlaceDetails({
  deck,
  deckTitle,
  code,
  name,
  kicker,
  color,
  icon,
  routeIsos,
  onClose,
  onSelectPlace,
  connections,
  connectionsNote,
  nameOf,
  bar,
}: Props) {
  const { facts: deckFacts, error } = useDestinationFactsEntry(deck);
  const place = deckFacts?.tiles[code];
  const transport = code.startsWith("$");
  const title = place?.name ?? name;
  const emblem = place?.icon ?? icon;

  // a new place starts at the top of the sheet
  const bodyRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [code]);

  return (
    <article className="pd-sheet" style={{ "--band": color } as CSSProperties} aria-label={`Guidebook: ${title}`}>
      <header className="pd-head">
        <div className={`pd-outline pd-icon ${transport ? "link" : ""}`} aria-hidden="true">
          {emblem}
        </div>
        <div className="pd-titles">
          <div className="pd-kicker">{kicker}</div>
          <h2 className="pd-title">{title}</h2>
          <div className="pd-sub">
            {deckTitle} deck · {code.replace("$", "")}
          </div>
        </div>
        <button type="button" className="pd-close" aria-label="Close the guidebook" title="Close" onClick={onClose}>
          ✕
        </button>
      </header>
      <div className="pd-body" ref={bodyRef}>
        {place ? (
          <>
            <p className="pd-blurb">{place.blurb}</p>
            {place.today && (
              <p className="pd-hist">
                <b>Today</b> {place.today}
              </p>
            )}
            {place.debated && (
              <p className="pd-hist">
                <b>Still argued over</b> {place.debated}
              </p>
            )}
            {place.src && (
              <p className="pd-hist src">
                <b>Sources</b> {place.src}
              </p>
            )}
          </>
        ) : error ? (
          <div className="pd-missing">Couldn't load the details for the {deckTitle} deck. Check your connection and try again.</div>
        ) : deckFacts ? (
          <div className="pd-missing">There are no details for this place yet.</div>
        ) : (
          <div className="pd-loading" aria-label="Loading">
            <div className="pd-skel" style={{ width: "92%" }} />
            <div className="pd-skel" style={{ width: "86%" }} />
            <div className="pd-skel" style={{ width: "60%" }} />
          </div>
        )}
        <ConnectionsSection
          heading={transport ? "Connects" : "Links in this deck"}
          connections={connections}
          routeIsos={routeIsos}
          nameOf={(iso) => deckFacts?.tiles[iso]?.name ?? nameOf(iso)}
          onSelectPlace={onSelectPlace}
          note={connectionsNote}
        />
        <footer className="pd-foot">
          <span>Written for Geo.Games</span>
          <FeedbackLink className="feedback-link" context={{ deck, place: code, placeName: title }}>
            Report a problem
          </FeedbackLink>
        </footer>
      </div>
      {bar}
    </article>
  );
}
