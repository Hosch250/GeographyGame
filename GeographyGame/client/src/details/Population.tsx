import { fmtDollars, fmtNumber, fmtPercent, fmtYears, ordinal } from "./format";
import { Missing, YearTag } from "./Missing";
import { SourceRef } from "./SourceRef";
import type { CountryFacts, Figure, Rank, Source } from "./types";

function rankText({ rank, of }: Rank): string {
  if (rank === 1) return `most populous of ${of} in this deck`;
  if (rank === of) return `least populous of ${of} in this deck`;
  return `${ordinal(rank)} most populous of ${of} in this deck`;
}

function Fact({ figure, label, format, sources }: { figure: Figure; label: string; format: (v: number) => string; sources: Source[] }) {
  return (
    <div className="pd-fact">
      <div className="v">{format(figure.value)}</div>
      <div className="k">{label}</div>
      <div className="v2">
        {figure.year ?? "year not given"}
        <SourceRef index={figure.source} sources={sources} />
      </div>
    </div>
  );
}

/** Head count, its deck rank, how people live (towns, lifespan, income) and the largest cities. */
export function PopulationSection({ facts }: { facts: CountryFacts }) {
  const { sources } = facts;
  const profile = facts.profile;
  const rank = profile?.deckRanks.population ?? null;
  const facts3 = [
    profile?.urbanShare && { key: "urban", figure: profile.urbanShare, label: "urban population", format: fmtPercent },
    profile?.lifeExpectancy && { key: "life", figure: profile.lifeExpectancy, label: "life expectancy", format: fmtYears },
    profile?.gdpPerPerson && { key: "gdp", figure: profile.gdpPerPerson, label: "GDP per person", format: fmtDollars },
  ].filter((f) => !!f);
  // a city-state whose one city is its capital (Vatican City, Monaco) has nothing to add here
  const list = profile?.cities?.items ?? [];
  const cities = profile?.cities && (list.length > 1 || (list.length === 1 && !list[0].capital)) ? profile.cities : null;

  return (
    <section className="pd-sec">
      <h4>Population</h4>
      {facts.population ? (
        <>
          <div className="pd-big">{fmtNumber(facts.population.value)}</div>
          <div className="pd-meta">
            {facts.population.year != null ? `${facts.population.year} estimate` : "Year not given"}
            <SourceRef index={facts.population.source} sources={sources} />
            {rank && <> · {rankText(rank)}</>}
          </div>
        </>
      ) : (
        <Missing facts={facts} name={facts.name}>
          Not listed by an allowed source.
        </Missing>
      )}
      {facts3.length > 0 && (
        <div className="pd-clim pd-people">
          {facts3.map(({ key, ...f }) => (
            <Fact key={key} {...f} sources={sources} />
          ))}
        </div>
      )}
      {cities && (
        <>
          <div className="pd-subh">
            {cities.items.length > 1 ? "Largest cities" : "Main town"} <YearTag year={cities.year} />
            <SourceRef index={cities.source} sources={sources} />
          </div>
          <ol className="pd-cities">
            {cities.items.map((city) => (
              <li key={city.name}>
                <span>
                  {city.name}
                  {city.capital && <span className="pd-tag">capital</span>}
                </span>
                <b>{fmtNumber(city.population)}</b>
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
}
