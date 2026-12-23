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
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.67); a game averages 41 rounds and 30.3 tiles put back (1,000 games, seed 11, 4 players)',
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
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'LPT': 3, 'WAN': 2, 'CUZ': 2, 'LPB': 2, 'QBT': 2, 'UIO': 2, 'BAS': 2, 'CHO': 2, 'COM': 2, 'COP': 2,
  'COT': 2, 'DEA': 2, 'ISL': 2, 'MAC': 2, 'MIN': 2, 'MIT': 2, 'MTE': 2, 'OLD': 2, 'OLL': 2, 'OTA': 2,
  'PIS': 2, 'PLA': 2, 'PNA': 2, 'PUQ': 2, 'QOR': 2, 'QUI': 2, 'RAI': 2, 'SAC': 2, 'SPM': 2, 'SVA': 2,
  'TEL': 2, 'TIW': 2, 'UYU': 2, 'VAL': 2, 'WIT': 2, 'CAL': 2, 'FIT': 2, 'GRY': 2, 'LAM': 2, 'MIL': 2,
  'PER': 2, 'PNT': 2, 'TOR': 2, '$BUS': 2, '$CAR': 2, '$FLY': 1, '$PER': 1, '$SAN': 1, '$TIT': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
