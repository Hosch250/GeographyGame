import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import FeedbackLink from "../feedback/FeedbackLink";
import { DECK_GEO, LINK_SUBREGION } from "../game/geo/deckGeo";
import { isTransport } from "../game/geo/geo";
import { DECK_LABELS, tileSetForDeck } from "./decks";
import { fmtDate } from "./format";
import { PlaceBody } from "./PlaceBody";
import { PlaceHeader } from "./PlaceHeader";
import type { Deck } from "./types";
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
  /** A bar pinned under the sheet's text (a game puts the tile's copies there). */
  bar?: ReactNode;
};

function subregionOf(deck: string, code: string) {
  if (isTransport(code)) {
    return LINK_SUBREGION;
  }
  const geo = DECK_GEO[tileSetForDeck(deck)];
  const place = geo?.places[code];
  return (place && geo.subregions[place[1]]) || { name: "", color: "#8fa3bd" };
}

/** Grey bars standing in for the sheet's text while the facts load. */
function Skeleton() {
  return (
    <div className="pd-loading" aria-label="Loading">
      <div className="pd-skel" style={{ width: "92%" }} />
      <div className="pd-skel" style={{ width: "86%" }} />
      <div className="pd-skel" style={{ width: "60%" }} />
      <div className="pd-skel tall" />
      <div className="pd-skel" style={{ width: "70%" }} />
    </div>
  );
}

/**
 * The details sheet for one place: outline and flag, blurb, an at-a-glance box, population, trade, land, climate, history,
 * culture, connections and sources, with the date the facts were generated at the end. Fills its container (a side panel or a bottom sheet) and scrolls inside.
 */
export function PlaceDetails({ deck, code, routeIsos, onClose, header, onSelectPlace, connections, connectionsNote, bar }: Props) {
  const { facts: deckFacts, error } = useCountryFactsEntry(deck);
  const facts = deckFacts?.tiles[code];
  const sub = subregionOf(deck, code);
  const name = facts?.name ?? (DECK_GEO[tileSetForDeck(deck)]?.places[code]?.[0] || code);
  const deckLabel = DECK_LABELS[deck as Deck] ?? deck;

  // a new place starts at the top of the sheet
  const bodyRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [code]);

  return (
    <article className="pd-sheet" style={{ "--band": sub.color } as CSSProperties} aria-label={`Guidebook: ${name}`}>
      {header && <div className="pd-header-slot">{header}</div>}
      <PlaceHeader
        code={code}
        facts={facts}
        name={name}
        kicker={isTransport(code) ? "Transport link" : sub.name}
        deckLabel={deckLabel}
        onClose={onClose}
      />
      <div className="pd-body" ref={bodyRef}>
        {facts && deckFacts ? (
          <PlaceBody
            code={code}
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
          <Skeleton />
        )}
        <footer className="pd-foot">
          <span>{deckFacts ? <>Facts generated <b>{fmtDate(deckFacts.generatedAt)}</b></> : "Facts"}</span>
          <span>Figures show the year they describe</span>
          <FeedbackLink className="feedback-link" context={{ deck, place: code, placeName: name }}>
            Report a problem
          </FeedbackLink>
        </footer>
      </div>
      {bar}
    </article>
  );
}
