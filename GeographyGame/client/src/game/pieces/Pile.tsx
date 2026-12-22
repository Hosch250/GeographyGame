import type { DiscardTo, PileSource } from "../../api/types";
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
  const game = useGame();
  const turn = useTurn();
  const { draw, discard } = useGameActions();
  const { peek, setPeek } = usePeek();

  if (source === "Deck") {
    const enabled = turn.canDraw;
    return (
      <div className="pile-wrap">
        <Tile
          variant="back"
          width={width}
          states={[enabled && "can"]}
          title={enabled ? "Draw from the deck" : "Deck"}
          onClick={
            enabled
              ? () => {
                  setPeek(null);
                  draw("Deck");
                }
              : undefined
          }
        />
        <div className="pile-lbl">Deck</div>
      </div>
    );
  }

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

  const take = () => {
    setPeek(null);
    draw(source);
  };
  const preview = tapToPreview && canTake && !peeked;
  const onClick = preview
    ? () => setPeek({ tile: top!, pile: index })
    : canTake
      ? take
      : canDrop
        ? () => discard(source as DiscardTo)
        : undefined;
  const title = preview
    ? `Preview ${top!.name} from ${name}`
    : canTake
      ? `Take ${top!.name} from ${name}`
      : canDrop
        ? `Discard ${turn.hand!.name} to ${name}`
        : blocked
          ? `${top!.name} only fits day ${turn.weather?.day}, which the weather has locked`
          : name;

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
