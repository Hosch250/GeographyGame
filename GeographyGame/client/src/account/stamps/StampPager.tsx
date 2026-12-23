type Props = { at: number; count: number; onPage(index: number): void };

/** Back and next buttons for turning the stamp book's pages. */
export function StampPager({ at, count, onPage }: Props) {
  return (
    <div className="stamp-turn">
      <button type="button" className="pbtn alt" disabled={at === 0} onClick={() => onPage(at - 1)}>
        <span aria-hidden="true">‹ </span>Back
      </button>
      <span>
        Page {at + 1} of {count}
      </span>
      <button type="button" className="pbtn alt" disabled={at === count - 1} onClick={() => onPage(at + 1)}>
        Next<span aria-hidden="true"> ›</span>
      </button>
    </div>
  );
}
