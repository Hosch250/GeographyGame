import type { CSSProperties } from "react";
import type { AchievementDef } from "../../achievements/catalog";
import type { AccountStamp } from "../../api/account";
import { deckColor, deckName, type Deck } from "../../HomePage/decks";
import { textSafe } from "../../ui/contrast";

const shortName = (name: string) =>
  name.replace("North ", "N. ").replace("South ", "S. ").replace("New Zealand", "N. Zealand");

/** Label letters scale to the longest word, so "Continental Divide Trail" fits its stamp as well as "Peru" does. */
const labelStyle = (label: string, color: string) =>
  ({ "--c": textSafe(color), "--len": Math.max(5, ...label.split(/\s+/).map((w) => w.length)) }) as CSSProperties;

type Props = {
  deck: Deck;
  /** Undefined until the player has finished a game on the deck. */
  stamp?: AccountStamp;
  /** The highest win-streak tier earned on the deck. */
  tier?: AchievementDef;
};

/** The stamp's shape, as on the Grand Tour tree: round for a border chain, square for a trip, arched for a trail, ringed for a journey. */
function shapeOf(deck: Deck): string {
  if (deck.kind === "chain") return "";
  if (deck.destination.kind === "Trail") return " sq trail";
  if (deck.destination.kind === "Journey") return " sq journey";
  return " sq";
}

/** One deck's stamp, in its kind's shape, dashed until earned. */
export function Stamp({ deck, stamp, tier }: Props) {
  const deckLabel = deckName(deck);
  const label = shortName(deckLabel);
  return (
    <li
      className={`stamp${shapeOf(deck)}${stamp ? "" : " off"}`}
      style={labelStyle(label, deckColor(deck))}
      title={
        stamp
          ? `${deckLabel}: ${stamp.played} played, ${stamp.won} won${tier ? `, ${tier.name} (${tier.need} in a row)` : ""}`
          : `${deckLabel}: not finished yet`
      }
    >
      <div>
        <b>{label}</b>
        <small>{stamp ? `×${stamp.played}` : "—"}</small>
      </div>
      {tier && (
        <span className="tier-mark" aria-label={tier.name}>
          {tier.icon}
        </span>
      )}
      {stamp && stamp.won > 0 && (
        <span className="star" aria-label="won">
          ★
        </span>
      )}
    </li>
  );
}
