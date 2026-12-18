import type { Source } from "./types";

/** The numbered list the sheet's source marks point to. */
export function SourcesSection({ sources }: { sources: Source[] }) {
  if (sources.length === 0) {
    return null;
  }
  return (
    <section className="pd-sec">
      <h4>Sources</h4>
      <ol className="pd-sources">
        {sources.map((s, i) => (
          <li key={i}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
