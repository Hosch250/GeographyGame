export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const fmtNumber = (n: number) => n.toLocaleString("en-US");

export function fmtMoney(n: number): string {
  if (n >= 1e12) return `US$${(n / 1e12).toFixed(2)} trillion`;
  if (n >= 1e9) return `US$${(n / 1e9).toFixed(n >= 1e10 ? 1 : 2)} billion`;
  return `US$${Math.round(n / 1e6).toLocaleString("en-US")} million`;
}

export const fmtTemp = (v: number) => `${v < 0 ? "−" : ""}${Math.abs(v).toFixed(1)} °C`;
export const fmtMm = (v: number) => `${Math.round(v).toLocaleString("en-US")} mm`;

/** "2026-12-15" → "15 Dec 2026". */
export function fmtDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return y && m && d ? `${d} ${MONTHS[m - 1]} ${y}` : iso;
}

/** A figure is "dated" when it describes a year more than five years before now. */
export const isDated = (year: number | null) => year != null && new Date().getFullYear() - year > 5;

const fmtDecimal = (n: number, digits: number) => n.toLocaleString("en-US", { maximumFractionDigits: digits });

/** 1 → "1st", 22 → "22nd", 13 → "13th". */
export function ordinal(n: number): string {
  const teen = n % 100 >= 11 && n % 100 <= 13;
  return `${n}${teen ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th")}`;
}

/** Whole square kilometres, or two decimals for the smallest places (Vatican City, 0.44). */
export const fmtArea = (v: number) => `${fmtDecimal(v, v < 10 ? 2 : 0)} sq km`;
export const fmtDensity = (v: number) => `${fmtDecimal(v, v < 10 ? 1 : 0)} people per sq km`;
export const fmtMetres = (v: number) => `${v < 0 ? "−" : ""}${fmtDecimal(Math.abs(v), 1)} m`;
export const fmtDollars = (v: number) => `US$${fmtDecimal(Math.round(v), 0)}`;
export const fmtPercent = (v: number) => `${fmtDecimal(v, 1)}%`;
export const fmtYears = (v: number) => `${fmtDecimal(v, 1)} years`;
