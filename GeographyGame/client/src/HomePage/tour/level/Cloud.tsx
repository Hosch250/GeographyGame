import { CLOUD_TOP, TOP_Y, type CloudLayout } from "./levelLayout";

type Props = {
  cloud: CloudLayout;
  /** Where the line from the top deck starts. */
  parentX: number;
  /** Whether any deck in the cloud can be played: if not, it's drawn grey and dashed. */
  live: boolean;
  color: string;
};

/** A group's cloud on the level's backdrop, with its label and the line down to it from the top deck. */
export function Cloud({ cloud: { title, decks, cx, w, h }, parentX, live, color }: Props) {
  const dash = live ? undefined : "4 5";
  const y1 = TOP_Y + 74;
  const y2 = CLOUD_TOP;
  return (
    <g>
      <rect
        x={cx - w / 2}
        y={CLOUD_TOP}
        width={w}
        height={h}
        rx={Math.min(60, w / 2)}
        fill={color}
        fillOpacity={live ? 0.07 : 0.04}
        stroke={color}
        strokeOpacity={live ? 0.4 : 0.55}
        strokeDasharray={dash}
      />
      <path
        d={`M${parentX},${y1} C${parentX},${(y1 + y2) / 2} ${cx},${(y1 + y2) / 2} ${cx},${y2}`}
        fill="none"
        stroke={color}
        strokeWidth={live ? 2.5 : 1.5}
        strokeDasharray={dash}
        opacity={0.8}
      />
      <text x={cx - w / 2 + 24} y={CLOUD_TOP - 10} className="cloud-label">
        {title.toUpperCase()} · {decks.length}
      </text>
    </g>
  );
}
