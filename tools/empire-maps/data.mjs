// The empire decks' map data: each empire module (tools/decks/empires/<id>.mjs) with its seats file (seats/<id>.mjs),
// checked against each other. build.mjs writes it for the client; tools/city-maps/build.mjs draws the empire maps.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');

/** Band colours for an empire's groups, in order. */
export const GROUP_COLORS = ['#2a9d8f', '#d9892a', '#c0563f', '#8a6bd1', '#4f7fd1', '#c9a227', '#d65a8f', '#2f9e72', '#7a8f3a', '#b0603a', '#5a86a8', '#9c6b3a'];

const parseAt = (s, what) =>
  Object.fromEntries(
    [...s.trim().matchAll(/(\S+)\s+(-?[\d.]+),(-?[\d.]+)/g)].map(([, code, lat, lon]) => {
      if (Number.isNaN(+lat) || Number.isNaN(+lon)) throw new Error(`${what}: bad point for ${code}`);
      return [code, [+lat, +lon]];
    }),
  );

/** TileSet values by name, from GeographyGame.Games/TileSet.cs. */
function tileSets() {
  const cs = fs.readFileSync(path.join(ROOT, 'GeographyGame.Games/TileSet.cs'), 'utf8');
  return Object.fromEntries([...cs.matchAll(/^\s*(\w+) = (\d+),/gm)].map(([, n, v]) => [n, +v]));
}

/** Every empire with a seats file, in a fixed order. */
export async function loadEmpires() {
  const values = tileSets();
  const ids = fs.readdirSync(path.join(HERE, 'seats')).filter((f) => f.endsWith('.mjs')).map((f) => f.slice(0, -4)).sort();
  const out = [];
  for (const id of ids) {
    const mod = await import(pathToFileURL(path.join(ROOT, `tools/decks/empires/${id}.mjs`)).href);
    const seat = await import(pathToFileURL(path.join(HERE, 'seats', `${id}.mjs`)).href);
    const at = parseAt(seat.seats, id), labels = parseAt(seat.labels ?? '', id);
    // a seat's name sits above its dot unless `sides` puts it below (s), right (e) or left (w)
    const sides = Object.fromEntries([...(seat.sides ?? '').trim().matchAll(/(\S+)\s+([nsew])\b/g)].map(([, c, s]) => [c, s]));
    const tileSet = values[mod.meta.tileSet];
    if (tileSet == null) throw new Error(`${id}: no TileSet ${mod.meta.tileSet}`);
    const groupOf = {};
    seat.groups.forEach(([, codes], i) => codes.trim().split(/\s+/).forEach((c) => { groupOf[c] = i; }));
    const problems = [];
    for (const [code] of mod.provinces) {
      if (!at[code]) problems.push(`no seat for ${code}`);
      if (groupOf[code] == null) problems.push(`no group for ${code}`);
    }
    for (const [code] of mod.links) if (!labels[code]) problems.push(`no label for ${code}`);
    const known = new Set([...mod.provinces.map((p) => p[0]), ...mod.links.map((l) => l[0])]);
    for (const c of [...Object.keys(at), ...Object.keys(labels), ...Object.keys(groupOf), ...Object.keys(sides)]) if (!known.has(c)) problems.push(`${c} isn't in the deck`);
    if (problems.length) throw new Error(`${id}: ${problems.join('; ')}`);
    out.push({
      id,
      tileSet,
      title: mod.meta.title,
      year: mod.meta.year,
      groups: seat.groups.map(([name], i) => ({ name, color: GROUP_COLORS[i % GROUP_COLORS.length] })),
      provinces: mod.provinces.map(([code, name]) => ({ code, name, group: groupOf[code], lat: at[code][0], lon: at[code][1], side: sides[code] })),
      links: mod.links.map(([code, name, , on]) => ({ code, name, on, lat: labels[code][0], lon: labels[code][1] })),
      borders: mod.borders,
    });
  }
  return out;
}
