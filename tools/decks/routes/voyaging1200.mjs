// Polynesian voyaging (1200) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// journey under Oceania.
// Double-hulled voyaging canoes, navigated by stars, swells and birds, crossed thousands of kilometres of open Pacific.
// Around 1200 the long voyages from the Society Islands reached their widest. Each leg is an island group.
// Sources: oral traditions; radiocarbon dating of settlement; the Hōkūleʻa's modern reconstruction voyages. Dates for
// settling each group are still argued over.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'PolynesianVoyagingDeck',
  title: 'Polynesian voyaging',
  kind: 'journey',
  countries: ['WSM', 'PYF', 'USA'],
  tileSet: 'PolynesianVoyaging',
  era: 'then',
  year: 1200,
  summary: 'mean + 1 SD of reshuffles before a win is 0.8 (mean 0.30); a game averages 29 rounds and 19.7 tiles put back (1,000 games, seed 11, 4 players); quicker than the 0.75 mean even at its fewest copies',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Samoa', days: 2, full: [], places: [
      p('FLE', 'A fale meeting house'), p('KVA', 'The kava ceremony'), p('TAP', 'Beating tapa cloth'),
      p('TRO', 'Taro gardens'), p('PLM', 'Star mounds'), p('CHF', 'The chiefs\' council'),
      p('ADZ', 'Basalt adzes'), p('LGN', 'The lagoon'), g('PSS', 'The reef pass'), g('BCH', 'The launching beach'),
    ],
  },
  {
    name: 'Raiatea', days: 2, full: [], places: [
      p('TPT', 'Taputapuātea marae'), p('ARI', 'The ʻarioi'), p('PRS', 'The priests'),
      p('NAV', 'Navigators\' school'), p('STN', 'Stones carried to new marae'), p('VAA', 'Building a voyaging canoe'),
      p('BRD', 'Feather girdles'), p('MTN', 'Mount Temehani'), g('AVA', 'The sacred Te Ava Moa pass'), g('OPA', 'Opoa'),
    ],
  },
  {
    name: 'The Marquesas', days: 2, full: [], places: [
      p('TKI', 'Stone tiki'), p('TOH', 'Tohua ceremonial grounds'), p('TTU', 'Tattooing'),
      p('BRF', 'Breadfruit pits'), p('VLY', 'Deep valleys'), p('PIG', 'Pigs and dogs'),
      p('FSH', 'Shell fishhooks'), p('CLF', 'Sea cliffs'), g('BAY', 'The anchorage bay'), g('NKH', 'Nuku Hiva\'s harbour'),
    ],
  },
  {
    name: 'Hawaiʻi', days: 2, full: [], places: [
      p('HEI', 'A heiau'), p('VOL', 'Kīlauea'), p('FPD', 'Fishponds'),
      p('KPA', 'Kapa making'), p('HLU', 'Surfing'), p('KPU', 'The kapu system'),
      p('AHU', 'Ahupuaʻa lands'), p('PUN', 'Ka Lae, the landfall'), g('KLK', 'Kealakekua Bay'), g('HIL', 'Hilo Bay'),
    ],
  },
];

export const travel = [
  ['$STR', 'Steering by the star compass', 'PSS', 'AVA', 2],
  ['$SWL', 'Reading the swells', 'BCH', 'OPA', 2],
  ['$TUA', 'Through the Tuamotus', 'AVA', 'BAY', 2],
  ['$BRD', 'Following the terns', 'OPA', 'NKH', 2],
  ['$NTH', 'North under Hōkūleʻa', 'BAY', 'KLK', 2],
  ['$DLD', 'The doldrums crossing', 'NKH', 'HIL', 2],
];

export const weather = [
  ['~CAL', 'Becalmed', 6],
  ['~STM', 'Squall line', 9],
];

export const icons = {
  FLE: '🛖', KVA: '🥥', TAP: '🧵', TRO: '🌱', PLM: '⛰️', CHF: '👑', ADZ: '🪓', LGN: '🌊', PSS: '🌊', BCH: '🏖️',
  TPT: '🗿', ARI: '💃', PRS: '🙏', NAV: '⭐', STN: '🪨', VAA: '🛶', BRD: '🪶', MTN: '⛰️', AVA: '🌊', OPA: '🏘️',
  TKI: '🗿', TOH: '🏛️', TTU: '🖋️', BRF: '🍈', VLY: '🏞️', PIG: '🐖', FSH: '🪝', CLF: '🪨', BAY: '⚓', NKH: '⚓',
  HEI: '🛕', VOL: '🌋', FPD: '🐟', KPA: '🧵', HLU: '🏄', KPU: '🚫', AHU: '🏞️', PUN: '🏝️', KLK: '🌊', HIL: '🌊',
  $STR: '⭐', $SWL: '🌊', $TUA: '🏝️', $BRD: '🐦', $NTH: '⭐', $DLD: '🌊', '~CAL': '😶', '~STM': '⛈️',
};

// For the Guidebook. By about 1200 Polynesian voyagers had reached the far corners of their triangle: Hawaiʻi, Rapa Nui
// and soon Aotearoa. Much of what we know comes from archaeology, oral tradition and modern voyages that relearned the
// old ways.
export const history = {
  FLE: { now: 'Samoa', src: 'Kirch, On the Road of the Winds', text: 'An open house with a thatched roof on posts, where chiefs met.' },
  KVA: { now: 'Samoa', src: 'Kirch, On the Road of the Winds', text: 'A drink made from the kava root, shared in ceremony.' },
  TAP: { now: 'Samoa', src: 'Kirch, On the Road of the Winds', text: 'Cloth beaten from the inner bark of the paper mulberry.' },
  TRO: { now: 'Samoa', src: 'Kirch, On the Road of the Winds', text: 'Taro, yams, breadfruit and bananas, carried by canoe to every new island.' },
  PLM: { now: 'Samoa', src: 'Herdrich, Journal of the Polynesian Society 1991', text: 'Star-shaped stone mounds, used by chiefs for snaring pigeons.' },
  CHF: { now: 'Samoa', src: 'Kirch, On the Road of the Winds', text: 'Councils of chiefs governed the villages.' },
  ADZ: { now: 'Samoa', src: 'Weisler, Science 1997', text: 'Adzes of Samoan basalt were carried thousands of kilometres across the Pacific.' },
  LGN: { now: 'Samoa', src: 'Kirch, On the Road of the Winds', text: 'A lagoon inside the reef.' },
  PSS: { now: 'Samoa', src: 'Kirch, On the Road of the Winds', text: 'A gap in the reef to the open sea.' },
  BCH: { now: 'Samoa', src: 'Kirch, On the Road of the Winds', text: 'The beach where canoes were launched.' },
  TPT: { now: 'Raiatea, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'The most sacred marae of eastern Polynesia, a centre for voyagers. Most of the stone structures seen today are later than 1200.' },
  ARI: { now: 'Raiatea, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'A society of performers who travelled between islands, devoted to the god ʻOro.', debated: 'How old it is is unknown.' },
  PRS: { now: 'Raiatea, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'Priests kept the genealogies and rituals.' },
  NAV: { now: 'Raiatea, French Polynesia', src: 'Finney, Voyage of Rediscovery', text: 'Navigators memorised the rising and setting points of stars, passed down by teaching.' },
  STN: { now: 'Raiatea, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'Tradition says a stone from here founded new marae on other islands.' },
  VAA: { now: 'Raiatea, French Polynesia', src: 'Finney, Voyage of Rediscovery', text: 'Double-hulled canoes, lashed with coconut fibre, could carry families, plants and animals.' },
  BRD: { now: 'Raiatea, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'Red feather girdles were symbols of the highest chiefs.' },
  MTN: { now: 'Raiatea, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'A sacred mountain, where souls were said to depart.' },
  AVA: { now: 'Raiatea, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'The reef pass facing the great marae.' },
  OPA: { now: 'Raiatea, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'The district of the great marae.' },
  TKI: { now: 'Marquesas, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'Stone figures of ancestors.' },
  TOH: { now: 'Marquesas, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'Stone terraces for feasts and dances.' },
  TTU: { now: 'Marquesas, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'Marquesans covered their bodies in tattoos.' },
  BRF: { now: 'Marquesas, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'Breadfruit paste stored in pits kept for years against famine.' },
  VLY: { now: 'Marquesas, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'Steep valleys divided the islands into rival tribes.' },
  PIG: { now: 'Marquesas, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'Pigs, dogs and chickens travelled in the canoes.' },
  FSH: { now: 'Marquesas, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'Fishhooks carved from pearl shell.' },
  CLF: { now: 'Marquesas, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'Islands without reefs, rising steeply from the sea.' },
  BAY: { now: 'Marquesas, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'A sheltered bay.' },
  NKH: { now: 'Nuku Hiva, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'The largest of the islands.' },
  HEI: { now: 'Hawaiʻi, USA', src: 'Kirch, On the Road of the Winds', text: 'Stone temples.' },
  VOL: { now: 'Hawaiʻi, USA', src: 'Kirch, On the Road of the Winds', text: 'The home of Pele, goddess of volcanoes.' },
  FPD: { now: 'Hawaiʻi, USA', src: 'Kirch, On the Road of the Winds', text: 'Walled ponds where fish were raised, most built in later centuries.' },
  KPA: { now: 'Hawaiʻi, USA', src: 'Kirch, On the Road of the Winds', text: 'Hawaiian bark cloth.' },
  HLU: { now: 'Hawaiʻi, USA', src: 'Kirch, On the Road of the Winds', text: 'Surfing, the sport of chiefs.' },
  KPU: { now: 'Hawaiʻi, USA', src: 'Kirch, On the Road of the Winds', text: 'Strict sacred rules governed what people could eat and touch.' },
  AHU: { now: 'Hawaiʻi, USA', src: 'Kirch, On the Road of the Winds', text: 'Land divisions running from mountain to sea, developed in later centuries.' },
  PUN: { now: 'Hawaiʻi, USA', src: 'Kirch, On the Road of the Winds', text: 'The southern tip of Hawaiʻi, among the first places settled.' },
  KLK: { now: 'Hawaiʻi, USA', src: 'Kirch, On the Road of the Winds', text: 'A sacred bay on the west coast.' },
  HIL: { now: 'Hilo, Hawaiʻi, USA', src: 'Kirch, On the Road of the Winds', text: 'A bay on the wet east coast.' },
  $STR: { src: 'Finney, Voyage of Rediscovery', text: 'Navigators steered by where stars rose and set on the horizon.' },
  $SWL: { src: 'Finney, Voyage of Rediscovery', text: 'They read the ocean swells, felt through the hull.' },
  $TUA: { src: 'Kirch, On the Road of the Winds', text: 'Through the low coral atolls of the Tuamotus.' },
  $BRD: { src: 'Finney, Voyage of Rediscovery', text: 'Land birds that fish at sea fly home at dusk, pointing to land.' },
  $NTH: { src: 'Finney, Voyage of Rediscovery', text: 'Arcturus, Hōkūleʻa, passes straight overhead at Hawaiʻi\'s latitude.' },
  $DLD: { src: 'Finney, Voyage of Rediscovery', text: 'A belt of calms and squalls near the equator.' },
  '~CAL': { src: 'Finney, Voyage of Rediscovery', text: 'No wind. It locks day 6 until the next turn of whoever drew it.' },
  '~STM': { src: 'Finney, Voyage of Rediscovery', text: 'A line of squalls. It locks day 9 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'AVA': 3, 'BAY': 3, 'NKH': 3, 'OPA': 3, 'BCH': 3, 'HIL': 3, 'KLK': 3, 'PSS': 3, 'ADZ': 3, 'AHU': 3,
  'ARI': 3, 'BRD': 3, 'BRF': 3, 'CHF': 3, 'CLF': 2, 'FLE': 2, 'FPD': 2, 'FSH': 1, 'HEI': 1, 'HLU': 1,
  'KPA': 1, 'KPU': 1, 'KVA': 1, 'LGN': 1, 'MTN': 1, 'NAV': 1, 'PIG': 1, 'PLM': 1, 'PRS': 1, 'PUN': 1,
  'STN': 1, 'TAP': 1, 'TKI': 1, 'TOH': 1, 'TPT': 1, 'TRO': 1, 'TTU': 1, 'VAA': 1, 'VLY': 1, 'VOL': 1,
  '$BRD': 1, '$DLD': 1, '$NTH': 1, '$STR': 1, '$SWL': 1, '$TUA': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
