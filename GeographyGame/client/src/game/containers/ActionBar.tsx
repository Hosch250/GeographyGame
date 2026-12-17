import { useEffect } from "react";
import { useGame } from "../hooks/GameSessionContext";
import { usePeek } from "../hooks/usePeek";
import { useTurn } from "../hooks/useTurn";
import { HandHint } from "../pieces/HandHint";
import { Piles } from "../pieces/Piles";
import { GlassPanel } from "../primitives/GlassPanel";

/** Mobile floating bar: your hand with a hint, and the piles. Tapping a discard previews it here first. */
export function ActionBar() {
  const game = useGame();
  const turn = useTurn();
  const { peek, setPeek } = usePeek();

  // a tap preview lasts while you may still take that tile: drop it once you draw, or someone covers the pile
  const stale = peek != null && (!turn.canDrawFrom(peek.pile) || game.discards[peek.pile].at(-1)?.iso !== peek.tile.iso);
  useEffect(() => {
    if (stale) {
      setPeek(null);
    }
  }, [stale, setPeek]);

  return (
    <GlassPanel className="action-bar">
      <HandHint variant="compact" />
      <Piles width={40} short tapToPreview />
    </GlassPanel>
  );
}
