import type { CSSProperties } from "react";
import { MAX_PLAYERS } from "../../api/types";
import { deckBlurb, deckColor, deckName, type Deck } from "../decks";
import { destinationRegionName } from "../destinations";
import HowToPlay from "./HowToPlay";
import RegionArt from "./RegionArt";

const TRIP_DAYS = 8;

/**
 * The picked deck: what it is, how long it plays and what is in it, with buttons to start a game of it and, when it
 * has open games, to join the most recently active one. `onBack` shows a back button (the phone's full-screen view).
 */
export default function DeckPreview({
  deck,
  openCount,
  disabled,
  creating,
  joining,
  onCreate,
  onQuickJoin,
  onBack,
}: {
  deck: Deck;
  openCount: number;
  disabled: boolean;
  creating: boolean;
  joining: boolean;
  onCreate(): void;
  onQuickJoin(): void;
  onBack?(): void;
}) {
  const name = deckName(deck);
  const unavailable = deck.kind === "chain" && !deck.region.available;
  const stats: [string, string][] =
    deck.kind === "chain"
      ? [
          [`2–${MAX_PLAYERS}`, "players"],
          ["10", "countries to chain"],
          [`${deck.region.countries}`, "countries"],
          [`${deck.region.links}`, "sea and transport links"],
        ]
      : [
          [`2–${MAX_PLAYERS}`, "players"],
          [`${TRIP_DAYS} days`, "per trip"],
          [`${deck.destination.fullDays}`, "full days"],
          [`${deck.destination.places}`, "places"],
        ];

  return (
    <article
      className="deck-preview"
      style={{ "--band": deckColor(deck) } as CSSProperties}
      aria-labelledby="deck-preview-title"
    >
      <header className="deck-hero">
        {onBack && (
          <button
            type="button"
            className="deck-back"
            onClick={onBack}
            aria-label="Back to all decks"
          >
            ‹
          </button>
        )}
        {deck.kind === "chain" ? (
          <RegionArt
            region={deck.region}
            tone="dark"
            className="deck-hero-art"
          />
        ) : (
          <span className="deck-hero-icons" aria-hidden="true">
            {deck.destination.highlights.map(([icon], i) => (
              <span key={i}>{icon}</span>
            ))}
          </span>
        )}
        <div className="deck-hero-text">
          <span className={`deck-kind deck-kind-${deck.kind}`}>
            {deck.kind === "chain"
              ? "⛓ Border chain"
              : `✈ ${deck.destination.kind} trip · ${destinationRegionName(deck.destination)}`}
          </span>
          <h2 id="deck-preview-title">{name}</h2>
        </div>
      </header>
      <div className="deck-preview-body">
        <p className="deck-blurb">
          {deckBlurb(deck)}.{" "}
          {deck.kind === "chain"
            ? "Chain ten countries that border each other, in order."
            : `Fill ${TRIP_DAYS} days with stops you can travel between: ${deck.destination.fullDays} full days, the rest split into a morning and an afternoon.`}
        </p>
        <dl className="deck-stats">
          {stats.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="deck-actions">
          <button
            type="button"
            className="btn-gold"
            disabled={disabled || unavailable}
            onClick={onCreate}
          >
            {unavailable
              ? "Coming soon"
              : creating
                ? "Creating…"
                : "Start a game"}
          </button>
          {openCount > 0 ? (
            <button
              type="button"
              className="deck-join"
              disabled={disabled}
              onClick={onQuickJoin}
            >
              {joining
                ? "Joining…"
                : `Join an open game · ${openCount} waiting`}
            </button>
          ) : (
            <span className="deck-none-open">
              No open games yet: start one and share the link.
            </span>
          )}
        </div>
        {deck.kind === "trip" ? (
          <section className="deck-highlights" aria-label="Highlights">
            <h3>Highlights</h3>
            <ul>
              {deck.destination.highlights.map(([icon, place]) => (
                <li key={place}>
                  <span aria-hidden="true">{icon}</span>
                  {place}
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section aria-label="How to play">
            <h3>How to play</h3>
            <HowToPlay />
          </section>
        )}
      </div>
    </article>
  );
}
