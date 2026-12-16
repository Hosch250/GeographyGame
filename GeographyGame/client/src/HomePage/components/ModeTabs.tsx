import { useRef, type KeyboardEvent } from "react";

export type LobbyMode = "chain" | "trip";

const MODES: { id: LobbyMode; label: string }[] = [
  { id: "chain", label: "Border chain" },
  { id: "trip", label: "Plan a trip" },
];

/** Switches the lobby between the region decks and the destination decks. Arrow keys move between tabs. */
export default function ModeTabs({ mode, onChange }: { mode: LobbyMode; onChange(mode: LobbyMode): void }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : MODES.length - 1)) % MODES.length;
    onChange(MODES[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div className="mode-tabs" role="tablist" aria-label="How to play">
      {MODES.map((m, i) => {
        const selected = m.id === mode;
        return (
          <button
            key={m.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            id={`mode-tab-${m.id}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={`mode-panel-${m.id}`}
            tabIndex={selected ? 0 : -1}
            className={selected ? "active" : undefined}
            onClick={() => onChange(m.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {m.label}
          </button>
        );
      })}
    </div>
  );
}
