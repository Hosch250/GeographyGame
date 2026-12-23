import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useSearchParams } from "react-router-dom";
import { usePlaceParam } from "../../details";
import { isFlatMode, isMonthlyMode } from "../climate";
import type { Atlas, Deck } from "../data";
import { MapView, type FillMode, type MapHandle, type RoutePath } from "../MapView";
import type { Target } from "../target";
import { AtlasIntro } from "./AtlasIntro";
import { AtlasPanel } from "./AtlasPanel";
import { AtlasPlacePanel } from "./AtlasPlacePanel";
import { AtlasTopBar } from "./AtlasTopBar";
import { HoverTip } from "./HoverTip";
import { LayersMenu } from "./LayersMenu";
import { Legend } from "./Legend";
import { RouteFinder } from "./RouteFinder";
import { isLink, type Tab } from "./shared";
import { TransportList } from "./TransportList";
import { draggedHeight } from "../../ui/useSheetDrag";
import { useAtlasLayout } from "./useAtlasLayout";
import { useAtlasNav } from "./useAtlasNav";
import { useAtlasSheet } from "./useAtlasSheet";
import { useHoverTip } from "./useHoverTip";
import { useMonthPlayer } from "./useMonthPlayer";
import { useRouteEnds } from "./useRouteEnds";
import { ZoomControls } from "./ZoomControls";

/** The picked place or link, from ?place= ("$DR" for a transport link of the deck shown). */
function selection(atlas: Atlas, deck: Deck | null, place: string | null): Target | null {
  if (!place) return null;
  if (isLink(place)) return deck?.tile[place] ? { t: "link", d: deck.id, c: place } : null;
  return atlas.places[place] ? { t: "place", c: place } : null;
}

/**
 * The map with its top bar, legend and zoom, and the panel beside it (a bottom sheet on a phone) with the Place,
 * Transport and Route tabs. The deck and the picked place live in the address.
 */
export function AtlasExplorer({ atlas }: { atlas: Atlas }) {
  const [params, setParams] = useSearchParams();
  const [place, setPlace] = usePlaceParam();
  const deck = atlas.deckById[params.get("deck") ?? ""] ?? null;
  const sel = selection(atlas, deck, place);

  const [tab, setTab] = useState<Tab>(() => (params.get("tab") === "route" ? "route" : params.get("tab") === "transport" ? "transport" : "place"));
  const [mode, setMode] = useState<FillMode>("land");
  const { month, setMonth, playing, setPlaying } = useMonthPlayer(isMonthlyMode(mode));
  const [showKey, setShowKey] = useState(false);
  const [layersOpen, setLayersOpen] = useState(false);
  const [themeHi, setThemeHi] = useState<string | null>(null);
  const [route, setRoute] = useState<RoutePath | { err: string } | null>(null);
  const ends = useRouteEnds(atlas, deck);

  const mapRef = useRef<MapHandle>(null);
  const panel = useAtlasSheet();
  const { root: rootRef, mobile, heights, insets } = useAtlasLayout(panel.closed);
  const { hover, setHover, tipRef, onHover, onLeave } = useHoverTip(rootRef);
  const nav = useAtlasNav({ atlas, deck, sel, setPlace, setParams, mapRef, ends, setTab, openPanel: panel.open, setRoute });
  const routePath = route && "path" in route ? route : null;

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

  // the colour modes mean nothing without their key, so it shows whatever the toggle says
  const cls = ["atlas", mobile && "mobile", panel.closed && "pclosed", mobile && panel.full && !panel.closed && "pfull", panel.dragging && "dragging", (showKey || isFlatMode(mode)) && "key"].filter(Boolean).join(" ");
  const sheet = heights[panel.stop];
  const style = { "--sheet": panel.dragging ? draggedHeight(`${sheet}px`, panel.offset) : `${sheet}px`, "--pr": `${!mobile && !panel.closed ? 360 : 0}px`, "--pb": `${mobile ? Math.min(sheet, heights.half) : 0}px` } as CSSProperties;
  const layers = (
    <LayersMenu
      open={layersOpen}
      onOpen={setLayersOpen}
      mode={mode}
      onMode={(m) => {
        setMode(m);
        setThemeHi(null);
        setPlaying(false);
      }}
      showKey={showKey}
      onShowKey={setShowKey}
    />
  );

  return (
    <main className="atlas-page">
      <div className={cls} ref={rootRef} style={style}>
        {/* the panel covers part of the map: a clicked place is brought into the free part */}
        <MapView ref={mapRef} atlas={atlas} deck={deck} mode={mode} hover={hover} selected={tab === "route" ? null : sel} route={tab === "route" ? routePath : null}
          themeHi={themeHi} month={month} insets={insets} onHover={onHover} onLeave={onLeave} onSelect={(t) => nav.select(t, "center")} />
        <AtlasTopBar atlas={atlas} deckId={deck?.id ?? null} onDeck={nav.setDeck} names={nav.names} byName={nav.byName} onFind={(code) => nav.select({ t: "place", c: code })} layers={layers} />
        <button type="button" className="glass pshow" onClick={panel.open}>
          ‹ Guidebook
        </button>
        <Legend atlas={atlas} deck={deck} mode={mode} hoverCode={hover?.t === "place" ? hover.c : null} onThemeHi={setThemeHi}
          month={month} playing={playing} onMonth={setMonth} onPlaying={setPlaying} />
        <ZoomControls map={mapRef} />
        <div className="glass tip" ref={tipRef}>
          <HoverTip atlas={atlas} target={hover} deckId={deck?.id ?? null} mode={mode} month={month} />
        </div>
        <AtlasPanel
          tab={tab}
          onTab={(t) => {
            setTab(t);
            panel.open();
          }}
          closed={panel.closed}
          onToggle={() => panel.setStop(panel.closed ? "half" : "closed")}
          mobile={mobile}
          handle={panel.handle}
          details={tab === "place" && !!sel}
        >
          {tab === "transport" ? (
            <TransportList atlas={atlas} deck={deck} hover={hover} sel={sel} onHover={setHover} onSelect={nav.select} />
          ) : tab === "route" ? (
            <RouteFinder atlas={atlas} from={ends.from} to={ends.to} onFrom={ends.setFrom} onTo={ends.setTo} onFind={nav.runRoute} route={route} onSelect={nav.select} />
          ) : sel ? (
            <AtlasPlacePanel atlas={atlas} sel={sel} deckId={deck?.id ?? null} routeIsos={routePath?.path} onSelect={nav.select} onDeck={nav.setDeck} />
          ) : (
            <AtlasIntro atlas={atlas} deck={deck} onSelect={nav.select} />
          )}
        </AtlasPanel>
      </div>
    </main>
  );
}
