import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

/** Deck file name (NorthAmericaDeck.cs) → output name (north-america), matching public/region-covers. */
const slug = (file) => file.replace(/Deck\.cs$/, "").replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();

const TILE = /new\("((?:[^"\\]|\\.)*)",\s*"([^"]+)",\s*(\d+),\s*\[([^\]]*)\]\)/g;

/** Reads every tile from the C# deck files, the single source of truth for names, codes and borders. */
export function readDecks(decksDir) {
  return readdirSync(decksDir)
    .filter((f) => f.endsWith("Deck.cs"))
    .map((file) => {
      const text = readFileSync(join(decksDir, file), "utf8");
      const tiles = [...text.matchAll(TILE)].map(([, name, iso, , borders]) => ({
        name: name.replace(/\\(.)/g, "$1"),
        iso,
        borders: [...borders.matchAll(/"([^"]+)"/g)].map((m) => m[1]),
        transport: iso.startsWith("$"),
      }));
      return { deck: slug(file), tiles };
    });
}
