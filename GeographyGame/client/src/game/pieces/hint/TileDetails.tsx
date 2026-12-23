import type { Tile } from "../../../api/types";
import { usePlaceParam } from "../../../details/usePlaceParam";
import { slotShort } from "../../destination";
import { gamePlaceInfo, gamePlaceName } from "../../geo/geo";
import { useGame } from "../../hooks/GameSessionContext";
import { useTurn } from "../../hooks/useTurn";
import { tripShort } from "../../trip";
import { linkCounts, tripOpenSlots } from "../../route/useStops";
import { kindOf } from "./hintText";
import { WeatherNote } from "./WeatherNote";

/**
 * Name, subregion and every neighbour of a tile; neighbours already on your route show their stop number. On a trail or
 * journey a neighbour lights up only when the tile could go in an empty slot beside it now (tiles only go in empty
 * slots there), and the summary counts the open slots. `pile`: the tile is the top of that discard pile, previewed.
 */
export function TileDetails({ tile, kicker, instruction, pile }: { tile: Tile; kicker: string; instruction?: string; pile?: number }) {
  const game = useGame();
  const turn = useTurn();
  const { route, slots, destination, trip } = turn;
  const [, openPlace] = usePlaceParam();
  const info = gamePlaceInfo(game, tile);
  const stops = new Map(route.flatMap((t, i) => (t ? [[t.iso, i] as const] : [])));
  const open = tripOpenSlots(turn, tile, pile ?? null);
  // the stops whose link helps: any linked stop, or on a trail or journey one beside a slot open to the tile
  const useful = new Set(route.flatMap((t, i) => (t && linkCounts(turn, tile, i, open) ? [t.iso] : [])));
  const onRoute = useful.size;
  const stopName = (i: number) =>
    trip ? `day ${tripShort(trip, i)}` : slots ? `day ${slotShort(slots, i)}` : `stop ${i + 1}`;
  const noun = destination || trip ? "links" : "borders";
  const kind = kindOf(turn, tile);

  return (
    <div className="hand-details">
      <div className="hd-kicker">{kicker}</div>
      <h3>
        {info.name}{" "}
        <button type="button" className="pd-hint-link" onClick={() => openPlace(tile.iso)}>
          Guidebook
        </button>
      </h3>
      <div className="hd-sub">
        {kind ? (
          <span className="hd-kind" style={{ color: info.subregion.color }}>
            {/* a trip's kind already names the stage or city */}
            {info.subregion.name && !trip ? `${info.subregion.name}, ` : ""}
            {kind}
          </span>
        ) : (
          info.subregion.name
        )}
        {info.subregion.name && " · "}
        {trip && open
          ? open.length
            ? `fits ${open.length} open ${open.length === 1 ? "slot" : "slots"}${onRoute ? `, beside ${onRoute} of your stops` : ""}`
            : "fits none of your open slots now"
          : onRoute
            ? `${noun} ${onRoute} of your stops`
            : `${noun} none of your stops`}
      </div>
      {info.transport && !trip && <div className="hd-warn">A transport link can't be your first or last stop.</div>}
      <WeatherNote />
      <ul className="hd-chips" tabIndex={0} aria-label={info.transport || destination || trip ? "Places it links" : "Borders"}>
        {[...tile.bordersISOs.filter((iso) => useful.has(iso)), ...tile.bordersISOs.filter((iso) => !useful.has(iso))].map((iso) => {
          const stop = useful.has(iso) ? stops.get(iso) : undefined;
          return (
            <li key={iso} className={stop != null ? "on" : ""}>
              {gamePlaceName(game, iso)}
              {stop != null && <i>{stopName(stop)}</i>}
            </li>
          );
        })}
      </ul>
      {instruction && <div className="hd-next">{instruction}</div>}
    </div>
  );
}
