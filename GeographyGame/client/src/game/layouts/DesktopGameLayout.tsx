import { ActivityPanel } from "../activity/ActivityPanel";
import { RoutePlacement, RoutePosControl } from "../containers/RoutePlacement";
import { useGame } from "../hooks/GameSessionContext";
import { useLayoutPrefs } from "../hooks/useLayoutPrefs";
import { useWindowWidth } from "../hooks/useViewState";
import { GameBackdrop } from "../map/GameMap";
import { MapModeControl } from "../map/MapModeControl";
import { GuideLink } from "../primitives/GuideLink";
import ThemeToggle from "../../ui/ThemeToggle";
import { GoalPanel } from "../goals/GoalPanel";
import { HandHint } from "../pieces/HandHint";
import { HandTile } from "../pieces/HandTile";
import { Piles } from "../pieces/Piles";
import { PlayerList } from "../players/PlayerList";
import { TurnStatus } from "../players/TurnStatus";
import { Brand } from "../primitives/Brand";
import { DeckChip } from "../primitives/DeckChip";
import { GlassPanel } from "../primitives/GlassPanel";

const DOCK_GAP = 22;
// inset (48) + dock padding (38) + gap and toggle (44) + the nine links
const DOCK_CHROME = 48 + 38 + 44 + 9 * DOCK_GAP;
// a destination's day board: the same chrome plus the AM/PM labels, one column per day
const BOARD_CHROME = 48 + 38 + 44 + 30;

/** Desktop "Map-first": full-bleed map, glass panels floating over it, Bottom/Left route switch. */
export function DesktopGameLayout() {
  const { prefs, setPref } = useLayoutPrefs("desktop");
  const width = useWindowWidth();
  const days = useGame().destination?.tripDays;
  const tileWidth = days
    ? Math.max(60, Math.min(92, Math.floor((width - BOARD_CHROME - (days - 1) * DOCK_GAP) / days)))
    : Math.max(60, Math.min(98, Math.floor((width - DOCK_CHROME) / 10)));

  return (
    <>
      <GameBackdrop />
      <div className={`overlay desk ${prefs.routePos}`}>
        <GlassPanel className="d-brand">
          <Brand />
          <DeckChip />
          <RoutePosControl prefs={prefs} setPref={setPref} />
          <MapModeControl />
          <GuideLink />
          <ThemeToggle className="game-theme" />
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
              <HandTile width={112} />
              <HandHint variant="full" />
            </div>
          </GlassPanel>
          <GoalPanel className="d-goal" open={prefs.goalOpen} onToggle={() => setPref("goalOpen", !prefs.goalOpen)} />
          <GlassPanel className="d-activity">
            <ActivityPanel open={prefs.feedOpen} onToggle={() => setPref("feedOpen", !prefs.feedOpen)} />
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
