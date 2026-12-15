import type { DiscardTo, PileSource } from "../../api/types";
import { useGame } from "../hooks/GameSessionContext";
import { useGameActions } from "../hooks/useGameActions";
import { useTurn } from "../hooks/useTurn";
import { Tile } from "./Tile";

type Props = {
  source: PileSource;
  width: number;
  /** "D1" labels instead of "Discard 1". */
  short?: boolean;
};

/**
 * The deck and the three discards share this component: wrapper, label, enabled outline and click handling.
 * The deck draws; a discard draws its top tile when your hand is empty, or takes your tile when it is full.
 */
export function Pile({ source, width, short }: Props) {
  const game = useGame();
  const turn = useTurn();
  const { draw, discard } = useGameActions();

  if (source === "Deck") {
    const enabled = turn.canDraw;
    return (
      <div className="pile-wrap">
        <Tile
          variant="back"
          width={width}
          states={[enabled && "can"]}
          title={enabled ? "Draw from the deck" : "Deck"}
          onClick={enabled ? () => draw("Deck") : undefined}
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

  const onClick = canTake ? () => draw(source) : canDrop ? () => discard(source as DiscardTo) : undefined;
  const title = canTake ? `Take ${top!.name} from ${name}` : canDrop ? `Discard ${turn.hand!.name} to ${name}` : name;

  return (
    <div className="pile-wrap">
      {top ? (
        <Tile tile={top} width={width} states={[enabled && "can", pile.length > 1 && "stacked"]} title={title} onClick={onClick} />
      ) : (
        <Tile variant="empty" width={width} states={[enabled && "can"]} label={canDrop ? "Drop" : "Empty"} title={title} onClick={onClick} />
      )}
      <div className="pile-lbl">
        {short ? `D${index + 1}` : name}
        {pile.length > 0 && ` · ${pile.length}`}
      </div>
    </div>
  );
}
