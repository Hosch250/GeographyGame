import type { ReactNode } from "react";
import type { SheetTab } from "../hooks/useLayoutPrefs";
import { CollapseToggle } from "../primitives/CollapseToggle";
import { SegmentedControl } from "../primitives/SegmentedControl";

type Props = {
  open: boolean;
  onToggle(): void;
  tab: SheetTab;
  onTab(tab: SheetTab): void;
  children: ReactNode;
};

/** Mobile sheet with Itinerary/Activity tabs. It expands upward, so its toggle collapses down. */
export function BottomSheet({ open, onToggle, tab, onTab, children }: Props) {
  return (
    <section className={`sheet ${open ? "open" : ""}`}>
      <button type="button" className="grab" onClick={onToggle} aria-label={open ? "Collapse sheet" : "Expand sheet"} />
      <div className="sheet-head">
        <SegmentedControl
          value={tab}
          onChange={onTab}
          options={[
            { value: "route", label: "Itinerary" },
            { value: "activity", label: "Activity" },
          ]}
        />
        <CollapseToggle open={open} direction="down" onToggle={onToggle} label={tab === "route" ? "itinerary" : "activity"} />
      </div>
      <div className="sheet-body">{children}</div>
    </section>
  );
}
