import type { Source } from "./types";

/** A numbered citation, [n], linking to the source it indexes. */
export function SourceRef({ index, sources }: { index: number | null | undefined; sources: Source[] }) {
  if (index == null) {
    return null;
  }
  const source = sources[index];
  if (!source) {
    return null;
  }
  return (
    <sup className="pd-ref">
      <a href={source.url} target="_blank" rel="noopener noreferrer" title={source.label}>
        [{index + 1}]
      </a>
    </sup>
  );
}
