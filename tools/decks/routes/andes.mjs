// Spine of the Andes journey deck (Grand Tour plan, design/deck-tiles/andes.md). Needs wins on Quito, Cusco, La Paz and Patagonia.
// Quito → Cusco → La Paz → Puerto Natales. 19 slots over 13 days.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'SpineOfTheAndesDeck',
  title: 'Spine of the Andes',
  kind: 'journey',
  countries: ['ECU', 'PER', 'BOL', 'CHL'],
  tileSet: 'SpineOfTheAndes',
  region: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.75); a game averages 33 rounds and 21.7 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

export const legs = [
  {
    name: 'Quito', days: 2, full: [0], places: [
      ['OLD', 'Old Town', 0.5, 2],
      ['BAS', 'Basílica del Voto Nacional', 0.5, 2],
      ['COM', 'La Compañía church', 0.5, 2],
      ['TEL', 'TelefériQo', 0.5, 2, 'am'],
      ['MIT', 'Mitad del Mundo', 0.5, 2],
      ['OTA', 'Otavalo market', 1, 2],
      ['COT', 'Cotopaxi', 1, 2],
      ['QUI', 'Quilotoa crater lake', 1, 2],
      ['MIN', 'Mindo cloud forest', 1, 2],
      ['UIO', 'Mariscal Sucre Airport', 0.5, 2, null, true],
      ['QBT', 'Quitumbe bus terminal', 0.5, 2, null, true],
      ['PGR', 'Plaza Grande', 0.5, 1],
      ['SFC', 'San Francisco church and plaza', 0.5, 1],
      ['PAN', 'El Panecillo', 0.5, 1],
    ],
  },
  {
    name: 'Cusco and the Sacred Valley', days: 3, full: [1], places: [
      ['PLA', 'Plaza de Armas', 0.5, 2],
      ['QOR', 'Qorikancha', 0.5, 2],
      ['SAC', 'Sacsayhuamán', 0.5, 2],
      ['SPM', 'San Pedro Market', 0.5, 2],
      ['SVA', 'Sacred Valley', 1, 2],
      ['PIS', 'Pisac market', 0.5, 2],
      ['OLL', 'Ollantaytambo', 0.5, 2],
      ['MAC', 'Machu Picchu', 1, 2],
      ['RAI', 'Rainbow Mountain', 1, 2],
      ['CUZ', 'Cusco Airport', 0.5, 2, null, true],
      ['WAN', 'Wanchaq Station', 0.5, 2, null, true],
      ['TWS', 'Twelve-Angled Stone', 0.5, 1],
      ['SBL', 'San Blas', 0.5, 1],
      ['MOR', 'Moray terraces', 0.5, 1],
      ['MAR', 'Maras salt pans', 0.5, 1],
    ],
  },
  {
    name: 'La Paz and Lake Titicaca', days: 3, full: [1], places: [
      ['MTE', 'Mi Teleférico', 0.5, 2],
      ['WIT', 'Witches\' Market', 0.5, 2],
      ['VAL', 'Valle de la Luna', 0.5, 2],
      ['CHO', 'Cholita wrestling', 0.5, 2, 'pm'],
      ['DEA', 'Death Road by bike', 1, 2],
      ['TIW', 'Tiwanaku', 1, 2],
      ['COP', 'Copacabana', 0.5, 2],
      ['ISL', 'Isla del Sol', 1, 2],
      ['UYU', 'Salar de Uyuni', 1, 2],
      ['LPB', 'El Alto Airport', 0.5, 2, null, true],
      ['LPT', 'La Paz bus terminal', 0.5, 2, null, true],
      ['PMU', 'Plaza Murillo', 0.5, 1],
      ['SAG', 'Calle Sagárnaga', 0.5, 1],
      ['ALT', 'El Alto 16 de Julio market', 0.5, 1, 'am'],
    ],
  },
  {
    name: 'Patagonia', days: 2, full: [1], places: [
      ['PNT', 'Puerto Natales', 0.5, 2],
      ['TOR', 'Torres del Paine', 1, 2],
      ['GRY', 'Grey Glacier', 1, 2],
      ['MIL', 'Milodon Cave', 0.5, 2],
      ['CAL', 'El Calafate', 0.5, 2],
      ['PER', 'Perito Moreno Glacier', 1, 2],
      ['FIT', 'El Chaltén and Fitz Roy', 1, 2],
      ['LAM', 'Lamb asado', 0.5, 2, 'pm'],
      ['PNA', 'Puerto Natales Airport', 0.5, 2, null, true],
      ['PUQ', 'Punta Arenas', 0.5, 2, null, true],
      ['CUE', 'Cuernos del Paine', 0.5, 1],
      ['PEH', 'Lake Pehoé', 0.5, 1],
      ['NAO', 'Nao Victoria replica', 0.5, 1],
    ],
  },
];

export const travel = [
  ['$PER', 'PeruRail Andean Explorer', 'WAN', 'LPT', 2],
  ['$TIT', 'Titicaca crossing by bus and boat', 'WAN', 'LPT', 2],
  ['$BUS', 'Overland bus via Lima', 'QBT', 'WAN', 2],
  ['$FLY', 'Flight via Lima', 'UIO', 'CUZ', 2],
  ['$SAN', 'Flight via Santiago', 'LPB', 'PUQ', 2],
  ['$CAR', 'Carretera Austral', 'LPT', 'PNA', 2],
  ['$CLP', 'Flight from Cusco to La Paz', 'CUZ', 'LPB', 1],
  ['$NAT', 'Flight via Santiago to Puerto Natales', 'LPB', 'PNA', 1],
];

// days count the travel days: Quito 1-2, travel, Cusco and the Sacred Valley 4-6, travel, La Paz and Lake Titicaca 8-10, travel, Patagonia 12-13
export const weather = [
  ['~SOR', 'Soroche (altitude sickness)', 5],   // Leg 2 or 3
  ['~SNO', 'Snow on the Altiplano', 3],   // a travel day
  ['~WND', 'Patagonian wind', 12],   // Leg 4
  ['~RAI', 'Rainy season landslide', 1],   // Leg 1 or 2
];

export const icons = {
  OLD: '🏘️', BAS: '📍', COM: '⛪', TEL: '📍', MIT: '📍', OTA: '🛍️', COT: '🗺️', QUI: '🌋', MIN: '🌲', UIO: '✈️',
  QBT: '🚉', PLA: '🏙️', QOR: '📍', SAC: '📍', SPM: '🛍️', SVA: '🏞️', PIS: '🛍️', OLL: '📍', MAC: '🗺️', RAI: '🏔️',
  CUZ: '✈️', WAN: '🚉', MTE: '📍', WIT: '🛍️', VAL: '📍', CHO: '📍', DEA: '🚗', TIW: '🗺️', COP: '📍', ISL: '🗺️',
  UYU: '🗺️', LPB: '✈️', LPT: '🚉', PNT: '📍', TOR: '🗺️', GRY: '🧊', MIL: '📍', CAL: '📍', PER: '🧊', FIT: '🗺️',
  LAM: '📍', PNA: '✈️', PUQ: '✈️', $PER: '🚆', $TIT: '⛴️', $BUS: '🚌', $FLY: '✈️', $SAN: '✈️', $CAR: '🚆',
  '~SOR': '🤕', '~SNO': '🌨️', '~WND': '🌬️', '~RAI': '🌧️',
  PGR: '🏛️', SFC: '⛪', PAN: '👼', TWS: '🧱', SBL: '🎨', MOR: '🌀', MAR: '🧂', PMU: '🏛️', SAG: '🧶', ALT: '🧺',
  CUE: '🏔️', PEH: '🏞️', NAO: '⛵', $CLP: '✈️', $NAT: '✈️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$BUS': 1, '$CAR': 1, '$CLP': 1, '$FLY': 1, '$NAT': 1, '$PER': 1, '$SAN': 1, '$TIT': 1, 'WAN': 2, 'CUZ': 2,
  'LPB': 2, 'LPT': 2, 'PNA': 2, 'QBT': 2, 'UIO': 1, 'PUQ': 1, 'MAC': 2, 'MAR': 1, 'MOR': 1, 'OLL': 2,
  'PIS': 2, 'PLA': 2, 'QOR': 2, 'RAI': 1, 'SAC': 1, 'SBL': 1, 'SPM': 1, 'SVA': 1, 'TWS': 1, 'ALT': 1,
  'BAS': 1, 'CHO': 1, 'COM': 1, 'COP': 1, 'COT': 1, 'DEA': 1, 'ISL': 1, 'MIN': 1, 'MIT': 1, 'MTE': 1,
  'OLD': 1, 'OTA': 1, 'PAN': 1, 'PGR': 1, 'PMU': 1, 'QUI': 1, 'SAG': 1, 'SFC': 1, 'TEL': 1, 'TIW': 1,
  'UYU': 1, 'VAL': 1, 'WIT': 1, 'CAL': 1, 'CUE': 1, 'FIT': 1, 'GRY': 1, 'LAM': 1, 'MIL': 1, 'NAO': 1,
  'PEH': 1, 'PER': 1, 'PNT': 1, 'TOR': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
