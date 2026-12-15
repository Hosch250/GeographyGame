import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * The hand-written entries in blurbs/<deck>.json ({ "<tile code>": "text" }), by deck. A missing or unreadable file
 * gives an empty set, so tiles whose entry isn't written yet just have no blurb.
 */
export function readBlurbs(dir, deckNames) {
  const result = {};
  for (const deck of deckNames) {
    const file = join(dir, `${deck}.json`);
    result[deck] = {};
    if (!existsSync(file)) continue;
    try {
      const json = JSON.parse(readFileSync(file, "utf8"));
      for (const [code, text] of Object.entries(json)) if (typeof text === "string" && text.trim()) result[deck][code] = text.trim();
    } catch (e) {
      console.warn(`  Skipping ${file}: ${e.message}`);
    }
  }
  return result;
}
