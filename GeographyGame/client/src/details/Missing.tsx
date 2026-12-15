import type { ReactNode } from "react";
import { isDated } from "./format";
import type { CountryFacts } from "./types";

const wikiSearch = (name: string) => `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(name)}`;

/** Stands in for a figure no allowed source gives, with a way to read about the place instead. */
export function Missing({ children, facts, name }: { children: ReactNode; facts: CountryFacts; name: string }) {
  const url = facts.article?.url ?? wikiSearch(name);
  return (
    <div className="pd-missing">
      {children}{" "}
      <a href={url} target="_blank" rel="noopener noreferrer">
        Read about {facts.article?.title ?? name} on Wikipedia
      </a>
    </div>
  );
}

/** The year a figure describes, flagged when it's more than five years old. */
export function YearTag({ year }: { year: number | null }) {
  if (year == null) {
    return <span className="pd-meta">year not given</span>;
  }
  return isDated(year) ? <span className="pd-dated">DATED · {year}</span> : <span className="pd-meta">{year}</span>;
}
