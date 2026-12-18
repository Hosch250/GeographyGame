/** What the stamp shapes and marks mean. */
export function StampKey() {
  return (
    <div className="stamp-key">
      <span>
        <i className="key-shape" aria-hidden="true" /> Border chain
      </span>
      <span>
        <i className="key-shape sq" aria-hidden="true" /> Trip
      </span>
      <span>
        <i className="key-shape trail" aria-hidden="true" /> Trail
      </span>
      <span>
        <i className="key-shape journey" aria-hidden="true" /> Journey
      </span>
      <span>★ Won there</span>
      <span>Dashed: not finished yet</span>
      <span>🏡 🗝️ 🏛️ Local, Resident, Native: 3, 5 or 10 in a row</span>
    </div>
  );
}
