import { ActivityPanel } from "../activity/ActivityPanel";
import { RoutePlacement, RoutePosControl } from "../containers/RoutePlacement";
import { useLayoutPrefs } from "../hooks/useLayoutPrefs";
import { useWindowWidth } from "../hooks/useViewState";
import { MapPlaceholder } from "../map/MapPlaceholder";
import { HandTile } from "../pieces/HandTile";
import { Piles } from "../pieces/Piles";
import { PlayerList } from "../players/PlayerList";
import { TurnStatus } from "../players/TurnStatus";
import { Brand } from "../primitives/Brand";
import { GlassPanel } from "../primitives/GlassPanel";

/** Half desktop "Map view": top bar, piles panel, collapsible feed, route as a bottom tray or a left column. */
export function HalfGameLayout() {
  const { prefs, setPref } = useLayoutPrefs("half");
  const width = useWindowWidth();
  const gap = width < 800 ? 8 : 14;
  // inset (32) + tray padding (32) + gap and toggle (42) + the nine links
  const tileWidth = Math.max(40, Math.min(72, Math.floor((width - 106 - 9 * gap) / 10)));

  const feed = (
    <GlassPanel className="h-feed">
      <ActivityPanel open={prefs.feedOpen} onToggle={() => setPref("feedOpen", !prefs.feedOpen)} limit={6} />
    </GlassPanel>
  );

  return (
    <>
      <MapPlaceholder />
      <div className={`overlay half ${prefs.routePos}`}>
        <GlassPanel className="h-top">
          <Brand />
          <TurnStatus short />
          <RoutePosControl prefs={prefs} setPref={setPref} />
          <PlayerList style="stack" />
        </GlassPanel>

        {prefs.routePos === "bottom" && <div className="stack h-left">{feed}</div>}

        <div className="stack h-right">
          <GlassPanel className="h-piles">
            <Piles width={52} short />
            <div className="sep" />
            <div className="pile-wrap">
              <HandTile width={60} />
              <div className="pile-lbl">In hand</div>
            </div>
          </GlassPanel>
          {prefs.routePos === "left" && feed}
        </div>

        <RoutePlacement
          prefs={prefs}
          setPref={setPref}
          dockSlot="h-dock"
          columnSlot="h-left"
          dock={{ tileWidth, gap, tray: true }}
        />
      </div>
    </>
  );
}
