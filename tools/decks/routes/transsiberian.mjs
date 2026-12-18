// Trans-Siberian journey deck (Grand Tour plan, design/deck-tiles/transsiberian.md). Needs wins on Moscow, Irkutsk, Ulaanbaatar and Beijing.
// Moscow → Irkutsk → Ulaanbaatar → Beijing by sleeper train. 21 slots over 14 days.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'TransSiberianDeck',
  title: 'Trans-Siberian',
  kind: 'journey',
  countries: ['RUS', 'MNG', 'CHN'],
  tileSet: 'TransSiberian',
  region: 4,
  summary: 'not balanced yet',
};

export const legs = [
  {
    name: 'Moscow', days: 3, full: [1], places: [
      ['RED', 'Red Square', 0.5, 2],
      ['BAS', 'St. Basil\'s Cathedral', 0.5, 2],
      ['KRE', 'Kremlin and Armoury', 1, 2],
      ['MET', 'Metro station tour', 0.5, 2],
      ['BOL', 'Bolshoi Theatre', 0.5, 2, 'pm'],
      ['TRE', 'Tretyakov Gallery', 0.5, 2],
      ['ARB', 'Arbat', 0.5, 2],
      ['GUM', 'GUM ice cream', 0.5, 2],
      ['SVO', 'Sheremetyevo Airport', 0.5, 2, null, true],
      ['YAR', 'Yaroslavsky Station', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Irkutsk and Lake Baikal', days: 3, full: [1], places: [
      ['IRK', 'Irkutsk wooden houses', 0.5, 2],
      ['ANG', 'Angara embankment', 0.5, 2, 'pm'],
      ['CEN', 'Central Market', 0.5, 2],
      ['TAL', 'Taltsy open-air museum', 0.5, 2],
      ['LIS', 'Listvyanka', 1, 2],
      ['OMU', 'Smoked omul', 0.5, 2],
      ['BAN', 'Lakeside banya', 0.5, 2, 'pm'],
      ['OLK', 'Olkhon Island', 1, 2],
      ['SHA', 'Shaman Rock', 0.5, 2],
      ['CBR', 'Circum-Baikal Railway', 1, 2],
      ['ICE', 'Baikal ice in winter', 1, 2],
      ['IKT', 'Irkutsk Airport', 0.5, 2, null, true],
      ['IRS', 'Irkutsk Station', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Ulaanbaatar', days: 3, full: [1], places: [
      ['SUK', 'Sükhbaatar Square', 0.5, 2],
      ['GAN', 'Gandan Monastery', 0.5, 2],
      ['NMM', 'National Museum', 0.5, 2],
      ['ZAI', 'Zaisan Memorial', 0.5, 2, 'pm'],
      ['TUM', 'Throat singing show', 0.5, 2, 'pm'],
      ['TER', 'Gorkhi-Terelj ger stay', 1, 2],
      ['CHG', 'Chinggis Khaan statue', 0.5, 2],
      ['HUS', 'Hustai wild horses', 1, 2],
      ['NAA', 'Naadam festival', 1, 2],
      ['UBN', 'Chinggis Khaan Airport', 0.5, 2, null, true],
      ['UBS', 'Ulaanbaatar Station', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Beijing', days: 2, full: [1], places: [
      ['FOR', 'Forbidden City', 1, 2],
      ['TIA', 'Tiananmen Square', 0.5, 2],
      ['TOH', 'Temple of Heaven', 0.5, 2],
      ['HUT', 'Hutong rickshaw', 0.5, 2],
      ['DUC', 'Peking duck', 0.5, 2, 'pm'],
      ['SUM', 'Summer Palace', 0.5, 2],
      ['GWM', 'Great Wall at Mutianyu', 1, 2],
      ['LAM', 'Lama Temple', 0.5, 2],
      ['PEK', 'Beijing Capital Airport', 0.5, 2, null, true],
      ['BJS', 'Beijing Station', 0.5, 2, null, true],
    ],
  },
];

export const travel = [
  ['$ROS', 'Rossiya train', 'YAR', 'IRS', 2],
  ['$URA', 'Crossing the Urals', 'YAR', 'IRS', 2],
  ['$YEK', 'Yekaterinburg stopover', 'YAR', 'IRS', 2],
  ['$NOV', 'Novosibirsk stopover', 'YAR', 'IRS', 2],
  ['$SEL', 'Selenga valley train', 'IRS', 'UBS', 2],
  ['$TMG', 'Trans-Mongolian across the Gobi', 'UBS', 'BJS', 2],
  ['$BOG', 'Bogie change at Erlian', 'UBS', 'BJS', 2],
  ['$FLY', 'S7 flight', 'SVO', 'IKT', 2],
];

// days count the travel days: Moscow 1-3, travel, Irkutsk and Lake Baikal 5-7, travel, Ulaanbaatar 9-11, travel, Beijing 13-14
export const weather = [
  ['~SNO', 'Siberian blizzard', 4],   // a travel day
  ['~COL', '−40° cold snap', 6],   // Leg 2
  ['~DUS', 'Gobi dust storm', 12],   // Leg 3 to Leg 4
  ['~SMG', 'Beijing smog', 13],   // Leg 4
];

export const icons = {
  RED: '🏙️', BAS: '⛪', KRE: '🏰', MET: '🚂', BOL: '🎭', TRE: '🏛️', ARB: '📍', GUM: '🍽️', SVO: '✈️', YAR: '🚉',
  IRK: '🌲', ANG: '📍', CEN: '🛍️', TAL: '✈️', LIS: '🗺️', OMU: '📍', BAN: '♨️', OLK: '🏝️', SHA: '📍', CBR: '🚂',
  ICE: '🧊', IKT: '✈️', IRS: '🚉', SUK: '🏙️', GAN: '🛕', NMM: '🏛️', ZAI: '🗿', TUM: '🎭', TER: '🗺️', CHG: '🗿',
  HUS: '🐎', NAA: '🎭', UBN: '✈️', UBS: '🚉', FOR: '🏘️', TIA: '🏙️', TOH: '🛕', HUT: '🛖', DUC: '🍽️', SUM: '🏰',
  GWM: '🏔️', LAM: '🛕', PEK: '✈️', BJS: '🚉', $ROS: '🚂', $URA: '⛴️', $YEK: '🚆', $NOV: '🚆', $SEL: '🚂', $TMG: '🚆',
  $BOG: '🚂', $FLY: '✈️', '~SNO': '🌨️', '~COL': '🥶', '~DUS': '🌪️', '~SMG': '🌫️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
