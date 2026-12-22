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
  summary: 'not balanced yet',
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

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
