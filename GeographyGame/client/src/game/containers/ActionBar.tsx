import { useEffect, useState } from "react";
import { GameOverActions } from "../GameOverActions";
import { useGame } from "../hooks/GameSessionContext";
import { usePeek } from "../hooks/usePeek";
import { useTurn } from "../hooks/useTurn";
import { HandHint } from "../pieces/HandHint";
import { MobileTileSheet } from "../pieces/hint/MobileTileSheet";
import { Piles } from "../pieces/Piles";
import { GlassPanel } from "../primitives/GlassPanel";

/**
 * Mobile floating bar: your hand with a hint, and the piles (Play again and Lobby once the game is over). Tapping a discard previews it here first; the hint
 * opens the tile's links in a short sheet.
 */
export function ActionBar() {
  const game = useGame();
  const turn = useTurn();
  const { peek, setPeek } = usePeek();
  const [linksOpen, setLinksOpen] = useState(false);

  // a tap preview lasts while you may still take that tile: drop it once you draw, or someone covers the pile
  const stale = peek != null && (!turn.canDrawFrom(peek.pile) || game.discards[peek.pile].at(-1)?.iso !== peek.tile.iso);
  useEffect(() => {
    if (stale) {
      setPeek(null);
    }
  }, [stale, setPeek]);

  return (
    <>
      <GlassPanel className="action-bar">
        <HandHint variant="compact" onOpenLinks={() => setLinksOpen(true)} />
        {/* once it's over the piles mean nothing: the way on takes their place */}
        {turn.finished ? <GameOverActions compact /> : <Piles width={40} short tapToPreview />}
      </GlassPanel>
      <MobileTileSheet open={linksOpen} onClose={() => setLinksOpen(false)} />
    </>
  );
}
