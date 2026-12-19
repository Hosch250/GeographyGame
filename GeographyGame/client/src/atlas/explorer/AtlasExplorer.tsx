import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { usePlaceParam } from "../../details";
import { isFlatMode } from "../climate";
import { findRoute, type Atlas } from "../data";
import { MapView, type FillMode, type MapHandle, type RoutePath } from "../MapView";
import { sameTarget, type Target } from "../target";
import { AtlasIntro } from "./AtlasIntro";
import { AtlasPlacePanel } from "./AtlasPlacePanel";
import { AtlasTopBar } from "./AtlasTopBar";
import { HoverTip } from "./HoverTip";
import { LayersMenu } from "./LayersMenu";
import { Legend } from "./Legend";
import { RouteFinder } from "./RouteFinder";
import { isLink, type Tab } from "./shared";
import { TransportList } from "./TransportList";
import { draggedHeight, useSheetDrag } from "../../ui/useSheetDrag";
import { useAtlasLayout } from "./useAtlasLayout";
import { useMonthPlayer } from "./useMonthPlayer";
import { useRouteEnds } from "./useRouteEnds";
import { ZoomControls } from "./ZoomControls";
import { Caret } from "../../ui/Caret";

const TAB_NAMES: Record<Tab, string> = { place: "Place", transport: "Transport", route: "Route" };

/**
 * The map with its top bar, legend and zoom, and the panel beside it (a bottom sheet on a phone) with the Place,
 * Transport and Route tabs. The deck and the picked place live in the address.
 */
export function AtlasExplorer({ atlas }: { atlas: Atlas }) {
  const [params, setParams] = useSearchParams();
  const [place, setPlace] = usePlaceParam();
  const deck = atlas.deckById[params.get("deck") ?? ""] ?? null;
  const deckId = deck?.id ?? null;

  // the selection lives in ?place= ("$DR" for a transport link of the deck shown)
  const sel: Target | null = !place ? null : isLink(place) ? (deck?.tile[place] ? { t: "link", d: deck.id, c: place } : null) : atlas.places[place] ? { t: "place", c: place } : null;

  const [tab, setTab] = useState<Tab>(() => (params.get("tab") === "route" ? "route" : params.get("tab") === "transport" ? "transport" : "place"));
  const [mode, setMode] = useState<FillMode>("land");
  const { month, setMonth, playing, setPlaying } = useMonthPlayer(mode === "temp" || mode === "holiday");
  const [net, setNet] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [layersOpen, setLayersOpen] = useState(false);
  const [pclosed, setPclosed] = useState(false);
  const [pfull, setPfull] = useState(false);
  const [themeHi, setThemeHi] = useState<string | null>(null);
  const [hover, setHover] = useState<Target | null>(null);
  const [route, setRoute] = useState<RoutePath | { err: string } | null>(null);
  const ends = useRouteEnds(atlas, deck);

  const tipRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapHandle>(null);
  const { root: rootRef, mobile, heights, insets } = useAtlasLayout(pclosed);
  const sheetStop = pclosed ? "closed" : pfull ? "full" : "half";
  const setSheetStop = (s: typeof sheetStop) => {
    setPclosed(s === "closed");
    setPfull(s === "full");
  };
  const { offset, dragging, handle } = useSheetDrag({
    stops: ["closed", "half", "full"] as const,
    stop: sheetStop,
    onStop: setSheetStop,
    onTap: () => setSheetStop(sheetStop === "half" ? "full" : "half"),
    label: sheetStop === "full" ? "Shrink the panel" : "Expand the panel",
  });
  const sheet = heights[sheetStop];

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
  const flyNext = useRef<boolean | "center">(true); // a place opened from the url flies there once the map is up
  const select = (t: Target | null, fly: boolean | "center" = true) => {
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
    const how = flyNext.current;
    flyNext.current = false;
    if (how === "center") mapRef.current?.center(sel);
    else if (sel.t === "place") mapRef.current?.showPlace(sel.c);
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

  const runRoute = (a = ends.from, b = ends.to) => {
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
  }, [rootRef]);
  const onLeave = useCallback(() => {
    setHover(null);
    if (tipRef.current) tipRef.current.style.display = "none";
  }, []);
  // the panel covers part of the map: bring a clicked place into the free part
  const onSelect = (t: Target | null) => select(t, "center");

  /* ----- panel ----- */
  let body: ReactNode;
  if (tab === "transport") {
    body = <TransportList atlas={atlas} deck={deck} hover={hover} sel={sel} onHover={setHover} onSelect={select} />;
  } else if (tab === "route") {
    body = (
      <RouteFinder atlas={atlas} from={ends.from} to={ends.to} onFrom={ends.setFrom} onTo={ends.setTo} onFind={runRoute} route={route} onSelect={select} />
    );
  } else if (sel) {
    body = <AtlasPlacePanel atlas={atlas} sel={sel} deckId={deckId} routeIsos={routePath?.path} onSelect={select} onDeck={setDeck} />;
  } else {
    body = <AtlasIntro atlas={atlas} deck={deck} onSelect={select} />;
  }

  // the colour modes mean nothing without their key, so it shows whatever the toggle says
  const cls = ["atlas", mobile && "mobile", pclosed && "pclosed", mobile && pfull && !pclosed && "pfull", dragging && "dragging", (showKey || isFlatMode(mode)) && "key"].filter(Boolean).join(" ");
  const style = { "--sheet": dragging ? draggedHeight(`${sheet}px`, offset) : `${sheet}px`, "--pr": `${!mobile && !pclosed ? 360 : 0}px`, "--pb": `${mobile ? Math.min(sheet, heights.half) : 0}px` } as CSSProperties;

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

        <AtlasTopBar
          atlas={atlas}
          deckId={deckId}
          onDeck={setDeck}
          names={names}
          byName={byName}
          onFind={(code) => select({ t: "place", c: code })}
          layers={
            <LayersMenu
              open={layersOpen}
              onOpen={setLayersOpen}
              mode={mode}
              onMode={(m) => {
                setMode(m);
                setThemeHi(null);
                setPlaying(false);
              }}
              hasDeck={!!deck}
              net={net}
              onNet={setNet}
              showKey={showKey}
              onShowKey={setShowKey}
            />
          }
        />

        <button type="button" className="glass pshow" onClick={() => setPclosed(false)}>
          ‹ Guidebook
        </button>
        <Legend
          atlas={atlas}
          deck={deck}
          mode={mode}
          hoverCode={hover?.t === "place" ? hover.c : null}
          onThemeHi={setThemeHi}
          month={month}
          playing={playing}
          onMonth={setMonth}
          onPlaying={setPlaying}
        />
        <ZoomControls map={mapRef} />
        <div className="glass tip" ref={tipRef}>
          <HoverTip atlas={atlas} target={hover} deckId={deckId} mode={mode} month={month} />
        </div>

        <aside className="glass panel">
          {mobile && <div className="grab" {...handle} />}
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
                {TAB_NAMES[t]}
              </button>
            ))}
            <button type="button" className="pcollapse" aria-label={pclosed ? "Show panel" : "Hide panel"} title={pclosed ? "Show panel" : "Hide panel"} onClick={() => setSheetStop(pclosed ? "half" : "closed")}>
              <Caret dir={mobile ? (pclosed ? "up" : "down") : "right"} />
            </button>
          </div>
          <div className={`pbody${tab === "place" && sel ? " details" : ""}`}>{body}</div>
        </aside>
      </div>
    </div>
  );
}
