// Grand Tour of Europe journey deck (Grand Tour plan, design/deck-tiles/grandtoureu.md). Needs wins on London, Paris, Rome and Athens.
// London → Paris → Rome → Athens, the old Grand Tour. 22 slots over 14 days.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'GrandTourOfEuropeDeck',
  title: 'Grand Tour of Europe',
  kind: 'journey',
  countries: ['GBR', 'FRA', 'ITA', 'GRC'],
  tileSet: 'GrandTourOfEurope',
  region: 2,
  summary: 'not balanced yet',
};

export const legs = [
  {
    name: 'London', days: 2, full: [], places: [
      ['BRM', 'British Museum', 0.5, 2],
      ['WAB', 'Westminster Abbey', 0.5, 2],
      ['TOL', 'Tower of London', 0.5, 2],
      ['NGA', 'National Gallery', 0.5, 2],
      ['STP', 'St. Paul\'s Cathedral', 0.5, 2],
      ['THE', 'West End theatre', 0.5, 2, 'pm'],
      ['TEA', 'Afternoon tea', 0.5, 2],
      ['SOA', 'Sir John Soane\'s Museum', 0.5, 2],
      ['GRE', 'Greenwich', 0.5, 2],
      ['LHR', 'Heathrow Airport', 0.5, 2, null, true],
      ['STC', 'St Pancras International', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Paris', days: 3, full: [1], places: [
      ['LOU', 'Louvre', 0.5, 2],
      ['VER', 'Versailles', 1, 2],
      ['NDP', 'Notre-Dame', 0.5, 2],
      ['PAN', 'Panthéon', 0.5, 2],
      ['LUX', 'Luxembourg Gardens', 0.5, 2],
      ['ORS', 'Musée d\'Orsay', 0.5, 2],
      ['SAL', 'Literary salon in Saint-Germain', 0.5, 2, 'pm'],
      ['OPE', 'Palais Garnier', 0.5, 2, 'pm'],
      ['CDG', 'Charles de Gaulle Airport', 0.5, 2, null, true],
      ['GDN', 'Gare du Nord', 0.5, 2, null, true],
      ['GDL', 'Gare de Lyon', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Rome', days: 3, full: [1], places: [
      ['COL', 'Colosseum', 0.5, 2],
      ['FOR', 'Roman Forum', 0.5, 2],
      ['PAL', 'Palatine Hill', 0.5, 2],
      ['PNT', 'Pantheon', 0.5, 2],
      ['VAT', 'Vatican Museums and the Sistine Chapel', 1, 2],
      ['SPE', 'St. Peter\'s Basilica', 0.5, 2],
      ['TRV', 'Trevi Fountain', 0.5, 2, 'pm'],
      ['SPS', 'Spanish Steps and Keats-Shelley House', 0.5, 2],
      ['BOR', 'Borghese Gallery', 0.5, 2],
      ['APP', 'Appian Way', 0.5, 2],
      ['TIV', 'Tivoli and Hadrian\'s Villa', 1, 2],
      ['FCO', 'Fiumicino Airport', 0.5, 2, null, true],
      ['TER', 'Roma Termini', 0.5, 2, null, true],
    ],
  },
  {
    name: 'Athens', days: 3, full: [1], places: [
      ['ACR', 'Acropolis', 0.5, 2],
      ['PAR', 'Parthenon at sunrise', 0.5, 2, 'am'],
      ['AMU', 'Acropolis Museum', 0.5, 2],
      ['AGO', 'Ancient Agora', 0.5, 2],
      ['PLA', 'Plaka', 0.5, 2, 'pm'],
      ['NAM', 'National Archaeological Museum', 0.5, 2],
      ['TEM', 'Temple of Olympian Zeus', 0.5, 2],
      ['SOU', 'Cape Sounion sunset', 0.5, 2, 'pm'],
      ['DEL', 'Delphi', 1, 2],
      ['ATH', 'Athens Airport', 0.5, 2, null, true],
      ['PIR', 'Piraeus port', 0.5, 2, null, true],
    ],
  },
];

export const travel = [
  ['$EUR', 'Eurostar under the Channel', 'STC', 'GDN', 2],
  ['$PAC', 'Channel packet boat', 'STC', 'GDN', 2],
  ['$ALP', 'Over the Alps by coach', 'GDL', 'TER', 2],
  ['$FLO', 'Florence stopover', 'GDL', 'TER', 2],
  ['$BRI', 'Brindisi and the ferry to Patras', 'TER', 'PIR', 2],
  ['$FLY', 'Flight to Athens', 'FCO', 'ATH', 2],
];

// days count the travel days: London 1-2, travel, Paris 4-6, travel, Rome 8-10, travel, Athens 12-14
export const weather = [
  ['~FOG', 'London fog', 1],   // Leg 1
  ['~STO', 'Storm in the Adriatic', 3],   // a travel day
  ['~HEA', 'Athens heat wave', 13],   // Leg 4
];

export const icons = {
  BRM: '🏛️', WAB: '⛪', TOL: '🗼', NGA: '🏛️', STP: '⛪', THE: '🎭', TEA: '☕', SOA: '🏛️', GRE: '📍', LHR: '✈️',
  STC: '🚉', LOU: '📍', VER: '🗺️', NDP: '📍', PAN: '📍', LUX: '📍', ORS: '📍', SAL: '📍', OPE: '📍', CDG: '✈️',
  GDN: '🚉', GDL: '🚉', COL: '🏛️', FOR: '🏛️', PAL: '📍', PNT: '📍', VAT: '⛪', SPE: '⛪', TRV: '📍', SPS: '🐾',
  BOR: '🏛️', APP: '📍', TIV: '🗺️', FCO: '✈️', TER: '🚉', ACR: '🏛️', PAR: '🌄', AMU: '🏛️', AGO: '🏛️', PLA: '📍',
  NAM: '🏛️', TEM: '🛕', SOU: '🌄', DEL: '🗺️', ATH: '✈️', PIR: '⚓', $EUR: '🚆', $PAC: '⛴️', $ALP: '🚌', $FLO: '🚆',
  $BRI: '⛴️', $FLY: '✈️', '~FOG': '🌫️', '~STO': '⛈️', '~HEA': '🥵',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
