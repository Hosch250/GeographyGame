import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { PlaceDetails, usePlaceParam } from "../details";
import { findRoute, useAtlas, type Atlas, type Deck } from "./data";
import { barPos, gradient, HOLIDAY_OFF, HOLIDAY_ON, holidayDate, holidaysIn, isFlatMode, KNOWN_KEYS, KNOWN_KINDS, MONTHS, MONTHS_SHORT, RAIN_STOPS, TEMP_STOPS, yearRain, ZONE_KEYS, ZONES } from "./climate";
import { MapView, type FillMode, type MapHandle, type RoutePath } from "./MapView";
import { sameTarget, type Target } from "./target";
import { LinkPostcard, Postcard } from "./Postcard";
import { KIND_ORDER, LINK_ICON, LINK_KIND_NAME, linkKind, patternMarkup, THEME_KEYS, themeOf, type LinkKind } from "./themes";
import "./atlas.css";

type Tab = "place" | "transport" | "route";
const isLink = (c: string) => c.startsWith("$");
const MOBILE_W = 700;

const FILL_MODES: { k: FillMode; label: string; title: string }[] = [
  { k: "land", label: "Landscape", title: "Fill by landscape theme" },
  { k: "region", label: "Tile colours", title: "Fill by deck subregion, as on the tiles" },
  { k: "temp", label: "Temperature", title: "Average temperature in a month you pick" },
  { k: "rain", label: "Rainfall", title: "Rain in an average year" },
  { k: "zone", label: "Climate zones", title: "Climate zone from the monthly temperature and rain" },
  { k: "holiday", label: "Holidays", title: "National holidays in a month you pick" },
  { k: "known", label: "Known for", title: "The food, music, sport or tradition each place is best known for" },
];
const fmtC = (c: number) => `${c.toFixed(1).replace(/\.0$/, "").replace("-", "−")} °C`;
const fmtMm = (mm: number) => `${Math.round(mm).toLocaleString("en-US")} mm`;
const argMax = (xs: number[]) => xs.indexOf(Math.max(...xs));
const argMin = (xs: number[]) => xs.indexOf(Math.min(...xs));

function KindIcon({ kind }: { kind: LinkKind }) {
  return (
    <svg width="18" height="16" viewBox="-7 -7 14 14" aria-hidden="true">
      <g fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: LINK_ICON[kind] }} />
    </svg>
  );
}

function Swatch({ theme }: { theme: string }) {
  const t = themeOf(theme);
  const html = patternMarkup(`sw-${theme}`, [theme], t.base, () => t.ink).replace("<pattern ", '<pattern patternTransform="scale(.6875)" ');
  return (
    <svg viewBox="0 0 22 14" width="22" height="14" aria-hidden="true">
      <defs dangerouslySetInnerHTML={{ __html: html }} />
      <rect width="22" height="14" fill={`url(#sw-${theme})`} />
    </svg>
  );
}

function deckInfo(atlas: Atlas, deck: Deck | null): ReactNode {
  if (deck) {
    const places = deck.tiles.filter((t) => !isLink(t.c)).length;
    const copies = deck.tiles.reduce((s, t) => s + t.k, 0);
    return (
      <>
        <b>{deck.name} deck</b> · {places} places · {deck.tiles.length - places} transport links · {copies} tiles · {deck.edges.length} connections
      </>
    );
  }
  const n = Object.values(atlas.places).filter((p) => p.decks.length).length;
  return (
    <>
      <b>All decks</b> · {n} places in {atlas.decks.length} decks. Grey land isn't in any deck.
    </>
  );
}

/** /atlas?deck=Europe&place=SVK: the explorable map of every deck. No account or game needed. */
export default function AtlasPage() {
  const { atlas, error } = useAtlas();
  if (!atlas) {
    return (
      <div className="atlas-page">
        <div className="atlas loading">
          <div className="atlas-msg">{error ? `Couldn't load the map: ${error}` : "Loading the map…"}</div>
        </div>
      </div>
    );
  }
  return <AtlasExplorer atlas={atlas} />;
}

function AtlasExplorer({ atlas }: { atlas: Atlas }) {
  const [params, setParams] = useSearchParams();
  const [place, setPlace] = usePlaceParam();
  const deck = atlas.deckById[params.get("deck") ?? ""] ?? null;
  const deckId = deck?.id ?? null;

  // the selection lives in ?place= ("$DR" for a transport link of the deck shown)
  const sel: Target | null = !place ? null : isLink(place) ? (deck?.tile[place] ? { t: "link", d: deck.id, c: place } : null) : atlas.places[place] ? { t: "place", c: place } : null;

  const [tab, setTab] = useState<Tab>(() => (params.get("tab") === "route" ? "route" : params.get("tab") === "transport" ? "transport" : "place"));
  const [mode, setMode] = useState<FillMode>("land");
  const [month, setMonth] = useState(() => new Date().getMonth());
  const [playing, setPlaying] = useState(false);
  const monthly = mode === "temp" || mode === "holiday";
  useEffect(() => {
    if (!playing || !monthly) return;
    const id = window.setInterval(() => setMonth((m) => (m + 1) % 12), 1100);
    return () => window.clearInterval(id);
  }, [playing, monthly]);
  const [net, setNet] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [layersOpen, setLayersOpen] = useState(false);
  const [pclosed, setPclosed] = useState(false);
  const [themeHi, setThemeHi] = useState<string | null>(null);
  const [hover, setHover] = useState<Target | null>(null);
  const [route, setRoute] = useState<RoutePath | { err: string } | null>(null);
  const [rfA, setRfA] = useState("");
  const [rfB, setRfB] = useState("");
  const [query, setQuery] = useState("");
  const [mobile, setMobile] = useState(() => window.innerWidth <= MOBILE_W);
  const [vh, setVh] = useState(() => window.innerHeight);

  const rootRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapHandle>(null);
  const layout = useRef({ mobile: window.innerWidth <= MOBILE_W, pclosed: false, vh: window.innerHeight });
  useLayoutEffect(() => {
    layout.current = { mobile, pclosed, vh };
  });

  useLayoutEffect(() => {
    const el = rootRef.current!;
    const ro = new ResizeObserver(() => {
      setMobile(el.clientWidth <= MOBILE_W);
      setVh(el.clientHeight);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const sheet = pclosed ? 58 : Math.round(vh * 0.52);
  // measured on the spot: the map fits its first view before the layout state above has caught up
  const insets = useCallback(() => {
    const el = rootRef.current;
    const L = layout.current;
    const m = el ? el.clientWidth <= MOBILE_W : L.mobile;
    const h = el ? el.clientHeight : L.vh;
    const sh = L.pclosed ? 58 : Math.round(h * 0.52);
    return { t: m ? 56 : 60, r: !m && !L.pclosed ? 360 : 0, b: m ? sh : 0, l: 0 };
  }, []);

  /* ----- url ----- */
  const setUrl = useCallback(
    (next: { deck?: string | null; place?: string | null }) =>
      setParams(
        (cur) => {
          const u = new URLSearchParams(cur);
          for (const [k, v] of Object.entries(next)) {
            if (v === undefined) continue;
            if (v) u.set(k, v);
            else u.delete(k);
          }
          u.delete("tab");
          return u;
        },
        { replace: true },
      ),
    [setParams],
  );

  const routePath = route && "path" in route ? route : null;
  const names = useMemo(
    () => Object.values(atlas.places).filter((p) => p.decks.length).sort((a, b) => a.name.localeCompare(b.name)),
    [atlas],
  );
  const byName = (n: string) => {
    const s = n.trim().toLowerCase();
    return names.find((p) => p.name.toLowerCase() === s) ?? null;
  };

  /* ----- selecting ----- */
  const flyNext = useRef(true); // a place opened from the url flies there once the map is up
  const select = (t: Target | null, fly = true) => {
    setTab("place");
    if (t) setPclosed(false);
    flyNext.current = fly;
    if (!t) return setPlace(null);
    if (t.t === "link") return setUrl({ deck: t.d, place: t.c });
    const p = atlas.places[t.c];
    // a place outside the deck shown: follow it to its deck
    if (deckId && !p.decks.some((x) => x.d.id === deckId) && p.decks.length) setUrl({ deck: p.decks[0].d.id, place: t.c });
    else setPlace(t.c);
  };
  // a deck picked at the top is fitted to the view; a found route is shown once its deck lands
  const shownDeck = useRef(deckId);
  const homeNext = useRef(false);
  const routeFly = useRef<RoutePath | null>(null);
  useEffect(() => {
    if (shownDeck.current === deckId) return;
    shownDeck.current = deckId;
    if (routeFly.current) {
      mapRef.current?.showRoute(routeFly.current);
      routeFly.current = null;
    } else if (homeNext.current) mapRef.current?.home();
    homeNext.current = false;
  }, [deckId]);  
  useEffect(() => {
    if (!flyNext.current || !sel) return;
    flyNext.current = false;
    if (sel.t === "place") mapRef.current?.showPlace(sel.c);
    else mapRef.current?.showLink(sel.d, sel.c);
  }, [sel?.t, sel?.c]); // eslint-disable-line react-hooks/exhaustive-deps

  const setDeck = (id: string | null) => {
    setRoute(null);
    let nextPlace: string | null | undefined;
    if (sel?.t === "link" && sel.d !== id) nextPlace = null;
    if (sel?.t === "place" && id && !atlas.places[sel.c].decks.some((x) => x.d.id === id)) nextPlace = null;
    homeNext.current = true;
    setUrl({ deck: id, place: nextPlace });
  };

  const runRoute = (a = rfA, b = rfB) => {
    const A = byName(a), B = byName(b);
    const r = !A || !B ? { err: "Pick both places from the list." } : findRoute(atlas, A.code, B.code, deckId);
    setRoute(r);
    if ("path" in r) {
      if (r.deck !== deckId) {
        // fitted once the deck change lands
        routeFly.current = r;
        setUrl({ deck: r.deck, place: null });
      } else {
        setPlace(null);
        mapRef.current?.showRoute(r);
      }
    }
  };

  // the route finder starts with two places in the deck, far apart
  useEffect(() => {
    if (rfA || rfB) return;
    const ts = (deck ?? atlas.deckById.Europe ?? atlas.decks[0]).tiles.filter((t) => !isLink(t.c));
    const d = deck ?? atlas.deckById.Europe ?? atlas.decks[0];
    let best: [string, string] = [ts[0].c, ts[ts.length - 1].c], bd = -1;
    for (const a of ts) for (const b of ts) {
      const pa = d.pts[a.c], pb = d.pts[b.c];
      if (!pa || !pb) continue;
      const dd = Math.hypot(pa[0] - pb[0], pa[1] - pb[1]);
      if (dd > bd) { bd = dd; best = [a.c, b.c]; }
    }
    setRfA(atlas.places[best[0]].name); // eslint-disable-line react-hooks/set-state-in-effect
    setRfB(atlas.places[best[1]].name);
  }, [deckId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setRoute(null);
      setPlace(null);
      setLayersOpen(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [setPlace]);

  /* ----- hover + tooltip ----- */
  const onHover = useCallback((t: Target | null, e: PointerEvent) => {
    setHover((h) => (sameTarget(h, t) ? h : t));
    const tip = tipRef.current, root = rootRef.current;
    if (!tip || !root) return;
    if (!t) {
      tip.style.display = "none";
      return;
    }
    const r = root.getBoundingClientRect();
    tip.style.display = "block";
    tip.style.left = Math.min(e.clientX - r.left, r.width - 290) + "px";
    tip.style.top = e.clientY - r.top + "px";
  }, []);
  const onLeave = useCallback(() => {
    setHover(null);
    if (tipRef.current) tipRef.current.style.display = "none";
  }, []);
  const onSelect = (t: Target | null) => select(t, false);

  const tipContent = (() => {
    const t = hover;
    if (!t) return null;
    if (t.t === "link") {
      const d = atlas.deckById[t.d], tl = d?.tile[t.c];
      if (!tl) return null;
      const n = [...d.adj[t.c]].filter((x) => !isLink(x)).length;
      return (
        <>
          <b>{tl.n}</b>
          <span>
            Transport · {LINK_KIND_NAME[linkKind(tl.n)]} · {d.name}
            <br />
            Joins {n} places · click for details
          </span>
        </>
      );
    }
    const p = atlas.places[t.c];
    if (!p) return null;
    if (!p.decks.length) return (<><b>{p.name}</b><span>Not in any deck</span></>);
    const ds = p.decks.map((x) => `${x.d.name}${x.copies > 1 ? " ×" + x.copies : ""}`).join(", ");
    const n = new Set(p.decks.filter((x) => !deckId || x.d.id === deckId).flatMap((x) => [...x.d.adj[t.c]])).size;
    const cl = p.climate;
    let line: ReactNode = p.themes.map((x) => themeOf(x).name).join(" · ");
    if (mode === "temp") {
      line = cl ? (
        <>
          {MONTHS[month]}: <b>{fmtC(cl.t[month])}</b> · coldest {MONTHS_SHORT[argMin(cl.t)]} {fmtC(Math.min(...cl.t))}, warmest {MONTHS_SHORT[argMax(cl.t)]} {fmtC(Math.max(...cl.t))}
        </>
      ) : "No climate data";
    } else if (mode === "rain") {
      line = cl ? (
        <>
          <b>{fmtMm(yearRain(cl))}</b> a year · wettest {MONTHS[argMax(cl.r)]} ({fmtMm(Math.max(...cl.r))}), driest {MONTHS[argMin(cl.r)]} ({fmtMm(Math.min(...cl.r))})
        </>
      ) : "No climate data";
    } else if (mode === "zone") {
      line = cl ? (
        <>
          <b>{ZONES[cl.z].name}</b> · {ZONES[cl.z].why.toLowerCase()}
        </>
      ) : "No climate data";
    } else if (mode === "known") {
      line = p.knownFor ? (
        <>
          {KNOWN_KINDS[p.knownFor.k].icon} <b>{p.knownFor.n}</b> · {KNOWN_KINDS[p.knownFor.k].name.toLowerCase()}
        </>
      ) : "Nothing chosen yet";
    } else if (mode === "holiday") {
      const now = holidaysIn(p.holidays, month);
      line = now.length ? (
        now.map((h, i) => (
          <span key={i} style={{ display: "block" }}>
            <b>{h.n}</b>, {holidayDate(h)}
          </span>
        ))
      ) : p.holidays?.length ? (
        <>No national holiday in {MONTHS[month]} · {p.holidays.map((h) => `${h.n}, ${holidayDate(h)}`).join("; ")}</>
      ) : (
        "No single national holiday"
      );
    }
    return (
      <>
        <b>{p.name}</b>
        <span>
          {line}
          <br />
          {ds}
          <br />
          {n} connection{n === 1 ? "" : "s"} · click for details
        </span>
      </>
    );
  })();

  /* ----- panel ----- */
  const chip = (c: string, d: Deck | undefined) => {
    const p = atlas.places[c];
    const x = p?.decks.find((y) => y.d === d) ?? p?.decks[0];
    return (
      <button key={c} type="button" className="a-chip" onClick={() => select({ t: "place", c })}>
        <span className="dot" style={{ background: x ? (x.d.subregions[x.sub]?.color ?? "#8fa3bd") : "#8fa3bd" }} />
        {p?.name ?? c}
      </button>
    );
  };

  let body: ReactNode;
  if (tab === "transport") {
    const ds = deck ? [deck] : atlas.decks;
    const focusOn = new Set<string>();
    const f = hover ?? sel;
    if (f?.t === "link") focusOn.add(f.d + f.c);
    if (f?.t === "place") for (const x of atlas.places[f.c]?.decks ?? []) for (const c of x.d.adj[f.c]) if (isLink(c)) focusOn.add(x.d.id + c);
    body = (
      <>
        <div className="tl-head">
          {deckInfo(atlas, deck)}
          <br />
          Hover a link to see where it runs and what it joins.
        </div>
        <div className="tl-rows" onMouseLeave={() => setHover(null)}>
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
                      onMouseEnter={() => setHover({ t: "link", d: d.id, c })}
                      onFocus={() => setHover({ t: "link", d: d.id, c })}
                      onClick={() => select({ t: "link", d: d.id, c })}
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
  } else if (tab === "route") {
    const r = route;
    const rd = routePath ? atlas.deckById[routePath.deck] : null;
    body = (
      <div className="rf">
        <div className="a-meta" style={{ fontSize: 13, lineHeight: 1.5 }}>
          Pick two places to see the fewest tiles that would join them. No tiles needed: it's a way to learn the deck before you play.
        </div>
        <label htmlFor="rf-a">From</label>
        <input id="rf-a" list="atlas-names" value={rfA} onChange={(e) => setRfA(e.target.value)} onKeyDown={(e) => e.key === "Enter" && runRoute()} />
        <label htmlFor="rf-b">To</label>
        <input id="rf-b" list="atlas-names" value={rfB} onChange={(e) => setRfB(e.target.value)} onKeyDown={(e) => e.key === "Enter" && runRoute()} />
        <div className="row">
          <button type="button" className="a-btn" onClick={() => runRoute()}>
            Find route
          </button>
          <button
            type="button"
            className="a-btn ghost"
            onClick={() => {
              setRfA(rfB);
              setRfB(rfA);
              runRoute(rfB, rfA);
            }}
          >
            ⇅ Swap
          </button>
        </div>
        {r && "err" in r && <div className="rfmsg">{r.err}</div>}
        {routePath && rd && (
          <>
            <div className="rfmsg">
              Shortest chain in the <b>{rd.name}</b> deck: <b>{routePath.path.length} tiles</b> ({routePath.path.filter((c) => !isLink(c)).length} places,{" "}
              {routePath.path.filter(isLink).length} transport). Transport tiles can sit in the middle of a route but never at either end.
            </div>
            <ol className="steps">
              {routePath.path.map((c) => (
                <li key={c} className={isLink(c) ? "l" : ""}>
                  <button type="button" onClick={() => (isLink(c) ? select({ t: "link", d: rd.id, c }) : select({ t: "place", c }))}>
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
  } else if (sel) {
    const p = sel.t === "place" ? atlas.places[sel.c] : null;
    const inDeck = p ? (deckId && p.decks.find((x) => x.d.id === deckId)) || p.decks[0] : null;
    const d = sel.t === "link" ? atlas.deckById[sel.d] : inDeck?.d;
    const header = sel.t === "link" ? <LinkPostcard kind={d!.tgeo[sel.c].kind} /> : <Postcard key={sel.c} themes={p!.themes} />;
    if (!d) {
      body = (
        <div className="a-nodeck">
          {header}
          <div className="empty">
            <h3>{p?.name}</h3>
            Not in any deck, so it has no tile, no connections and no facts yet.
            <button type="button" className="a-btn ghost" style={{ marginTop: 12 }} onClick={() => select(null)}>
              Close
            </button>
          </div>
        </div>
      );
    } else {
      const others = p ? p.decks.filter((x) => x.d !== d) : [];
      body = (
        <PlaceDetails
          key={`${d.id}${sel.c}`}
          deck={d.facts}
          code={sel.c}
          header={header}
          onClose={() => select(null)}
          onSelectPlace={(c) => (isLink(c) ? select({ t: "link", d: d.id, c }) : select({ t: "place", c }))}
          connections={[...(d.adj[sel.c] ?? [])]}
          routeIsos={routePath?.path}
          connectionsNote={
            <>
              {p && (
                <span className="a-meta" style={{ display: "block", marginTop: 6 }}>
                  {inDeck!.copies} {inDeck!.copies === 1 ? "tile" : "tiles"} in the {d.name} deck
                  {others.length > 0 && <> · also in the {others.map((x) => x.d.name).join(" and ")} deck</>}
                </span>
              )}
              {others.map((x) => (
                <button key={x.d.id} type="button" className="a-chip link" style={{ marginTop: 6 }} onClick={() => setDeck(x.d.id)}>
                  Show the {x.d.name} deck
                </button>
              ))}
            </>
          }
        />
      );
    }
  } else {
    const tryCodes = deck ? deck.tiles.filter((t) => !isLink(t.c) && t.k > 1).slice(0, 6).map((t) => t.c) : ["SVK", "NER", "DMA", "JPN", "PER", "FJI"];
    body = (
      <div className="empty">
        <h3>Explore before you play</h3>
        <div className="a-meta" style={{ margin: "-2px 0 8px" }}>
          {deckInfo(atlas, deck)}
        </div>
        <ul>
          <li>Hover a place to see what it connects to.</li>
          <li>Click it for its landscapes, climate and facts.</li>
          <li>Pick a deck at the top to see only that deck's places and transport links.</li>
          <li>The Transport tab lists every sea, river, road, railway, flight and cruise.</li>
        </ul>
        Try one:
        <div className="tryrow">{tryCodes.filter((c) => atlas.places[c]).map((c) => chip(c, deck ?? atlas.places[c].decks[0]?.d))}</div>
      </div>
    );
  }

  /* ----- legend ----- */
  const hoverPlace = hover?.t === "place" ? atlas.places[hover.c] : null;
  const shownPlaces = Object.values(atlas.places).filter((p) => (deck ? p.decks.some((x) => x.d === deck) : p.decks.length));
  const monthBar = monthly && (
    <div className="months">
      <button type="button" className="play" aria-label={playing ? "Pause" : "Play the year"} title={playing ? "Pause" : "Play the year"} onClick={() => setPlaying((x) => !x)}>
        {playing ? "❚❚" : "▶"}
      </button>
      <input type="range" min={0} max={11} step={1} value={month} aria-label="Month" aria-valuetext={MONTHS[month]} onChange={(e) => { setMonth(+e.target.value); setPlaying(false); }} />
      <span className="mname">{MONTHS[month]}</span>
    </div>
  );
  const scaleBar = (stops: typeof TEMP_STOPS, log: boolean, ticks: [number, string][], mark: number | null) => (
    <div className="scale">
      <div className="bar" style={{ background: gradient(stops, log) }}>
        {mark != null && <i style={{ left: `${barPos(stops, mark, log)}%` }} />}
      </div>
      <div className="ticks">
        {ticks.map(([v, l]) => (
          <span key={v} style={{ left: `${barPos(stops, v, log)}%` }}>
            {l}
          </span>
        ))}
      </div>
    </div>
  );
  const holidayCount = shownPlaces.filter((p) => holidaysIn(p.holidays, month).length).length;
  const legend = (
    <div className="glass legend">
      {mode === "temp" ? (
        <>
          <h5>Average temperature · {MONTHS[month]}</h5>
          {scaleBar(TEMP_STOPS, false, [[-30, "−30°"], [-15, "−15°"], [0, "0°"], [10, "10°"], [20, "20°"], [30, "30 °C"]], hoverPlace?.climate ? hoverPlace.climate.t[month] : null)}
          {monthBar}
          <p className="lnote">1991–2020 averages over each country, from weather stations where there are any.</p>
        </>
      ) : mode === "rain" ? (
        <>
          <h5>Rain in an average year</h5>
          {scaleBar(RAIN_STOPS, true, [[50, "50"], [250, "250"], [600, "600"], [1200, "1,200"], [3500, "3,500 mm"]], hoverPlace?.climate ? yearRain(hoverPlace.climate) : null)}
          <p className="lnote">1991–2020 averages. Hover a place for its wettest and driest months.</p>
        </>
      ) : mode === "zone" ? (
        <>
          <h5>Climate zones · hover to find them</h5>
          <div className="items" onMouseLeave={() => setThemeHi(null)}>
            {ZONE_KEYS.map((k) => (
              <span key={k} className="it" title={ZONES[k].why} onMouseEnter={() => setThemeHi(k)}>
                <span className="sw" style={{ background: ZONES[k].color }} />
                {ZONES[k].name}
              </span>
            ))}
          </div>
          <p className="lnote">Worked out from each country's average month by month, after Köppen. Mountain climates don't show at country scale.</p>
        </>
      ) : mode === "known" ? (
        <>
          <h5>Known for · hover to find them</h5>
          <div className="items" onMouseLeave={() => setThemeHi(null)}>
            {KNOWN_KEYS.map((k) => (
              <span key={k} className="it" onMouseEnter={() => setThemeHi(k)}>
                <span className="sw" style={{ background: KNOWN_KINDS[k].color }} />
                {KNOWN_KINDS[k].name} ({shownPlaces.filter((p) => p.knownFor?.k === k).length})
              </span>
            ))}
          </div>
          <p className="lnote">Hover a place for what it's associated with. A draft: many items are shared with neighbours.</p>
        </>
      ) : mode === "holiday" ? (
        <>
          <h5>National holidays · {MONTHS[month]}</h5>
          <div className="items">
            <span className="it"><span className="sw" style={{ background: HOLIDAY_ON }} />A national day this month ({holidayCount})</span>
            <span className="it"><span className="sw" style={{ background: HOLIDAY_OFF }} />Not this month</span>
          </div>
          {monthBar}
        </>
      ) : mode === "land" ? (
        <>
          <h5>Landscapes · hover to find them</h5>
          <div className="items" onMouseLeave={() => setThemeHi(null)}>
            {THEME_KEYS.map((k) => (
              <span key={k} className="it" onMouseEnter={() => setThemeHi(k)}>
                <span className="sw">
                  <Swatch theme={k} />
                </span>
                {themeOf(k).name}
              </span>
            ))}
          </div>
        </>
      ) : (
        <>
          <h5>Tile colours · deck subregions</h5>
          <div className={`items${deck ? "" : " scroll"}`}>
            {(deck ? [deck] : atlas.decks).flatMap((d) =>
              Object.entries(d.subregions).map(([k, s]) => (
                <span key={d.id + k} className="it">
                  <span className="sw" style={{ background: s.color }} />
                  {s.name}
                  {!deck && <span className="a-meta"> · {d.name}</span>}
                </span>
              )),
            )}
          </div>
        </>
      )}
      <div className="keys">
        <span><i />neighbour</span>
        <span><i className="sea" />sea</span>
        <span><i className="rv" />river</span>
        <span><i className="rd" />road</span>
        <span><i className="rl" />rail</span>
        <span><i className="r" />route</span>
      </div>
    </div>
  );

  // the colour modes mean nothing without their key, so it shows whatever the toggle says
  const cls = ["atlas", mobile && "mobile", pclosed && "pclosed", (showKey || isFlatMode(mode)) && "key"].filter(Boolean).join(" ");
  const style = { "--sheet": `${sheet}px`, "--pr": `${!mobile && !pclosed ? 360 : 0}px`, "--pb": `${mobile ? sheet : 0}px` } as React.CSSProperties;
  const short = (n: string) => n.replace("North ", "N. ").replace("South ", "S. ");

  return (
    <div className="atlas-page">
      <div className={cls} ref={rootRef} style={style}>
        <MapView
          ref={mapRef}
          atlas={atlas}
          deck={deck}
          mode={mode}
          hover={hover}
          selected={tab === "route" ? null : sel}
          route={tab === "route" ? routePath : null}
          net={net && !!deck}
          themeHi={themeHi}
          month={month}
          insets={insets}
          onHover={onHover}
          onLeave={onLeave}
          onSelect={onSelect}
        />

        <div className="topbar">
          <div className="glass bar">
            <Link to="/" className="brand" title="Back to the lobby">
              🧭<span> Atlas</span>
            </Link>
            <div className="decks">
              <button type="button" aria-pressed={!deck} onClick={() => setDeck(null)}>
                All
              </button>
              {atlas.decks.map((d) => (
                <button key={d.id} type="button" aria-pressed={deckId === d.id} onClick={() => setDeck(d.id)}>
                  {short(d.name)}
                </button>
              ))}
            </div>
            <select className="deck-sel" aria-label="Deck" value={deckId ?? ""} onChange={(e) => setDeck(e.target.value || null)}>
              <option value="">All decks</option>
              {atlas.decks.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            <span className="sep" />
            <label className="search" title="Find a place">
              🔎
              <input
                list="atlas-names"
                placeholder="Find…"
                autoComplete="off"
                value={query}
                onChange={(e) => {
                  const p = byName(e.target.value);
                  if (p) {
                    select({ t: "place", c: p.code });
                    setQuery("");
                    e.target.blur();
                  } else setQuery(e.target.value);
                }}
              />
            </label>
            <datalist id="atlas-names">
              {names.map((p) => (
                <option key={p.code} value={p.name} />
              ))}
            </datalist>
            <span className="sep" />
            <div className={`layers${layersOpen ? " open" : ""}`}>
              <button type="button" className="iconbtn" aria-haspopup="true" aria-expanded={layersOpen} onClick={() => setLayersOpen((o) => !o)}>
                Layers ▾
              </button>
              {layersOpen && (
                <>
                  <div className="menu-scrim" onPointerDown={() => setLayersOpen(false)} />
                  <div className="glass menu" role="menu">
                    <h6>Fill places by</h6>
                    <div className="seg grid">
                      {FILL_MODES.map((m) => (
                        <button
                          key={m.k}
                          type="button"
                          aria-pressed={mode === m.k}
                          title={m.title}
                          onClick={() => {
                            setMode(m.k);
                            setThemeHi(null);
                            setPlaying(false);
                          }}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                    <button type="button" className="tog" aria-pressed={net && !!deck} disabled={!deck} onClick={() => setNet((n) => !n)}>
                      All links in the deck <i />
                    </button>
                    <button type="button" className="tog" aria-pressed={showKey || isFlatMode(mode)} disabled={isFlatMode(mode)} onClick={() => setShowKey((k) => !k)}>
                      Show key <i />
                    </button>
                    {!deck && <p className="hint">Pick a deck to draw all its links.</p>}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <button type="button" className="glass pshow" onClick={() => setPclosed(false)}>
          ‹ Details
        </button>
        {legend}
        <div className="glass zoom">
          <button type="button" title="Zoom in" onClick={() => mapRef.current?.zoomBy(1.6)}>
            +
          </button>
          <button type="button" title="Zoom out" onClick={() => mapRef.current?.zoomBy(1 / 1.6)}>
            −
          </button>
          <button type="button" title="Fit deck" onClick={() => mapRef.current?.home()}>
            ⌂
          </button>
        </div>
        <div className="glass tip" ref={tipRef}>
          {tipContent}
        </div>

        <aside className="glass panel">
          <div className="grab" onClick={() => setPclosed((c) => !c)} />
          <div className="tabs" role="tablist">
            {(["place", "transport", "route"] as const).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => {
                  setTab(t);
                  setPclosed(false);
                }}
              >
                {t === "place" ? "Place" : t === "transport" ? "Transport" : "Route"}
              </button>
            ))}
            <button type="button" className="pcollapse" aria-label={pclosed ? "Show panel" : "Hide panel"} title={pclosed ? "Show panel" : "Hide panel"} onClick={() => setPclosed((c) => !c)}>
              {mobile ? (pclosed ? "▴" : "▾") : "›"}
            </button>
          </div>
          <div className={`pbody${tab === "place" && sel ? " details" : ""}`}>{body}</div>
        </aside>
      </div>
    </div>
  );
}
