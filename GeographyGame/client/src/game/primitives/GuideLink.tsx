/** "?" in the game's top panel: the guide, in a new tab so the game stays open. */
export function GuideLink() {
  return (
    <a className="guide-btn" href="/guide" target="_blank" rel="noopener" title="How to play (opens in a new tab)" aria-label="How to play">
      ?
    </a>
  );
}
