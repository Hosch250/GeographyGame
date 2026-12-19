import type { Atlas, Deck } from "../data";
import type { Target } from "../target";
import { KIND_ORDER, LINK_ICON, LINK_KIND_NAME, type LinkKind } from "../themes";
import { deckInfo, isLink } from "./shared";

function KindIcon({ kind }: { kind: LinkKind }) {
  return (
    <svg width="18" height="16" viewBox="-7 -7 14 14" aria-hidden="true">
      <g fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: LINK_ICON[kind] }} />
    </svg>
  );
}

type Props = {
  atlas: Atlas;
  deck: Deck | null;
  hover: Target | null;
  sel: Target | null;
  onHover(t: Target | null): void;
  onSelect(t: Target): void;
};

/** The Transport tab: every link in the deck shown (or every deck), by kind; those touching the focus light up. */
export function TransportList({ atlas, deck, hover, sel, onHover, onSelect }: Props) {
  const ds = deck ? [deck] : atlas.decks;
  const focusOn = new Set<string>();
  const f = hover ?? sel;
  if (f?.t === "link") focusOn.add(f.d + f.c);
  if (f?.t === "place") for (const x of atlas.places[f.c]?.decks ?? []) for (const c of x.d.adj[f.c]) if (isLink(c)) focusOn.add(x.d.id + c);
  return (
    <>
      <div className="tl-head">
        {deckInfo(atlas, deck)}
        <br />
        Hover a link to see where it runs and what it joins.
      </div>
      <div className="tl-rows" onMouseLeave={() => onHover(null)}>
        {ds.map((d) => (
          <div key={d.id}>
            {!deck && <div className="tgroup">{d.name}</div>}
            {Object.entries(d.tgeo)
              .sort((a, b) => KIND_ORDER.indexOf(a[1].kind) - KIND_ORDER.indexOf(b[1].kind) || d.tile[a[0]].n.localeCompare(d.tile[b[0]].n))
              .map(([c, g]) => {
                const n = [...d.adj[c]].filter((x) => !isLink(x)).length;
                const k = d.id + c;
                const isSel = sel?.t === "link" && sel.d === d.id && sel.c === c;
                const cls = ["trow", focusOn.has(k) && "on", isSel && "sel", f && !focusOn.has(k) && "dim"].filter(Boolean).join(" ");
                return (
                  <button
                    key={c}
                    type="button"
                    className={cls}
                    title={`${LINK_KIND_NAME[g.kind]} · joins ${n} places`}
                    onMouseEnter={() => onHover({ t: "link", d: d.id, c })}
                    onFocus={() => onHover({ t: "link", d: d.id, c })}
                    onClick={() => onSelect({ t: "link", d: d.id, c })}
                  >
                    <KindIcon kind={g.kind} />
                    {d.tile[c].n}
                    <small>{n}</small>
                  </button>
                );
              })}
          </div>
        ))}
      </div>
    </>
  );
}
