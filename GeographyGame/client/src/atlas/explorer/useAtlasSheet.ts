import { useState } from "react";
import { useSheetDrag } from "../../ui/useSheetDrag";

export type SheetStop = "closed" | "half" | "full";

/**
 * The guidebook panel's state: closed, or open (half or full height as a phone's bottom sheet), with the drag handle
 * that moves the sheet between those stops.
 */
export function useAtlasSheet() {
  const [closed, setClosed] = useState(false);
  const [full, setFull] = useState(false);
  const stop: SheetStop = closed ? "closed" : full ? "full" : "half";
  const setStop = (s: SheetStop) => {
    setClosed(s === "closed");
    setFull(s === "full");
  };
  const drag = useSheetDrag({
    stops: ["closed", "half", "full"] as const,
    stop,
    onStop: setStop,
    onTap: () => setStop(stop === "half" ? "full" : "half"),
    label: stop === "full" ? "Shrink the panel" : "Expand the panel",
  });
  return { closed, full, stop, setStop, open: () => setClosed(false), ...drag };
}
