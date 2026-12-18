type Props = { at: number; count: number; onPage(index: number): void };

/** Back and next buttons for turning the stamp book's pages. */
export function StampPager({ at, count, onPage }: Props) {
  return (
    <div className="stamp-turn">
      <button type="button" className="pbtn alt" disabled={at === 0} onClick={() => onPage(at - 1)} aria-label="Previous page">
        ‹ Back
      </button>
      <span>
        Page {at + 1} of {count}
      </span>
      <button type="button" className="pbtn alt" disabled={at === count - 1} onClick={() => onPage(at + 1)} aria-label="Next page">
        Next ›
      </button>
    </div>
  );
}
