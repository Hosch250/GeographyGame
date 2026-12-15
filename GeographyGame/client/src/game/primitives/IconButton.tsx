/** The fixed icon set: a chevron always points the way the panel will move when clicked. */
export type IconName = "collapse-left" | "expand-right" | "collapse-down" | "expand-up" | "collapse-up" | "expand-down";

/** Rotation of the downward chevron for each icon. */
const ROTATION = {
  "collapse-left": 90,
  "expand-right": -90,
  "collapse-down": 0,
  "expand-up": 180,
  "collapse-up": 180,
  "expand-down": 0,
} satisfies Record<IconName, number>;

/** A downward chevron sized to the font, like an inline icon. */
function Chevron({ rotate }: { rotate: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      style={{ display: "inline-block", flexShrink: 0, transform: rotate ? `rotate(${rotate}deg)` : undefined }}
    >
      <path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z" />
    </svg>
  );
}

type Props = {
  icon: IconName;
  title: string;
  onClick(): void;
  size?: "sm" | "md";
  expanded?: boolean;
};

export function IconButton({ icon, title, onClick, size = "md", expanded }: Props) {
  return (
    <button
      type="button"
      className={`icon-btn ${size === "sm" ? "sm" : ""}`}
      title={title}
      aria-label={title}
      aria-expanded={expanded}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <Chevron rotate={ROTATION[icon]} />
    </button>
  );
}
