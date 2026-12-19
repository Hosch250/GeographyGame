/** A river, road or railway on its course; a railway gets its ties. */
export function TLine({ d, kind }: { d: string; kind: string }) {
  return (
    <>
      {kind === "rail" && <path className="tl ties" d={d} />}
      <path className={`tl ${kind}`} d={d} />
    </>
  );
}
