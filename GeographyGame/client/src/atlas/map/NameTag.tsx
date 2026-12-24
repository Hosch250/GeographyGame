import type { Pt } from "../geo";
import { useTextWidth } from "./useTextWidth";

/** A transport link's name in a pill at its anchor. */
export function NameTag({ at: [x, y], text }: { at: Pt; text: string }) {
  const { ref, width } = useTextWidth(text, text.length * 7.2);
  const w = width + 22;
  return (
    <g className="tname" transform={`translate(${x} ${y})`}>
      <g>
        <rect x={-w / 2} y={-11} width={w} height={22} rx={11} />
        <text ref={ref} y={0.5}>{text}</text>
      </g>
    </g>
  );
}
