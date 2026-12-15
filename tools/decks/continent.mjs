// Reads a continent deck from GeographyGame.Games/Decks/<Name>Deck.cs, so the simulator can be calibrated against the
// game as it plays today (10 slots, no half/full sizes: every tile is a half, so use --days 5 --full 0).
import { readFileSync } from 'node:fs';

export function buildDeck(_counts, name = process.env.CONTINENT ?? 'SouthAmerica') {
  const src = readFileSync(new URL(`../../GeographyGame.Games/Decks/${name}Deck.cs`, import.meta.url), 'utf8');
  const re = /new\("([^"]+)", "([^"]+)", (\d+), \[([^\]]*)\]/g;
  const tiles = [];
  for (const m of src.matchAll(re)) {
    const borders = new Set([...m[4].matchAll(/"([^"]+)"/g)].map((b) => b[1]));
    tiles.push({ code: m[2], name: m[1], size: 0.5, count: Number(m[3]), borders });
  }
  return tiles;
}
