import type { DiscardTo, PileSource, Tile as TileType } from "../../api/types";
import { useGame } from "../hooks/GameSessionContext";
import { useGameActions } from "../hooks/useGameActions";
import { usePeek } from "../hooks/usePeek";
import { useTurn } from "../hooks/useTurn";
import { Tile } from "./Tile";

type Props = {
  source: PileSource;
  width: number;
  /** "D1" labels instead of "Discard 1". */
  short?: boolean;
  /**
   * Touch screens have no hover: the first tap on a discard you could take previews it, and the action bar
   * offers Take it / Cancel. Tapping the previewed pile again takes it.
   */
  tapToPreview?: boolean;
};

/**
 * The deck and the three discards share this component: wrapper, label, enabled outline and click handling.
 * The deck draws; a discard draws its top tile when your hand is empty, or takes your tile when it is full.
 */
export function Pile({ source, width, short, tapToPreview }: Props) {
  return source === "Deck" ? (
    <DeckPile width={width} />
  ) : (
    <DiscardPile source={source} width={width} short={short} tapToPreview={tapToPreview} />
  );
}

/** The deck: face down, drawn from when your turn allows it. */
function DeckPile({ width }: { width: number }) {
  const turn = useTurn();
  const { draw } = useGameActions();
  const { setPeek } = usePeek();
  const enabled = turn.canDraw;
  const drawFromDeck = () => {
    setPeek(null);
    draw("Deck");
  };
  return (
    <div className="pile-wrap">
      <Tile
        variant="back"
        width={width}
        states={[enabled && "can"]}
        title={enabled ? "Draw from the deck" : "Deck"}
        onClick={enabled ? drawFromDeck : undefined}
      />
      <div className="pile-lbl">Deck</div>
    </div>
  );
}

/** A discard pile: only its top tile shows. */
function DiscardPile({ source, width, short, tapToPreview }: Omit<Props, "source"> & { source: Exclude<PileSource, "Deck"> }) {
  const game = useGame();
  const turn = useTurn();
  const { draw, discard } = useGameActions();
  const { peek, setPeek } = usePeek();

  const index = Number(source.slice(-1)) - 1;
  const pile = game.discards[index];
  const top = pile.at(-1);
  const canTake = turn.canDrawFrom(index);
  const canDrop = turn.canDiscardTo(index);
  const enabled = canTake || canDrop;
  const name = `Discard ${index + 1}`;
  const peeked = !!top && peek?.pile === index && peek.tile.iso === top.iso;
  // trails and journeys: a top that only fits the day the weather has locked can't be taken until it clears
  const blocked = !!(top && turn.myTurn && !turn.hand && turn.me?.blockedPiles?.[index]);

  const { onClick, title } = discardAction({
    name,
    top,
    hand: turn.hand,
    preview: !!tapToPreview && canTake && !peeked,
    canTake,
    canDrop,
    blocked,
    lockedDay: turn.weather?.day,
    onPreview: () => setPeek({ tile: top!, pile: index }),
    onTake: () => {
      setPeek(null);
      draw(source);
    },
    onDrop: () => discard(source as DiscardTo),
  });

  // with a mouse, hovering or focusing a discard previews its top tile in the hand details and on the route;
  // touch screens preview on tap instead (the emulated hover of a tap would clear the preview on the next tap)
  const peekProps =
    top && !tapToPreview
      ? {
          onMouseEnter: () => setPeek({ tile: top, pile: index }),
          onMouseLeave: () => setPeek(null),
          onFocus: () => setPeek({ tile: top, pile: index }),
          onBlur: () => setPeek(null),
        }
      : {};

  return (
    <div className="pile-wrap" {...peekProps}>
      {top ? (
        <Tile
          tile={top}
          width={width}
          states={[enabled && "can", pile.length > 1 && "stacked", peeked && "peek", blocked && "locked"]}
          title={title}
          onClick={onClick}
        />
      ) : (
        <Tile variant="empty" width={width} states={[enabled && "can"]} label={canDrop ? "Drop" : "Empty"} title={title} onClick={onClick} />
      )}
      {/* only the top tile shows: how many lie under it isn't given away */}
      <div className="pile-lbl">{short ? `D${index + 1}` : name}</div>
    </div>
  );
}

type ActionArgs = {
  name: string;
  top: TileType | undefined;
  hand: TileType | null;
  /** Touch screens: the first tap previews a discard you could take. */
  preview: boolean;
  canTake: boolean;
  canDrop: boolean;
  blocked: boolean;
  lockedDay: number | undefined;
  onPreview(): void;
  onTake(): void;
  onDrop(): void;
};

/** What clicking a discard does, and the tooltip that says so. The checks run in order of priority. */
function discardAction(a: ActionArgs): { onClick: (() => void) | undefined; title: string } {
  if (a.preview) return { onClick: a.onPreview, title: `Preview ${a.top!.name} from ${a.name}` };
  if (a.canTake) return { onClick: a.onTake, title: `Take ${a.top!.name} from ${a.name}` };
  if (a.canDrop) return { onClick: a.onDrop, title: `Discard ${a.hand!.name} to ${a.name}` };
  if (a.blocked) return { onClick: undefined, title: `${a.top!.name} only fits day ${a.lockedDay}, which the weather has locked` };
  return { onClick: undefined, title: a.name };
}
