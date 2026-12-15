import { HandHint } from "../pieces/HandHint";
import { Piles } from "../pieces/Piles";
import { GlassPanel } from "../primitives/GlassPanel";

/** Mobile floating bar: your hand with a hint, and the piles. */
export function ActionBar() {
  return (
    <GlassPanel className="action-bar">
      <HandHint variant="compact" />
      <Piles width={40} short />
    </GlassPanel>
  );
}
