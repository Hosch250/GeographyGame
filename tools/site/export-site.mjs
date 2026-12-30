// Writes GeographyGame.Client/wwwroot/site/decks.json: one entry per deck for the pages a link or a search engine sees
// (GeographyGame/Site/SitePages.cs), the deck explorer's readable URLs (/deck/<slug>) and the preview pictures
// (og-images.mjs):
//   node export-site.mjs
//
// The tree (ids, names, kinds, parents, years) comes from public/tour-tree.json, which a server test writes from
// GrandTourTree.cs and HistoryTree.cs; blurbs, countries and pins from the client's deck lists (destinations.ts,
// tourDecks.ts, thenDecks.ts); a continent's countries from the atlas, a route's from its module. Run it again after
// adding a deck, then og-images.mjs.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repo = (path) => fileURLToPath(new URL(`../../${path}`, import.meta.url));
const CLIENT = repo('GeographyGame/client/');

/** The object or array literal assigned to `name` in a TypeScript file: plain data, so it evaluates as JavaScript. */
function literal(file, name) {
  const src = readFileSync(CLIENT + file, 'utf8');
  const start = src.search(new RegExp(`^export const ${name}\\b[^=]*= `, 'm'));
  if (start < 0) throw new Error(`${name} not found in ${file}`);
  const open = src.indexOf('=', start) + 1;
  // the literal ends at the first closing bracket of its kind at the start of a line
  const opener = src.slice(open).trimStart()[0];
  const close = src.indexOf(opener === '[' ? '\n];' : '\n};', open);
  return new Function(`return (${src.slice(open, close + 2)});`)();
}

const tree = JSON.parse(readFileSync(CLIENT + 'public/tour-tree.json', 'utf8'));
const destinations = literal('src/HomePage/destinations.ts', 'DESTINATIONS');
const deckLooks = literal('src/HomePage/tour/tourDecks.ts', 'DECK_LOOKS');
const thenLooks = literal('src/HomePage/tour/thenDecks.ts', 'THEN_LOOKS');
const atlas = JSON.parse(readFileSync(CLIENT + 'public/atlas/decks.json', 'utf8')).decks;
const tileSets = Object.fromEntries(
  [...readFileSync(repo('GeographyGame.Games/TileSet.cs'), 'utf8').matchAll(/^\s*(\w+) = (\d+),/gm)].map((m) => [m[1], Number(m[2])]),
);

const CONTINENT_BLURBS = {
  0: 'Every country from Canada to Panama and across the Caribbean, chained border to border',
  1: 'Every country from Colombia to Tierra del Fuego, chained border to border',
  2: 'Every country from Iceland to the Urals, chained border to border',
  3: 'Every country from Morocco to the Cape, chained border to border',
  4: 'Every country from Turkey to Japan, chained border to border',
  5: 'Australia, New Zealand and the Pacific islands, linked by sea',
};

/** A route module's countries, by tile set. */
async function routeCountries() {
  const out = {};
  const dir = repo('tools/decks/routes/');
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.mjs'))) {
    const src = readFileSync(dir + f, 'utf8');
    if (!/^export const meta\b/m.test(src)) continue;
    const { meta } = await import(pathToFileURL(dir + f).href);
    if (meta?.tileSet && tileSets[meta.tileSet] != null && meta.countries?.length) out[tileSets[meta.tileSet]] = meta.countries;
  }
  return out;
}

const KIND = { 0: 'Continent', 1: 'Country', 2: 'City', 3: 'Trail', 4: 'Journey', 5: 'Empire' };
const routes = await routeCountries();
const byTileSet = new Map(destinations.map((d) => [d.tileSet, d]));
const decks = [];
for (const [era, nodes] of [['now', tree.decks], ['then', tree.then ?? []]]) {
  for (const node of nodes) {
    if (node.tileSet == null) continue;
    const dest = byTileSet.get(node.tileSet);
    const continent = node.kind === 0 ? atlas.find((a) => a.tileSet === node.tileSet) : undefined;
    const slug = continent ? node.name.toLowerCase().replace(/[^a-z]+/g, '-') : node.id;
    const facts = dest && existsSync(`${CLIENT}public/destination-facts/${dest.id}.json`) ? dest.id : null;
    const countries = continent
      ? continent.tiles.filter((t) => !t.c.startsWith('$')).map((t) => t.c)
      : dest?.country
        ? [dest.country]
        : (routes[node.tileSet] ?? []);
    decks.push({
      tileSet: node.tileSet,
      slug,
      id: node.id,
      era,
      name: node.name,
      kind: KIND[node.kind] ?? 'Deck',
      blurb: CONTINENT_BLURBS[node.tileSet] ?? dest?.blurb ?? deckLooks[node.id]?.blurb ?? thenLooks[node.id]?.blurb ?? '',
      ...(node.year != null ? { year: node.year } : {}),
      parents: node.parents,
      facts,
      countries,
      ...(deckLooks[node.id]?.at ? { at: deckLooks[node.id].at } : {}),
    });
  }
}

const slugs = new Set();
for (const d of decks) {
  if (slugs.has(d.slug)) throw new Error(`Two decks share the slug ${d.slug}`);
  slugs.add(d.slug);
  if (!d.blurb) console.warn(`${d.slug}: no blurb`);
}

mkdirSync(CLIENT + 'public/site', { recursive: true });
writeFileSync(CLIENT + 'public/site/decks.json', JSON.stringify({ decks }) + '\r\n');
console.log(`site/decks.json: ${decks.length} decks (${decks.filter((d) => d.era === 'then').length} of the past)`);
