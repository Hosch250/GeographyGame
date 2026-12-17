import type { PileSource } from "../../api/types";
import { Pile } from "./Pile";

const SOURCES: PileSource[] = ["Deck", "Discard1", "Discard2", "Discard3"];

/** The deck and the three discard piles, wired to the game actions. */
export function Piles({ width, short, tapToPreview }: { width: number; short?: boolean; tapToPreview?: boolean }) {
  return (
    <div className={`piles ${short ? "short" : ""}`}>
      {SOURCES.map((source) => (
        <Pile key={source} source={source} width={width} short={short} tapToPreview={tapToPreview} />
      ))}
    </div>
  );
}
