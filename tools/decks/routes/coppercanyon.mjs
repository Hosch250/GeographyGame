// Copper Canyon journey deck (Grand Tour plan). Needs a win on Mexico. Not balanced yet.
// Chihuahua → Creel and the canyon rim → El Fuerte and Los Mochis on El Chepe, the railway through the Sierra
// Tarahumara. 17 slots over 11 days, the shape of the Reunification Express.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'CopperCanyonDeck',
  title: 'Copper Canyon',
  kind: 'journey',
  countries: ['MEX'],
  tileSet: 'CopperCanyon',
  region: 0,
  summary: 'mean + 1 SD of reshuffles before a win is 1.0 (mean 0.41); a game averages 24 rounds and 11.0 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies); quicker than the 0.75 mean even at its fewest copies',
};

export const legs = [
  {
    name: 'Chihuahua', days: 3, full: [1], places: [
      ['CAT', 'Chihuahua Cathedral', 0.5, 2],
      ['VIL', 'Pancho Villa\'s house', 0.5, 2],
      ['PGO', 'Government Palace murals', 0.5, 2],
      ['QGA', 'Quinta Gameros', 0.5, 2],
      ['NDD', 'Nombre de Dios caves', 0.5, 2],
      ['STE', 'Santa Eulalia', 0.5, 2],
      ['BUR', 'Burritos and machaca', 0.5, 2],
      ['CTN', 'Cantina night', 0.5, 2, 'pm'],
      ['MEN', 'Mennonite farms at Cuauhtémoc', 1, 2],
      ['PAQ', 'Paquimé', 1, 2],
      ['CUU', 'Chihuahua Airport', 0.5, 2, null, true],
      ['CHS', 'Chihuahua station', 0.5, 2, null, true],
      ['HID', 'Hidalgo\'s cell at Casa Chihuahua', 0.5, 1],
      ['JUA', 'Casa de Juárez', 0.5, 1],
    ],
  },
  {
    name: 'Creel and the canyon rim', days: 3, full: [1], places: [
      ['CRE', 'Creel', 0.5, 2],
      ['ARE', 'Lake Arareko', 0.5, 2],
      ['MON', 'Valley of the Monks', 0.5, 2],
      ['SIG', 'San Ignacio mission', 0.5, 2],
      ['CUS', 'Cusárare waterfall', 0.5, 2],
      ['DIV', 'Divisadero viewpoint', 0.5, 2, 'pm'],
      ['TEL', 'Barrancas cable car', 0.5, 2],
      ['ZIP', 'Zip lines over the canyon', 0.5, 2, 'am'],
      ['RAR', 'Rarámuri baskets', 0.5, 2],
      ['GOR', 'Gorditas at the station', 0.5, 2],
      ['BAS', 'Basaseachi Falls', 1, 2],
      ['BAT', 'Batopilas', 1, 2],
      ['URI', 'Urique canyon', 1, 2],
      ['CRS', 'Creel station', 0.5, 2, null, true],
      ['DVS', 'Divisadero station', 0.5, 2, null, true],
      ['ELE', 'Elephant Rock', 0.5, 1],
      ['CRI', 'Cristo Rey lookout', 0.5, 1],
      ['REC', 'Recowata hot springs', 0.5, 1],
      ['SEB', 'A Rarámuri cave home', 0.5, 1],
    ],
  },
  {
    name: 'El Fuerte and Los Mochis', days: 3, full: [1], places: [
      ['EFT', 'El Fuerte\'s fort museum', 0.5, 2],
      ['EFP', 'El Fuerte plaza', 0.5, 2],
      ['RIV', 'Birding on the Río Fuerte', 0.5, 2, 'am'],
      ['MAS', 'Cerro de la Máscara petroglyphs', 0.5, 2],
      ['ZOR', 'The Zorro legend', 0.5, 2, 'pm'],
      ['AGU', 'Aguachile', 0.5, 2],
      ['LMO', 'Los Mochis botanic garden', 0.5, 2],
      ['TOP', 'Dolphins in Topolobampo Bay', 0.5, 2],
      ['MAV', 'Maviri beach', 0.5, 2],
      ['LPZ', 'Ferry to La Paz', 1, 2],
      ['SFB', 'Sea of Cortez fishing', 1, 2],
      ['EFS', 'El Fuerte station', 0.5, 2, null, true],
      ['LMM', 'Los Mochis Airport', 0.5, 2, null, true],
      ['SAG', 'Sagrado Corazón church', 0.5, 1],
      ['PLZ', 'El Fuerte municipal palace', 0.5, 1],
      ['LMS', 'Los Mochis station', 0.5, 1, null, true],
    ],
  },
];

export const travel = [
  ['$CHX', 'Chepe Express to Creel', 'CHS', 'CRS', 2],
  ['$CUA', 'Bus through Cuauhtémoc', 'CUU', 'CRS', 2],
  ['$CHR', 'Chepe Regional down the canyon', 'DVS', 'EFS', 2],
  ['$TMS', 'Temoris switchbacks', 'DVS', 'EFS', 2],
  ['$CRL', 'Chepe Regional to Los Mochis', 'DVS', 'LMS', 1],
];

// days count the travel days: Chihuahua 1-3, travel 4, Creel and the rim 5-7, travel 8, El Fuerte and Los Mochis 9-11
export const weather = [
  ['~SNO', 'Snow on the sierra', 6],   // Leg 2
  ['~SLD', 'Rockslide on the line', 8],   // a travel day
  ['~MON', 'Summer monsoon storm', 10],   // Leg 3
  ['~DST', 'Desert dust storm', 2],   // Leg 1
];

export const icons = {
  CAT: '⛪', VIL: '🤠', PGO: '🎨', QGA: '🏛️', NDD: '🦇', STE: '⛏️', BUR: '🌯', CTN: '🍺', MEN: '🧀', PAQ: '🏚️',
  CUU: '✈️', CHS: '🚉', CRE: '🏘️', ARE: '🛶', MON: '🗿', SIG: '⛪', CUS: '💦', DIV: '🌄', TEL: '🚡', ZIP: '🪂',
  RAR: '🧺', GOR: '🫓', BAS: '🌊', BAT: '🏞️', URI: '🏜️', CRS: '🚉', DVS: '🚉', EFT: '🏰', EFP: '🌳', RIV: '🦜',
  MAS: '🪨', ZOR: '🗡️', AGU: '🦐', LMO: '🌵', TOP: '🐬', MAV: '🏖️', LPZ: '⛴️', SFB: '🎣', EFS: '🚉', LMM: '✈️',
  $CHX: '🚂', $CUA: '🚌', $CHR: '🚂', $TMS: '🛤️',
  '~SNO': '🌨️', '~SLD': '🪨', '~MON': '⛈️', '~DST': '🌪️',
  HID: '⛓️', JUA: '🏛️', ELE: '🐘', CRI: '✝️', REC: '♨️', SEB: '🛖', SAG: '⛪', PLZ: '🏛️', LMS: '🚉', $CRL: '🚆',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$CHR': 1, '$CHX': 1, '$CRL': 1, '$CUA': 1, '$TMS': 1, 'DVS': 2, 'LMS': 1, 'CHS': 2, 'CUU': 2, 'LMM': 2,
  'CRS': 2, 'EFS': 2, 'CRI': 1, 'ELE': 1, 'REC': 1, 'SEB': 1, 'RAR': 2, 'SIG': 2, 'TEL': 2, 'BAS': 2,
  'BAT': 2, 'GOR': 2, 'MON': 2, 'PLZ': 1, 'SAG': 1, 'ZOR': 1, 'AGU': 1, 'ARE': 1, 'CRE': 1, 'CUS': 1,
  'EFP': 1, 'EFT': 1, 'LMO': 1, 'LPZ': 1, 'MAS': 1, 'MAV': 1, 'RIV': 1, 'SFB': 1, 'TOP': 1, 'URI': 1,
  'BUR': 1, 'CAT': 1, 'CTN': 1, 'DIV': 1, 'HID': 1, 'JUA': 1, 'MEN': 1, 'NDD': 1, 'PAQ': 1, 'PGO': 1,
  'QGA': 1, 'STE': 1, 'VIL': 1, 'ZIP': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [
  ['CRS', 'DVS'], ['ARE', 'CRS'], ['BAS', 'CRS'], ['BAS', 'DVS'], ['BAT', 'CRS'], ['BAT', 'DVS'], ['CRE', 'CRS'], ['CRS', 'CUS'],
  ['CRS', 'GOR'], ['CRS', 'MON'], ['CRS', 'RAR'], ['CRS', 'SIG'], ['CRS', 'TEL'], ['DIV', 'ZIP'], ['URI', 'ZIP'], ['ARE', 'DIV'],
  ['ARE', 'URI'], ['ARE', 'ZIP'], ['CRE', 'DIV'], ['CRE', 'URI'], ['CRE', 'ZIP'], ['CUS', 'DIV'], ['CUS', 'URI'], ['CUS', 'ZIP'],
  ['DIV', 'DVS'], ['AGU', 'EFS'], ['EFP', 'EFS'], ['EFS', 'EFT'], ['EFS', 'LMM'], ['EFS', 'LMO'], ['EFS', 'LPZ'], ['EFS', 'MAS'],
  ['EFS', 'MAV'], ['EFS', 'RIV'], ['EFS', 'SFB'], ['EFS', 'TOP'], ['GOR', 'MON'],
];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
