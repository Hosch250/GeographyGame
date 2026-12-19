import type { Pt } from "../geo";

/** A transport link's name in a pill at its anchor. */
export function NameTag({ at: [x, y], text }: { at: Pt; text: string }) {
  const w = 22 + text.length * 6.6;
  return (
    <g className="tname" transform={`translate(${x} ${y})`}>
      <g>
        <rect x={-w / 2} y={-11} width={w} height={22} rx={11} />
        <text y={0.5}>{text}</text>
      </g>
    </g>
  );
}
