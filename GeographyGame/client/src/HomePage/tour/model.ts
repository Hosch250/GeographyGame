import { TourDeckKind, type TourDeckView } from "../../api/tour";
import { destinationFor, yearText } from "../destinations";
import { regionFor } from "../regions";
import { THEN_LOOKS, THEN_REGIONS } from "./thenDecks";
import { CONTINENT_LOOKS, DECK_LOOKS, type PlanWave } from "./tourDecks";

/** Grand Tour (visas, stamps) or Free play (every deck open, nothing earned). The same tree serves both. */
export type TourMode = "tour" | "free";

/** Today's world, or the past (design/historical-geography.md): two trees that never give each other visas. */
export type Era = "now" | "then";

/** `region` groups the past's decks as a continent does today's, but gives no visa; `empire` stands where a country does. */
export type NodeKind = "continent" | "country" | "city" | "trail" | "journey" | "empire" | "region";

/** The tops of a tree: today's continents, the past's regions. */
export const isTop = (kind: NodeKind) => kind === "continent" || kind === "region";

/** A year as the past's decks show it: "218 BC", "AD 79", "1666". */
export { yearText };

/**
 * How a deck shows: stamped (played), open (a visa, not played yet), locked (no visa), planned (not built), or free
 * (Free play, where every built deck is open and the rest is hidden).
 */
export type Status = "stamped" | "open" | "locked" | "planned" | "free";

export type TourNode = {
  id: string;
  name: string;
  kind: NodeKind;
  parents: string[];
  tileSet: number | null;
  played: number;
  won: number;
  visa: boolean;
  icon: string;
  blurb: string;
  planned?: PlanWave;
  /** Where its pin goes on the map, [lon, lat]. */
  at?: [number, number];
  /** The past: the year the deck is set in, negative for BC. */
  year?: number;
  /** The past: where the deck's facts come from. */
  src?: string;
  /** The past: why the deck's facts are thin. */
  thin?: string;
  /** The past: today's deck on the same place, by name. */
  today?: string;
};

const KINDS: Record<TourDeckKind, NodeKind> = {
  [TourDeckKind.Continent]: "continent",
  [TourDeckKind.Country]: "country",
  [TourDeckKind.City]: "city",
  [TourDeckKind.Trail]: "trail",
  [TourDeckKind.Journey]: "journey",
  [TourDeckKind.Empire]: "empire",
  [TourDeckKind.Region]: "region",
};

export const KIND_NAME: Record<NodeKind, string> = {
  continent: "Continent",
  country: "Country",
  city: "City",
  trail: "Trail",
  journey: "Journey",
  empire: "Empire",
  region: "Region",
};

export type Requirement = { text: string; done: boolean };

/** The tree, indexed, with the questions the screens ask of it. */
export type Tour = {
  era: Era;
  nodes: TourNode[];
  byId: Record<string, TourNode>;
  /** The tree's tops: today's continents, or the past's regions. */
  continents: TourNode[];
  /** Every deck below the tops. */
  decks: TourNode[];
  /** A deck that needs no visa: a continent, or one of the past's starting decks (no history deck above it). */
  isStart(id: string): boolean;
  childrenOf(id: string): TourNode[];
  continentOf(node: TourNode): TourNode;
  colorOf(node: TourNode): string;
  status(id: string, mode: TourMode): Status;
  /** What it takes to get the deck's visa, a planned parent standing in for its own requirement. */
  requirement(id: string): Requirement[];
  /** The built decks whose win the deck's visa waits on. */
  requirementDecks(id: string): TourNode[];
  subText(id: string, mode: TourMode): string;
  /** The levels from the top down to `id`, by first parents. */
  pathTo(id: string): TourNode[];
  /** Counts over every deck inside `id` (each once, though Istanbul sits in two continents). */
  summary(id: string, mode: TourMode): { built: number; stamped: number; planned: number; toPlay: number };
  /** Visas held (or decks already played) out of the built decks that need one (every deck but the continents), stamped decks and planned decks across the tree. */
  counts(): { visas: number; stamped: number; total: number; built: number; planned: number };
};

/** A deck of the past: its look comes from thenDecks.ts, its name, year and parents from the API. */
function thenNode(v: TourDeckView): TourNode {
  const kind = KINDS[v.kind] ?? "city";
  const look = THEN_LOOKS[v.id];
  return {
    id: v.id,
    name: v.name,
    kind,
    parents: v.parents,
    tileSet: v.tileSet,
    played: v.played,
    won: v.won,
    visa: v.visa,
    icon: kind === "region" ? (THEN_REGIONS[v.id]?.icon ?? "🌍") : (look?.icon ?? "⏳"),
    blurb: look?.blurb ?? "",
    // a region is never built: it only groups decks
    planned: v.tileSet === null && kind !== "region" ? "past" : undefined,
    year: v.year ?? undefined,
    src: look?.src,
    thin: look?.thin,
    today: look?.today,
  };
}

export function buildTour(views: TourDeckView[], era: Era = "now"): Tour {
  const nodes: TourNode[] = era === "then" ? views.map(thenNode) : views.map((v) => {
    const kind = KINDS[v.kind] ?? "city";
    const look = DECK_LOOKS[v.id];
    const continent = CONTINENT_LOOKS[v.id];
    const destination = v.tileSet !== null ? destinationFor(v.tileSet) : undefined;
    const region = continent ? regionFor(continent.tileSet) : undefined;
    return {
      id: v.id,
      name: look?.name ?? region?.name ?? v.name,
      kind,
      parents: v.parents,
      tileSet: v.tileSet,
      played: v.played,
      won: v.won,
      visa: v.visa,
      icon: continent?.icon ?? destination?.highlights[0][0] ?? look?.icon ?? "📍",
      blurb: region?.blurb ?? destination?.blurb ?? look?.blurb ?? "",
      planned: v.tileSet === null ? (look?.planned ?? "world") : undefined,
      at: look?.at,
    };
  });
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const children = new Map<string, TourNode[]>();
  for (const n of nodes) for (const p of n.parents) children.set(p, [...(children.get(p) ?? []), n]);
  const childrenOf = (id: string) => children.get(id) ?? [];

  const continentOf = (node: TourNode): TourNode =>
    isTop(node.kind) || !node.parents.length ? node : continentOf(byId[node.parents[0]]);
  const colorOf = (node: TourNode) => {
    const c = continentOf(node);
    if (era === "then") return THEN_REGIONS[c.id]?.color ?? "#4f7fd1";
    return CONTINENT_LOOKS[c.id] ? regionFor(CONTINENT_LOOKS[c.id].tileSet).color : "#4f7fd1";
  };
  // the past's regions only group decks: they give no visa, so they never count as a parent to win
  const gates = (n: TourNode) => n.parents.filter((p) => byId[p].kind !== "region");

  const status = (id: string, mode: TourMode): Status => {
    const n = byId[id];
    if (n.planned) return "planned";
    if (mode === "free") return "free";
    if (n.played > 0) return "stamped";
    return n.visa ? "open" : "locked";
  };

  const requirement = (id: string): Requirement[] => {
    const n = byId[id];
    if (isTop(n.kind)) return [];
    return gates(n).flatMap((p) => {
      const parent = byId[p];
      return parent.planned
        ? requirement(p).map((r) => ({ ...r, text: `${r.text} (until ${parent.name} is built)` }))
        : [{ text: `Win a game on ${parent.name}`, done: parent.won > 0 }];
    });
  };

  const requirementDecks = (id: string): TourNode[] => {
    const n = byId[id];
    if (isTop(n.kind)) return [];
    return [...new Set(gates(n).flatMap((p) => (byId[p].planned ? requirementDecks(p) : [byId[p]])))];
  };

  const isStart = (id: string) => byId[id].kind === "continent" || (byId[id].kind !== "region" && gates(byId[id]).length === 0);

  const plainSubText = (id: string, mode: TourMode) => {
    const n = byId[id];
    if (n.kind === "region") return `${new Set(descendants(id).map((d) => d.id)).size} decks`;
    const st = status(id, mode);
    if (st === "planned") return "Planned";
    if (st === "free") return KIND_NAME[n.kind];
    if (st === "stamped") return `${n.played} game${n.played > 1 ? "s" : ""}${n.won ? ` · ${n.won} won` : ""}`;
    if (st === "open") return isStart(id) ? "Open · play" : "Visa · play";
    const missing = requirement(id).filter((r) => !r.done).map((r) => r.text.replace("Win a game on ", "").replace(/ \(until .*\)$/, ""));
    return `Win ${[...new Set(missing)].join(" + ")}`;
  };
  // a deck of the past leads with its year
  const subText = (id: string, mode: TourMode) => {
    const year = byId[id].year;
    return year == null ? plainSubText(id, mode) : `${yearText(year)} · ${plainSubText(id, mode)}`;
  };

  const pathTo = (id: string) => {
    const out: TourNode[] = [];
    for (let n: TourNode | undefined = byId[id]; n; n = n.parents.length ? byId[n.parents[0]] : undefined) out.unshift(n);
    return out;
  };

  const descendants = (id: string): TourNode[] => childrenOf(id).flatMap((k) => [k, ...descendants(k.id)]);
  const summary = (id: string, mode: TourMode) => {
    const all = [...new Map(descendants(id).map((d) => [d.id, d])).values()];
    const built = all.filter((d) => !d.planned);
    return {
      built: built.length,
      stamped: built.filter((d) => d.played > 0).length,
      planned: all.length - built.length,
      // decks inside with a visa and no game yet: the gold badge that says there's something to play in there
      toPlay: mode === "free" ? 0 : built.filter((d) => status(d.id, mode) === "open").length,
    };
  };

  const counts = () => {
    const built = nodes.filter((n) => !n.planned && n.kind !== "region");
    // continents and the past's starting decks are open to everyone: they need no visa, so they don't count towards the visas
    const needVisa = built.filter((n) => !isStart(n.id));
    return {
      visas: needVisa.filter((n) => n.visa || n.played > 0).length,
      stamped: built.filter((n) => n.played > 0).length,
      total: needVisa.length,
      built: built.length,
      planned: nodes.filter((n) => n.planned && n.kind !== "region").length,
    };
  };

  return {
    era,
    nodes,
    byId,
    continents: nodes.filter((n) => isTop(n.kind)),
    decks: nodes.filter((n) => !isTop(n.kind)),
    isStart,
    childrenOf,
    continentOf,
    colorOf,
    status,
    requirement,
    requirementDecks,
    subText,
    pathTo,
    summary,
    counts,
  };
}

/**
 * The decks a win just opened: when it was the player's first win on `tileSet`, every built deck whose visa waited on
 * it, now held and not played yet.
 */
export function visasFromWin(tour: Tour, tileSet: number): TourNode[] {
  const deck = tour.nodes.find((n) => n.tileSet === tileSet);
  if (!deck || deck.won !== 1) return [];
  return tour.nodes.filter(
    (n) => !n.planned && n.visa && n.played === 0 && tour.requirementDecks(n.id).some((r) => r.id === deck.id),
  );
}
