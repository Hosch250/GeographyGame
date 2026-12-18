import type { TourNode } from "../model";

/** Horizontal step between nodes in a cloud, vertical step between its rows, and where the top deck and clouds sit. */
const CX = 100;
const RY = 124;
export const TOP_Y = 58;
export const CLOUD_TOP = 196;
/** The first row sits well inside the cloud, badges included. */
const FIRST_ROW = 86;
/** Space between clouds, and the stage's margin. */
const GAP = 24;
const MARGIN = 18;
const MIN_CLOUD = CX + 34;

export type CloudLayout = {
  title: string;
  decks: TourNode[];
  /** The cloud's centre, width and height; it starts at CLOUD_TOP. */
  cx: number;
  w: number;
  h: number;
  /** Each deck's position on the stage, in the order of `decks`. */
  points: { x: number; y: number }[];
};

/** Node offsets from a cloud's centre: rows alternate full and one short, so the short ones sit in the gaps. */
function cloudPoints(n: number, width: number) {
  const per = Math.max(1, Math.floor((width - 30) / CX));
  const pts: { x: number; y: number }[] = [];
  let row = 0;
  for (let i = 0; i < n; row++) {
    const inRow = Math.min(row % 2 ? Math.max(1, per - 1) : per, n - i);
    for (let c = 0; c < inRow; c++, i++) {
      // a small fixed jitter, so it reads as a cloud rather than a grid
      const jx = (((i * 53) % 5) - 2) * 4;
      const jy = (((i * 37) % 3) - 1) * 9;
      pts.push({ x: (c - (inRow - 1) / 2) * CX + jx, y: row * RY + jy });
    }
  }
  return { pts, rows: row, used: Math.min(per, n) * CX + 34 };
}

/** One cloud takes the stage; with more, the smaller ones get what they need (at most 40% each) and the first the rest. */
function cloudWidths(groups: [string, TourNode[]][], W: number): number[] {
  if (groups.length < 2) return groups.map(() => W);
  const rest = groups.slice(1);
  const share = rest.map(([, list]) => Math.min(W * 0.4, Math.max(MIN_CLOUD, Math.ceil(Math.sqrt(list.length * 1.6)) * CX + 34)));
  const sum = share.reduce((a, b) => a + b, 0) + GAP * rest.length;
  const first = Math.max(MIN_CLOUD, W - sum);
  return [first, ...share.map((s) => (first === MIN_CLOUD ? (W - first - GAP * rest.length) / rest.length : s))];
}

/**
 * Where everything on a level sits: the top deck's centre, each group's cloud and its decks, and the stage's height.
 * `opens` says whether a deck has decks inside, which leaves room under its row for its summary.
 */
export function layoutLevel(groups: [string, TourNode[]][], width: number, opens: (id: string) => boolean) {
  const W = Math.max(520, width - 2 * MARGIN);
  const widths = cloudWidths(groups, W);
  let x0 = MARGIN;
  let height = 0;
  const clouds: CloudLayout[] = groups.map(([title, decks], g) => {
    const { pts, rows, used } = cloudPoints(decks.length, widths[g]);
    const cx = x0 + widths[g] / 2;
    const w = Math.min(widths[g], used + (rows > 1 ? CX / 2 : 0));
    // the cloud ends just under the last row
    const h = FIRST_ROW + (rows - 1) * RY + (decks.some((d) => opens(d.id)) ? 98 : 72);
    height = Math.max(height, CLOUD_TOP + h + 20);
    x0 += widths[g] + GAP;
    return { title, decks, cx, w, h, points: pts.map((p) => ({ x: cx + p.x, y: CLOUD_TOP + FIRST_ROW + p.y })) };
  });
  return { parentX: MARGIN + W / 2, clouds, height };
}
