import { GamePlaceSheet } from "../details/GamePlaceSheet";
import { HoverIsoProvider } from "./hooks/useHoverIso";
import { PeekProvider } from "./hooks/usePeek";
import { useViewState } from "./hooks/useViewState";
import { DesktopGameLayout } from "./layouts/DesktopGameLayout";
import { HalfGameLayout } from "./layouts/HalfGameLayout";
import { MobileGameLayout } from "./layouts/MobileGameLayout";

/** Picks the layout shell for the current view state. Also used once the game is finished. */
export function GameInProgress() {
  const view = useViewState();

  return (
    <HoverIsoProvider>
      <PeekProvider>
      {view === "mobile" && <MobileGameLayout />}
      {view === "half" && <HalfGameLayout />}
      {view === "desktop" && <DesktopGameLayout />}
      <GamePlaceSheet view={view} />
      </PeekProvider>
    </HoverIsoProvider>
  );
}
