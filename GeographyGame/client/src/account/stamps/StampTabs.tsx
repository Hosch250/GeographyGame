import type { CSSProperties } from "react";
import { REGIONS } from "../../HomePage/regions";
import { textSafe } from "../../ui/contrast";
import type { StampPageData } from "./stampPages";

type Props = { pages: StampPageData[]; at: number; onPage(index: number): void };

/** One tab per continent, opening the book at that continent's first page. */
export function StampTabs({ pages, at, onPage }: Props) {
  const current = pages[at].region.tileSet;
  return (
    <nav className="stamp-tabs" aria-label="Continents">
      {REGIONS.map((region) => {
        const first = pages.findIndex((p) => p.region.tileSet === region.tileSet);
        if (first < 0) return null;
        const { got, total } = pages[first];
        const on = current === region.tileSet;
        return (
          <button
            key={region.tileSet}
            type="button"
            className={`stamp-tab${on ? " on" : ""}`}
            style={{ "--c": textSafe(region.color) } as CSSProperties}
            aria-current={on ? "page" : undefined}
            onClick={() => onPage(first)}
          >
            {region.name}
            <small>
              {got}/{total}
            </small>
          </button>
        );
      })}
    </nav>
  );
}
