import { useState, type ReactNode } from "react";
import { draggedHeight, useSheetDrag } from "../../ui/useSheetDrag";
import type { SheetTab } from "../hooks/useLayoutPrefs";
import { CollapseToggle } from "../primitives/CollapseToggle";
import { SegmentedControl } from "../primitives/SegmentedControl";

type Props = {
  open: boolean;
  onToggle(): void;
  tab: SheetTab;
  onTab(tab: SheetTab): void;
  /** Goal games: a Goal tab beside the route and the activity. */
  goals?: boolean;
  children: ReactNode;
};

/**
 * Mobile sheet with Itinerary/Activity tabs. It expands upward, so its toggle collapses down. Its grab bar drags it
 * between collapsed, open (below the status bar) and the full screen; a tap moves it up a step, or back from full.
 */
export function BottomSheet({ open, onToggle, tab, onTab, goals, children }: Props) {
  const [full, setFull] = useState(false);
  if (!open && full) setFull(false);
  const stop = !open ? "collapsed" : full ? "full" : "open";
  const goTo = (s: typeof stop) => {
    if ((s === "collapsed") === open) onToggle();
    setFull(s === "full");
  };
  const { offset, dragging, handle } = useSheetDrag({
    stops: ["collapsed", "open", "full"] as const,
    stop,
    onStop: goTo,
    onTap: () => goTo(stop === "open" ? "full" : "open"),
    label: stop === "open" ? "Fill the screen with the sheet" : stop === "full" ? "Shrink the sheet" : "Expand sheet",
  });
  const resting = { collapsed: "258px", open: "calc(100% - 72px)", full: "100%" }[stop];

  return (
    <section className={`sheet ${open ? "open" : ""}${full ? " full" : ""}${dragging ? " dragging" : ""}`} style={dragging ? { height: draggedHeight(resting, offset) } : undefined}>
      <div className="grab" {...handle} />
      <div className="sheet-head">
        <SegmentedControl
          value={tab}
          onChange={onTab}
          options={[
            { value: "route", label: "Itinerary" },
            { value: "activity", label: "Activity" },
            ...(goals ? [{ value: "goal" as const, label: "Goal" }] : []),
          ]}
        />
        <CollapseToggle open={open} direction="down" onToggle={onToggle} label={tab === "route" ? "itinerary" : tab} />
      </div>
      <div className="sheet-body">{children}</div>
    </section>
  );
}
