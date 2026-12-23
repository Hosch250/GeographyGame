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
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.72); a game averages 39 rounds and 24.1 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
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
      ['HIS', 'State Historical Museum', 0.5, 1],
      ['NOV', 'Novodevichy Convent', 0.5, 1],
      ['GOR', 'Gorky Park', 0.5, 1],
      ['CHR', 'Cathedral of Christ the Saviour', 0.5, 1],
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
      ['THQ', '130th Quarter', 0.5, 1],
      ['ZNA', 'Znamensky Monastery', 0.5, 1],
      ['VOL', 'Volkonsky House-Museum', 0.5, 1],
      ['BMU', 'Baikal Museum and the nerpa seals', 0.5, 1],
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
      ['CHO', 'Choijin Lama Temple Museum', 0.5, 1],
      ['BOG', 'Bogd Khan Winter Palace', 0.5, 1],
      ['DIN', 'Central Museum of Mongolian Dinosaurs', 0.5, 1],
      ['TUR', 'Turtle Rock', 0.5, 1],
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
      ['BEH', 'Beihai Park', 0.5, 1],
      ['JSH', 'Jingshan Park view', 0.5, 1],
      ['HOU', 'Houhai Lake bars', 0.5, 1, 'pm'],
      ['MIN', 'Ming Tombs', 0.5, 1],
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
  ['$IUB', 'Flight to Ulaanbaatar', 'IKT', 'UBN', 1],
  ['$MIA', 'MIAT flight to Beijing', 'UBN', 'PEK', 1],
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
  HIS: '🏛️', NOV: '⛪', GOR: '🌳', CHR: '⛪', THQ: '🏘️', ZNA: '⛪', VOL: '🏠', BMU: '🦭', CHO: '🏯', BOG: '🏯',
  DIN: '🦖', TUR: '🐢', BEH: '⛩️', JSH: '🌄', HOU: '🍻', MIN: '⚱️', $IUB: '✈️', $MIA: '✈️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$BOG': 2, '$FLY': 2, '$IUB': 2, '$MIA': 1, '$NOV': 2, '$ROS': 2, '$SEL': 2, '$TMG': 2, '$URA': 2, '$YEK': 2,
  'IRS': 2, 'IKT': 2, 'UBS': 2, 'YAR': 2, 'UBN': 2, 'BJS': 2, 'PEK': 2, 'SVO': 2, 'ANG': 2, 'BAN': 2,
  'BMU': 1, 'CBR': 2, 'CEN': 2, 'ICE': 2, 'IRK': 2, 'LIS': 1, 'OLK': 1, 'OMU': 1, 'SHA': 1, 'TAL': 1,
  'THQ': 1, 'VOL': 1, 'ZNA': 1, 'BOG': 1, 'CHG': 1, 'CHO': 1, 'DIN': 1, 'GAN': 1, 'HUS': 1, 'NAA': 1,
  'NMM': 1, 'SUK': 1, 'TER': 1, 'TUM': 1, 'TUR': 1, 'ZAI': 1, 'ARB': 1, 'BAS': 1, 'BEH': 1, 'BOL': 1,
  'CHR': 1, 'DUC': 1, 'FOR': 1, 'GOR': 1, 'GUM': 1, 'GWM': 1, 'HIS': 1, 'HOU': 1, 'HUT': 1, 'JSH': 1,
  'KRE': 1, 'LAM': 1, 'MET': 1, 'MIN': 1, 'NOV': 1, 'RED': 1, 'SUM': 1, 'TIA': 1, 'TOH': 1, 'TRE': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
