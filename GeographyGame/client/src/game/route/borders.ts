import type { Tile } from "../../api/types";

/** True when `a` and `b` are both placed and share a border. */
export const borders = (a: Tile | null, b: Tile | null) => !!(a && b && a.bordersISOs.includes(b.iso));
