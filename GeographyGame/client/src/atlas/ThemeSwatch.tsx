import { useId } from "react";
import { patternMarkup, themeOf } from "./themes";

/** A small sample of a subregion theme's fill pattern, for map keys. */
export function ThemeSwatch({ theme }: { theme: string }) {
  const id = `sw-${theme}-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const t = themeOf(theme);
  const html = patternMarkup(id, [theme], t.base, () => t.ink).replace("<pattern ", '<pattern patternTransform="scale(.6875)" ');
  return (
    <svg viewBox="0 0 22 14" width="22" height="14" aria-hidden="true">
      <defs dangerouslySetInnerHTML={{ __html: html }} />
      <rect width="22" height="14" fill={`url(#${id})`} />
    </svg>
  );
}
