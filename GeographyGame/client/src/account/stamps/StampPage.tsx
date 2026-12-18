import { tierOn } from "../../achievements/model";
import type { Achievements } from "../../api/achievements";
import type { AccountStamp } from "../../api/account";
import { deckTileSet } from "../../HomePage/decks";
import { Stamp } from "./Stamp";
import { STAMPS_PER_PAGE, type StampPageData } from "./stampPages";

type Props = { page: StampPageData; stamps: AccountStamp[]; achievements: Achievements };

/** One open page of the stamp book: its continent's heading and a fixed grid of stamps. */
export function StampPage({ page, stamps, achievements }: Props) {
  return (
    <>
      <div className="stamp-page-head">
        <b>{page.region.name}</b>
        <span>
          {page.got} of {page.total} collected{page.parts > 1 ? ` · page ${page.part} of ${page.parts}` : ""}
        </span>
      </div>
      <ul className="stamps">
        {page.decks.map((deck) => {
          const tileSet = deckTileSet(deck);
          const stamp = stamps.find((s) => s.tileSet === tileSet);
          return (
            <Stamp key={tileSet} deck={deck} stamp={stamp} tier={stamp ? tierOn(achievements, tileSet) : undefined} />
          );
        })}
        {/* empty slots keep every page the same height */}
        {Array.from({ length: STAMPS_PER_PAGE - page.decks.length }, (_, i) => (
          <li key={`blank-${i}`} className="stamp-blank" aria-hidden="true" />
        ))}
      </ul>
    </>
  );
}
