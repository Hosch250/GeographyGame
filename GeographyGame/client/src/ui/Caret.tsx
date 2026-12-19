const TURN = { down: 0, up: 180, right: -90, left: 90 };

/** A chevron for menus and panels that open and close: drawn, so it stays clear at any font size. */
export function Caret({ dir = "down", className = "" }: { dir?: keyof typeof TURN; className?: string }) {
  return (
    <svg className={`caret ${className}`.trim()} viewBox="0 0 16 16" aria-hidden="true" style={{ rotate: `${TURN[dir]}deg` }}>
      <path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
