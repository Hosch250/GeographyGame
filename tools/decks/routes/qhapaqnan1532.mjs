// The Inca road (1532) trail deck: a history deck in the Grand Tour's past (design/historical-geography.md). A trail
// under the Inca Empire.
// The Qhapaq Ñan's highland trunk road from Quito to Cusco, the year the Spanish arrived: the tambos (way stations),
// administrative centres, rope bridges and stairways along it. Chasqui runners carried messages along this road in
// relays; travellers walked it, and stayed in the tambos.
// Sources: Cieza de León, Crónica del Perú; the UNESCO Qhapaq Ñan survey.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'IncaRoadDeck',
  title: 'The Inca road',
  kind: 'trail',
  countries: ['ECU', 'PER'],
  tileSet: 'IncaRoad',
  era: 'then',
  year: 1532,
  summary: 'mean + 1 SD of reshuffles before a win is 0.2 (mean 0.03); a game averages 20 rounds and 3.0 tiles put back (1,000 games, seed 11, 4 players); quicker than the 0.75 mean even at its fewest copies',
};

export const days = ['S W W C', 'W C', 'W W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['The northern Andes', [
    ['QIT', 'Quito', 'start', 2],
    ['CRQ', 'Caranqui', 'start', 2],
    ['LTC', 'Latacunga tambo', 'walk', 2],
    ['RIO', 'Riobamba', 'camp', 2],
    ['ING', 'Ingapirca', 'walk', 2],
    ['TMP', 'Tumipampa', 'camp', 2],
    ['PCT', 'The Paredones stretch', 'walk', 2],
    ['HCB', 'Huancabamba', 'walk', 2],
  ]],
  ['Cajamarca and the north', [
    ['CJM', 'Cajamarca', 'camp', 2],
    ['BNO', 'The Inca baths', 'walk', 2],
    ['HMC', 'Huamachuco', 'walk', 2],
    ['HYL', 'The Huaylas valley', 'camp', 2],
    ['HNP', 'Huánuco Pampa', 'walk', 2],
    ['USN', 'The ushnu platform', 'walk', 2],
    ['PMP', 'Pumpu', 'camp', 2],
  ]],
  ['The central highlands', [
    ['JNN', 'Lake Junín', 'walk', 2],
    ['TRM', 'Tarma', 'walk', 2],
    ['JAU', 'Hatun Xauxa', 'camp', 2],
    ['QLQ', 'The storehouses', 'walk', 2],
    ['VLC', 'Vilcashuamán', 'camp', 2],
    ['SUN', 'The Temple of the Sun', 'walk', 2],
    ['APR', 'The Apurímac rope bridge', 'walk', 2],
  ]],
  ['To Cusco', [
    ['CRB', 'Curamba', 'camp', 2],
    ['ABN', 'Abancay', 'walk', 2],
    ['LMT', 'Limatambo', 'camp', 2],
    ['SXY', 'Saqsaywaman', 'walk', 2],
    ['CRC', 'The Coricancha', 'finish', 2],
    ['HKP', 'Huacaypata square', 'finish', 2],
  ]],
];

export const anyStage = [
  ['TMB', 'A tambo', 'camp', 2],
  ['STR', 'Stone stairway', 'walk', 2],
  ['APC', 'An apacheta cairn', 'walk', 2],
];

export const transport = [
  ['$CHQ', 'Chasqui relay', 2],
  ['$LLM', 'Llama caravan', 2],
];

export const weather = [
  ['~HAI', 'Hail on the puna', 3],
  ['~FOG', 'Cloud forest fog', 1],
];

export const links = [];

export const icons = {
  QIT: '🏰', CRQ: '🏛️', LTC: '🏠', RIO: '🏘️', ING: '🛕', TMP: '🏛️', PCT: '🛣️', HCB: '🏘️',
  CJM: '⚔️', BNO: '♨️', HMC: '🏛️', HYL: '🏞️', HNP: '🏛️', USN: '🗿', PMP: '🏛️',
  JNN: '🌊', TRM: '🏘️', JAU: '🏛️', QLQ: '📦', VLC: '🏛️', SUN: '☀️', APR: '🌉',
  CRB: '🏛️', ABN: '🏘️', LMT: '🏠', SXY: '🏰', CRC: '☀️', HKP: '🏛️',
  TMB: '🏠', STR: '🪜', APC: '🪨', $CHQ: '🏃', $LLM: '🦙', '~HAI': '🌨️', '~FOG': '🌫️',
};

// For the Guidebook. The Inca royal road ran over 5,000 km down the Andes. In 1532 the empire was ending a civil war
// between Atahualpa and Huáscar, and Pizarro landed. Cieza de León, who walked it in the 1540s, describes it.
export const history = {
  QIT: { now: 'Quito, Ecuador', src: 'Cieza de León, Crónica del Perú', text: 'The northern capital, Atahualpa\'s base in the civil war.' },
  CRQ: { now: 'Ibarra, Ecuador', src: 'Cieza de León, Crónica del Perú', text: 'An Inca centre in the far north, near a lake named for a massacre of the Caranqui.' },
  LTC: { now: 'Latacunga, Ecuador', src: 'Cieza de León, Crónica del Perú', text: 'A royal lodging on the road.' },
  RIO: { now: 'Riobamba, Ecuador', src: 'Cieza de León, Crónica del Perú', text: 'A town on the road south.' },
  ING: { now: 'Cañar, Ecuador', src: 'Hyslop, The Inka Road System', text: 'An Inca temple built among the Cañari.' },
  TMP: { now: 'Cuenca, Ecuador', src: 'Cieza de León, Crónica del Perú', text: 'Huayna Capac\'s great northern city, wrecked in the civil war.' },
  PCT: { now: 'Ecuador', src: 'Hyslop, The Inka Road System', text: 'A well-preserved stretch of road.' },
  HCB: { now: 'Huancabamba, Peru', src: 'Cieza de León, Crónica del Perú', text: 'A town on the road.' },
  CJM: { now: 'Cajamarca, Peru', src: 'Xerez, Verdadera relación', text: 'Here on 16 November 1532 Pizarro\'s men ambushed and captured Atahualpa.' },
  BNO: { now: 'Baños del Inca, Peru', src: 'Xerez, Verdadera relación', text: 'Atahualpa was staying at the hot springs when the Spanish arrived.' },
  HMC: { now: 'Huamachuco, Peru', src: 'Betanzos, Suma y narración', text: 'Atahualpa had an oracle\'s priest killed here for predicting his defeat.' },
  HYL: { now: 'Callejón de Huaylas, Peru', src: 'Cieza de León, Crónica del Perú', text: 'A valley beneath snow peaks.' },
  HNP: { now: 'Huánuco Pampa, Peru', src: 'Morris & Thompson, Huánuco Pampa', text: 'An Inca administrative city built on an empty plain, with thousands of storehouses.' },
  USN: { now: 'Huánuco Pampa, Peru', src: 'Morris & Thompson, Huánuco Pampa', text: 'A stepped platform in the plaza, for ceremonies and the ruler.' },
  PMP: { now: 'Junín, Peru', src: 'Hyslop, The Inka Road System', text: 'An Inca centre by the lake.' },
  JNN: { now: 'Junín, Peru', src: 'Cieza de León, Crónica del Perú', text: 'A high lake on the puna.' },
  TRM: { now: 'Tarma, Peru', src: 'Cieza de León, Crónica del Perú', text: 'A town on the road.' },
  JAU: { now: 'Jauja, Peru', src: 'Cieza de León, Crónica del Perú', text: 'A great Inca centre in the Mantaro valley.' },
  QLQ: { now: 'Jauja, Peru', src: 'Hyslop, The Inka Road System', text: 'Rows of storehouses held food and cloth for armies and travellers.' },
  VLC: { now: 'Vilcashuamán, Peru', src: 'Cieza de León, Crónica del Perú', text: 'Said to be the centre of the empire.' },
  SUN: { now: 'Vilcashuamán, Peru', src: 'Cieza de León, Crónica del Perú', text: 'A temple of the Sun and a stepped platform with a double throne.' },
  APR: { now: 'Apurímac, Peru', src: 'Cieza de León, Crónica del Perú', text: 'A grass rope bridge over the deep Apurímac gorge.' },
  CRB: { now: 'Apurímac, Peru', src: 'Hyslop, The Inka Road System', text: 'An Inca site on the road.' },
  ABN: { now: 'Abancay, Peru', src: 'Cieza de León, Crónica del Perú', text: 'A town on the road.' },
  LMT: { now: 'Limatambo, Peru', src: 'Hyslop, The Inka Road System', text: 'A royal lodging of fine stonework.' },
  SXY: { now: 'Cusco, Peru', src: 'Cieza de León, Crónica del Perú', text: 'The great fortress-temple above Cusco.' },
  CRC: { now: 'Cusco, Peru', src: 'Cieza de León, Crónica del Perú', text: 'The temple of the Sun, its walls covered in gold.' },
  HKP: { now: 'Cusco, Peru', src: 'Cieza de León, Crónica del Perú', text: 'The great square where the four roads of the empire met.' },
  TMB: { src: 'Hyslop, The Inka Road System', text: 'Lodgings and storehouses about a day\'s walk apart.' },
  STR: { src: 'Hyslop, The Inka Road System', text: 'Stone stairways, for people and llamas, not wheels.' },
  APC: { src: 'Hyslop, The Inka Road System', text: 'Travellers added a stone to cairns at passes as an offering.' },
  $CHQ: { src: 'Cieza de León, Crónica del Perú', text: 'Relay runners carried messages and fresh fish to Cusco at speed.' },
  $LLM: { src: 'Hyslop, The Inka Road System', text: 'Llama caravans carried goods.' },
  '~HAI': { src: 'Cieza de León, Crónica del Perú', text: 'Hail on the high grasslands. It locks day 3 until the next turn of whoever drew it.' },
  '~FOG': { src: 'Hyslop, The Inka Road System', text: 'Fog in the cloud forest. It locks day 1 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$CHQ': 3, '$LLM': 3, 'APC': 4, 'STR': 3, 'TMB': 3, 'BNO': 2, 'CJM': 2, 'HMC': 2, 'HNP': 2, 'HYL': 2,
  'PMP': 2, 'USN': 2, 'APR': 2, 'JAU': 2, 'JNN': 2, 'QLQ': 2, 'SUN': 2, 'TRM': 2, 'VLC': 2, 'CRQ': 2,
  'HCB': 2, 'ING': 2, 'LTC': 2, 'PCT': 2, 'QIT': 2, 'RIO': 2, 'TMP': 2, 'ABN': 2, 'CRB': 1, 'CRC': 2,
  'HKP': 2, 'LMT': 1, 'SXY': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
