import { ActivityFeed } from "../activity/ActivityFeed";
import { ActionBar } from "../containers/ActionBar";
import { BottomSheet } from "../containers/BottomSheet";
import { useLayoutPrefs } from "../hooks/useLayoutPrefs";
import { GameBackdrop } from "../map/GameMap";
import { MapModeControl } from "../map/MapModeControl";
import { DeckChip } from "../primitives/DeckChip";
import { GuideLink } from "../primitives/GuideLink";
import { PlayerList } from "../players/PlayerList";
import { TurnStatus } from "../players/TurnStatus";
import { Route } from "../route/Route";

/** Mobile "Itinerary sheet": avatars and status on top, a bottom sheet with tabs, a floating action bar. */
export function MobileGameLayout() {
  const { prefs, setPref } = useLayoutPrefs("mobile");

  return (
    <>
      <GameBackdrop />
      <div className="mob-top">
        <PlayerList style="avatars" />
        <MapModeControl />
        <GuideLink />
        <TurnStatus short pill />
      </div>
      <div className="mob-deck">
        <DeckChip />
      </div>
      <BottomSheet
        open={prefs.sheetOpen}
        onToggle={() => setPref("sheetOpen", !prefs.sheetOpen)}
        tab={prefs.sheetTab}
        onTab={(tab) => setPref("sheetTab", tab)}
      >
        {prefs.sheetTab === "activity" ? (
          <ActivityFeed limit={prefs.sheetOpen ? undefined : 2} />
        ) : prefs.sheetOpen ? (
          <Route variant="list" compact />
        ) : (
          <Route variant="strip" />
        )}
      </BottomSheet>
      <ActionBar />
    </>
  );
}
