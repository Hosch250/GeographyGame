import { Missing } from "./Missing";
import { SourceRef } from "./SourceRef";
import type { CountryFacts } from "./types";

type Props = {
  facts: CountryFacts;
  /** With a blurb at the top, the culture summary would repeat it, so it's left out. */
  hasBlurb: boolean;
};

/** A short culture summary and links to articles on the country's culture. */
export function CultureSection({ facts, hasBlurb }: Props) {
  const { culture } = facts;
  if (!culture) {
    return hasBlurb ? null : (
      <section className="pd-sec">
        <h4>Culture</h4>
        <Missing facts={facts} name={facts.name}>
          No culture summary from an allowed source.
        </Missing>
      </section>
    );
  }
  const summary = !hasBlurb && culture.summary;
  if (!summary && culture.sections.length === 0) {
    return null;
  }
  return (
    <section className="pd-sec">
      <h4>Culture</h4>
      {summary && (
        <p className="pd-summary">
          {summary}
          <SourceRef index={culture.source} sources={facts.sources} />
        </p>
      )}
      {culture.sections.length > 0 && (
        <div className="pd-chips">
          {culture.sections.map((s) => (
            <a key={s.url} className="pd-chip" href={s.url} target="_blank" rel="noopener noreferrer">
              {s.title} ↗
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
