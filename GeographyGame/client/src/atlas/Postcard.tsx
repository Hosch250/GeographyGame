import { useState } from "react";
import { LINK_KIND_NAME, LINK_SCENES, sceneSvg, themeOf, type LinkKind } from "./themes";

const WHY: Record<string, string> = { landscape: "Landscape", exports: "What it lives from" };

/**
 * The landscape postcard above a place's details: one scene per theme, with a chip per theme to flip between them.
 * Scenes are static artwork from themes.ts, never user data.
 */
export function Postcard({ themes }: { themes: string[] }) {
  const [i, setI] = useState(0);
  const cur = Math.min(i, themes.length - 1);
  return (
    <div className="ac-card">
      <div className="ac-scenes" style={{ transform: `translateX(${-cur * 100}%)` }}>
        {themes.map((t) => (
          <svg key={t} className="ac-scene" viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: sceneSvg(t) }} />
        ))}
      </div>
      <div className="ac-shade" />
      <div className="ac-chips">
        {themes.map((t, j) => (
          <button
            key={t}
            type="button"
            className={`ac-chip${j === cur ? " on" : ""}`}
            aria-pressed={j === cur}
            title={`${WHY[themeOf(t).why] ?? "Theme"}: ${themeOf(t).name}`}
            onClick={() => setI(j)}
          >
            {themeOf(t).name}
          </button>
        ))}
      </div>
    </div>
  );
}

/** The postcard for a transport link: one scene for its kind. */
export function LinkPostcard({ kind }: { kind: LinkKind }) {
  return (
    <div className="ac-card">
      <div className="ac-scenes">
        <svg className="ac-scene" viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: LINK_SCENES[kind] }} />
      </div>
      <div className="ac-shade" />
      <div className="ac-chips">
        <span className="ac-chip on">Transport · {LINK_KIND_NAME[kind]}</span>
      </div>
    </div>
  );
}
