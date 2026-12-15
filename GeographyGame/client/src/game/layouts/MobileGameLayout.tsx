import { ActivityFeed } from "../activity/ActivityFeed";
import { ActionBar } from "../containers/ActionBar";
import { BottomSheet } from "../containers/BottomSheet";
import { useLayoutPrefs } from "../hooks/useLayoutPrefs";
import { MapPlaceholder } from "../map/MapPlaceholder";
import { PlayerList } from "../players/PlayerList";
import { TurnStatus } from "../players/TurnStatus";
import { Route } from "../route/Route";

/** Mobile "Itinerary sheet": avatars and status on top, a bottom sheet with tabs, a floating action bar. */
export function MobileGameLayout() {
  const { prefs, setPref } = useLayoutPrefs("mobile");

  return (
    <>
      <MapPlaceholder />
      <div className="mob-top">
        <PlayerList style="avatars" />
        <TurnStatus short pill />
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
