/** Something on the map: a place, or a transport link of a deck. */
export type Target = { t: "place"; c: string } | { t: "link"; d: string; c: string };

export const sameTarget = (a: Target | null, b: Target | null) =>
  a === b || (!!a && !!b && a.t === b.t && a.c === b.c && (a.t === "place" || (b.t === "link" && a.d === b.d)));
