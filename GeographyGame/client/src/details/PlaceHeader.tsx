import { isTransport } from "../game/geo/geo";
import { Emblem } from "./Emblem";
import { Flag } from "./Flag";
import type { CountryFacts, TransportFacts } from "./types";

type Props = {
  code: string;
  facts: CountryFacts | TransportFacts | undefined;
  name: string;
  /** The place's subregion, or "Transport link". */
  kicker: string;
  deckLabel: string;
  onClose(): void;
};

/** The sheet's title bar: emblem and flag, the place's name and deck, and the close button. */
export function PlaceHeader({ code, facts, name, kicker, deckLabel, onClose }: Props) {
  const transport = isTransport(code);
  return (
    <header className="pd-head">
      <div className={`pd-outline ${transport ? "link" : ""}`}>
        <Emblem code={code} facts={facts} name={name} />
        {!transport && <Flag facts={facts} name={name} />}
      </div>
      <div className="pd-titles">
        <div className="pd-kicker">{kicker}</div>
        <h2 className="pd-title">{name}</h2>
        <div className="pd-sub">
          {deckLabel} deck · {code.replace("$", "")}
        </div>
      </div>
      <button type="button" className="pd-close" aria-label="Close the guidebook" title="Close" onClick={onClose}>
        ✕
      </button>
    </header>
  );
}
