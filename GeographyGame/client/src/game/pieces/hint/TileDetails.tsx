import type { Tile } from "../../../api/types";
import { usePlaceParam } from "../../../details/usePlaceParam";
import { slotShort } from "../../destination";
import { gamePlaceInfo, gamePlaceName } from "../../geo/geo";
import { useGame } from "../../hooks/GameSessionContext";
import { useTurn } from "../../hooks/useTurn";
import { tripShort } from "../../trip";
import { kindOf } from "./hintText";
import { WeatherNote } from "./WeatherNote";

/** Name, subregion and every neighbour of a tile; neighbours already on your route show their stop number. */
export function TileDetails({ tile, kicker, instruction }: { tile: Tile; kicker: string; instruction?: string }) {
  const game = useGame();
  const turn = useTurn();
  const { route, slots, destination, trip } = turn;
  const [, openPlace] = usePlaceParam();
  const info = gamePlaceInfo(game, tile);
  const stops = new Map(route.flatMap((t, i) => (t ? [[t.iso, i] as const] : [])));
  const onRoute = tile.bordersISOs.filter((iso) => stops.has(iso)).length;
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
            {info.subregion.name ? `${info.subregion.name}, ` : ""}
            {kind}
          </span>
        ) : (
          info.subregion.name
        )}
        {info.subregion.name && " · "}
        {onRoute ? `${noun} ${onRoute} of your stops` : `${noun} none of your stops`}
      </div>
      {info.transport && !trip && <div className="hd-warn">A transport link can't be your first or last stop.</div>}
      <WeatherNote />
      <ul className="hd-chips" aria-label={info.transport || destination || trip ? "Places it links" : "Borders"}>
        {tile.bordersISOs.map((iso) => {
          const stop = stops.get(iso);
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
