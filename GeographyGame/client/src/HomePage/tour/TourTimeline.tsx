import { useMemo, useState, type CSSProperties, type ReactNode } from "react";
import DeckFace from "./DeckFace";
import { KIND_NAME, yearText, type Tour, type TourMode, type TourNode } from "./model";

/**
 * The years the axis is marked at, and where each sits along it (0 to 1). The scale stretches where the decks crowd:
 * the centuries after AD 500 get more room than the millennium before 500 BC.
 */
const KNOTS: [year: number, at: number][] = [
  [-1500, 0],
  [-500, 0.13],
  [1, 0.23],
  [500, 0.35],
  [1000, 0.49],
  [1500, 0.69],
  [1750, 0.84],
  [1950, 1],
];
const TICKS = KNOTS.map(([year]) => year);
const DOT = 26;
const ROW = 26;
const LANE_PAD = 8;
/** Every lane is the same height: at most this many rows of dots, and a crowded stretch overlaps. */
const MAX_ROWS = 3;

/** 0 to 1 along the axis. */
function position(year: number) {
  const y = Math.min(Math.max(year, KNOTS[0][0]), KNOTS[KNOTS.length - 1][0]);
  const i = Math.max(1, KNOTS.findIndex(([k]) => y <= k));
  const [a, fa] = KNOTS[i - 1];
  const [b, fb] = KNOTS[i];
  return fa + ((y - a) / (b - a)) * (fb - fa);
}

const tickLabel = (t: number) => (t === 1 ? "AD 1" : t < 0 ? `${-t} BC` : t < 1000 ? `AD ${t}` : `${t}`);

/** Each deck once, in its first region, sorted by year. */
function decksByRegion(tour: Tour) {
  return tour.continents.map((region) => ({
    region,
    decks: tour.decks.filter((d) => d.year != null && tour.continentOf(d).id === region.id).sort((a, b) => a.year! - b.year!),
  }));
}

type Props = { tour: Tour; mode: TourMode; selected: string; onPick(id: string): void };

/**
 * The past's decks at their years, one lane per region, for a wide screen. Decks too close to share a row stack up
 * inside their lane. The picked deck, and the one under the pointer, carries its name and year.
 */
export function TourTimeline({ tour, mode, selected, onPick }: Props) {
  const lanes = useMemo(() => decksByRegion(tour), [tour]);
  return (
    <div className="tl" aria-label="Timeline">
      <h3 className="tl-head">Timeline</h3>
      <p className="tl-lead">Every deck at its year, one lane per region. The scale stretches where the decks crowd.</p>
      <div className="tl-axis" aria-hidden="true">
        {TICKS.map((t) => (
          <span key={t} style={{ left: `${position(t) * 100}%` }}>
            {tickLabel(t)}
          </span>
        ))}
      </div>
      <div className="tl-lanes">
        {TICKS.map((t) => (
          <i key={t} className="tl-grid" style={{ left: `calc(var(--tl-label) + (100% - var(--tl-label)) * ${position(t)})` }} aria-hidden="true" />
        ))}
        {lanes.map(({ region, decks }) => (
          <Lane key={region.id} tour={tour} mode={mode} region={region} decks={decks} selected={selected} onPick={onPick} />
        ))}
      </div>
    </div>
  );
}

function Lane({ tour, mode, region, decks, selected, onPick }: { tour: Tour; mode: TourMode; region: TourNode; decks: TourNode[]; selected: string; onPick(id: string): void }) {
  // stack the dots: each goes in the first row whose last dot it clears (a fraction of the lane, about a dot apart);
  // when all three rows are taken it goes in the one whose last dot is furthest back, overlapping it
  const rows: number[] = [];
  const placed = decks.map((d) => {
    const x = position(d.year!);
    let row = rows.findIndex((last) => x - last > 0.03);
    if (row === -1) row = rows.length < MAX_ROWS ? rows.length : rows.indexOf(Math.min(...rows));
    rows[row] = x;
    return { d, x, row };
  });
  const height = MAX_ROWS * ROW + 2 * LANE_PAD;
  return (
    <section className="tl-lane" style={{ "--c": tour.colorOf(region), height } as CSSProperties} aria-label={region.name}>
      <button type="button" className="tl-region" aria-pressed={selected === region.id} onClick={() => onPick(region.id)}>
        {region.name}
      </button>
      <div className="tl-track">
        {placed.map(({ d, x, row }) => {
          const st = tour.status(d.id, mode);
          const picked = selected === d.id;
          return (
            <button
              key={d.id}
              type="button"
              className={`tl-dot node ${d.kind} ${st}${picked ? " sel" : ""}`}
              style={{ left: `calc(${x * 100}% - ${DOT / 2}px)`, top: LANE_PAD + row * ROW }}
              aria-pressed={picked}
              aria-label={`${d.name}, ${yearText(d.year!)}, ${KIND_NAME[d.kind]}`}
              title={`${d.name} · ${yearText(d.year!)}`}
              onClick={() => onPick(d.id)}
            >
              <DeckFace tour={tour} node={d} status={st} size={DOT - 4} />
              {/* shown for the picked deck, and on hover or focus (tour.css), so the tags don't bury each other */}
              <span className="tl-tag" aria-hidden="true">
                {d.name} · {yearText(d.year!)}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/** The phone timeline's era headings: the first year of each, and its label. */
const ERAS: [number, string][] = [
  [-Infinity, "Before 500 BC"],
  [-500, "500 BC to AD 500"],
  [500, "500 to 1000"],
  [1000, "1000 to 1500"],
  [1500, "1500 to 1750"],
  [1750, "1750 to 1950"],
];
const eraOf = (year: number) => ERAS.filter(([from]) => year >= from).length - 1;

/**
 * The timeline on a phone: the decks run down the page in year order under era headings, on a line with a dot in
 * each deck's region colour. Chips filter it to one region.
 */
export function TourTimelineList({ tour, mode, selected, onPick }: Props) {
  const [region, setRegion] = useState("all");
  const dated = tour.decks.filter((d) => d.year != null);
  const decks = dated
    .filter((d) => region === "all" || d.parents.includes(region) || tour.continentOf(d).id === region)
    .sort((a, b) => a.year! - b.year!);
  const rows: ReactNode[] = [];
  let era = -1;
  for (const d of decks) {
    const e = eraOf(d.year!);
    if (e !== era) {
      era = e;
      rows.push(
        <h3 key={`era-${e}`} className="tl-era">
          {ERAS[e][1]}
        </h3>,
      );
    }
    const st = tour.status(d.id, mode);
    // the status without the year, which the row already leads with
    const status = tour.subText(d.id, mode).split(" · ").slice(1).join(" · ");
    rows.push(
      <button
        key={d.id}
        type="button"
        className={`tl-row ${st}`}
        style={{ "--c": tour.colorOf(tour.continentOf(d)) } as CSSProperties}
        aria-pressed={selected === d.id}
        onClick={() => onPick(d.id)}
      >
        <span className="tl-year">{yearText(d.year!)}</span>
        <span className="tl-pin" aria-hidden="true" />
        <span className={`node ${d.kind} ${st}`}>
          <DeckFace tour={tour} node={d} status={st} size={32} />
        </span>
        <span className="txt">
          <b>{d.name}</b>
          <span>
            {KIND_NAME[d.kind]} · {tour.continentOf(d).name}
            {status ? ` · ${status}` : ""}
          </span>
        </span>
      </button>,
    );
  }
  return (
    <div className="tl-list" aria-label="Timeline">
      <div className="tl-regions" role="group" aria-label="Region">
        <button type="button" aria-pressed={region === "all"} onClick={() => setRegion("all")}>
          All <i>{dated.length}</i>
        </button>
        {tour.continents.map((c) => (
          <button key={c.id} type="button" aria-pressed={region === c.id} style={{ "--c": tour.colorOf(c) } as CSSProperties} onClick={() => setRegion(c.id)}>
            <b aria-hidden="true" />
            {c.name}
          </button>
        ))}
      </div>
      <div className="tl-spine">{rows}</div>
    </div>
  );
}
