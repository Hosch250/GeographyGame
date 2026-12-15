import { useTurn } from "../hooks/useTurn";
import { regionOf } from "../regions";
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

/**
 * `full` (desktop): "In hand · name · region · instruction" next to the piles.
 * `compact` (mobile action bar): the hand tile with a two-line hint.
 */
export function HandHint({ variant }: { variant: "full" | "compact" }) {
  const turn = useTurn();
  const { hand } = turn;

  if (variant === "compact") {
    return (
      <div className="hand-col">
        <HandTile width={50} />
        <div className="hint">
          <b>{hand ? hand.name : "Empty hand"}</b>
          {instruction(turn, true)}
        </div>
      </div>
    );
  }

  return (
    <p className="hand-hint">
      <b>In hand</b>
      <br />
      {hand && (
        <>
          {hand.name} · {regionOf(hand.iso).name}
          <br />
        </>
      )}
      {instruction(turn, false)}
    </p>
  );
}
