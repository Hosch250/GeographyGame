import type { ComponentProps } from "react";
import type { LayoutPrefs } from "../hooks/useLayoutPrefs";
import { SegmentedControl } from "../primitives/SegmentedControl";
import { RouteColumn } from "./RouteColumn";
import { RouteDock } from "./RouteDock";

type SetPref = <K extends keyof LayoutPrefs>(name: K, value: LayoutPrefs[K]) => void;

type Props = {
  prefs: LayoutPrefs;
  setPref: SetPref;
  dock: Omit<ComponentProps<typeof RouteDock>, "open" | "onToggle">;
  column?: Omit<ComponentProps<typeof RouteColumn>, "open" | "onToggle">;
  /** Grid slot class for each placement; the shells position them differently. */
  dockSlot: string;
  columnSlot: string;
};

/** Picks the bottom dock or the left column from the Bottom/Left setting. */
export function RoutePlacement({ prefs, setPref, dock, column, dockSlot, columnSlot }: Props) {
  return prefs.routePos === "bottom" ? (
    <div className={dockSlot}>
      <RouteDock {...dock} open={prefs.dockOpen} onToggle={() => setPref("dockOpen", !prefs.dockOpen)} />
    </div>
  ) : (
    <div className={`stack ${columnSlot}`}>
      <RouteColumn {...column} open={prefs.colOpen} onToggle={() => setPref("colOpen", !prefs.colOpen)} />
    </div>
  );
}

/** The Bottom/Left switch for where the route sits. */
export function RoutePosControl({ prefs, setPref }: Pick<Props, "prefs" | "setPref">) {
  return (
    <SegmentedControl
      title="Where your route tiles sit"
      value={prefs.routePos}
      onChange={(value) => setPref("routePos", value)}
      options={[
        { value: "bottom", label: "Bottom", icon: <i className="rp-icon bottom" /> },
        { value: "left", label: "Left", icon: <i className="rp-icon left" /> },
      ]}
    />
  );
}
