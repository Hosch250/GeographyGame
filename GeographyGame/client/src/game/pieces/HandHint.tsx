import { GameOverActions } from "../GameOverActions";
import { usePeek } from "../hooks/usePeek";
import { useTurn } from "../hooks/useTurn";
import { CompactHint } from "./hint/CompactHint";
import { instruction } from "./hint/hintText";
import { TileDetails } from "./hint/TileDetails";
import { useHandSource } from "./hint/useHandSource";
import { WeatherNote } from "./hint/WeatherNote";

/**
 * `full` (desktop): what you hold, where it came from and what it borders; with an empty hand, the discard you are
 * previewing, or what to do next.
 * `compact` (mobile action bar): the hand tile with a two-line hint.
 */
export function HandHint({ variant, onOpenLinks }: { variant: "full" | "compact"; onOpenLinks?: () => void }) {
  const turn = useTurn();
  const { peek } = usePeek();
  const source = useHandSource();
  const { hand } = turn;

  if (variant === "compact") {
    return <CompactHint onOpenLinks={onOpenLinks} />;
  }
  if (hand) {
    return <TileDetails tile={hand} kicker={source} instruction={instruction(turn, false)} />;
  }
  if (peek) {
    return <TileDetails tile={peek.tile} kicker={`Top of Discard ${peek.pile + 1}`} pile={peek.pile} />;
  }

  return (
    <div className="hand-details">
      <div className="hd-kicker">In hand</div>
      <WeatherNote />
      <p className="hd-next">{instruction(turn, false)}</p>
      {turn.finished && <GameOverActions />}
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
