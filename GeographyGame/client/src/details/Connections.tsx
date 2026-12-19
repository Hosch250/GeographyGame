import type { ReactNode } from "react";
import { isTransport } from "../game/geo/geo";

type Props = {
  heading: string;
  connections: string[];
  routeIsos?: string[];
  nameOf: (iso: string) => string;
  onSelectPlace?: (code: string) => void;
  note?: ReactNode;
};

/** The places a tile borders or links, as chips; those on the viewer's route are ticked. */
export function ConnectionsSection({ heading, connections, routeIsos, nameOf, onSelectPlace, note }: Props) {
  const inRoute = new Set(routeIsos ?? []);
  return (
    <section className="pd-sec">
      <h4>
        {heading} <span>{connections.length}</span>
      </h4>
      {connections.length === 0 ? (
        <div className="pd-meta">None.</div>
      ) : (
        <div className="pd-chips">
          {connections.map((iso) => {
            const on = inRoute.has(iso);
            const className = `pd-chip ${on ? "inroute" : ""} ${isTransport(iso) ? "link" : ""}`;
            const label = (
              <>
                {nameOf(iso)}
                {on && " ✓"}
              </>
            );
            return onSelectPlace ? (
              <button
                key={iso}
                type="button"
                className={className}
                title={on ? `${nameOf(iso)} is in your route` : `${nameOf(iso)} in the guidebook`}
                onClick={() => onSelectPlace(iso)}
              >
                {label}
              </button>
            ) : (
              <span key={iso} className={className}>
                {label}
              </span>
            );
          })}
        </div>
      )}
      {note && <p className="pd-meta pd-lines">{note}</p>}
    </section>
  );
}
