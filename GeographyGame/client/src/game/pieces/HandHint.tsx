import { ActivityType, type DrawFrom, type Tile } from "../../api/types";
import { usePlaceParam } from "../../details/usePlaceParam";
import { fitsWhere, slotShort } from "../destination";
import { tripKind, tripShort } from "../trip";
import { gamePlaceInfo, gamePlaceName } from "../geo/geo";
import { useGame, useGameSessionContext } from "../hooks/GameSessionContext";
import { useGameActions } from "../hooks/useGameActions";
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
  if (!turn.hand && turn.canPutBack) {
    return compact
      ? "Route can't be finished: draw, or tap a placed tile to put it back"
      : "Your route can no longer be finished. Draw as usual, or click one of your placed tiles to put it back on a pile in place of your turn.";
  }
  if (!turn.hand) {
    return compact ? "Draw from the deck, or tap a discard to look" : "Draw a tile to start your turn.";
  }
  if (turn.trip) {
    return turn.openSlots?.length
      ? compact
        ? "Tap a lit slot (it stays put) or a discard"
        : "Place it in a lit slot, where it stays for good, or discard it onto a pile."
      : compact
        ? "Fits no open slot: discard it"
        : "It fits none of your open slots now. Discard it to end your turn.";
  }
  if (turn.seeding) {
    return compact ? "Tap an empty stop" : "Place it in an empty stop.";
  }
  if (turn.mustDiscard) {
    return compact ? "Discard to end turn" : "Discard to end your turn.";
  }
  if (turn.destination) {
    // a tile always fits some slot, but it may not help: discarding it is the other choice
    return compact ? "Tap a lit slot or a discard" : "Swap it into a lit slot, or discard it onto a pile.";
  }
  return compact ? "Tap a stop to swap" : "Swap into a stop, or discard.";
}

/** What kind of slot a tile takes: the day kind in a city or country game, the slot kind and stage or leg on a trip. */
function kindOf(turn: ReturnType<typeof useTurn>, tile: Tile): string | null {
  if (turn.trip) {
    return tripKind(turn.trip, tile);
  }
  return turn.destination ? fitsWhere(turn.destination, tile) : null;
}

/** Trails and journeys: the weather in play, and when it clears. */
function WeatherNote({ compact }: { compact?: boolean }) {
  const game = useGame();
  const { weather } = useTurn();
  if (!weather) {
    return null;
  }
  const who = game.players[weather.player];
  const until = who?.isMe ? "your next turn" : `${who?.name ?? "its drawer"}'s next turn`;
  return compact ? (
    <span className="hint-weather">⛈ Day {weather.day} locked · </span>
  ) : (
    <div className="hd-warn hd-weather">
      ⛈ {weather.tile.name}: day {weather.day} is locked for everyone until {until}.
    </div>
  );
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
          Details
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

/**
 * `full` (desktop): what you hold, where it came from and what it borders; with an empty hand, the discard you are
 * previewing, or what to do next.
 * `compact` (mobile action bar): the hand tile with a two-line hint.
 */
export function HandHint({ variant, onOpenLinks }: { variant: "full" | "compact"; onOpenLinks?: () => void }) {
  const turn = useTurn();
  const game = useGame();
  const { peek, setPeek } = usePeek();
  const { busy } = useGameSessionContext();
  const { draw } = useGameActions();
  const source = useHandSource();
  const { hand } = turn;

  if (variant === "compact" && !hand && peek) {
    // a tapped discard: its route stops light up; take it, or cancel to look at another pile. The empty hand slot
    // gives way to the buttons here: the bar is narrow, and the outlined pile already says what is previewed.
    const pile = `Discard${peek.pile + 1}` as DrawFrom;
    return (
      <div className="hand-col">
        <div className="hint">
          <span className="hint-pile">
            Discard {peek.pile + 1} ·{" "}
            <button type="button" className="pd-hint-link" onClick={onOpenLinks}>
              Links
            </button>
          </span>
          <b>{gamePlaceInfo(game, peek.tile).name}</b>
          {kindOf(turn, peek.tile) && <span className="hint-kind">{kindOf(turn, peek.tile)}</span>}
          <span className="hint-acts">
            <button
              type="button"
              className="btn primary"
              disabled={busy}
              onClick={() => {
                setPeek(null);
                draw(pile);
              }}
            >
              Take it
            </button>
            <button type="button" className="btn" onClick={() => setPeek(null)}>
              Cancel
            </button>
          </span>
        </div>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div className="hand-col">
        <HandTile width={50} />
        {/* holding a tile, the whole hint opens its links: a bigger target than the link alone */}
        <div className={`hint ${hand ? "tappable" : ""}`} onClick={hand ? onOpenLinks : undefined}>
          <b>{hand ? gamePlaceInfo(game, hand).name : "Empty hand"}</b>
          {hand && kindOf(turn, hand) && <span className="hint-kind">{kindOf(turn, hand)}</span>}
          <WeatherNote compact />
          {instruction(turn, true)}
          {hand && (
            <>
              {" · "}
              <button type="button" className="pd-hint-link">
                Links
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
      <WeatherNote />
      <p className="hd-next">{instruction(turn, false)}</p>
      {turn.canDraw && (
        <p className="hd-tip">
          {turn.trip
            ? "Hover a discard pile to see what it links to and which of your open slots it could take before you take it."
            : turn.destination
            ? "Hover a discard pile to see what it links to and which of your slots it fits before you take it."
            : "Hover a discard pile to see what it borders before you take it."}
        </p>
      )}
    </div>
  );
}

/**
 * Mobile: the desktop tile details in a short bottom sheet, opened from the action bar's hint. It shows the tile
 * you hold, or the discard you are previewing, and closes on ×, the scrim, or once there is no such tile.
 * The name's Details link opens the full place facts above it.
 */
export function MobileTileSheet({ open, onClose }: { open: boolean; onClose(): void }) {
  const turn = useTurn();
  const { peek } = usePeek();
  const source = useHandSource();
  const tile = turn.hand ?? peek?.tile ?? null;

  if (!open || !tile) {
    return null;
  }

  const kicker = turn.hand ? source : `Top of Discard ${peek!.pile + 1}`;
  const next = turn.hand ? instruction(turn, false) : "Take it, or cancel to keep looking.";

  return (
    <>
      <div className="tile-scrim" onClick={onClose} />
      <section className="tile-sheet" aria-label="Tile links">
        <button type="button" className="tile-sheet-x" onClick={onClose} aria-label="Close">
          ×
        </button>
        <TileDetails tile={tile} kicker={kicker} instruction={next} />
      </section>
    </>
  );
}
