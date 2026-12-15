import { ActivityType, type Tile } from "../../api/types";
import { usePlaceParam } from "../../details/usePlaceParam";
import { placeInfo, placeName } from "../geo/geo";
import { useGame } from "../hooks/GameSessionContext";
import { usePeek } from "../hooks/usePeek";
import { useTurn } from "../hooks/useTurn";
import { HandTile } from "./HandTile";

function instruction(turn: ReturnType<typeof useTurn>, compact: boolean): string {
  if (turn.finished) {
    return compact ? "Game over" : "The game is over.";
  }
  if (!turn.myTurn) {
    return compact ? "Waiting…" : "Wait for your turn.";
  }
  if (!turn.hand) {
    return compact ? "Tap the deck to draw" : "Draw a tile to start your turn.";
  }
  if (turn.seeding) {
    return compact ? "Tap an empty stop" : "Place it in an empty stop.";
  }
  if (turn.mustDiscard) {
    return compact ? "Discard to end turn" : "Discard to end your turn.";
  }
  return compact ? "Tap a stop to swap" : "Swap into a stop, or discard.";
}

/** Where the tile in hand came from, read from the latest of your own draws in the activity. */
function useHandSource(): string {
  const game = useGame();
  const meIndex = game.players.findIndex((p) => p.isMe);
  const draw = [...game.activity].reverse().find(
    (a) => a.player === meIndex && (a.type === ActivityType.DrewFromDeck || a.type === ActivityType.TookFromDiscard),
  );
  if (draw?.type === ActivityType.TookFromDiscard && draw.pile != null) {
    return `You took it from Discard ${draw.pile + 1}`;
  }
  return draw?.type === ActivityType.DrewFromDeck ? "You drew it from the deck" : "In hand";
}

/** Name, subregion and every neighbour of a tile; neighbours already on your route show their stop number. */
function TileDetails({ tile, kicker, instruction }: { tile: Tile; kicker: string; instruction?: string }) {
  const { tileSet } = useGame();
  const { route } = useTurn();
  const [, openPlace] = usePlaceParam();
  const info = placeInfo(tileSet, tile);
  const stops = new Map(route.flatMap((t, i) => (t ? [[t.iso, i] as const] : [])));
  const onRoute = tile.bordersISOs.filter((iso) => stops.has(iso)).length;

  return (
    <div className="hand-details">
      <div className="hd-kicker">{kicker}</div>
      <h3>
        {info.name}{" "}
        <button type="button" className="pd-hint-link" onClick={() => openPlace(tile.iso)}>
          Details
        </button>
      </h3>
      <div className="hd-sub">
        {info.subregion.name}
        {info.subregion.name && " · "}
        {onRoute ? `borders ${onRoute} of your stops` : "borders none of your stops"}
      </div>
      {info.transport && <div className="hd-warn">A transport link can't be your first or last stop.</div>}
      <ul className="hd-chips" aria-label={info.transport ? "Places it links" : "Borders"}>
        {tile.bordersISOs.map((iso) => {
          const stop = stops.get(iso);
          return (
            <li key={iso} className={stop != null ? "on" : ""}>
              {placeName(tileSet, iso)}
              {stop != null && <i>stop {stop + 1}</i>}
            </li>
          );
        })}
      </ul>
      {instruction && <div className="hd-next">{instruction}</div>}
    </div>
  );
}

/**
 * `full` (desktop): what you hold, where it came from and what it borders; with an empty hand, the discard you are
 * previewing, or what to do next.
 * `compact` (mobile action bar): the hand tile with a two-line hint.
 */
export function HandHint({ variant }: { variant: "full" | "compact" }) {
  const turn = useTurn();
  const { tileSet } = useGame();
  const { peek } = usePeek();
  const source = useHandSource();
  const [, openPlace] = usePlaceParam();
  const { hand } = turn;

  if (variant === "compact") {
    return (
      <div className="hand-col">
        <HandTile width={50} />
        <div className="hint">
          <b>{hand ? placeInfo(tileSet, hand).name : "Empty hand"}</b>
          {instruction(turn, true)}
          {hand && (
            <>
              {" · "}
              <button type="button" className="pd-hint-link" onClick={() => openPlace(hand.iso)}>
                Details
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  if (hand) {
    return <TileDetails tile={hand} kicker={source} instruction={instruction(turn, false)} />;
  }
  if (peek) {
    return <TileDetails tile={peek.tile} kicker={`Top of Discard ${peek.pile + 1}`} />;
  }

  return (
    <div className="hand-details">
      <div className="hd-kicker">In hand</div>
      <p className="hd-next">{instruction(turn, false)}</p>
      {turn.canDraw && <p className="hd-tip">Hover a discard pile to see what it borders before you take it.</p>}
    </div>
  );
}
