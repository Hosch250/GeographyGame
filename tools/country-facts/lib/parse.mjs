const SCALE = { thousand: 1e3, million: 1e6, billion: 1e9, trillion: 1e12 };

/** "$212.753 million (2024 est.)" or "US$118.389 billion (2024)" → { value: 212753000, year: 2024 }. */
export function parseAmount(text) {
  const m = /\$\s*([\d.,]+)\s*(thousand|million|billion|trillion)?/i.exec(text ?? "");
  if (!m) return null;
  const value = Number(m[1].replace(/,/g, "")) * (SCALE[m[2]?.toLowerCase()] ?? 1);
  return Number.isFinite(value) && value > 0 ? { value: Math.round(value), year: parseYear(text) } : null;
}

/** "74,661 (2024 est.)" → { value: 74661, year: 2024 }. */
export function parseCount(text) {
  const m = /([\d,]{2,})/.exec(text ?? "");
  if (!m) return null;
  const value = Number(m[1].replace(/,/g, ""));
  return value > 0 ? { value, year: parseYear(text) } : null;
}

/** The year in a trailing "(2023)", "(2018 est.)" or "(FY2022)", if there is one. */
export function parseYear(text) {
  const all = [...(text ?? "").matchAll(/\((?:FY)?\s*((?:19|20)\d{2})(?:\/\d+)?[^()]*\)/g)];
  return all.length ? Number(all[all.length - 1][1]) : null;
}

/**
 * "vehicles and related parts 27%, machinery 20% (2015)" → items with optional shares, plus the year.
 * Splits on commas and semicolons outside brackets.
 */
export function parseGoods(text) {
  if (!text) return null;
  const year = parseYear(text);
  const body = text.replace(/\((?:FY)?\s*(?:19|20)\d{2}[^()]*\)\s*\.?\s*$/, "");
  const items = [];
  let depth = 0;
  let current = "";
  for (const ch of body) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if ((ch === "," || ch === ";") && depth === 0) {
      items.push(current);
      current = "";
    } else current += ch;
  }
  items.push(current);
  const goods = items
    .map((raw) => raw.replace(/^\s*(?:and|&)\s+/i, "").trim())
    .filter((raw) => raw && !/^(?:other|others)\b/i.test(raw) && raw.length < 80)
    .map((raw) => {
      const share = /\s*\(?\s*([\d.]+)\s*%\s*\)?\s*$/.exec(raw);
      const name = (share ? raw.slice(0, share.index) : raw).replace(/[.:]+$/, "").trim();
      return share ? { name: capitalize(name), share: Number(share[1]) } : { name: capitalize(name) };
    })
    .filter((g) => g.name.length > 1);
  return goods.length ? { items: goods.slice(0, 6), year } : null;
}

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);
