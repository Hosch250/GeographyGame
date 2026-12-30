// Draws the 1200×630 pictures a shared link previews with (og:image), one per deck in public/site/decks.json and one
// for the site, to GeographyGame.Client/wwwroot/og/<slug>.png and default.png:
//   node og-images.mjs [slug ...]
//
// Each is the atlas map (public/atlas/outlines.json, Miller projection) framed on the deck: its countries lit, its
// places pinned (from its guidebook facts), its name and kind on the left. Run export-site.mjs first.
import { Resvg } from '@resvg/resvg-js';
import UPNG from 'upng-js';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const CLIENT = fileURLToPath(new URL('../../GeographyGame/client/', import.meta.url));
const OUT = CLIENT + 'public/og/';
const WIDTH = 1200;
const HEIGHT = 630;
const ASPECT = WIDTH / HEIGHT;

const outlines = JSON.parse(readFileSync(CLIENT + 'public/atlas/outlines.json', 'utf8'));
const { W, H, shapes, names } = outlines;
const { decks } = JSON.parse(readFileSync(CLIENT + 'public/site/decks.json', 'utf8'));

// the projection, as in client/src/atlas/geo.ts
const MY0 = (-1.25 * Math.log(Math.tan(Math.PI / 4 + (0.4 * 84 * Math.PI) / 180)) * W) / (2 * Math.PI);
const project = ([lon, lat]) => [((lon + 180) / 360) * W, (-1.25 * Math.log(Math.tan(Math.PI / 4 + (0.4 * lat * Math.PI) / 180)) * W) / (2 * Math.PI) - MY0];

/** Continents (and the past's regions, by tour id) framed by hand: their countries' boxes reach round the globe. */
const FRAMES = {
  0: [-170, 75, -52, 5], 1: [-95, 15, -30, -57], 2: [-28, 72, 45, 33], 3: [-20, 38, 55, -36], 4: [25, 58, 150, -12], 5: [110, 5, 200, -50],
  na: [-170, 75, -52, 5], sa: [-95, 15, -30, -57], eu: [-28, 72, 45, 33], af: [-20, 38, 55, -36], as: [25, 58, 150, -12], oc: [110, 5, 200, -50],
};
/** Countries whose outlines reach far (overseas territories, the date line): their mainland [west, north, east, south]. */
const MAINLAND = {
  USA: [-125, 49, -67, 25], RUS: [28, 70, 180, 42], FRA: [-5, 51, 9, 42], NZL: [166, -34, 179, -47], FJI: [177, -16, 181, -19],
  CAN: [-140, 70, -53, 42], GRL: [-73, 83, -12, 60], CHN: [74, 53, 135, 18],
};
const ACCENT = '#f5b13d';
const PANEL_TEXT = 560 - 64 - 40; // the panel's width less its margins
/** The fonts the text is set in: Segoe UI on Windows, else DejaVu Sans (apt fonts-dejavu-core), loaded once. */
const FONTS = [
  ['Segoe UI', ['C:/Windows/Fonts/segoeui.ttf', 'C:/Windows/Fonts/seguisb.ttf', 'C:/Windows/Fonts/segoeuib.ttf', 'C:/Windows/Fonts/seguibl.ttf']],
  ['DejaVu Sans', ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']],
].find(([, files]) => existsSync(files[0]));
if (!FONTS) throw new Error('No font for the pictures: install fonts-dejavu-core');
const [FONT, FONT_FILES] = [FONTS[0], FONTS[1].filter((f) => existsSync(f))];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const yearText = (y) => (y < 0 ? `${-y} BC` : y < 1000 ? `AD ${y}` : `${y}`);
const list = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);

/** The empires' province seats, [lon, lat] by deck id, from the client's generated client/src/game/geo/empires.ts. */
const SEATS = {};
{
  let id;
  for (const line of readFileSync(CLIENT + 'src/game/geo/empires.ts', 'utf8').split(/\r?\n/)) {
    const start = line.match(/^ {4}id: "([^"]+)"/);
    if (start) id = start[1];
    const seat = line.match(/^ {6}"[^"]+": \[".*", \d+, (-?[\d.]+), (-?[\d.]+)\]/);
    if (seat && id) (SEATS[id] ??= []).push([Number(seat[1]), Number(seat[2])]);
  }
}

/** A deck's place pins, in map units: an empire's province seats, else its guidebook facts. */
function pins(deck) {
  if (SEATS[deck.id]) return SEATS[deck.id].map(project);
  if (!deck.facts) return deck.at ? [project(deck.at)] : [];
  const facts = JSON.parse(readFileSync(`${CLIENT}public/destination-facts/${deck.facts}.json`, 'utf8'));
  // facts pins are [lat, lon]
  return Object.entries(facts.tiles)
    .filter(([code, t]) => !code.startsWith('$') && Array.isArray(t.at))
    .map(([, t]) => project([t.at[1], t.at[0]]));
}

/** Shifts x by whole world widths so the points sit in the narrowest span (for routes across the Pacific). */
function unwrap(xs) {
  if (xs.length < 2) return 0;
  const sorted = [...xs].sort((a, b) => a - b);
  // the widest gap between neighbours (round the globe) is where the view should break
  let gap = sorted[0] + W - sorted.at(-1);
  let breakAt = sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] - sorted[i - 1] > gap) {
      gap = sorted[i] - sorted[i - 1];
      breakAt = sorted[i];
    }
  }
  // no wrap when the widest gap is already the one round the back of the map
  return breakAt === sorted[0] ? 0 : breakAt; // points left of this move right by W
}

/** [west, north, east, south] in degrees to [x0, y0, x1, y1] in map units. */
function toBox([w, n, e, s]) {
  const [a, b] = [project([w, n]), project([e, s])];
  return [a[0], a[1], b[0], b[1]];
}

/** The frame [x0, y0, x1, y1] in map units, at the picture's aspect, and the points shifted to fit it. */
function frame(deck, points) {
  const hand = FRAMES[deck.kind === 'Continent' ? deck.tileSet : ''] ?? (points.length === 0 && !deck.countries.length ? FRAMES[deck.parents[0]] : undefined);
  let box;
  let shift = 0;
  if (hand) {
    box = toBox(hand);
  } else {
    // with pins, frame those alone: a country's outline can reach round the globe (the US with the Aleutians)
    const countryBoxes = (points.length ? [] : deck.countries).flatMap((c) => (MAINLAND[c] ? [toBox(MAINLAND[c])] : shapes[c] ? [shapes[c].box] : []));
    shift = unwrap([...points.map((p) => p[0]), ...countryBoxes.map((b) => (b[0] + b[2]) / 2)]);
    const fix = (x) => (shift && x < shift ? x + W : x);
    const pts = points.map(([x, y]) => [fix(x), y]);
    const boxes = countryBoxes.map(([x0, y0, x1, y1]) => {
      const dx = fix((x0 + x1) / 2) - (x0 + x1) / 2; // a country moves with its centre
      return [x0 + dx, y0, x1 + dx, y1];
    });
    const all = [...pts.map(([x, y]) => [x, y, x, y]), ...boxes];
    if (all.length === 0) {
      box = [0, 0, W, H];
    } else {
      box = [Math.min(...all.map((b) => b[0])), Math.min(...all.map((b) => b[1])), Math.max(...all.map((b) => b[2])), Math.max(...all.map((b) => b[3]))];
    }
  }
  // pad, keep at least a region's width around a city, and leave the left 45% for the text panel
  let [x0, y0, x1, y1] = box;
  let w = Math.max((x1 - x0) * 1.3, 140);
  let h = Math.max((y1 - y0) * 1.3, 140 / ASPECT);
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  if (w / h < ASPECT * 0.55) w = h * ASPECT * 0.55;
  else h = Math.max(h, w / (ASPECT * 0.55));
  // the map's visible part is the right 55%: widen the frame leftwards over the panel
  const full = h * ASPECT;
  const left = cx + w / 2 - full;
  return { view: [left, cy - h / 2, full, h], shift };
}

function svgFor({ title, kind, view, lit, points }) {
  const [vx, vy, vw, vh] = view;
  const s = WIDTH / vw;
  const stroke = (px) => (px / s).toFixed(3);
  const visible = (b, dx) => b[2] + dx >= vx && b[0] + dx <= vx + vw && b[3] >= vy && b[1] <= vy + vh;
  const countries = [];
  for (const dx of [-W, 0, W]) {
    for (const [code, shape] of Object.entries(shapes)) {
      if (!visible(shape.box, dx)) continue;
      const on = lit.has(code);
      countries.push(
        `<path d="${shape.d}" transform="translate(${dx} 0)" fill="${on ? ACCENT : '#26364f'}" fill-opacity="${on ? 0.42 : 1}" stroke="${on ? ACCENT : '#3b4f6e'}" stroke-width="${stroke(on ? 1.6 : 0.8)}"/>`,
      );
    }
  }
  const dots = points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${stroke(5.5)}" fill="${ACCENT}" stroke="#0d1726" stroke-width="${stroke(1.6)}"/>`).join('');
  // everything stays inside the panel: at most PANEL_TEXT px wide, a character taken as 0.6 em (bold, wide)
  const lines = wrap(title, 16);
  const size = Math.min(76, lines.length > 2 ? 52 : 76, Math.floor(PANEL_TEXT / (0.6 * Math.max(...lines.map((l) => l.length)))));
  const kinds = wrap(kind, Math.floor(PANEL_TEXT / (0.56 * 28)));
  const titleY = 300 - ((lines.length - 1) * size * 1.1) / 2;
  const text = lines.map((l, i) => `<tspan x="64" y="${titleY + i * size * 1.1}">${esc(l)}</tspan>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <linearGradient id="panel" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#0d1726" stop-opacity="0.96"/>
      <stop offset="0.38" stop-color="#0d1726" stop-opacity="0.9"/>
      <stop offset="0.6" stop-color="#0d1726" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#132238"/>
  <g shape-rendering="crispEdges" transform="scale(${s}) translate(${-vx} ${-vy})">${countries.join('')}${dots}</g>
  <rect width="560" height="${HEIGHT}" fill="#0d1726" fill-opacity="0.92"/><rect x="560" width="3" height="${HEIGHT}" fill="${ACCENT}"/>
  <text x="64" y="92" font-family="${FONT}" font-size="30" font-weight="700" fill="#e8eef7">Geo.<tspan fill="${ACCENT}">Games</tspan></text>
  <text font-family="${FONT}" font-size="${size}" font-weight="800" fill="#ffffff">${text}</text>
  <text font-family="${FONT}" font-size="28" font-weight="600" fill="${ACCENT}">${kinds.map((l, i) => `<tspan x="64" y="${titleY + (lines.length - 1) * size * 1.1 + 58 + i * 36}">${esc(l)}</tspan>`).join('')}</text>
  <text x="64" y="566" font-family="${FONT}" font-size="24" fill="#b8c4d6">A geography board game · play free online</text>
</svg>`;
}

/** Words into lines of at most `max` characters, a long word alone on its line. */
function wrap(s, max) {
  const lines = [];
  for (const word of s.split(' ')) {
    if (lines.length && (lines.at(-1) + ' ' + word).length <= max) lines[lines.length - 1] += ' ' + word;
    else lines.push(word);
  }
  return lines;
}

/** Country names as their decks give them (China, not People's Republic of China). */
const SHORT = Object.fromEntries(decks.filter((d) => d.kind === 'Country' && d.countries.length === 1).map((d) => [d.countries[0], d.name]));

function kindOf(deck) {
  const listed = deck.countries.length && deck.countries.length <= 4 ? list(deck.countries.map((c) => SHORT[c] ?? names[c] ?? c)) : '';
  // two lines at most beside the map
  const where = listed.length + deck.kind.length <= 52 ? listed : '';
  if (deck.era === 'then') return `${deck.kind === 'Empire' ? 'Empire' : deck.kind} · ${yearText(deck.year)}`;
  if (deck.kind === 'Continent') return `Continent · ${deck.countries.length} countries`;
  if (deck.kind === 'Country') return 'Country deck';
  if (deck.kind === 'City') return where ? `City deck · ${where}` : 'City deck';
  return where ? `${deck.kind} · ${where}` : deck.kind;
}

function render(svg, file) {
  const image = new Resvg(svg, { font: { loadSystemFonts: false, fontFiles: FONT_FILES, defaultFontFamily: FONT }, fitTo: { mode: 'width', value: WIDTH } }).render();
  // a 256-colour palette: the map is flat colour, so this is all but lossless and a third of the size
  const png = Buffer.from(UPNG.encode([new Uint8Array(image.pixels).buffer], image.width, image.height, 256));
  writeFileSync(file, png);
  return png.length;
}

mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
let bytes = 0;
let count = 0;
for (const deck of decks) {
  if (only.length && !only.includes(deck.slug)) continue;
  const raw = pins(deck);
  const { view, shift } = frame(deck, raw);
  const points = raw.map(([x, y]) => [shift && x < shift ? x + W : x, y]);
  const lit = new Set(deck.kind === 'Continent' || deck.countries.length <= 8 ? deck.countries : []);
  bytes += render(svgFor({ title: deck.name, kind: kindOf(deck), view, lit, points }), `${OUT}${deck.slug}.png`);
  count++;
}
if (!only.length || only.includes('default')) {
  const all = new Set(decks.filter((d) => d.kind === 'Country').flatMap((d) => d.countries));
  const view = [-W * 0.5, 0, H * 0.82 * ASPECT, H * 0.82];
  bytes += render(svgFor({ title: 'Geo.Games', kind: 'Chain borders, plan trips, walk trails', view, lit: all, points: [] }), `${OUT}default.png`);
  count++;
}
console.log(`${count} pictures, ${(bytes / 1024 / 1024).toFixed(1)} MB${existsSync(OUT) ? '' : ''}`);
