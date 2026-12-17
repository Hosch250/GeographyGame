import { ActivityPanel } from "../activity/ActivityPanel";
import type { FeedTab, LayoutPrefs } from "../hooks/useLayoutPrefs";
import { HandHint } from "../pieces/HandHint";
import { SegmentedControl } from "../primitives/SegmentedControl";

type Props = {
  prefs: LayoutPrefs;
  setPref<K extends keyof LayoutPrefs>(name: K, value: LayoutPrefs[K]): void;
};

/**
 * Half desktop's feed panel, with two tabs. Hand: the desktop tile details (what you hold, or the discard you
 * hover, and which of your stops it borders); it is short, so it is always shown in full. Activity: the
 * collapsible feed.
 */
export function HalfFeed({ prefs, setPref }: Props) {
  const tabs = (
    <SegmentedControl<FeedTab>
      value={prefs.feedTab}
      onChange={(tab) => setPref("feedTab", tab)}
      options={[
        { value: "hand", label: "Hand" },
        { value: "activity", label: "Activity" },
      ]}
    />
  );

  if (prefs.feedTab === "activity") {
    return <ActivityPanel open={prefs.feedOpen} onToggle={() => setPref("feedOpen", !prefs.feedOpen)} title={tabs} />;
  }

  return (
    <div className="fpanel open hand-tab">
      <div className="fp-head">{tabs}</div>
      <HandHint variant="full" />
    </div>
  );
}
