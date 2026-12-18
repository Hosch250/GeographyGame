import { useCallback, useState } from "react";
import type { Game } from "../api/types";
import GameOverCard from "./GameOverCard";
import VisaOnWin from "./VisaOnWin";

/** What a game shows when it ends: the achievements card, then the visas a Grand Tour win opened. */
export default function GameOver({ game }: { game: Game }) {
  const [cardDone, setCardDone] = useState(false);
  const done = useCallback(() => setCardDone(true), []);
  return (
    <>
      <GameOverCard game={game} onDone={done} />
      {cardDone && <VisaOnWin game={game} />}
    </>
  );
}
