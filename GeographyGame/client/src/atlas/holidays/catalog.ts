import { dashain, diwali, fromCalendar, fromEaster, holi, lunarNewYear, midAutumn, nthWeekday, pchumBen, thadingyut, vesak, weekdayFrom, type Day } from "./dates";

/**
 * The holidays the Holidays map mode colours: each place's two biggest, worked out for any year. Colours come in
 * families, so faiths and regions read as blocks: Christian blues and purples, Islamic greens, Hindu oranges, Buddhist
 * yellows, East Asian reds. `names` gives a place's own name for it ("Tết" for Vietnam's Lunar New Year).
 */
export type HolidayDef = { name: string; color: string; at(year: number, place: string): Day | null; names?: Record<string, string> };

const fixed = (m: number, d: number) => (): Day => [m, d];

export const HOLIDAYS = {
  christmas: { name: "Christmas", color: "#3b82f6", at: fixed(11, 25) },
  christmasJan: { name: "Orthodox Christmas", color: "#93c5fd", at: (_, c) => [0, c === "ARM" ? 6 : 7], names: { ARM: "Armenian Christmas" } },
  easter: { name: "Easter", color: "#a855f7", at: (y) => fromEaster(y, 0), names: { ESP: "Holy Week (Semana Santa)", PHL: "Holy Week" } },
  orthEaster: { name: "Orthodox Easter", color: "#e9d5ff", at: (y) => fromEaster(y, 0, true) },
  eidFitr: { name: "Eid al-Fitr", color: "#22c55e", at: (y) => fromCalendar("islamic-umalqura", y, 10, 1), names: { IDN: "Eid al-Fitr (Lebaran)", MYS: "Hari Raya Aidilfitri", TUR: "Ramazan Bayramı (Eid al-Fitr)" } },
  eidAdha: { name: "Eid al-Adha", color: "#0d9488", at: (y) => fromCalendar("islamic-umalqura", y, 12, 10), names: { TUR: "Kurban Bayramı (Eid al-Adha)" } },
  ashura: { name: "Ashura", color: "#65a30d", at: (y) => fromCalendar("islamic-umalqura", y, 1, 10) },
  diwali: { name: "Diwali", color: "#f97316", at: diwali, names: { NPL: "Tihar (Diwali)" } },
  holi: { name: "Holi", color: "#ec4899", at: holi },
  dashain: { name: "Dashain", color: "#fbbf24", at: dashain },
  vesak: { name: "Vesak", color: "#fde047", at: vesak, names: { THA: "Visakha Bucha (Vesak)", LAO: "Boun Visakha Bousa (Vesak)" } },
  solarNY: {
    name: "Songkran and the solar new year",
    color: "#facc15",
    at: (_, c) => [3, c === "THA" || c === "MMR" ? 13 : 14],
    names: { THA: "Songkran", LAO: "Pi Mai Lao", KHM: "Khmer New Year", MMR: "Thingyan", LKA: "Sinhala and Tamil New Year" },
  },
  pchumBen: { name: "Pchum Ben", color: "#ca8a04", at: pchumBen },
  thadingyut: { name: "Thadingyut", color: "#eab308", at: thadingyut },
  lunarNY: {
    name: "Lunar New Year",
    color: "#ef4444",
    at: lunarNewYear,
    names: { CHN: "Spring Festival (Chinese New Year)", TWN: "Lunar New Year", HKG: "Lunar New Year", MAC: "Lunar New Year", VNM: "Tết", KOR: "Seollal", MNG: "Tsagaan Sar", BTN: "Losar", SGP: "Chinese New Year", MYS: "Chinese New Year" },
  },
  midAutumn: { name: "Mid-Autumn Festival", color: "#fb7185", at: midAutumn, names: { KOR: "Chuseok" } },
  nowruz: { name: "Nowruz", color: "#a3e635", at: (y) => fromCalendar("persian", y, 1, 1), names: { KAZ: "Nauryz", UZB: "Navruz", TJK: "Navruz", AZE: "Novruz" } },
  passover: { name: "Passover", color: "#38bdf8", at: (y) => fromCalendar("hebrew", y, "Nisan", 15) },
  roshHashanah: { name: "Rosh Hashanah", color: "#0ea5e9", at: (y) => fromCalendar("hebrew", y, "Tishri", 1) },
  meskel: { name: "Meskel", color: "#f59e0b", at: (y) => fromCalendar("ethiopic", y, 1, 17) },
  timkat: { name: "Timkat", color: "#c4b5fd", at: (y) => fromCalendar("ethiopic", y, 5, 11) },
  enkutatash: { name: "Ethiopian New Year (Enkutatash)", color: "#bef264", at: (y) => fromCalendar("ethiopic", y, 1, 1) },
  carnival: { name: "Carnival", color: "#f0abfc", at: (y) => fromEaster(y, -47) },
  dayOfDead: { name: "Day of the Dead", color: "#c026d3", at: fixed(10, 2) },
  thanksgiving: { name: "Thanksgiving", color: "#b45309", at: (y, c) => (c === "CAN" ? nthWeekday(y, 9, 1, 2) : nthWeekday(y, 10, 4, 4)) },
  newYear: { name: "New Year", color: "#94a3b8", at: fixed(0, 1), names: { JPN: "Shōgatsu (New Year)" } },
  victory: { name: "Victory Day", color: "#9f1239", at: fixed(4, 9) },
  midsummer: { name: "Midsummer", color: "#67e8f9", at: (y) => weekdayFrom(y, 5, 19, 5) },
  kingsDay: { name: "King's Day", color: "#fb923c", at: (y) => (new Date(Date.UTC(y, 3, 27)).getUTCDay() === 0 ? [3, 26] : [3, 27]) },
  stPatrick: { name: "St Patrick's Day", color: "#5eead4", at: fixed(2, 17) },
  bastille: { name: "Bastille Day", color: "#60a5fa", at: fixed(6, 14) },
  obon: { name: "Obon", color: "#fda4af", at: fixed(7, 13) },
  dayOfSun: { name: "Day of the Sun", color: "#be123c", at: fixed(3, 15) },
  naadam: { name: "Naadam", color: "#2dd4bf", at: fixed(6, 11) },
} satisfies Record<string, HolidayDef>;

export type HolidayKey = keyof typeof HOLIDAYS | "national";

/** The national day, from the Factbook (see tools/atlas-map/build-data.mjs): light, so the festivals stand out. */
export const NATIONAL_COLOR = "#e5e7eb";
export const NATIONAL_NAME = "National day";
/** The fill of a place with none this month. */
export const HOLIDAY_OFF = "#3b4c66";

type Pair = [keyof typeof HOLIDAYS | "national", keyof typeof HOLIDAYS | "national"];
const each = (codes: string, pair: Pair) => Object.fromEntries(codes.split(" ").map((c) => [c, pair])) as Record<string, Pair>;

/** Each place's two biggest holidays; a place not listed has Christmas and Easter. */
const PICKS: Record<string, Pair> = {
  ...each("AFG ARE BHR BGD BRN COM DJI DZA EGY ESH GMB GIN IDN IRQ JOR KWT LBY MAR MDV MLI MRT NER OMN PAK PSE QAT SAU SDN SEN SOM SYR TCD TUN TUR YEM BFA SLE", ["eidFitr", "eidAdha"]),
  ...each("GRC CYP ROU BGR MKD MDA UKR", ["christmas", "orthEaster"]),
  ...each("SRB MNE GEO BLR ARM", ["christmasJan", "orthEaster"]),
  ...each("AZE KAZ KGZ TJK TKM UZB", ["nowruz", "national"]),
  ...each("HKG MAC TWN KOR", ["lunarNY", "midAutumn"]),
  ...each("GUY SUR FJI", ["christmas", "diwali"]),
  ...each("SWE FIN", ["christmas", "midsummer"]),
  ...each("NGA TZA LBN BIH", ["eidFitr", "christmas"]),
  ...each("ALB XKX", ["eidFitr", "national"]),
  ...each("CHN VNM SGP BTN", ["lunarNY", "national"]),
  MYS: ["eidFitr", "lunarNY"],
  PRK: ["dayOfSun", "national"],
  JPN: ["newYear", "obon"],
  MNG: ["lunarNY", "naadam"],
  IND: ["diwali", "holi"],
  NPL: ["dashain", "diwali"],
  MUS: ["diwali", "christmas"],
  LKA: ["vesak", "solarNY"],
  THA: ["solarNY", "vesak"],
  LAO: ["solarNY", "vesak"],
  KHM: ["solarNY", "pchumBen"],
  MMR: ["solarNY", "thadingyut"],
  IRN: ["nowruz", "ashura"],
  ISR: ["passover", "roshHashanah"],
  ETH: ["meskel", "timkat"],
  ERI: ["national", "meskel"],
  USA: ["thanksgiving", "christmas"],
  CAN: ["christmas", "thanksgiving"],
  MEX: ["christmas", "dayOfDead"],
  BRA: ["carnival", "christmas"],
  TTO: ["carnival", "christmas"],
  NLD: ["kingsDay", "christmas"],
  IRL: ["stPatrick", "christmas"],
  FRA: ["bastille", "christmas"],
  NOR: ["christmas", "national"],
  RUS: ["newYear", "victory"],
  CUB: ["national", "christmas"],
  AUS: ["christmas", "national"],
};
/** Places whose Factbook national day few would know, and the holiday shown in its place. */
const INSTEAD_OF_NATIONAL: Record<string, keyof typeof HOLIDAYS> = { ETH: "enkutatash" };
/** Places nobody lives in, or only a base: no holidays. */
const NO_HOLIDAYS = new Set("ATC ATF BRI BRT CLP CSI HMD IOT PGA SCR SGS UMI USG".split(" "));

/** A national day as the Factbook gives it: month 0–11, and the day unless it moves. */
export type NationalDay = { n: string; m: number; d: number | null };
/** One of a place's holidays this year. */
export type PlaceHoliday = { k: HolidayKey; name: string; color: string; m: number; d: number | null };

// The Factbook's own names, made the ones English speakers use
const NATIONAL_NAMES: Record<string, string> = { "Fête de la Fédération": "Bastille Day" };
const nationalName = (n: string) => NATIONAL_NAMES[n] ?? n.replace(/\s*\([^)]*\)?/g, "").trim();

/** A place's two biggest holidays and its national day in a year, in date order. */
export function placeHolidays(code: string, year: number, national: NationalDay[] | undefined): PlaceHoliday[] {
  if (NO_HOLIDAYS.has(code)) return [];
  const out: PlaceHoliday[] = [];
  const instead = INSTEAD_OF_NATIONAL[code];
  for (const k of [...(PICKS[code] ?? ["christmas", "easter"]), ...(instead ? [instead] : [])]) {
    if (k === "national") continue;
    const h: HolidayDef = HOLIDAYS[k];
    const at = h.at(year, code);
    if (at) out.push({ k, name: h.names?.[code] ?? h.name, color: h.color, m: at[0], d: at[1] });
  }
  const nd = instead ? undefined : national?.[0];
  // France's national day is Bastille Day, already picked
  if (nd && !out.some((h) => h.m === nd.m && h.d === nd.d)) out.push({ k: "national", name: nationalName(nd.n), color: NATIONAL_COLOR, m: nd.m, d: nd.d });
  return out.sort((a, b) => a.m - b.m || (a.d ?? 0) - (b.d ?? 0));
}

/** The holiday the map shows in place of a place's national day this year, as the Guidebook mentions it, or null. */
export function nationalDaySwap(code: string, year: number): { name: string; date: string } | null {
  const k = INSTEAD_OF_NATIONAL[code];
  const at = k && HOLIDAYS[k].at(year, code);
  return at ? { name: HOLIDAYS[k].name, date: holidayDate({ k, name: "", color: "", m: at[0], d: at[1] }) } : null;
}

/** A place's holidays that fall in a month. */
export const holidaysIn = (hs: PlaceHoliday[] | undefined, m: number) => (hs ?? []).filter((h) => h.m === m);

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const holidayDate = (h: PlaceHoliday) => (h.d ? `${h.d} ${MONTH_NAMES[h.m]}` : `a ${MONTH_NAMES[h.m]} date that moves`);

/** How many of these places have each holiday in a month, most first: the key's rows. */
export function holidayCounts(places: { holidays?: PlaceHoliday[] }[], m: number): [HolidayKey, number][] {
  const n = new Map<HolidayKey, number>();
  for (const p of places) for (const h of holidaysIn(p.holidays, m)) n.set(h.k, (n.get(h.k) ?? 0) + 1);
  return [...n].sort((a, b) => b[1] - a[1]);
}

/** The name and colour a holiday has in the key. */
export const holidayKeyOf = (k: HolidayKey) => (k === "national" ? { name: NATIONAL_NAME, color: NATIONAL_COLOR } : HOLIDAYS[k]);
