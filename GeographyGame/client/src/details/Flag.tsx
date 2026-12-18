import type { CountryFacts, TransportFacts } from "./types";

type Props = { facts: CountryFacts | TransportFacts | undefined; name: string };

/** A small flag pinned to the outline's corner; it links to where the image comes from. */
export function Flag({ facts, name }: Props) {
  const flag = facts && !facts.transport ? facts.profile?.flag : null;
  const source = flag ? facts?.sources[flag.source] : undefined;
  if (!flag) {
    return null;
  }
  const img = <img className="pd-flag" src={flag.image} alt={`Flag of ${name}`} loading="lazy" />;
  return source ? (
    <a className="pd-flagwrap" href={source.url} target="_blank" rel="noopener noreferrer" title={`Flag: ${source.label}`}>
      {img}
    </a>
  ) : (
    <span className="pd-flagwrap">{img}</span>
  );
}
