import { ActivityPanel } from "../activity/ActivityPanel";
import { RoutePlacement, RoutePosControl } from "../containers/RoutePlacement";
import { useLayoutPrefs } from "../hooks/useLayoutPrefs";
import { useWindowWidth } from "../hooks/useViewState";
import { MapPlaceholder } from "../map/MapPlaceholder";
import { HandHint } from "../pieces/HandHint";
import { HandTile } from "../pieces/HandTile";
import { Piles } from "../pieces/Piles";
import { PlayerList } from "../players/PlayerList";
import { TurnStatus } from "../players/TurnStatus";
import { Brand } from "../primitives/Brand";
import { GlassPanel } from "../primitives/GlassPanel";

const DOCK_GAP = 22;
// inset (48) + dock padding (38) + gap and toggle (44) + the nine links
const DOCK_CHROME = 48 + 38 + 44 + 9 * DOCK_GAP;

/** Desktop "Map-first": full-bleed map, glass panels floating over it, Bottom/Left route switch. */
export function DesktopGameLayout() {
  const { prefs, setPref } = useLayoutPrefs("desktop");
  const width = useWindowWidth();
  const tileWidth = Math.max(60, Math.min(98, Math.floor((width - DOCK_CHROME) / 10)));

  return (
    <>
      <MapPlaceholder />
      <div className={`overlay desk ${prefs.routePos}`}>
        <GlassPanel className="d-brand">
          <Brand />
          <RoutePosControl prefs={prefs} setPref={setPref} />
        </GlassPanel>

        {prefs.routePos === "bottom" && (
          <div className="stack d-left">
            <PlayerList style="cards" />
          </div>
        )}

        <div className="d-status">
          <TurnStatus pill />
        </div>

        <div className="stack d-right">
          <GlassPanel className="d-piles">
            <Piles width={78} />
            <div className="hand-row">
              <HandTile width={96} />
              <HandHint variant="full" />
            </div>
          </GlassPanel>
          <GlassPanel className="d-activity">
            <ActivityPanel open={prefs.feedOpen} onToggle={() => setPref("feedOpen", !prefs.feedOpen)} limit={8} />
          </GlassPanel>
        </div>

        <RoutePlacement
          prefs={prefs}
          setPref={setPref}
          dockSlot="d-dock"
          columnSlot="d-left"
          dock={{ tileWidth, gap: DOCK_GAP }}
          column={{ header: <PlayerList style="stack" />, slimHeader: <PlayerList style="avatars" column /> }}
        />
      </div>
    </>
  );
}
