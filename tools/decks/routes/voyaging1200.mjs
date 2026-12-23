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
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.72); a game averages 32 rounds and 18.6 tiles put back (0.1% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Samoa', days: 2, full: [], places: [
      p('FLE', 'A fale meeting house'), p('KVA', 'The kava ceremony'), p('TAP', 'Beating tapa cloth'),
      p('TRO', 'Taro gardens'), p('PLM', 'Star mounds'), p('MAL', 'The malae meeting ground'),
      p('ADZ', 'Basalt adzes'), p('LGN', 'The lagoon'), g('PSS', 'The reef pass'), g('BCH', 'The launching beach'),
      p('MUL', 'Mulifanua'), p('PUL', 'The Pulemelei mound'), p('MAN', 'The Manuʻa islands'),
    ],
  },
  {
    name: 'Raiatea', days: 2, full: [], places: [
      p('TPT', 'Taputapuātea marae'), p('ARI', 'Watching the ʻarioi perform'), p('PRS', 'Learning chants from the priests'),
      p('NAV', 'Navigators\' school'), p('STN', 'Taking a stone for a new marae'), p('VAA', 'Building a voyaging canoe'),
      p('BRD', 'Feather girdles'), p('MTN', 'Mount Temehani'), g('AVA', 'The sacred Te Ava Moa pass'), g('OPA', 'Opoa'),
      p('TAH', 'Tahaʻa'), p('FAA', 'The Faaroa river'), p('CRG', 'Loading a canoe'),
    ],
  },
  {
    name: 'The Marquesas', days: 2, full: [], places: [
      p('TKI', 'Stone tiki'), p('TOH', 'Tohua ceremonial grounds'), p('TTU', 'Tattooing'),
      p('BRF', 'Breadfruit pits'), p('VLY', 'Deep valleys'), p('PIG', 'Loading pigs and dogs'),
      p('FSH', 'Shell fishhooks'), p('CLF', 'Sea cliffs'), g('BAY', 'The anchorage bay'), g('NKH', 'Nuku Hiva\'s harbour'),
      p('TAI', 'Taipivai valley'), p('HNE', 'The Hane dune site'), p('PAE', 'Paepae platforms'),
    ],
  },
  {
    name: 'Hawaiʻi', days: 2, full: [], places: [
      p('HEI', 'A heiau'), p('VOL', 'Kīlauea'), p('FPD', 'Fishponds'),
      p('KPA', 'Kapa making'), p('HLU', 'Surfing'), p('PHN', 'Puʻuhonua o Hōnaunau'),
      p('LPK', 'Lapakahi village'), p('PUN', 'Ka Lae, the landfall'), g('KLK', 'Kealakekua Bay'), g('HIL', 'Hilo Bay'),
      p('WAH', 'Wahaʻula heiau'), p('MOK', 'Moʻokini heiau'), p('WAI', 'Waipiʻo valley'),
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
  FLE: '🛖', KVA: '🥥', TAP: '🧵', TRO: '🌱', PLM: '⛰️', MAL: '🌿', ADZ: '🪓', LGN: '🌊', PSS: '🌊', BCH: '🏖️',
  TPT: '🗿', ARI: '💃', PRS: '🙏', NAV: '⭐', STN: '🪨', VAA: '🛶', BRD: '🪶', MTN: '⛰️', AVA: '🌊', OPA: '🏘️',
  TKI: '🗿', TOH: '🏛️', TTU: '🖋️', BRF: '🍈', VLY: '🏞️', PIG: '🐖', FSH: '🪝', CLF: '🪨', BAY: '⚓', NKH: '⚓',
  HEI: '🛕', VOL: '🌋', FPD: '🐟', KPA: '🧵', HLU: '🏄', PHN: '🛕', LPK: '🏘️', PUN: '🏝️', KLK: '🌊', HIL: '🌊',
  $STR: '⭐', $SWL: '🌊', $TUA: '🏝️', $BRD: '🐦', $NTH: '⭐', $DLD: '🌊', '~CAL': '😶', '~STM': '⛈️',
  MUL: '🏺', PUL: '⛰️', MAN: '🏝️', TAH: '🏝️', FAA: '🛶', CRG: '🐖', TAI: '🏞️', HNE: '🏖️', PAE: '🪨', WAH: '🛕',
  MOK: '🛕', WAI: '🏞️',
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
  MAL: { now: 'Samoa', src: 'Krämer, The Samoa Islands', text: 'The open green at the centre of every village.' },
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
  PHN: { now: 'Kona, Hawaiʻi', src: 'Kamakau, Ruling Chiefs of Hawaii', text: 'A walled place of refuge where anyone could be safe.' },
  LPK: { now: 'Kohala, Hawaiʻi', src: 'Kirch, Feathered Gods and Fishhooks', text: 'A fishing village of stone house sites on the dry Kohala coast.' },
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
  MUL: { now: 'Upolu, Samoa', src: 'Kirch, On the Road of the Winds', text: 'A sunken site off Upolu where Samoa\'s oldest pottery was dredged up.' },
  PUL: { now: 'Savaiʻi, Samoa', src: 'Martinsson-Wallin, Pulemelei Mound', text: 'A great stepped stone platform, the largest ancient structure in Polynesia, raised around these centuries.' },
  MAN: { now: 'Manuʻa, American Samoa', src: 'Krämer, The Samoa Islands', text: 'The eastern islands, seat of the Tui Manuʻa, where Samoans say the world began.' },
  TAH: { now: 'Tahaʻa, French Polynesia', src: 'Henry, Ancient Tahiti', text: 'The sister island inside Raiatea\'s reef.' },
  FAA: { now: 'Raiatea, French Polynesia', src: 'Henry, Ancient Tahiti', text: 'Polynesia\'s only navigable river, winding into Raiatea\'s valleys.' },
  CRG: { now: 'Raiatea, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'Settlers carried pigs, dogs, chickens and cuttings of taro, breadfruit and banana to plant on a new island.' },
  TAI: { now: 'Nuku Hiva, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'A deep valley of Nuku Hiva with great stone platforms.' },
  HNE: { now: 'Ua Huka, French Polynesia', src: 'Sinoto, Excavations at Hane', text: 'A beach settlement dug in the 1960s that showed how early Marquesans fished and made tools.' },
  PAE: { now: 'Marquesas, French Polynesia', src: 'Kirch, On the Road of the Winds', text: 'Houses stood on raised stone platforms, laid out along the valley floors.' },
  WAH: { now: 'Puna, Hawaiʻi', src: 'Kamakau, Ruling Chiefs of Hawaii', text: 'A temple in Puna that tradition credits to the priest Paʻao.' },
  MOK: { now: 'Kohala, Hawaiʻi', src: 'Kamakau, Ruling Chiefs of Hawaii', text: 'A temple on the northern tip of the island, credited in tradition to Paʻao.' },
  WAI: { now: 'Hāmākua, Hawaiʻi', src: 'Kamakau, Ruling Chiefs of Hawaii', text: 'A deep valley of taro fields, the seat of the island\'s early ruling chiefs.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$BRD': 1, '$DLD': 1, '$NTH': 1, '$STR': 1, '$SWL': 1, '$TUA': 1, 'AVA': 2, 'BAY': 2, 'NKH': 2, 'OPA': 2,
  'BCH': 2, 'HIL': 2, 'KLK': 2, 'PSS': 2, 'ADZ': 2, 'ARI': 2, 'BRD': 2, 'BRF': 2, 'CLF': 2, 'CRG': 2,
  'FAA': 2, 'FLE': 2, 'FPD': 2, 'FSH': 1, 'HEI': 1, 'HLU': 1, 'HNE': 1, 'KPA': 1, 'KVA': 1, 'LGN': 1,
  'LPK': 2, 'MAL': 2, 'MAN': 1, 'MOK': 1, 'MTN': 1, 'MUL': 1, 'NAV': 1, 'PAE': 1, 'PHN': 1, 'PIG': 1,
  'PLM': 1, 'PRS': 1, 'PUL': 1, 'PUN': 1, 'STN': 1, 'TAH': 1, 'TAI': 1, 'TAP': 1, 'TKI': 1, 'TOH': 1,
  'TPT': 1, 'TRO': 1, 'TTU': 1, 'VAA': 1, 'VLY': 1, 'VOL': 1, 'WAH': 1, 'WAI': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
