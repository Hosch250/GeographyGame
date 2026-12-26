import { HalfFeed } from "../containers/HalfFeed";
import { RoutePlacement, RoutePosControl } from "../containers/RoutePlacement";
import { useGame } from "../hooks/GameSessionContext";
import { useLayoutPrefs } from "../hooks/useLayoutPrefs";
import { useWindowWidth } from "../hooks/useViewState";
import { GameBackdrop } from "../map/GameMap";
import { MapModeControl } from "../map/MapModeControl";
import { GuideLink } from "../primitives/GuideLink";
import ThemeToggle from "../../ui/ThemeToggle";
import { GoalPanel } from "../goals/GoalPanel";
import { HandTile } from "../pieces/HandTile";
import { Piles } from "../pieces/Piles";
import { PlayerList } from "../players/PlayerList";
import { TurnStatus } from "../players/TurnStatus";
import { Brand } from "../primitives/Brand";
import { DeckChip } from "../primitives/DeckChip";
import { GlassPanel } from "../primitives/GlassPanel";

/** Half desktop "Map view": top bar, piles panel, collapsible feed, route as a bottom tray or a left column. */
export function HalfGameLayout() {
  const { prefs, setPref } = useLayoutPrefs("half");
  const width = useWindowWidth();
  const gap = width < 800 ? 8 : 14;
  const days = useGame().destination?.tripDays;
  // inset (32) + tray padding (32) + gap and toggle (42) + the nine links; a day board adds its AM/PM labels
  const tileWidth = days
    ? Math.max(44, Math.min(64, Math.floor((width - 136 - (days - 1) * gap) / days)))
    : Math.max(40, Math.min(72, Math.floor((width - 106 - 9 * gap) / 10)));

  const feed = (
    <GlassPanel className="h-feed">
      <HalfFeed prefs={prefs} setPref={setPref} />
    </GlassPanel>
  );

  return (
    <>
      <GameBackdrop />
      <div className={`overlay half ${prefs.routePos}`}>
        <GlassPanel className="h-top">
          <Brand />
          <DeckChip />
          <TurnStatus short />
          <RoutePosControl prefs={prefs} setPref={setPref} />
          <MapModeControl />
          <GuideLink />
          <ThemeToggle className="game-theme" />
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
          <GoalPanel className="h-goal" open={prefs.goalOpen} onToggle={() => setPref("goalOpen", !prefs.goalOpen)} />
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
