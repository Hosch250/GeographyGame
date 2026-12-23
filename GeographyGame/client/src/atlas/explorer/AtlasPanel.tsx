import type { HTMLAttributes, ReactNode } from "react";
import { Caret } from "../../ui/Caret";
import type { Tab } from "./shared";

const TAB_NAMES: Record<Tab, string> = { place: "Place", transport: "Transport", route: "Route" };

interface Props {
  tab: Tab;
  onTab: (t: Tab) => void;
  closed: boolean;
  onToggle: () => void;
  mobile: boolean;
  /** The bottom sheet's drag handle, on a phone. */
  handle: HTMLAttributes<HTMLDivElement>;
  details: boolean;
  children: ReactNode;
}

/** The panel beside the map (a bottom sheet on a phone): the Place, Transport and Route tabs over the tab's body. */
export function AtlasPanel({ tab, onTab, closed, onToggle, mobile, handle, details, children }: Props) {
  const toggle = closed ? "Show panel" : "Hide panel";
  return (
    <aside className="glass panel">
      {mobile && <div className="grab" {...handle} />}
      <div className="tabs">
        <div className="tablist" role="tablist">
          {(["place", "transport", "route"] as const).map((t) => (
            <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => onTab(t)}>
              {TAB_NAMES[t]}
            </button>
          ))}
        </div>
        <button type="button" className="pcollapse" aria-label={toggle} title={toggle} onClick={onToggle}>
          <Caret dir={mobile ? (closed ? "up" : "down") : "right"} />
        </button>
      </div>
      <div className={`pbody${details ? " details" : ""}`}>{children}</div>
    </aside>
  );
}
