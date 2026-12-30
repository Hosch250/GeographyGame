// Builds the city destination maps the client serves from GeographyGame.Client/wwwroot/city-maps/<deck>.json. See README.md.
//
//   node tools/city-maps/build.mjs              every city deck, from cached tiles where there are any
//   node tools/city-maps/build.mjs tokyo rome   only these
//   node tools/city-maps/build.mjs --refresh    download the tiles again
//
// The data is OpenStreetMap, as the OpenMapTiles vector tiles OpenFreeMap serves: water (sea, lakes and wide rivers as
// polygons), rivers, parks, roads, and the railways that link the deck's places; and the city's limits, from
// OpenStreetMap's Nominatim. The map covers every pin in the deck (tools/decks/details/<deck>.json
// `at`), out to day trips hours away, in three tiers of detail: the region at a low zoom, a ring round the city at a
// middle one, and the centre ("core", which the map frames when it opens) at a high zoom. Each finer tier replaces the
// coarser ones inside its box. Small streets are left out at every tier.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const CACHE = path.join(HERE, ".cache");
const OUT = path.join(ROOT, "GeographyGame.Client/wwwroot/city-maps");
const DETAILS = path.join(ROOT, "tools/decks/details");
const REFRESH = process.argv.includes("--refresh");
const TILEJSON = "https://tiles.openfreemap.org/planet";
const UA = { "User-Agent": "geography-game-city-map-build" };

/**
 * core: [lat, lon, radius km] of the detailed middle. ringKm: the middle ring's radius (default four core radii).
 * coreRoads / ringRoads / regionRoads: road classes drawn besides motorways and trunk roads, which every tier has; the
 * core and the ring always add primary roads. limits: the OpenStreetMap relation ("R" and its id) whose boundary the
 * map draws as the city's limits.
 */
const CITIES = {
  losangeles: { core: [34.05, -118.33, 28], limits: "R207359" }, // City of Los Angeles
  cusco: { core: [-13.52, -71.975, 7], ringKm: 45, coreRoads: ["secondary"], ringRoads: ["secondary"], regionRoads: ["primary"], limits: "R1923702" }, // Cusco province
  tokyo: { core: [35.68, 139.74, 20], limits: "R1543125" }, // Tokyo Metropolis
  berlin: { core: [52.515, 13.4, 22], limits: "R62422" },
  nairobi: { core: [-1.3, 36.8, 15], coreRoads: ["secondary"], regionRoads: ["primary"], limits: "R3492709" }, // Nairobi County
  istanbul: { core: [41.03, 29.0, 14], coreRoads: ["secondary"], limits: "R223474" }, // the metropolitan municipality
  cairo: { core: [30.03, 31.22, 18], limits: "R4103336" }, // Cairo Governorate
  rome: { core: [41.89, 12.49, 10], coreRoads: ["secondary"], limits: "R41485" }, // the comune
  sydney: { core: [-33.87, 151.22, 18], limits: "R5750005" }, // the city (place=city), not the City of Sydney council
  mexicocity: { core: [19.4, -99.15, 18], limits: "R1376330" },
  capetown: { core: [-33.95, 18.45, 18], regionRoads: ["primary"], limits: "R79604" }, // City of Cape Town
  // no limits: OpenStreetMap has only the town centre's suburb, not the town council's area
  alicesprings: { core: [-23.7, 133.875, 8], ringKm: 140, coreRoads: ["secondary"], ringRoads: ["secondary"], regionRoads: ["primary", "secondary"] },
  honolulu: { core: [21.3, -157.84, 8], coreRoads: ["secondary"], limits: "R119231" }, // urban Honolulu, not the City and County (all of Oahu)
  johannesburg: { core: [-26.17, 28.03, 15], regionRoads: ["primary"], limits: "R594508" }, // City of Johannesburg Metropolitan Municipality
  kyoto: { core: [35.0, 135.77, 7], ringKm: 40, coreRoads: ["secondary"], limits: "R357794" }, // Kyoto City
  lapaz: { core: [-16.5, -68.13, 8], coreRoads: ["secondary"], ringRoads: ["secondary"], regionRoads: ["primary"], limits: "R4499870" }, // the municipality
  santiago: { core: [-33.44, -70.65, 12], regionRoads: ["primary"], limits: "R1674530" }, // Santiago Province, not the central commune
  singapore: { core: [1.3, 103.83, 10], coreRoads: ["secondary"] }, // no limits: the coast is the border
  // The rest were placed from their pins: the core is centred on the densest cluster of pins, with a radius of 1.3 times
  // the 80th-percentile distance of the pins within 20 km (7 to 25 km). Limits are the administrative boundary Nominatim
  // finds for the deck's title; there are none where it finds nothing near, or only an area much bigger than the city.
  abudhabi: { core: [24.498, 54.366, 12], limits: "R4479763" },
  accra: { core: [5.558, -0.187, 7], coreRoads: ["secondary"], limits: "R12803764" },
  addisababa: { core: [9.029, 38.763, 7], coreRoads: ["secondary"], limits: "R1707699" },
  agra: { core: [27.182, 78.023, 7], coreRoads: ["secondary"], limits: "R10001144" },
  almaty: { core: [43.241, 76.947, 10], coreRoads: ["secondary"], limits: "R2465058" },
  amsterdam: { core: [52.369, 4.893, 7], coreRoads: ["secondary"], limits: "R271110" },
  anchorage: { core: [61.204, -149.918, 7], coreRoads: ["secondary"], limits: "R2605259" },
  athens: { core: [37.972, 23.726, 7], coreRoads: ["secondary"] },
  auckland: { core: [-36.849, 174.771, 7], coreRoads: ["secondary"] },
  banff: { core: [51.18, -115.562, 12], limits: "R8452792" },
  bangkok: { core: [13.746, 100.514, 7], coreRoads: ["secondary"], limits: "R92277" },
  barcelona: { core: [41.387, 2.166, 7], coreRoads: ["secondary"], limits: "R347950" },
  beijing: { core: [39.916, 116.399, 9], coreRoads: ["secondary"], limits: "R912940" },
  brisbane: { core: [-27.472, 153.024, 7], coreRoads: ["secondary"], limits: "R11677792" },
  budapest: { core: [47.502, 19.051, 7], coreRoads: ["secondary"], limits: "R37244" },
  buenosaires: { core: [-34.602, -58.389, 7], coreRoads: ["secondary"], limits: "R1224652" },
  busan: { core: [35.126, 129.087, 12], limits: "R2396450" },
  cairns: { core: [-16.92, 145.767, 21], limits: "R11677109" },
  cancun: { core: [21.132, -86.784, 15], limits: "R17611454" },
  cartagena: { core: [10.422, -75.546, 7], coreRoads: ["secondary"], limits: "R1343457" },
  chamonix: { core: [45.912, 6.871, 12], limits: "R104836" },
  chengdu: { core: [30.658, 104.06, 7], coreRoads: ["secondary"] },
  chiangmai: { core: [18.791, 98.972, 7], coreRoads: ["secondary"], limits: "R18271830" },
  chicago: { core: [41.891, -87.631, 7], coreRoads: ["secondary"], limits: "R122604" },
  copenhagen: { core: [55.68, 12.578, 7], coreRoads: ["secondary"] },
  dakar: { core: [14.694, -17.454, 9], coreRoads: ["secondary"], limits: "R12982139" },
  darwin: { core: [-12.441, 130.846, 7], coreRoads: ["secondary"], limits: "R5515884" },
  delhi: { core: [28.617, 77.229, 10], coreRoads: ["secondary"], limits: "R1942586" },
  dubai: { core: [25.232, 55.286, 22], limits: "R4479752" },
  dublin: { core: [53.348, -6.268, 8], coreRoads: ["secondary"], limits: "R1109531" },
  dubrovnik: { core: [42.644, 18.103, 7], coreRoads: ["secondary"], limits: "R8796464" },
  edinburgh: { core: [55.953, -3.19, 7], coreRoads: ["secondary"], limits: "R1920901" },
  fes: { core: [34.06, -4.976, 7], coreRoads: ["secondary"], limits: "R2799557" },
  florence: { core: [43.772, 11.255, 7], coreRoads: ["secondary"], limits: "R42602" },
  hanoi: { core: [21.035, 105.846, 7], coreRoads: ["secondary"], limits: "R1903516" },
  havana: { core: [23.136, -82.365, 7], coreRoads: ["secondary"], limits: "R1854615" },
  hiroshima: { core: [34.394, 132.461, 22], limits: "R4097196" },
  hochiminh: { core: [10.776, 106.693, 7], coreRoads: ["secondary"] },
  hoian: { core: [15.879, 108.333, 7], coreRoads: ["secondary"] },
  hongkong: { core: [22.29, 114.171, 9], coreRoads: ["secondary"], limits: "R20044132" },
  irkutsk: { core: [52.281, 104.294, 7], coreRoads: ["secondary"], limits: "R1430614" },
  jaipur: { core: [26.926, 75.83, 9], coreRoads: ["secondary"] },
  jakarta: { core: [-6.162, 106.818, 10], coreRoads: ["secondary"], limits: "R6362934" },
  kathmandu: { core: [27.701, 85.337, 12], limits: "R12394677" },
  kigali: { core: [-1.954, 30.079, 7], coreRoads: ["secondary"], limits: "R1708283" },
  kochi: { core: [9.962, 76.259, 7], coreRoads: ["secondary"], limits: "R10123746" },
  krakow: { core: [50.054, 19.936, 7], coreRoads: ["secondary"], limits: "R449696" },
  kualalumpur: { core: [3.146, 101.699, 7], coreRoads: ["secondary"], limits: "R2939672" },
  lagos: { core: [6.448, 3.407, 19] },
  lima: { core: [-12.095, -77.033, 8], coreRoads: ["secondary"], limits: "R1944670" },
  lisbon: { core: [38.713, -9.15, 7], coreRoads: ["secondary"], limits: "R5400890" },
  london: { core: [51.512, -0.121, 7], coreRoads: ["secondary"], limits: "R175342" },
  luxor: { core: [25.719, 32.623, 7], coreRoads: ["secondary"], limits: "R3726211" },
  madrid: { core: [40.419, -3.698, 7], coreRoads: ["secondary"], limits: "R5326784" },
  manaus: { core: [-3.117, -60.03, 15] },
  manila: { core: [14.575, 120.996, 7], coreRoads: ["secondary"], limits: "R103703" },
  marrakech: { core: [31.628, -7.989, 7], coreRoads: ["secondary"], limits: "R2799538" },
  medellin: { core: [6.247, -75.57, 8], coreRoads: ["secondary"], limits: "R1343264" },
  melbourne: { core: [-37.821, 144.97, 7], coreRoads: ["secondary"], limits: "R2404870" },
  mendoza: { core: [-32.886, -68.856, 16], limits: "R4206710" },
  mombasa: { core: [-4.05, 39.686, 11], limits: "R3495554" },
  montevideo: { core: [-34.905, -56.189, 7], coreRoads: ["secondary"], limits: "R2929054" },
  montreal: { core: [45.513, -73.569, 7], coreRoads: ["secondary"], limits: "R1634158" },
  moscow: { core: [55.758, 37.615, 7], coreRoads: ["secondary"], limits: "R102269" },
  mumbai: { core: [18.959, 72.825, 12], limits: "R7888990" },
  munich: { core: [48.144, 11.574, 7], coreRoads: ["secondary"], limits: "R62428" },
  neworleans: { core: [29.953, -90.075, 7], coreRoads: ["secondary"], limits: "R131885" },
  newyork: { core: [40.743, -73.986, 10], coreRoads: ["secondary"], limits: "R175905" },
  nice: { core: [43.7, 7.28, 9], coreRoads: ["secondary"], limits: "R170100" },
  oaxaca: { core: [17.061, -96.725, 7], coreRoads: ["secondary"] },
  oslo: { core: [59.917, 10.725, 7], coreRoads: ["secondary"], limits: "R406091" },
  panamacity: { core: [8.962, -79.535, 7], coreRoads: ["secondary"] },
  paris: { core: [48.862, 2.339, 7], coreRoads: ["secondary"], limits: "R7444" },
  patagonia: { core: [-51.723, -72.505, 22] },
  perth: { core: [-31.959, 115.839, 18] },
  prague: { core: [50.087, 14.415, 7], coreRoads: ["secondary"], limits: "R435514" },
  queenstown: { core: [-45.02, 168.66, 19] },
  quito: { core: [-0.21, -78.505, 7], coreRoads: ["secondary"], limits: "R113714" },
  rio: { core: [-22.937, -43.194, 10], coreRoads: ["secondary"], limits: "R22076541" },
  salvador: { core: [-12.975, -38.509, 7], coreRoads: ["secondary"], limits: "R362362" },
  samarkand: { core: [39.661, 66.978, 7], coreRoads: ["secondary"], limits: "R15589846" },
  sanfrancisco: { core: [37.792, -122.437, 7], coreRoads: ["secondary"], limits: "R111968" },
  saopaulo: { core: [-23.559, -46.657, 7], coreRoads: ["secondary"], limits: "R298285" },
  seoul: { core: [37.556, 126.986, 8], coreRoads: ["secondary"], limits: "R2297418" },
  seville: { core: [37.389, -5.993, 7], coreRoads: ["secondary"], limits: "R342563" },
  shanghai: { core: [31.224, 121.48, 7], coreRoads: ["secondary"], limits: "R913067" },
  siemreap: { core: [13.408, 103.869, 9], coreRoads: ["secondary"], limits: "R13233283" },
  stockholm: { core: [59.325, 18.086, 7], coreRoads: ["secondary"], limits: "R398021" },
  stpetersburg: { core: [59.938, 30.323, 7], coreRoads: ["secondary"], limits: "R337422" },
  taipei: { core: [25.051, 121.528, 7], coreRoads: ["secondary"], limits: "R1293250" },
  tbilisi: { core: [41.698, 44.802, 7], coreRoads: ["secondary"], limits: "R1996871" },
  toronto: { core: [43.655, -79.382, 7], coreRoads: ["secondary"], limits: "R324211" },
  tunis: { core: [36.802, 10.175, 19], limits: "R8896976" },
  ulaanbaatar: { core: [47.911, 106.916, 7], coreRoads: ["secondary"], limits: "R4479697" },
  ushuaia: { core: [-54.809, -68.303, 23], limits: "R11347693" },
  vancouver: { core: [49.277, -123.135, 12], limits: "R1852574" },
  varanasi: { core: [25.309, 83.01, 7], coreRoads: ["secondary"], limits: "R1959916" },
  venice: { core: [45.438, 12.342, 7], coreRoads: ["secondary"], limits: "R44741" },
  victoriafalls: { core: [-17.918, 25.841, 9], coreRoads: ["secondary"] },
  vienna: { core: [48.209, 16.367, 7], coreRoads: ["secondary"], limits: "R109166" },
  vladivostok: { core: [43.099, 131.889, 11], limits: "R1704857" },
  washingtondc: { core: [38.89, -77.034, 7], coreRoads: ["secondary"], limits: "R5396194" },
  wellington: { core: [-41.297, 174.785, 7], coreRoads: ["secondary"], limits: "R4266321" },
  windhoek: { core: [-22.559, 17.08, 7], coreRoads: ["secondary"], limits: "R8650326" },
  xian: { core: [34.247, 108.955, 7], coreRoads: ["secondary"] },
  yogyakarta: { core: [-7.802, 110.368, 19], limits: "R5616105" },
  zanzibar: { core: [-6.151, 39.193, 7], coreRoads: ["secondary"] },
  // The Grand Tour's past (design/historical-geography.md): today's map under the city as it was. The centre is the old
  // city's; no limits, since today's boundaries aren't the old city's. The map reaches as far as the deck's pins, so
  // check the core again once tools/decks/details/<deck>.json has them; a full run skips a deck that has none yet.
  // Pompeii: the excavated town at the core, the Bay of Naples (Herculaneum to Capri) round it.
  pompeii: { core: [40.7495, 14.4875, 1.2], then: true, ringKm: 10, coreRoads: ["secondary", "tertiary", "minor"] },
  athens430: { core: [37.975, 23.726, 3], then: true, coreRoads: ["secondary"] },
  rome117: { core: [41.892, 12.486, 4], then: true, coreRoads: ["secondary"] },
  londinium: { core: [51.512, -0.09, 2.5], then: true, coreRoads: ["secondary"] },
  const537: { core: [41.008, 28.975, 4], then: true, coreRoads: ["secondary"] },
  bruges1400: { core: [51.209, 3.225, 2.5], then: true, coreRoads: ["secondary"] },
  florence1490: { core: [43.771, 11.255, 2.5], then: true, coreRoads: ["secondary"] },
  venice1500: { core: [45.437, 12.333, 3], then: true, coreRoads: ["secondary"] },
  amsterdam1650: { core: [52.372, 4.895, 3], then: true, coreRoads: ["secondary"] },
  london1666: { core: [51.512, -0.1, 4], then: true, coreRoads: ["secondary"] },
  paris1789: { core: [48.857, 2.345, 5], then: true, coreRoads: ["secondary"] },
  vienna1900: { core: [48.208, 16.372, 5], then: true, coreRoads: ["secondary"] },
  stpete1913: { core: [59.937, 30.315, 5], then: true, coreRoads: ["secondary"] },
  babylon570: { core: [32.542, 44.421, 3], then: true, coreRoads: ["secondary"] },
  persepolis480: { core: [29.935, 52.891, 3], then: true, coreRoads: ["secondary"] },
  changan742: { core: [34.26, 108.94, 8], then: true, coreRoads: ["secondary"] },
  kaifeng1120: { core: [34.797, 114.35, 6], then: true, coreRoads: ["secondary"] },
  beijing1420: { core: [39.912, 116.397, 7], then: true, coreRoads: ["secondary"] },
  nara752: { core: [34.685, 135.81, 4], then: true, coreRoads: ["secondary"] },
  heian1000: { core: [35.015, 135.755, 5], then: true, coreRoads: ["secondary"] },
  edo1850: { core: [35.685, 139.76, 8], then: true, coreRoads: ["secondary"] },
  karakorum1254: { core: [47.2, 102.82, 3], then: true, coreRoads: ["secondary"] },
  khanbaliq1290: { core: [39.93, 116.39, 6], then: true, coreRoads: ["secondary"] },
  samarkand1404: { core: [39.655, 66.975, 3], then: true, coreRoads: ["secondary"] },
  hampi1520: { core: [15.335, 76.46, 5], then: true, coreRoads: ["secondary"] },
  fatehpur1580: { core: [27.094, 77.661, 3], then: true, coreRoads: ["secondary"] },
  baghdad800: { core: [33.33, 44.39, 6], then: true, coreRoads: ["secondary"] },
  samarra850: { core: [34.2, 43.875, 8], then: true, coreRoads: ["secondary"] },
  istanbul1683: { core: [41.01, 28.975, 5], then: true, coreRoads: ["secondary"] },
  isfahan1650: { core: [32.655, 51.675, 4], then: true, coreRoads: ["secondary"] },
  angkor1296: { core: [13.43, 103.86, 7], then: true, coreRoads: ["secondary"] },
  amarna1340: { core: [27.645, 30.9, 5], then: true, coreRoads: ["secondary"] },
  thebes1250: { core: [25.72, 32.62, 6], then: true, coreRoads: ["secondary"] },
  alexandria200: { core: [31.2, 29.9, 4], then: true, coreRoads: ["secondary"] },
  aksum350: { core: [14.13, 38.72, 3], then: true, coreRoads: ["secondary"] },
  lalibela1200: { core: [12.03, 39.04, 2], then: true, coreRoads: ["secondary"] },
  kilwa1331: { core: [-8.96, 39.51, 3], then: true, coreRoads: ["secondary"] },
  cairo1340: { core: [30.045, 31.26, 4], then: true, coreRoads: ["secondary"] },
  zimbabwe1400: { core: [-20.27, 30.935, 3], then: true, coreRoads: ["secondary"] },
  timbuktu1510: { core: [16.773, -3.007, 3], then: true, coreRoads: ["secondary"] },
  benin1668: { core: [6.335, 5.62, 5], then: true, coreRoads: ["secondary"] },
  teotihuacan450: { core: [19.692, -98.844, 3], then: true, coreRoads: ["secondary"] },
  tikal750: { core: [17.222, -89.623, 3], then: true, coreRoads: ["secondary"] },
  chichen1000: { core: [20.683, -88.569, 2.5], then: true, coreRoads: ["secondary"] },
  tenochtitlan1519: { core: [19.434, -99.133, 6], then: true, coreRoads: ["secondary"] },
  cahokia1100: { core: [38.655, -90.062, 4], then: true, coreRoads: ["secondary"] },
  mesaverde1250: { core: [37.184, -108.488, 8], then: true, coreRoads: ["secondary"] },
  newamsterdam1660: { core: [40.705, -74.012, 2], then: true, coreRoads: ["secondary"] },
  boston1775: { core: [42.358, -71.06, 4], then: true, coreRoads: ["secondary"] },
  philly1776: { core: [39.95, -75.15, 3], then: true, coreRoads: ["secondary"] },
  sf1849: { core: [37.795, -122.405, 4], then: true, coreRoads: ["secondary"] },
  chanchan1450: { core: [-8.106, -79.075, 4], then: true, coreRoads: ["secondary"] },
  machupicchu1500: { core: [-13.163, -72.545, 3], then: true, coreRoads: ["secondary"] },
  cusco1532: { core: [-13.517, -71.978, 4], then: true, coreRoads: ["secondary"] },
  potosi1600: { core: [-19.589, -65.753, 4], then: true, coreRoads: ["secondary"] },
  rapanui1722: { core: [-27.12, -109.35, 12], then: true, coreRoads: ["secondary"] },
  sydneycove1788: { core: [-33.86, 151.21, 3], then: true, coreRoads: ["secondary"] },
  honolulu1890: { core: [21.307, -157.858, 4], then: true, coreRoads: ["secondary"] },
};

/* ---------- tiles ---------- */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(60000) });
      if (res.ok) return Buffer.from(await res.arrayBuffer());
      if (res.status === 404 || res.status === 204) return Buffer.alloc(0);
      if (attempt >= 5) throw new Error(`${res.status} ${url}`);
    } catch (err) {
      if (attempt >= 5) throw err;
    }
    await sleep(2000 * attempt);
  }
}

let tileUrl = null;
/** A vector tile, cached in .cache/tiles/ (by position only: the planet build changes weekly, the map barely). */
async function tile(z, x, y) {
  const file = path.join(CACHE, "tiles", `${z}`, `${x}`, `${y}.pbf`);
  let buf;
  if (!REFRESH && fs.existsSync(file)) buf = fs.readFileSync(file);
  else {
    tileUrl ??= JSON.parse((await get(TILEJSON)).toString("utf8")).tiles[0];
    buf = await get(tileUrl.replace("{z}", z).replace("{x}", x).replace("{y}", y));
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, buf);
  }
  if (buf.length > 2 && buf[0] === 0x1f && buf[1] === 0x8b) buf = zlib.gunzipSync(buf);
  return decodeTile(buf);
}

/* ---------- Mapbox vector tile decoding (protobuf, just what the spec needs) ---------- */

class Pbf {
  constructor(buf) { this.buf = buf; this.pos = 0; }
  varint() {
    let r = 0, s = 1, b;
    do { b = this.buf[this.pos++]; r += (b & 0x7f) * s; s *= 128; } while (b & 0x80);
    return r;
  }
  fields(end, fn) {
    while (this.pos < end) {
      const tag = this.varint(), f = tag >> 3, t = tag & 7;
      const start = this.pos;
      fn(f, t);
      if (this.pos === start) this.skip(t);
    }
  }
  skip(t) {
    if (t === 0) this.varint();
    else if (t === 1) this.pos += 8;
    else if (t === 2) { const n = this.varint(); this.pos += n; }
    else if (t === 5) this.pos += 4;
  }
  bytes() { const n = this.varint(), s = this.pos; this.pos += n; return [s, s + n]; }
  string() { const [s, e] = this.bytes(); return this.buf.toString("utf8", s, e); }
  packed() { const [s, e] = this.bytes(), out = []; const save = this.pos; this.pos = s; while (this.pos < e) out.push(this.varint()); this.pos = save; return out; }
}

function decodeTile(buf) {
  const pbf = new Pbf(buf), layers = {};
  pbf.fields(buf.length, (f) => {
    if (f !== 3) return;
    const [s, e] = pbf.bytes(), save = pbf.pos;
    pbf.pos = s;
    const layer = { name: "", extent: 4096, keys: [], values: [], features: [] };
    pbf.fields(e, (lf, lt) => {
      if (lf === 1) layer.name = pbf.string();
      else if (lf === 5) layer.extent = pbf.varint();
      else if (lf === 3) layer.keys.push(pbf.string());
      else if (lf === 4) {
        const [vs, ve] = pbf.bytes(), sv = pbf.pos;
        pbf.pos = vs;
        let v = null;
        pbf.fields(ve, (vf, vt) => {
          if (vf === 1) v = pbf.string();
          else if (vf === 2) { v = pbf.buf.readFloatLE(pbf.pos); pbf.pos += 4; }
          else if (vf === 3) { v = pbf.buf.readDoubleLE(pbf.pos); pbf.pos += 8; }
          else if (vf === 4 || vf === 5) v = pbf.varint();
          else if (vf === 6) { const n = pbf.varint(); v = (n >>> 1) ^ -(n & 1); }
          else if (vf === 7) v = !!pbf.varint();
          else pbf.skip(vt);
        });
        pbf.pos = sv;
        layer.values.push(v);
      } else if (lf === 2) {
        const [fs_, fe] = pbf.bytes(), sv = pbf.pos;
        pbf.pos = fs_;
        const feat = { tags: [], type: 0, geom: [] };
        pbf.fields(fe, (ff) => {
          if (ff === 2) feat.tags = pbf.packed();
          else if (ff === 3) feat.type = pbf.varint();
          else if (ff === 4) feat.geom = pbf.packed();
        });
        pbf.pos = sv;
        layer.features.push(feat);
      }
    });
    pbf.pos = save;
    for (const feat of layer.features) {
      const props = {};
      for (let i = 0; i < feat.tags.length; i += 2) props[layer.keys[feat.tags[i]]] = layer.values[feat.tags[i + 1]];
      feat.props = props;
    }
    layers[layer.name] = layer;
  });
  return layers;
}

/** A feature's geometry as lists of tile points: lines (type 2) or rings (type 3, closed). */
function geometry(geom, type) {
  const out = [];
  let x = 0, y = 0, cur = null;
  for (let i = 0; i < geom.length; ) {
    const cmd = geom[i] & 7, n = geom[i] >> 3;
    i++;
    if (cmd === 7) { if (cur) cur.push(cur[0]); continue; }
    for (let k = 0; k < n; k++) {
      const dx = geom[i++], dy = geom[i++];
      x += (dx >>> 1) ^ -(dx & 1);
      y += (dy >>> 1) ^ -(dy & 1);
      if (cmd === 1) { cur = [[x, y]]; out.push(cur); } else cur.push([x, y]);
    }
  }
  return type === 1 ? [] : out;
}

/* ---------- geometry ---------- */

const lon2x = (lon, z) => ((lon + 180) / 360) * 2 ** z;
const lat2y = (lat, z) => ((1 - Math.log(Math.tan((lat * Math.PI) / 180) + 1 / Math.cos((lat * Math.PI) / 180)) / Math.PI) / 2) * 2 ** z;
const x2lon = (x, z) => (x / 2 ** z) * 360 - 180;
const y2lat = (y, z) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / 2 ** z))) * 180) / Math.PI;

/** Local projection in units of 10 m: x east, y south (SVG), from the core centre. */
function makeProj(lat0, lon0) {
  const kx = 11132 * Math.cos((lat0 * Math.PI) / 180), ky = 11057.4;
  return { lat0, lon0, kx: +kx.toFixed(3), ky, p: (lat, lon) => [(lon - lon0) * kx, (lat0 - lat) * ky] };
}

/** Douglas–Peucker. */
function simplify(pts, tol) {
  if (pts.length < 3 || tol <= 0) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [i, j] = stack.pop();
    const [ax, ay] = pts[i], [bx, by] = pts[j];
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy);
    let best = -1, bd = 0;
    for (let k = i + 1; k < j; k++) {
      const [px, py] = pts[k];
      const d = len ? Math.abs(dy * px - dx * py + bx * ay - by * ax) / len : Math.hypot(px - ax, py - ay);
      if (d > bd) { bd = d; best = k; }
    }
    if (best >= 0 && bd > tol) { keep[best] = 1; stack.push([i, best], [best, j]); }
  }
  return pts.filter((_, k) => keep[k]);
}

const span = (l) => {
  let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
  for (const [x, y] of l) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); }
  return Math.max(c - a, d - b);
};

/** A relative SVG path ("M x y l dx dy …", closed with z for areas) in whole map units. */
function pathOf(lines, close) {
  let s = "";
  for (const l of lines) {
    let px = Math.round(l[0][0]), py = Math.round(l[0][1]);
    let seg = `M${px} ${py}`, n = 0;
    for (let i = 1; i < l.length - (close ? 1 : 0); i++) {
      const x = Math.round(l[i][0]), y = Math.round(l[i][1]);
      if (x === px && y === py) continue;
      seg += `l${x - px} ${y - py}`;
      px = x; py = y; n++;
    }
    if (n >= (close ? 2 : 1)) s += seg + (close ? "z" : "");
  }
  return s;
}

/** Does a box (in map units) overlap another? */
const overlaps = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];

/** The part [t0, t1] of segment a→b inside box r [x0, y0, x1, y1] (Liang–Barsky), or null. */
function segIn(a, b, r) {
  let t0 = 0, t1 = 1;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const ps = [-dx, dx, -dy, dy], qs = [a[0] - r[0], r[2] - a[0], a[1] - r[1], r[3] - a[1]];
  for (let i = 0; i < 4; i++) {
    if (ps[i] === 0) { if (qs[i] < 0) return null; continue; }
    const t = qs[i] / ps[i];
    if (ps[i] < 0) { if (t > t1) return null; if (t > t0) t0 = t; }
    else { if (t < t0) return null; if (t < t1) t1 = t; }
  }
  return t0 < t1 ? [t0, t1] : null;
}

/** The pieces of a line inside box r, or (inside false) outside it. */
function cut(l, r, inside = true) {
  const out = [], lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  let cur = null;
  for (let i = 0; i < l.length - 1; i++) {
    const a = l[i], b = l[i + 1], iv = segIn(a, b, r);
    const ivs = (inside ? (iv ? [iv] : []) : iv ? [[0, iv[0]], [iv[1], 1]] : [[0, 1]]).filter(([u, v]) => v - u > 1e-9);
    for (const [u, v] of ivs) {
      if (cur && u === 0) cur.push(lerp(a, b, v));
      else { if (cur) out.push(cur); cur = [lerp(a, b, u), lerp(a, b, v)]; }
      if (v < 1) { out.push(cur); cur = null; }
    }
    if (cur && !ivs.some(([, v]) => v === 1)) { out.push(cur); cur = null; }
  }
  if (cur) out.push(cur);
  return out;
}

/**
 * The railways a player could use: of every tier's rail (each piece clipped to the area its tier draws), the lines
 * that take a traveller from one pin to another: for each two pins near rail, the shortest route between them, unless
 * it wanders more than twice as far as the crow flies (plus 3 km). Rail is a graph of points `snap` apart, joined
 * across each tier boundary. Returns each tier's lines.
 */
function railToPins(tiers, pinXY) {
  const nodes = []; // [x, y, tier]
  const adj = []; // node → Map(node → edge id)
  const edges = []; // [a, b, alive]
  const grids = tiers.map(() => new Map());
  const node = (ti, [x, y]) => {
    const g = tiers[ti].snap, grid = grids[ti], cx = Math.floor(x / g), cy = Math.floor(y / g);
    let best = -1, bd = g;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++)
      for (const k of grid.get(`${cx + i},${cy + j}`) ?? []) { const d = Math.hypot(nodes[k][0] - x, nodes[k][1] - y); if (d < bd) { bd = d; best = k; } }
    if (best >= 0) return best;
    nodes.push([x, y, ti]); adj.push(new Map());
    const key = `${cx},${cy}`;
    if (!grid.has(key)) grid.set(key, []);
    grid.get(key).push(nodes.length - 1);
    return nodes.length - 1;
  };
  const link = (a, b) => {
    if (a === b || adj[a].has(b)) return;
    edges.push([a, b, true]);
    adj[a].set(b, edges.length - 1); adj[b].set(a, edges.length - 1);
  };
  tiers.forEach((t, ti) => {
    for (const l of t.lines) {
      // densify to the snapping distance, so a branch meets its main line wherever it joins it
      let prev = node(ti, l[0]);
      for (let i = 1; i < l.length; i++) {
        const [ax, ay] = l[i - 1], [bx, by] = l[i], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / t.snap));
        for (let k = 1; k <= n; k++) { const cur = node(ti, [ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n]); link(prev, cur); prev = cur; }
      }
    }
  });
  // a dead end joins any other line within three snaps (snapping alone can pick a different node from the line's own
  // ends, and tiles drop a short piece here and there), but not its own line a few nodes back
  for (let i = 0; i < nodes.length; i++) {
    if (adj[i].size !== 1) continue;
    const ti = nodes[i][2], g = tiers[ti].snap, grid = grids[ti], cx = Math.floor(nodes[i][0] / g), cy = Math.floor(nodes[i][1] / g);
    const own = new Set([i]);
    let ring = [i];
    for (let h = 0; h < 8; h++) ring = ring.flatMap((k) => [...adj[k].keys()].filter((j) => !own.has(j) && own.add(j)));
    let best = -1, bd = g * 3;
    for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++)
      for (const k of grid.get(`${cx + a},${cy + b}`) ?? []) {
        if (own.has(k)) continue;
        const d = Math.hypot(nodes[k][0] - nodes[i][0], nodes[k][1] - nodes[i][1]);
        if (d < bd) { bd = d; best = k; }
      }
    if (best >= 0) link(i, best);
  }
  // across each tier boundary: a dead end on the finer tier's box joins the nearest dead end of the coarser tier there
  const onEdge = ([x, y], r, eps) => x > r[0] - eps && x < r[2] + eps && y > r[1] - eps && y < r[3] + eps &&
    (Math.abs(x - r[0]) < eps || Math.abs(x - r[2]) < eps || Math.abs(y - r[1]) < eps || Math.abs(y - r[3]) < eps);
  for (let ti = 1; ti < tiers.length; ti++) {
    const r = tiers[ti].box, eps = tiers[ti - 1].snap, ends = (k) => nodes.map((n, i) => i).filter((i) => nodes[i][2] === k && adj[i].size === 1 && onEdge(nodes[i], r, eps));
    const outer = ends(ti - 1);
    for (const i of ends(ti)) {
      let best = -1, bd = tiers[ti - 1].snap * 6;
      for (const j of outer) { const d = Math.hypot(nodes[i][0] - nodes[j][0], nodes[i][1] - nodes[j][1]); if (d < bd) { bd = d; best = j; } }
      if (best >= 0) link(i, best);
    }
  }
  // each pin's stop: the nearest rail within its tier's reach
  const stops = pinXY.map(([px, py]) => {
    let best = -1, bd = Infinity;
    nodes.forEach(([x, y, ti], i) => { const d = Math.hypot(x - px, y - py); if (d < tiers[ti].reach && d < bd) { bd = d; best = i; } });
    return best;
  });
  // keep the shortest rail route between each two pins with stops, unless it is more than a fair detour
  const len = edges.map(([a, b]) => Math.hypot(nodes[a][0] - nodes[b][0], nodes[a][1] - nodes[b][1]));
  for (const e of edges) e[2] = false;
  stops.forEach((src, si) => {
    if (src < 0) return;
    const dist = new Float64Array(nodes.length).fill(Infinity), via = new Int32Array(nodes.length).fill(-1);
    dist[src] = 0;
    const heap = [[0, src]];
    const push = (item) => { heap.push(item); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
    const pop = () => {
      const top = heap[0], last = heap.pop();
      if (heap.length) {
        heap[0] = last;
        for (let i = 0; ;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; }
      }
      return top;
    };
    while (heap.length) {
      const [d, i] = pop();
      if (d > dist[i]) continue;
      for (const [j, e] of adj[i]) if (d + len[e] < dist[j]) { dist[j] = d + len[e]; via[j] = e; push([dist[j], j]); }
    }
    stops.forEach((dst, di) => {
      if (di <= si || dst < 0 || dist[dst] === Infinity) return;
      const crow = Math.hypot(pinXY[si][0] - pinXY[di][0], pinXY[si][1] - pinXY[di][1]);
      if (dist[dst] > crow * 2 + 300) return;
      for (let k = dst; k !== src; ) { const e = via[k]; edges[e][2] = true; k = edges[e][0] === k ? edges[e][1] : edges[e][0]; }
    });
  });
  // what is left, as lines: chains of live edges through nodes with two of them
  const live = (i) => [...adj[i]].filter(([, e]) => edges[e][2]);
  const used = new Uint8Array(edges.length), out = tiers.map(() => []);
  for (let e0 = 0; e0 < edges.length; e0++) {
    const [a0, b0, alive] = edges[e0];
    if (!alive || used[e0] || nodes[a0][2] !== nodes[b0][2]) continue;
    used[e0] = 1;
    const walk = (from, to) => {
      const pts = [];
      let prev = from, cur = to;
      for (;;) {
        const next = live(cur).filter(([j, e]) => j !== prev && !used[e] && nodes[j][2] === nodes[cur][2]);
        if (live(cur).length !== 2 || next.length !== 1) break;
        used[next[0][1]] = 1;
        pts.push(nodes[next[0][0]]);
        prev = cur; cur = next[0][0];
      }
      return pts;
    };
    const fwd = walk(a0, b0), back = walk(b0, a0);
    const chain = [...back.reverse(), nodes[a0], nodes[b0], ...fwd].map(([x, y]) => [x, y]);
    out[nodes[a0][2]].push(chain);
  }
  return out;
}

/* ---------- one city ---------- */

/**
 * Railways people ride: main lines and narrow gauge (tunnels too, which would otherwise break a line in two), and light
 * rail, metro and monorail above ground (a metro underground is a network of its own the map can't show); not sidings
 * or yards.
 */
const isRail = (pp) =>
  pp.service == null &&
  ((pp.class === "rail" && (pp.subclass == null || pp.subclass === "rail" || pp.subclass === "narrow_gauge")) ||
    (pp.class === "transit" && pp.brunnel !== "tunnel" && ["light_rail", "subway", "monorail"].includes(pp.subclass)));

/** A boundary's outer rings as [lon, lat] lines, from OpenStreetMap's Nominatim (cached in .cache/limits/). */
async function limitsOf(deck, osmId) {
  const file = path.join(CACHE, "limits", `${osmId}.json`);
  let geo;
  if (!REFRESH && fs.existsSync(file)) geo = JSON.parse(fs.readFileSync(file, "utf8"));
  else {
    const res = JSON.parse((await get(`https://nominatim.openstreetmap.org/lookup?format=json&polygon_geojson=1&osm_ids=${osmId}`)).toString("utf8"));
    geo = res[0]?.geojson;
    if (!geo) throw new Error(`${deck}: no boundary for ${osmId}`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(geo));
    await sleep(1100); // Nominatim's limit is a request a second
  }
  if (geo.type === "Polygon") return [geo.coordinates[0]];
  if (geo.type === "MultiPolygon") return geo.coordinates.map((poly) => poly[0]);
  throw new Error(`${deck}: ${osmId} is a ${geo.type}, not an area`);
}

const URBAN = new Set(["residential", "suburb", "neighbourhood", "commercial", "retail", "industrial"]);
const CITY_PARKS = new Set(["park", "garden", "recreation_ground", "village_green"]);

/**
 * A history city's plan (plans/<deck>.mjs), or null. Its shapes are lat/lon strings, "lat,lon lat,lon …", so pins
 * and plan share one projection. See plans/README.md.
 */
async function planOf(deck) {
  const file = path.join(HERE, "plans", `${deck}.mjs`);
  return fs.existsSync(file) ? (await import(pathToFileURL(file).href)).default : null;
}

const parseLL = (s) => s.trim().split(/\s+/).map((pt) => pt.split(",").map(Number));

/** The plan in map units: each kind of shape as one SVG path, rivers by width, labels as points. */
function projectPlan(plan, p) {
  const line = (s) => parseLL(s).map(([la, lo]) => p(la, lo));
  const ring = (s) => { const l = line(s); return [...l, l[0]]; };
  const paths = (list = [], close) => pathOf(list.map(close ? ring : line), close);
  const byWidth = new Map();
  for (const [s, w] of plan.rivers ?? []) byWidth.set(w, [...(byWidth.get(w) ?? []), s]);
  return {
    extent: plan.extent ? paths([plan.extent], true) : "",
    land: paths(plan.land, true),
    water: paths(plan.water, true),
    green: paths(plan.green, true),
    built: paths(plan.built, true),
    squares: paths(plan.squares, true),
    buildings: paths(plan.buildings, true),
    rivers: [...byWidth].map(([w, list]) => ({ w: w / 10, d: paths(list, false) })),
    canals: paths(plan.canals, false),
    streets: paths(plan.streets, false),
    lanes: paths(plan.lanes, false),
    walls: paths(plan.walls, false),
    labels: (plan.labels ?? []).map(([la, lo, t, k = "quarter", r = 0, s]) => { const [x, y] = p(la, lo); return { x: Math.round(x), y: Math.round(y), t, k, ...(r ? { r } : {}), ...(s && s !== "n" ? { s } : {}) }; }),
    sources: plan.sources,
  };
}

/**
 * An empire deck's map, drawn like a Roman road map (design/historical-geography-mockup.html): today's coasts, each
 * province as a seat with its name, a line for each land border, and the seas and rivers that link provinces named.
 * The data is tools/empire-maps (seats and groups) with the deck's module (borders and links).
 */
async function buildEmpire(e) {
  const lats = e.provinces.map((q) => q.lat), lons = e.provinces.map((q) => q.lon);
  const [s, n, w, ea] = [Math.min(...lats), Math.max(...lats), Math.min(...lons), Math.max(...lons)];
  const clat = (s + n) / 2, clon = (w + ea) / 2;
  const R = Math.max((n - s) * 110.574, (ea - w) * 111.32 * Math.cos((clat * Math.PI) / 180)) / 2;
  const at = Object.fromEntries(e.provinces.map((q) => [q.code, `${q.lat},${q.lon}`]));
  const plan = {
    extent: "",
    streets: e.borders.map(([a, b]) => `${at[a]} ${at[b]}`),
    labels: [
      ...e.provinces.map((q) => [q.lat, q.lon, q.name, "seat", 0, q.side]),
      ...e.links.map((l) => [l.lat, l.lon, l.name, "water"]),
    ],
    sources: `the ${e.title} deck's provinces and borders (tools/decks/empires/${e.id}.mjs)`,
  };
  const pins = e.provinces.map((q) => [q.code, q.lat, q.lon]);
  await buildCity(e.id, { cfg: { core: [clat, clon, Math.max(R, 50)], ringKm: Math.max(R, 50), margin: 0.3, then: true }, plan, pins, details: {}, empire: true });
}

async function buildCity(deck, given) {
  const cfg = given?.cfg ?? CITIES[deck];
  const detailsFile = path.join(DETAILS, `${deck}.json`);
  // a history city with a plan builds before its pins exist
  const details = given?.details ?? (fs.existsSync(detailsFile) ? JSON.parse(fs.readFileSync(detailsFile, "utf8")) : {});
  const pins = given?.pins ?? Object.entries(details).filter(([c, v]) => !c.startsWith("$") && v.at).map(([c, v]) => [c, ...v.at]);
  const [clat, clon, R] = cfg.core;
  const proj = makeProj(clat, clon);
  const { p } = proj;
  const plan = given?.plan ?? (await planOf(deck));

  // boxes in lat/lon [s, w, n, e]: the core, the middle ring (4 radii), the region (every pin with a margin)
  const llBox = (r) => { const dLat = r / 110.574, dLon = r / (111.32 * Math.cos((clat * Math.PI) / 180)); return [clat - dLat, clon - dLon, clat + dLat, clon + dLon]; };
  const coreLL = llBox(R), midLL = llBox(cfg.ringKm ?? R * 4);
  let [s, w, n, e] = coreLL;
  for (const [, la, lo] of pins) { s = Math.min(s, la); n = Math.max(n, la); w = Math.min(w, lo); e = Math.max(e, lo); }
  for (const [la, lo] of plan?.extent ? parseLL(plan.extent) : []) { s = Math.min(s, la); n = Math.max(n, la); w = Math.min(w, lo); e = Math.max(e, lo); }
  // (an empire's map reaches well past its seats, so the coasts round it show)
  const margin = cfg.margin ?? 0.08;
  const mLat = Math.max((n - s) * margin, 0.05), mLon = Math.max((e - w) * margin, 0.05);
  const regionLL = [s - mLat, w - mLon, n + mLat, e + mLon];
  const toBox = ([bs, bw, bn, be]) => { const [x0, y1] = p(bs, bw), [x1, y0] = p(bn, be); return [x0, y0, x1, y1]; };
  const box = toBox(regionLL), coreBox = toBox(coreLL);

  // zooms: the core about eight tiles across, the ring two zooms out, the region about five tiles across
  const cos = Math.cos((clat * Math.PI) / 180);
  const zFor = (km, tiles) => Math.max(5, Math.min(14, Math.floor(Math.log2((40075 * cos * tiles) / km))));
  const zCore = zFor(2 * R, 7), zMid = Math.max(5, Math.min(zCore - 2, zFor(2 * (cfg.ringKm ?? R * 4), 7)));
  const regionKm = Math.max((box[2] - box[0]) / 100, (box[3] - box[1]) / 100);
  const zRegion = Math.min(zMid - 1, zFor(regionKm, 5));
  // the ring only when the region reaches past it
  const midInside = regionLL[0] < midLL[0] || regionLL[1] < midLL[1] || regionLL[2] > midLL[2] || regionLL[3] > midLL[3];
  const tiers = [
    { name: "region", ll: regionLL, z: zRegion, roads: ["motorway", "trunk", ...(cfg.regionRoads ?? [])], detail: false },
    ...(midInside ? [{ name: "ring", ll: midLL.map((v, i) => (i < 2 ? Math.max(v, regionLL[i]) : Math.min(v, regionLL[i]))), z: zMid, roads: ["motorway", "trunk", "primary", ...(cfg.ringRoads ?? [])], detail: true }] : []),
    { name: "core", ll: coreLL, z: zCore, roads: ["motorway", "trunk", "primary", ...(cfg.coreRoads ?? [])], detail: true },
  ];
  console.log(`${deck}: ${pins.length} pins, region ${Math.round((box[2] - box[0]) / 100)} × ${Math.round((box[3] - box[1]) / 100)} km at z${zRegion}, ${tiers.length === 3 ? `ring ${2 * (cfg.ringKm ?? 4 * R)} km at z${zMid}, ` : ""}core ${2 * R} km at z${zCore}`);

  const outTiers = [];
  let tileCount = 0;
  /** Every tile at zoom z over a lat/lon box, a few at a time. */
  const scan = async (z, [ts, tw, tn, te], fn) => {
    const x0 = Math.floor(lon2x(tw, z)), x1 = Math.floor(lon2x(te, z)), y0 = Math.floor(lat2y(tn, z)), y1 = Math.floor(lat2y(ts, z));
    const jobs = [];
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) jobs.push([x, y]);
    for (let i = 0; i < jobs.length; i += 6) {
      const batch = await Promise.all(jobs.slice(i, i + 6).map(async ([x, y]) => [x, y, await tile(z, x, y)]));
      for (const [x, y, ls] of batch) { tileCount++; fn(x, y, ls); }
    }
  };
  /** A tile's railways, cut to the tile itself (tiles overlap a little) so neighbours' pieces meet end to end. */
  const railOf = (z, x, y, ls, into) => {
    const l = ls.transportation;
    if (!l) return;
    for (const f of l.features) {
      if (f.type !== 2 || !isRail(f.props)) continue;
      for (const g of geometry(f.geom, 2)) for (const piece of cut(g, [0, 0, l.extent, l.extent])) into.push(piece.map(([px, py]) => p(y2lat(y + py / l.extent, z), x2lon(x + px / l.extent, z))));
    }
  };
  const railTiers = [];
  for (let ti = 0; ti < tiers.length; ti++) {
    const t = tiers[ti];
    const tb = toBox(t.ll);
    const inner = tiers[ti + 1] ? toBox(tiers[ti + 1].ll) : null;
    const z = t.z;
    // tolerance: about a screen pixel when the tier fills a 1500-pixel screen
    const tol = Math.max(tb[2] - tb[0], tb[3] - tb[1]) / 1500;
    const layers = { urban: [], water: [], park: [], reserve: [], river: [], motorway: [], trunk: [], primary: [] };
    // low zooms leave railways out (narrow gauge until z10), so a wide tier reads them from finer tiles
    // (a plan drops railways, so it reads none)
    const railZ = plan ? z : Math.max(z, Math.min(10, zFor((tb[2] - tb[0]) / 100, 24)));
    const rail = [];
    await scan(z, t.ll, (x, y, ls) => {
        if (railZ === z && !plan) railOf(z, x, y, ls, rail);
        const proj1 = (ext) => ([px, py]) => p(y2lat(y + py / ext, z), x2lon(x + px / ext, z));
        const each = (name, fn) => {
          const l = ls[name];
          if (!l) return;
          const pr = proj1(l.extent);
          for (const f of l.features) fn(f.props, geometry(f.geom, f.type).map((g) => g.map(pr)), f.type);
        };
        each("water", (pp, g, type) => {
          if (type !== 3 || pp.class === "swimming_pool" || pp.brunnel === "tunnel") return;
          for (const r of g) layers.water.push(r);
        });
        // the park layer is protected land of every kind (national parks, reserves, heritage sites): a faint tint
        each("park", (pp, g, type) => {
          if (type === 3) layers.reserve.push(...g);
        });
        // built-up land, so the city shows where its small streets would be
        each("landuse", (pp, g, type) => {
          if (type === 3 && URBAN.has(pp.class)) layers.urban.push(...g);
        });
        // city parks and gardens are land cover
        each("landcover", (pp, g, type) => {
          if (type === 3 && t.detail && CITY_PARKS.has(pp.subclass)) layers.park.push(...g);
        });
        each("waterway", (pp, g, type) => {
          if (type !== 2 || !t.detail || pp.brunnel === "tunnel" || !(pp.class === "river" || (t.name === "core" && pp.class === "canal"))) return;
          layers.river.push(...g);
        });
        each("transportation", (pp, g, type) => {
          if (type !== 2 || pp.ramp === 1 || pp.brunnel === "tunnel") return;
          const cls = String(pp.class ?? "").replace(/_construction$/, "");
          if (cls !== pp.class || !t.roads.includes(cls)) return;
          (cls === "motorway" ? layers.motorway : cls === "trunk" ? layers.trunk : layers.primary).push(...g);
        });
    });
    if (railZ !== z) await scan(railZ, t.ll, (x, y, ls) => railOf(railZ, x, y, ls, rail));
    // the rail this tier draws, its box less the finer tier's
    railTiers.push({
      box: tb, tol, snap: tol * 2, reach: Math.max(80, tol * 8),
      lines: rail.flatMap((l) => cut(l, tb)).flatMap((l) => (inner ? cut(l, inner, false) : [l])),
    });
    // keep what reaches this tier's own area (its box less the finer tier's)
    const area = (l) => { const b = [Math.min(...l.map((q) => q[0])), Math.min(...l.map((q) => q[1])), Math.max(...l.map((q) => q[0])), Math.max(...l.map((q) => q[1]))]; return overlaps(b, tb) && !(inner && b[0] >= inner[0] && b[2] <= inner[2] && b[1] >= inner[1] && b[3] <= inner[3]); };
    // shading (built-up land, protected land) is simplified harder than shores and parks
    const polys = (rs, min, rough = 1) => rs.filter(area).map((r) => simplify(r, tol * rough)).filter((r) => r.length > 3 && span(r) > min);
    const lines = (ls) => ls.filter(area).map((l) => simplify(l, tol)).filter((l) => l.length > 1 && span(l) > tol * 2);
    outTiers.push({
      box: tb.map(Math.round),
      ...(inner ? { hole: inner.map(Math.round) } : {}),
      urban: pathOf(polys(layers.urban, tol * 25, 4), true),
      water: pathOf(polys(layers.water, tol * 3), true),
      park: pathOf(polys(layers.park, tol * 6), true),
      reserve: pathOf(polys(layers.reserve, tol * 25, 3), true),
      river: pathOf(lines(layers.river), false),
      rail: "",
      roads: { motorway: pathOf(lines(layers.motorway), false), trunk: pathOf(lines(layers.trunk), false), primary: pathOf(lines(layers.primary), false) },
    });
    t.waterRings = polys(layers.water, 0);
    t.box = tb;
  }

  // railways that lead to pins
  const pinXY = pins.map(([, la, lo]) => p(la, lo));
  railToPins(railTiers, pinXY).forEach((ls, ti) => {
    const { tol } = railTiers[ti];
    outTiers[ti].rail = pathOf(ls.map((l) => simplify(l, tol)).filter((l) => span(l) > tol * 2), false);
  });

  /** Is a point in the water, by the finest tier that has it (non-zero winding, as the client fills)? Its tier's name if so. */
  const winding = ([x, y], r) => {
    let wn = 0;
    for (let i = 0; i < r.length - 1; i++) {
      const [ax, ay] = r[i], [bx, by] = r[i + 1];
      const side = (bx - ax) * (y - ay) - (x - ax) * (by - ay);
      if (ay <= y) { if (by > y && side > 0) wn++; } else if (by <= y && side < 0) wn--;
    }
    return wn;
  };
  for (const t of tiers) t.waterBoxes = t.waterRings.map((r) => [Math.min(...r.map((q) => q[0])), Math.min(...r.map((q) => q[1])), Math.max(...r.map((q) => q[0])), Math.max(...r.map((q) => q[1]))]);
  const inWater = (pt) => {
    const t = [...tiers].reverse().find((q) => pt[0] >= q.box[0] && pt[0] <= q.box[2] && pt[1] >= q.box[1] && pt[1] <= q.box[3]);
    if (!t) return null;
    // summed over every ring, so an island (a hole, wound the other way) is land
    let wn = 0;
    t.waterRings.forEach((r, i) => { const b = t.waterBoxes[i]; if (pt[0] >= b[0] && pt[0] <= b[2] && pt[1] >= b[1] && pt[1] <= b[3]) wn += winding(pt, r); });
    return wn !== 0 ? t.name : null;
  };

  // the city's limits, less where they run out to sea, across a lake or along a shore (the shore draws those)
  const limits = cfg.limits ? await limitsOf(deck, cfg.limits) : [];
  const coreTol = railTiers.at(-1).tol, step = coreTol * 3, shore = Math.max(coreTol * 6, 15);
  const nearWater = ([x, y]) => [[0, 0], [shore, 0], [-shore, 0], [0, shore], [0, -shore]].some(([dx, dy]) => inWater([x + dx, y + dy]));
  const limitLines = limits
    .flatMap((ring) => cut(ring.map(([lo, la]) => p(la, lo)), box))
    .map((l) => simplify(l, coreTol * 1.5))
    .flatMap((l) => {
      const runs = [];
      let run = [];
      for (let i = 0; i < l.length; i++) {
        const pts = [l[i]];
        if (i + 1 < l.length) {
          const [ax, ay] = l[i], [bx, by] = l[i + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay) / step);
          for (let k = 1; k < n; k++) pts.push([ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n]);
        }
        for (const q of pts) {
          if (nearWater(q)) { if (run.length > 1) runs.push(run); run = []; }
          else run.push(q);
        }
      }
      if (run.length > 1) runs.push(run);
      return runs.map((r) => simplify(r, coreTol * 1.5));
    })
    .filter((l) => span(l) > coreTol * 25);

  const out = {
    deck,
    // x = (lon - lon0) * kx, y = (lat0 - lat) * ky, in units of 10 m
    proj: { lat0: clat, lon0: clon, kx: proj.kx, ky: proj.ky },
    box: box.map(Math.round),
    core: coreBox.map(Math.round),
    // coarse to fine; each is drawn inside its box less the next one's (its hole)
    tiers: outTiers,
    // the city's limits, a line over every tier
    limits: pathOf(limitLines, false),
    // the past's cities are drawn on parchment: over a plan of the city as it was, or (where too little is known for
    // a plan) over today's map
    ...(cfg.then ? { style: given?.empire ? "empire" : plan ? "plan" : "parchment" } : {}),
    ...(plan ? { plan: projectPlan(plan, p) } : {}),
  };
  // around a plan only today's land and water show: no modern roads, railways or suburbs
  if (plan) for (const t of out.tiers) Object.assign(t, { urban: "", park: "", reserve: "", rail: "", roads: { motorway: "", trunk: "", primary: "" } });
  fs.mkdirSync(OUT, { recursive: true });
  const json = JSON.stringify(out);
  fs.writeFileSync(path.join(OUT, `${deck}.json`), json + "\n");
  console.log(`  ${tileCount} tiles, wrote ${(json.length / 1024).toFixed(0)} KB`);

  // pins that look wrong: in the water
  for (const [c, la, lo] of pins) {
    const t = inWater(p(la, lo));
    if (t) console.warn(`  ! ${c} ${la},${lo} is in the water (${t})`);
  }
}

/** Whether a deck's details file has its pins yet (most of the past's cities don't). */
const hasPins = (deck) => {
  const file = path.join(DETAILS, `${deck}.json`);
  return fs.existsSync(file) && Object.entries(JSON.parse(fs.readFileSync(file, "utf8"))).some(([c, v]) => !c.startsWith("$") && v.at);
};

const hasPlan = (deck) => fs.existsSync(path.join(HERE, "plans", `${deck}.mjs`));

const names = process.argv.slice(2).filter((a) => !a.startsWith("--"));
// --empires: the empire decks' maps, from tools/empire-maps (all of them, or the ones named)
if (process.argv.includes("--empires")) {
  const { loadEmpires } = await import(pathToFileURL(path.join(ROOT, "tools/empire-maps/data.mjs")).href);
  for (const e of await loadEmpires()) if (!names.length || names.includes(e.id)) await buildEmpire(e);
  process.exit(0);
}
const skipped = [];
for (const deck of names.length ? names : Object.keys(CITIES)) {
  if (!CITIES[deck]) throw new Error(`not a city deck: ${deck}`);
  if (!hasPins(deck) && !hasPlan(deck)) {
    if (names.length) throw new Error(`${deck}: tools/decks/details/${deck}.json has no pins yet, and it has no plan`);
    skipped.push(deck);
    continue;
  }
  await buildCity(deck);
}
if (skipped.length) console.log(`skipped, no pins yet: ${skipped.join(" ")}`);
