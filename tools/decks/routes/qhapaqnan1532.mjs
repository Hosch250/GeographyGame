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
  summary: 'not balanced yet',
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

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = { TMB: 3, STR: 3, APC: 3 };

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
