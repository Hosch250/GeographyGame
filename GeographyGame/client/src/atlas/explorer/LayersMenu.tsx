import { isFlatMode } from "../climate";
import { FILL_MODES } from "../fillModes";
import type { FillMode } from "../MapView";
import { Caret } from "../../ui/Caret";

type Props = {
  open: boolean;
  onOpen(open: boolean): void;
  mode: FillMode;
  onMode(mode: FillMode): void;
  /** Whether a deck is shown: only then can all its links be drawn. */
  hasDeck: boolean;
  net: boolean;
  onNet(net: boolean): void;
  showKey: boolean;
  onShowKey(show: boolean): void;
};

/** The Layers menu: how places are filled, and whether to draw every link and the key. */
export function LayersMenu({ open, onOpen, mode, onMode, hasDeck, net, onNet, showKey, onShowKey }: Props) {
  return (
    <div className={`layers${open ? " open" : ""}`}>
      <button type="button" className="iconbtn" aria-haspopup="true" aria-expanded={open} onClick={() => onOpen(!open)}>
        Layers <Caret />
      </button>
      {open && (
        <>
          <div className="menu-scrim" onPointerDown={() => onOpen(false)} />
          <div className="glass menu" role="menu">
            <h6>Fill places by</h6>
            <div className="seg grid">
              {FILL_MODES.map((m) => (
                <button key={m.k} type="button" aria-pressed={mode === m.k} title={m.title} onClick={() => onMode(m.k)}>
                  {m.label}
                </button>
              ))}
            </div>
            <button type="button" className="tog" aria-pressed={net && hasDeck} disabled={!hasDeck} onClick={() => onNet(!net)}>
              All links in the deck <i />
            </button>
            <button type="button" className="tog" aria-pressed={showKey || isFlatMode(mode)} disabled={isFlatMode(mode)} onClick={() => onShowKey(!showKey)}>
              Show key <i />
            </button>
            {!hasDeck && <p className="hint">Pick a deck to draw all its links.</p>}
          </div>
        </>
      )}
    </div>
  );
}
