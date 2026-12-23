import { useRef, type KeyboardEvent, type ReactNode } from "react";
import "./tabs.css";

export type AccountTab = "passport" | "friends";

const TABS: { id: AccountTab; label: string }[] = [
  { id: "passport", label: "Passport" },
  { id: "friends", label: "Friends" },
];

/**
 * The account page's tabs, as the ARIA tabs pattern has them: arrow keys, Home and End move between the tabs and
 * open the one they land on; Tab moves on into the open panel. `requests` badges the Friends tab.
 */
export function AccountTabs({ tab, onTab, requests, children }: { tab: AccountTab; onTab(tab: AccountTab): void; requests: number; children: ReactNode }) {
  const refs = useRef<Record<AccountTab, HTMLButtonElement | null>>({ passport: null, friends: null });

  const onKeyDown = (e: KeyboardEvent) => {
    const at = TABS.findIndex((t) => t.id === tab);
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: TABS.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = TABS[(to + TABS.length) % TABS.length].id;
    onTab(next);
    refs.current[next]?.focus();
  };

  return (
    <>
      <div className="acct-tabs" role="tablist" aria-label="Your account" onKeyDown={onKeyDown}>
        {TABS.map((t) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[t.id] = el;
            }}
            id={`acct-tab-${t.id}`}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            aria-controls={`acct-panel-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => onTab(t.id)}
          >
            {t.label}
            {t.id === "friends" && requests > 0 && (
              <span className="acct-tab-badge">
                {requests}
                <span className="visually-hidden"> {requests === 1 ? "request" : "requests"}</span>
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="acct-panel" id={`acct-panel-${tab}`} role="tabpanel" aria-labelledby={`acct-tab-${tab}`}>
        {children}
      </div>
    </>
  );
}
