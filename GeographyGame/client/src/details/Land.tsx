import { fmtMetres } from "./format";
import { SourceRef } from "./SourceRef";
import type { CountryFacts, Point, Profile } from "./types";

function Height({ label, point }: { label: string; point: Point }) {
  return (
    <div className="pd-fact">
      <div className="k">{label}</div>
      <div className="v">{fmtMetres(point.metres)}</div>
      <div className="v2">{point.name}</div>
    </div>
  );
}

/**
 * The lie of the land in words (terrain and climate), its highest and lowest points, and what it yields. Sits just before
 * the climate figures, so the climate summary here reads as their introduction.
 */
export function LandSection({ facts, profile }: { facts: CountryFacts; profile: Profile }) {
  const { sources } = facts;
  const { terrain, climateSummary, elevation, resources } = profile;
  const heights = elevation && (elevation.highest || elevation.lowest) ? elevation : null;
  const items = resources?.items.filter((item) => item.trim() !== "") ?? [];
  const negligible = resources?.negligible && items.length === 0;
  if (!terrain && !climateSummary && !heights && items.length === 0 && !negligible) {
    return null;
  }

  return (
    <section className="pd-sec">
      <h4>Land</h4>
      {terrain && (
        <p className="pd-runin">
          <b>Terrain.</b> {terrain.text}
          <SourceRef index={terrain.source} sources={sources} />
        </p>
      )}
      {climateSummary && (
        <p className="pd-runin">
          <b>Climate.</b> {climateSummary.text}
          <SourceRef index={climateSummary.source} sources={sources} />
        </p>
      )}
      {heights && (
        <>
          <div className="pd-subh">
            Elevation
            <SourceRef index={heights.source} sources={sources} />
          </div>
          <div className="pd-clim pd-heights">
            {heights.highest && <Height label="highest point" point={heights.highest} />}
            {heights.lowest && <Height label="lowest point" point={heights.lowest} />}
          </div>
        </>
      )}
      {resources && items.length > 0 && (
        <>
          <div className="pd-subh">
            Natural resources
            <SourceRef index={resources.source} sources={sources} />
          </div>
          <div className="pd-chips">
            {items.map((item) => (
              <span key={item} className="pd-chip plain">
                {item}
              </span>
            ))}
          </div>
        </>
      )}
      {resources && negligible && (
        <p className="pd-runin">
          <b>Natural resources.</b> None of any significance.
          <SourceRef index={resources.source} sources={sources} />
        </p>
      )}
    </section>
  );
}
