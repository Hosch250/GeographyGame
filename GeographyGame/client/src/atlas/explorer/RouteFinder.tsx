import type { Atlas } from "../data";
import type { RoutePath } from "../MapView";
import type { Target } from "../target";
import { LINK_KIND_NAME, linkKind } from "../themes";
import { isLink } from "./shared";

type Props = {
  atlas: Atlas;
  from: string;
  to: string;
  onFrom(name: string): void;
  onTo(name: string): void;
  /** Finds the route between the two names, or the given ones. */
  onFind(from?: string, to?: string): void;
  route: RoutePath | { err: string } | null;
  onSelect(t: Target): void;
};

/** The Route tab: two places, and the fewest tiles that would join them, step by step. */
export function RouteFinder({ atlas, from, to, onFrom, onTo, onFind, route, onSelect }: Props) {
  const path = route && "path" in route ? route : null;
  const rd = path ? atlas.deckById[path.deck] : null;
  return (
    <div className="rf">
      <div className="a-meta" style={{ fontSize: 13, lineHeight: 1.5 }}>
        Pick two places to see the fewest tiles that would join them. No tiles needed: it's a way to learn the deck before you play.
      </div>
      <label htmlFor="rf-a">From</label>
      <input id="rf-a" list="atlas-names" value={from} onChange={(e) => onFrom(e.target.value)} onKeyDown={(e) => e.key === "Enter" && onFind()} />
      <label htmlFor="rf-b">To</label>
      <input id="rf-b" list="atlas-names" value={to} onChange={(e) => onTo(e.target.value)} onKeyDown={(e) => e.key === "Enter" && onFind()} />
      <div className="row">
        <button type="button" className="a-btn" onClick={() => onFind()}>
          Find route
        </button>
        <button
          type="button"
          className="a-btn ghost"
          onClick={() => {
            onFrom(to);
            onTo(from);
            onFind(to, from);
          }}
        >
          ⇅ Swap
        </button>
      </div>
      {route && "err" in route && <div className="rfmsg">{route.err}</div>}
      {path && rd && (
        <>
          <div className="rfmsg">
            Shortest chain in the <b>{rd.name}</b> deck: <b>{path.path.length} tiles</b> ({path.path.filter((c) => !isLink(c)).length} places,{" "}
            {path.path.filter(isLink).length} transport). Transport tiles can sit in the middle of a route but never at either end.
          </div>
          <ol className="steps">
            {path.path.map((c) => (
              <li key={c} className={isLink(c) ? "l" : ""}>
                <button type="button" onClick={() => (isLink(c) ? onSelect({ t: "link", d: rd.id, c }) : onSelect({ t: "place", c }))}>
                  {isLink(c) ? rd.tile[c].n : atlas.places[c].name}
                  <small>{isLink(c) ? LINK_KIND_NAME[linkKind(rd.tile[c].n)] : rd.tile[c].k > 1 ? `${rd.tile[c].k} copies` : "1 copy"}</small>
                </button>
              </li>
            ))}
          </ol>
        </>
      )}
    </div>
  );
}
