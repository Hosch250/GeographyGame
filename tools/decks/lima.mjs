// Lima destination deck (Grand Tour plan). City deck under Peru. Not balanced yet.
// Day trips leave from Jorge Chávez Airport (LIM) or the Cruz del Sur terminal for the south coast; Cusco is a flight.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LimaDeck',
  title: 'Lima',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  historicCentre: [
    ['PDA', 'Plaza de Armas', 0.5, 2],
    ['CAT', 'Lima Cathedral', 0.5, 2],
    ['SFC', 'San Francisco Monastery catacombs', 0.5, 2],
    ['GOV', 'Changing of the guard at the Government Palace', 0.5, 2, 'am'],
    ['SDO', 'Santo Domingo convent', 0.5, 2],
    ['PSM', 'Plaza San Martín', 0.5, 2],
    ['JIR', 'Jirón de la Unión', 0.5, 2],
    ['CHI', 'Barrio Chino chifa', 0.5, 2],
    ['MER', 'Mercado Central', 0.5, 2, 'am'],
    ['TOR', 'Torre Tagle Palace', 0.5, 2],
    ['CDA', 'Casa de Aliaga', 0.5, 2],
    ['MCI', 'Magic Water Circuit', 0.5, 2, 'pm'],
  ],
  miraflores: [
    ['MAL', 'Malecón clifftop walk', 0.5, 2],
    ['PAR', 'Paragliding over the Costa Verde', 0.5, 2],
    ['LAR', 'Larcomar', 0.5, 2],
    ['LOV', 'Parque del Amor', 0.5, 2],
    ['HUA', 'Huaca Pucllana', 0.5, 2],
    ['KEN', 'Parque Kennedy cats', 0.5, 2],
    ['SUR', 'Surf at Waikiki beach', 0.5, 2, 'am'],
  ],
  barranco: [
    ['BAR', 'Barranco', 0.5, 2],
    ['BOS', 'Bridge of Sighs', 0.5, 2],
    ['MAC', 'MAC Lima', 0.5, 2],
    ['MAT', 'MATE photography museum', 0.5, 2],
    ['PCM', 'Peña criolla music', 0.5, 2, 'pm'],
    ['STR', 'Barranco street art', 0.5, 2],
  ],
  sanIsidroAndPuebloLibre: [
    ['OLI', 'El Olivar park', 0.5, 2],
    ['HHU', 'Huaca Huallamarca', 0.5, 2],
    ['LAC', 'Larco Museum', 0.5, 2],
    ['MNA', 'National Museum of Archaeology', 0.5, 2],
    ['BOD', 'Antigua Taberna Queirolo', 0.5, 2, 'pm'],
  ],
  food: [
    ['CEV', 'Ceviche lunch', 0.5, 2],
    ['TAS', 'Tasting menu at a top restaurant', 0.5, 2, 'pm'],
    ['PIS', 'Pisco sour', 0.5, 2, 'pm'],
    ['ANT', 'Anticuchos', 0.5, 2, 'pm'],
    ['COO', 'Peruvian cooking class', 0.5, 2],
    ['SUQ', 'Surquillo market', 0.5, 2, 'am'],
  ],
  coastAndThePort: [
    ['CAL', 'Callao\'s Real Felipe fortress', 0.5, 2],
    ['MON', 'Callao Monumental street art', 0.5, 2],
    ['PAL', 'Palomino Islands sea lion swim', 0.5, 2],
    ['PUN', 'Punta Hermosa', 1, 2],
  ],
  dayTrips: [
    ['PAC', 'Pachacamac', 0.5, 2],
    ['CAR', 'Caral', 1, 2],
    ['PAT', 'Paracas and the Ballestas Islands', 1, 2],
    ['HUC', 'Huacachina dunes', 1, 2],
    ['NAZ', 'Nazca Lines flight', 1, 2],
    ['LOM', 'Lomas de Lúcumo', 0.5, 2],
    ['MAR', 'Marcahuasi', 1, 2],
    ['APV', 'Antioquía painted village', 1, 2],
    ['LIM', 'Jorge Chávez Airport', 0.5, 2],
  ],
  transport: [
    ['$MET', 'Metropolitano bus', 0.5, 2],
    ['$CMB', 'Combi minibus', 0.5, 2],
    ['$CRU', 'Cruz del Sur bus', 0.5, 2],
    ['$FLT', 'Flight to Cusco', 0.5, 2],
  ],
};

export const links = [
  // the historic centre
  ['PDA', 'CAT'], ['CAT', 'SDO'], ['PDA', 'GOV'], ['GOV', 'SFC'], ['SFC', 'TOR'], ['TOR', 'CDA'], ['CDA', 'PDA'],
  ['PDA', 'JIR'], ['JIR', 'PSM'], ['PSM', 'MCI'], ['MER', 'CHI'], ['CHI', 'SFC'], ['JIR', 'MER'],
  // Miraflores
  ['KEN', 'HUA'], ['KEN', 'LOV'], ['LOV', 'MAL'], ['MAL', 'PAR'], ['MAL', 'LAR'], ['LAR', 'SUR'], ['SUQ', 'KEN'],
  ['CEV', 'LAR'], ['TAS', 'KEN'], ['PIS', 'KEN'],
  // Barranco
  ['BAR', 'BOS'], ['BOS', 'MAC'], ['MAC', 'MAT'], ['BAR', 'PCM'], ['BAR', 'STR'], ['SUR', 'BAR'], ['ANT', 'BAR'],
  // San Isidro and Pueblo Libre
  ['OLI', 'HHU'], ['HHU', 'HUA'], ['LAC', 'MNA'], ['LAC', 'BOD'], ['COO', 'OLI'], ['MCI', 'LAC'],
  // the coast and the port
  ['CAL', 'MON'], ['CAL', 'PAL'], ['CAL', 'LIM'], ['LIM', 'LAC'], ['BAR', 'PUN'], ['PUN', 'PAC'], ['PAC', 'LOM'],
  // day trips
  ['PUN', 'PAT'], ['PAT', 'HUC'], ['HUC', 'NAZ'], ['LIM', 'CAR'], ['MAR', 'APV'], ['APV', 'LOM'],
  // transport
  ['$MET', 'PDA'], ['$MET', 'PSM'], ['$MET', 'KEN'], ['$MET', 'BAR'], ['$CMB', 'PDA'], ['$CMB', 'KEN'],
  ['$CMB', 'CAL'], ['$CMB', 'LAC'], ['$CMB', 'PAC'], ['$CRU', 'KEN'], ['$CRU', 'PAT'], ['$CRU', 'HUC'],
  ['$CRU', 'NAZ'], ['$CRU', 'CAR'], ['$FLT', 'LIM'], ['$FLT', 'NAZ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
