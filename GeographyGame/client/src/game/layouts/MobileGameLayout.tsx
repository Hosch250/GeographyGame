import { ActivityFeed } from "../activity/ActivityFeed";
import { ActionBar } from "../containers/ActionBar";
import { BottomSheet } from "../containers/BottomSheet";
import { useLayoutPrefs } from "../hooks/useLayoutPrefs";
import { GameBackdrop } from "../map/GameMap";
import { MapModeControl } from "../map/MapModeControl";
import { DeckChip } from "../primitives/DeckChip";
import { GuideLink } from "../primitives/GuideLink";
import ThemeToggle from "../../ui/ThemeToggle";
import { PlayerList } from "../players/PlayerList";
import { TurnStatus } from "../players/TurnStatus";
import { Route } from "../route/Route";
import { useGame } from "../hooks/GameSessionContext";
import { GoalCard } from "../goals/GoalCard";
import { GoalPanelBody } from "../goals/GoalPanel";

/** The closed sheet's goal line: the chip on any tab, or the compact card on the Goal tab. */
function MobileGoalPeek({ chip }: { chip?: boolean }) {
  const goal = useGame().me?.goal;
  if (!goal) return chip ? null : <GoalPanelBody />;
  return chip ? <GoalCard goal={goal} variant="chip" /> : <GoalCard goal={goal} variant="compact" noLookIn />;
}

/** Mobile "Itinerary sheet": avatars and status on top, a bottom sheet with tabs, a floating action bar. */
export function MobileGameLayout() {
  const { prefs, setPref } = useLayoutPrefs("mobile");
  const game = useGame();

  return (
    <>
      <GameBackdrop />
      <div className="mob-top">
        <PlayerList style="avatars" />
        <MapModeControl />
        <GuideLink />
        <ThemeToggle className="game-theme" />
        <TurnStatus short pill />
      </div>
      <div className="mob-deck">
        <DeckChip />
      </div>
      <BottomSheet
        open={prefs.sheetOpen}
        onToggle={() => setPref("sheetOpen", !prefs.sheetOpen)}
        tab={prefs.sheetTab === "goal" && !game.goalsOn ? "route" : prefs.sheetTab}
        goals={!!game.goalsOn}
        onTab={(tab) => setPref("sheetTab", tab)}
      >
        {prefs.sheetTab === "goal" && game.goalsOn ? (
          prefs.sheetOpen ? (
            <GoalPanelBody />
          ) : (
            <MobileGoalPeek />
          )
        ) : prefs.sheetTab === "activity" ? (
          <ActivityFeed limit={prefs.sheetOpen ? undefined : 2} />
        ) : prefs.sheetOpen ? (
          <Route variant="list" compact />
        ) : (
          <div className="mob-peek">
            <Route variant="strip" />
            <MobileGoalPeek chip />
          </div>
        )}
      </BottomSheet>
      <ActionBar />
    </>
  );
}
