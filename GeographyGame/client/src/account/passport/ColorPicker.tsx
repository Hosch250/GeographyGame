import type { CSSProperties } from "react";
import { ACCOUNT_COLORS } from "../../api/account";

type Props = { color: string; onPick(color: string): void };

/** The player's colour, picked from the account colours. */
export function ColorPicker({ color, onPick }: Props) {
  return (
    <span className="swatches" role="radiogroup" aria-label="Your colour">
      {ACCOUNT_COLORS.map((c, i) => (
        <button
          key={c}
          type="button"
          role="radio"
          aria-checked={color === c}
          aria-label={`Colour ${i + 1}`}
          className="sw"
          style={{ "--c": c } as CSSProperties}
          onClick={() => onPick(c)}
        />
      ))}
    </span>
  );
}
