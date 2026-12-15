/**
 * The climate and holiday fills: this month's temperature, yearly rain, climate zone, and national holidays by month.
 * The numbers come from public/atlas/decks.json, which tools/atlas-map/build-data.mjs builds from the country facts.
 */

/** 1991–2020 monthly normals, January first: °C and mm. `z` is a ZONES key. */
export type PlaceClimate = { t: number[]; r: number[]; z: ZoneKey };
/** A national holiday: `m` is the month (0 = January); `d` is null when the date moves ("the first Monday in July"). */
export type Holiday = { n: string; m: number; d: number | null };

/** Fill modes drawn as flat colours from the climate and holiday data. */
export const isFlatMode = (mode: string) => mode === "temp" || mode === "rain" || mode === "zone" || mode === "holiday" || mode === "known";

export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const MONTHS_SHORT = MONTHS.map((m) => m.slice(0, 3));

/** Köppen main groups, split a little further, wettest and hottest first. */
export const ZONES = {
  rainforest: { name: "Tropical rainforest", color: "#1f7a4d", why: "Hot all year and wet every month" },
  savanna: { name: "Tropical wet and dry", color: "#9bbd4a", why: "Hot all year with a long dry season" },
  desert: { name: "Desert", color: "#e6c47a", why: "Less than half the rain plants would need" },
  semiarid: { name: "Semi-arid", color: "#c9a05a", why: "Dry grassland and scrub" },
  med: { name: "Mediterranean", color: "#d9824a", why: "Dry summers, mild wet winters" },
  subtropical: { name: "Humid subtropical", color: "#5fa38a", why: "Hot summers, mild winters, rain all year" },
  oceanic: { name: "Oceanic", color: "#6f97c7", why: "Mild and damp, no harsh season" },
  continental: { name: "Continental", color: "#8b7cc4", why: "Warm summers, winters below freezing" },
  subarctic: { name: "Subarctic", color: "#5b6aa8", why: "Short summers, long hard winters" },
  polar: { name: "Polar", color: "#d8e6f2", why: "No month warmer than 10 °C" },
} as const;
export type ZoneKey = keyof typeof ZONES;
export const ZONE_KEYS = Object.keys(ZONES) as ZoneKey[];

/* ---------- colour scales ---------- */

type Stop = [number, string];
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
function scale(stops: Stop[], v: number): string {
  if (v <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) {
    const [b, cb] = stops[i];
    if (v > b) continue;
    const [a, ca] = stops[i - 1];
    const t = (v - a) / (b - a), x = hex(ca), y = hex(cb);
    return `rgb(${x.map((c, j) => Math.round(c + (y[j] - c) * t)).join(",")})`;
  }
  return stops[stops.length - 1][1];
}

/** Cold blues through pale near 10 °C to hot reds. */
export const TEMP_STOPS: Stop[] = [
  [-30, "#2a2f7a"],
  [-15, "#3f63b8"],
  [0, "#7fb2e0"],
  [10, "#dcecd0"],
  [18, "#f3d98a"],
  [25, "#ee9a4d"],
  [30, "#d1502f"],
  [36, "#8a1c22"],
];
/** Yearly rain on a log scale: sand to deep blue. */
export const RAIN_STOPS: Stop[] = [
  [50, "#efe0b4"],
  [250, "#d9c27c"],
  [600, "#9cc27a"],
  [1200, "#4fa38a"],
  [2000, "#2f7aa8"],
  [3500, "#253f8a"],
];
const logStops = (s: Stop[]): Stop[] => s.map(([v, c]) => [Math.log(v), c]);
const RAIN_LOG = logStops(RAIN_STOPS);

export const tempColor = (c: number) => scale(TEMP_STOPS, c);
export const rainColor = (mm: number) => scale(RAIN_LOG, Math.log(Math.max(mm, 1)));
export const yearRain = (cl: PlaceClimate) => cl.r.reduce((a, b) => a + b, 0);

/** CSS gradient for a legend bar; log-spaced stops are placed by their log position. */
export function gradient(stops: Stop[], log = false): string {
  const pos = (v: number) => (log ? Math.log(v) : v);
  const a = pos(stops[0][0]), b = pos(stops[stops.length - 1][0]);
  return `linear-gradient(90deg, ${stops.map(([v, c]) => `${c} ${(((pos(v) - a) / (b - a)) * 100).toFixed(1)}%`).join(", ")})`;
}
/** Where a value sits along a legend bar, 0–100. */
export function barPos(stops: Stop[], v: number, log = false): number {
  const pos = (x: number) => (log ? Math.log(Math.max(x, 1)) : x);
  const a = pos(stops[0][0]), b = pos(stops[stops.length - 1][0]);
  return Math.max(0, Math.min(100, ((pos(v) - a) / (b - a)) * 100));
}

/** Holidays that fall in a month. */
export const holidaysIn = (hs: Holiday[] | undefined, m: number) => (hs ?? []).filter((h) => h.m === m);
export const holidayDate = (h: Holiday) => (h.d ? `${h.d} ${MONTHS[h.m]}` : `a ${MONTHS[h.m]} date that moves`);

/** What a place is best known for (tools/atlas-map/known-for.js): `k` is a KNOWN_KINDS key. */
export type KnownFor = { k: KnownKind; n: string };
export const KNOWN_KINDS = {
  food: { name: "Food", color: "#e0904a", icon: "🍲" },
  music: { name: "Music and dance", color: "#9b7fd6", icon: "🎵" },
  sport: { name: "Sport", color: "#4fa6c9", icon: "🏅" },
  tradition: { name: "Tradition", color: "#d6c25a", icon: "🏮" },
} as const;
export type KnownKind = keyof typeof KNOWN_KINDS;
export const KNOWN_KEYS = Object.keys(KNOWN_KINDS) as KnownKind[];

export const HOLIDAY_ON = "#f2b84b";
export const HOLIDAY_OFF = "#3b4c66";
export const NO_DATA = "#4a5568";
