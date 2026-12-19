import type { ReactNode } from "react";
import { fmtArea, fmtDensity, ordinal } from "./format";
import { SourceRef } from "./SourceRef";
import type { CountryFacts, Profile, Rank } from "./types";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="pd-row">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

/** "Pretoria (administrative capital); Cape Town (legislative capital)" → one line per capital, the aside dimmed. */
function capitalParts(name: string) {
  return name
    .split(/;\s*|(?<=\)),\s*/)
    .filter(Boolean)
    .map((part) => {
      const m = /^([^(]+?)\s*\((.+)\)\.?$/.exec(part);
      const main = m ? m[1] : part;
      return { main: main.charAt(0).toUpperCase() + main.slice(1), aside: m ? m[2] : null };
    });
}

function areaRankText({ rank, of }: Rank): string {
  if (rank === 1) return `Largest of ${of} in this deck`;
  if (rank === of) return `Smallest of ${of} in this deck`;
  return `${ordinal(rank)} largest of ${of} in this deck`;
}

/** A note that only repeats the count ("Canada has six time zones.") adds nothing. */
const sayMore = (note: string) => !/^[^,;]* has \w+ time zones\.?$/.test(note);

type SimilarProps = { place: { code: string; name: string }; first: boolean; onSelectPlace?: (code: string) => void };

function SimilarArea({ place, first, onSelectPlace }: SimilarProps) {
  return (
    <>
      {first ? "About" : "about"} the size of{" "}
      {onSelectPlace ? (
        <button type="button" className="pd-link" title={`${place.name} in the guidebook`} onClick={() => onSelectPlace(place.code)}>
          {place.name}
        </button>
      ) : (
        place.name
      )}
    </>
  );
}

/** The almanac box after the blurb: capital, size, languages, money and clocks. Rows without data are left out. */
export function AtAGlance({ facts, profile, onSelectPlace }: { facts: CountryFacts; profile: Profile; onSelectPlace?: (code: string) => void }) {
  const { sources } = facts;
  const { capital, area, density, languages, currency, timeZones, callingCode, webDomain, deckRanks } = profile;

  const rows = [
    capital && (
      <Row key="capital" label={capitalParts(capital.name).length > 1 ? "Capitals" : "Capital"}>
        {capitalParts(capital.name).map((part, i, all) => (
          <span key={i} className="pd-line">
            <b>{part.main}</b>
            {part.aside && <span className="pd-aside"> ({part.aside})</span>}
            {i === all.length - 1 && <SourceRef index={capital.source} sources={sources} />}
          </span>
        ))}
        {capital.note && <span className="pd-note">{capital.note}.</span>}
      </Row>
    ),
    area && (
      <Row key="area" label="Area">
        <b>{fmtArea(area.value)}</b>
        {area.year != null && <span className="pd-meta"> · {area.year}</span>}
        <SourceRef index={area.source} sources={sources} />
        {(deckRanks.area || deckRanks.similarArea) && (
          <span className="pd-note">
            {deckRanks.area && areaRankText(deckRanks.area)}
            {deckRanks.area && deckRanks.similarArea && ", "}
            {deckRanks.similarArea && (
              <SimilarArea place={deckRanks.similarArea} first={!deckRanks.area} onSelectPlace={onSelectPlace} />
            )}
          </span>
        )}
      </Row>
    ),
    density && (
      <Row key="density" label="Density">
        <b>{fmtDensity(density.value)}</b>
        <span className="pd-meta">
          {" "}
          · {density.year != null ? `${density.year}, ` : ""}from population and area
        </span>
      </Row>
    ),
    languages && languages.items.length > 0 && (
      <Row key="languages" label={languages.items.length > 1 ? "Languages" : "Language"}>
        <span className="pd-inline">
          {languages.items.map((item) => (
            <span key={item.name}>
              <bdi>{item.name}</bdi>
              {item.share != null && <span className="pd-aside"> {item.share}%</span>}
            </span>
          ))}
        </span>
        {languages.year != null && <span className="pd-meta"> · {languages.year}</span>}
        <SourceRef index={languages.source} sources={sources} />
      </Row>
    ),
    currency && currency.items.length > 0 && (
      <Row key="currency" label={currency.items.length > 1 ? "Currencies" : "Currency"}>
        <span className="pd-inline">
          {currency.items.map((item) => (
            <span key={item.name}>
              <bdi>{item.name}</bdi>
              {item.code && <span className="pd-aside"> {item.code}</span>}
            </span>
          ))}
        </span>
        <SourceRef index={currency.source} sources={sources} />
      </Row>
    ),
    timeZones && (
      <Row key="time" label="Time zone">
        <b>{timeZones.capital}</b>
        {timeZones.count != null && timeZones.count > 1 && (
          <span className="pd-aside"> in the capital · {timeZones.count} zones in all</span>
        )}
        <SourceRef index={timeZones.source} sources={sources} />
        {timeZones.note && sayMore(timeZones.note) && <span className="pd-note">{timeZones.note}</span>}
      </Row>
    ),
    (callingCode || webDomain) && (
      <Row key="codes" label="Codes">
        <span className="pd-codes">
          {callingCode && (
            <span>
              <span className="pd-aside">phone </span>
              {callingCode.value}
              <SourceRef index={callingCode.source} sources={sources} />
            </span>
          )}
          {webDomain && (
            <span>
              <span className="pd-aside">web </span>
              {webDomain.value}
              <SourceRef index={webDomain.source} sources={sources} />
            </span>
          )}
        </span>
      </Row>
    ),
  ].filter(Boolean);

  if (rows.length === 0) {
    return null;
  }
  return (
    <section className="pd-sec">
      <h4>At a glance</h4>
      <dl className="pd-facts">{rows}</dl>
    </section>
  );
}
