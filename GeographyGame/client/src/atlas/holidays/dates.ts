import { moonPhase, newMoonFrom } from "./moon";

/* Dates of the moving holidays in a given year, all worked out in the browser: nothing to update year by year.
   A date is [month 0–11, day]. */

export type Day = [month: number, day: number];

const MS_DAY = 864e5;
const dayOf = (t: Date): Day => [t.getUTCMonth(), t.getUTCDate()];
const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d));
/** The calendar day an instant falls on, `hours` ahead of UTC. */
const localDay = (t: Date, hours: number) => dayOf(new Date(t.getTime() + hours * 36e5));
const addDays = (t: Date, n: number) => new Date(t.getTime() + n * MS_DAY);

/** Western Easter Sunday (the anonymous Gregorian algorithm). */
export function easter(y: number): Date {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return utc(y, Math.floor(n / 31) - 1, (n % 31) + 1);
}

/** Orthodox Easter Sunday: the Julian computus, moved to the Gregorian calendar (13 days, 1900–2099). */
export function orthodoxEaster(y: number): Date {
  const a = y % 4, b = y % 7, c = y % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7;
  const n = d + e + 114;
  return addDays(utc(y, Math.floor(n / 31) - 1, (n % 31) + 1), 13);
}

export const fromEaster = (y: number, days: number, orthodox = false): Day => dayOf(addDays((orthodox ? orthodoxEaster : easter)(y), days));

/** The nth weekday (0 = Sunday) of a month; n = -1 for the last. */
export function nthWeekday(y: number, m: number, wd: number, n: number): Day {
  if (n < 0) {
    const last = utc(y, m + 1, 0);
    return [m, last.getUTCDate() - ((last.getUTCDay() - wd + 7) % 7)];
  }
  return [m, 1 + ((wd - utc(y, m, 1).getUTCDay() + 7) % 7) + 7 * (n - 1)];
}

/** The first given weekday on or after a day. */
export function weekdayFrom(y: number, m: number, d: number, wd: number): Day {
  return [m, d + ((wd - utc(y, m, d).getUTCDay() + 7) % 7)];
}

/* ---------- calendars the browser knows: Islamic, Persian, Hebrew, Ethiopian ---------- */

export type Calendar = "islamic-umalqura" | "persian" | "hebrew" | "ethiopic";
const calendarDays = new Map<string, Map<string, Day>>();

/**
 * The day in Gregorian year `y` that is `month`/`day` in another calendar, or null if it doesn't fall in that year.
 * Months are numbers, but names for the Hebrew calendar ("Nisan"), whose leap month moves the numbers.
 */
export function fromCalendar(cal: Calendar, y: number, month: string | number, day: number): Day | null {
  const key = `${cal}/${y}`;
  let days = calendarDays.get(key);
  if (!days) {
    days = new Map();
    const f = new Intl.DateTimeFormat(`en-u-ca-${cal}`, { timeZone: "UTC", month: cal === "hebrew" ? "long" : "numeric", day: "numeric" });
    for (let t = utc(y, 0, 1); t.getUTCFullYear() === y; t = addDays(t, 1)) {
      const p = Object.fromEntries(f.formatToParts(t).map((x) => [x.type, x.value]));
      const k = `${p.month}/${p.day}`;
      if (!days.has(k)) days.set(k, dayOf(t));
    }
    calendarDays.set(key, days);
  }
  return days.get(`${month}/${day}`) ?? null;
}

/* ---------- Chinese lunar festivals, from the moon's phases in China's time (UTC+8) ---------- */
// The browser's Chinese calendar slips a day when a new moon falls just after midnight in Beijing (2030), so these
// use the phases directly.

const CST = 8;
const newMoonFromLocal = (y: number, m: number, d: number, hours: number) => newMoonFrom(new Date(Date.UTC(y, m, d) - hours * 36e5));

/** Lunar New Year: the new moon that falls between 21 January and 20 February. */
export const lunarNewYear = (y: number): Day => localDay(moonPhase(newMoonFromLocal(y, 0, 21, CST)), CST);

/** The September equinox (Meeus ch. 27, the mean term: within an hour or so). */
const septemberEquinox = (y: number) => new Date((2451810.21715 + 365.2421747 * (y - 2000) - 2440587.5) * MS_DAY);

/** The Mid-Autumn Festival: the 15th day of the eighth month, the one the September equinox falls in. */
export const midAutumn = (y: number): Day => localDay(addDays(moonPhase(newMoonFrom(septemberEquinox(y)) - 1), 14), CST);

/* ---------- Hindu and Buddhist lunar festivals, from the moon's phases ---------- */
// A lunar month is named for the sun's sidereal sign when it begins (amanta, new moon to new moon), so each festival is
// the new or full moon in a window of the solar year. India and Sri Lanka are 5½ hours ahead of UTC.

const IST = 5.5;
/** The number of the first new moon on or after a day of year `y`, in India's time. */
const newMoonAfter = (y: number, m: number, d: number) => newMoonFromLocal(y, m, d, IST);

/** The new moon of Diwali, which starts the month of Kartika: the first after about 17 October. */
const diwaliMoon = (y: number) => newMoonAfter(y, 9, 17);

/** Diwali (Lakshmi Puja): the evening when the new moon's tithi holds, so the day of the new moon or the one before. */
export const diwali = (y: number): Day => localDay(moonPhase(diwaliMoon(y)), IST - 18);

/** Holi: the day after the full moon of Phalguna, whose month starts with the new moon after about 13 February. */
export const holi = (y: number): Day => localDay(addDays(moonPhase(newMoonAfter(y, 1, 13) + 0.5), 1), IST - 18);

/** Vijaya Dashami, the main day of Dashain: the tenth day of Ashvin, the month before Kartika. Nepal is 5¾ hours ahead. */
export const dashain = (y: number): Day => localDay(addDays(moonPhase(diwaliMoon(y) - 1), 10), 5.75);

/** Pchum Ben: the new moon ending Bhadrapada, the month before Ashvin, in Cambodia (UTC+7). */
export const pchumBen = (y: number): Day => localDay(moonPhase(diwaliMoon(y) - 1), 7);

/** Thadingyut: the full moon of Ashvin, in Myanmar (UTC+6½). */
export const thadingyut = (y: number): Day => localDay(moonPhase(diwaliMoon(y) - 0.5), 6.5);

/** Vesak: the full moon of Vaisakha, the first after about 26 April. */
export const vesak = (y: number): Day => localDay(moonPhase(newMoonAfter(y, 3, 11) + 0.5), IST);
