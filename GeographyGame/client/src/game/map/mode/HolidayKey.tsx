import { MONTHS } from "../../../atlas/climate";
import { deckForTileSet, useAtlas } from "../../../atlas/data";
import { HOLIDAY_OFF, holidayCounts, holidayKeyOf } from "../../../atlas/holidays/catalog";
import { MonthSlider } from "./MonthSlider";

/** The holiday mode's key: the month's festivals and holidays in the game's deck, most widely kept first. */
export function HolidayKey({ tileSet, month, setMonth }: { tileSet: number; month: number; setMonth: (m: number) => void }) {
  const { atlas } = useAtlas();
  const deck = atlas ? deckForTileSet(atlas, tileSet) : null;
  const places = atlas ? Object.values(atlas.places).filter((p) => (deck ? p.decks.some((x) => x.d === deck) : p.decks.length)) : [];
  return (
    <>
      <div className="mm-items">
        {holidayCounts(places, month).map(([k, n]) => {
          const h = holidayKeyOf(k);
          return (
            <span key={k} className="mm-it">
              <i className="mm-sw" style={{ background: h.color }} />
              {h.name} ({n})
            </span>
          );
        })}
        <span className="mm-it">
          <i className="mm-sw" style={{ background: HOLIDAY_OFF }} />
          None
        </span>
      </div>
      <MonthSlider month={month} setMonth={setMonth} />
      <p className="mm-note">Festivals &amp; holidays in {MONTHS[month]}: each place's two biggest and its national day.</p>
    </>
  );
}
