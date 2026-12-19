import type { ReactNode } from "react";
import { fmtM, placeHeight } from "../altitude";
import { MONTHS, MONTHS_SHORT, yearRain, ZONES } from "../climate";
import { holidayDate, holidaysIn } from "../holidays/catalog";
import type { Atlas } from "../data";
import type { FillMode } from "../MapView";
import type { Target } from "../target";
import { LINK_KIND_NAME, linkKind, themeOf } from "../themes";
import { isLink } from "./shared";

const fmtC = (c: number) => `${c.toFixed(1).replace(/\.0$/, "").replace("-", "−")} °C`;
const fmtMm = (mm: number) => `${Math.round(mm).toLocaleString("en-US")} mm`;
const argMax = (xs: number[]) => xs.indexOf(Math.max(...xs));
const argMin = (xs: number[]) => xs.indexOf(Math.min(...xs));

type Props = { atlas: Atlas; target: Target | null; deckId: string | null; mode: FillMode; month: number };

/** What the hovered place or link is: for a place, a line for the colour mode, its decks and its connections. */
export function HoverTip({ atlas, target: t, deckId, mode, month }: Props) {
  if (!t) return null;
  if (t.t === "link") {
    const d = atlas.deckById[t.d], tl = d?.tile[t.c];
    if (!tl) return null;
    const n = [...d.adj[t.c]].filter((x) => !isLink(x)).length;
    return (
      <>
        <b>{tl.n}</b>
        <span>
          Transport · {LINK_KIND_NAME[linkKind(tl.n)]} · {d.name}
          <br />
          Joins {n} places · click for details
        </span>
      </>
    );
  }
  const p = atlas.places[t.c];
  if (!p) return null;
  if (!p.decks.length) return (<><b>{p.name}</b><span>Not in any deck</span></>);
  const ds = p.decks.map((x) => `${x.d.name}${x.copies > 1 ? " ×" + x.copies : ""}`).join(", ");
  const n = new Set(p.decks.filter((x) => !deckId || x.d.id === deckId).flatMap((x) => [...x.d.adj[t.c]])).size;
  const cl = p.climate;
  let line: ReactNode = p.themes.map((x) => themeOf(x).name).join(" · ");
  if (mode === "temp") {
    line = cl ? (
      <>
        {MONTHS[month]}: <b>{fmtC(cl.t[month])}</b> · coldest {MONTHS_SHORT[argMin(cl.t)]} {fmtC(Math.min(...cl.t))}, warmest {MONTHS_SHORT[argMax(cl.t)]} {fmtC(Math.max(...cl.t))}
      </>
    ) : "No climate data";
  } else if (mode === "rain") {
    line = cl ? (
      <>
        {MONTHS[month]}: <b>{fmtMm(cl.r[month])}</b> · {fmtMm(yearRain(cl))} a year · wettest {MONTHS[argMax(cl.r)]} ({fmtMm(Math.max(...cl.r))}), driest {MONTHS[argMin(cl.r)]} ({fmtMm(Math.min(...cl.r))})
      </>
    ) : "No climate data";
  } else if (mode === "zone") {
    line = cl ? (
      <>
        <b>{ZONES[cl.z].name}</b> · {ZONES[cl.z].why.toLowerCase()}
      </>
    ) : "No climate data";
  } else if (mode === "alt") {
    const m = placeHeight(t.c);
    line = m != null ? <>Typical height <b>{fmtM(m)}</b></> : "No height data";
  } else if (mode === "holiday") {
    const all = p.holidays ?? [];
    const now = holidaysIn(all, month);
    const rest = all.filter((h) => h.m !== month);
    line = all.length ? (
      <>
        {now.length ? (
          now.map((h) => (
            <span key={h.k} style={{ display: "block" }}>
              <b>{h.name}</b>, {holidayDate(h)}
            </span>
          ))
        ) : (
          <span style={{ display: "block" }}>Nothing big in {MONTHS[month]}</span>
        )}
        {rest.length > 0 && (
          <span style={{ display: "block" }}>
            {now.length ? "Also" : "Its holidays"}: {rest.map((h) => `${h.name}, ${holidayDate(h)}`).join("; ")}
          </span>
        )}
      </>
    ) : (
      "No holidays listed"
    );
  }
  return (
    <>
      <b>{p.name}</b>
      <span>
        {line}
        <br />
        {ds}
        <br />
        {n} connection{n === 1 ? "" : "s"} · click for details
      </span>
    </>
  );
}
