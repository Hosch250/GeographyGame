// Lima destination deck (Grand Tour plan). City deck under Peru. Not balanced yet.
// Day trips leave from Jorge Chávez Airport (LIM) or the Cruz del Sur terminal for the south coast; Cusco is a flight.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LimaDeck',
  title: 'Lima',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.79, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  historicCentre: [
    ['PDA', 'Plaza de Armas', 0.5, 2],
    ['CAT', 'Lima Cathedral', 0.5, 2],
    ['SFC', 'San Francisco Monastery catacombs', 0.5, 2],
    ['GOV', 'Changing of the guard at the Government Palace', 0.5, 1, 'am'],
    ['SDO', 'Santo Domingo convent', 0.5, 2],
    ['PSM', 'Plaza San Martín', 0.5, 2],
    ['JIR', 'Jirón de la Unión', 0.5, 2],
    ['CHI', 'Barrio Chino chifa', 0.5, 2],
    ['MER', 'Mercado Central', 0.5, 1, 'am'],
    ['TOR', 'Torre Tagle Palace', 0.5, 2],
    ['CDA', 'Casa de Aliaga', 0.5, 2],
    ['MCI', 'Magic Water Circuit', 0.5, 2, 'pm'],
    ['CLI', 'Casa de la Literatura', 0.5, 2],
    ['LNZ', 'Las Nazarenas church', 0.5, 2],
    ['CSC', 'Cerro San Cristóbal', 0.5, 2],
    ['MBC', 'Central Reserve Bank Museum', 0.5, 2],
  ],
  miraflores: [
    ['MAL', 'Malecón clifftop walk', 0.5, 2],
    ['PAR', 'Paragliding over the Costa Verde', 0.5, 2],
    ['LAR', 'Larcomar', 0.5, 2],
    ['LOV', 'Parque del Amor', 0.5, 2],
    ['HUA', 'Huaca Pucllana', 0.5, 2],
    ['KEN', 'Parque Kennedy cats', 0.5, 2],
    ['SUR', 'Surf at Waikiki beach', 0.5, 1, 'am'],
    ['MIN', 'Mercado Indio', 0.5, 2],
    ['PIC', 'Picarones', 0.5, 2],
    ['CAU', 'Causa limeña', 0.5, 2],
  ],
  barranco: [
    ['BAR', 'Barranco', 0.5, 2],
    ['BOS', 'Bridge of Sighs', 0.5, 2],
    ['MAC', 'MAC Lima', 0.5, 1],
    ['MAT', 'MATE photography museum', 0.5, 1],
    ['PCM', 'Peña criolla music', 0.5, 1, 'pm'],
    ['STR', 'Barranco street art', 0.5, 1],
    ['BBA', 'Bajada de Baños', 0.5, 2],
    ['CHO', 'Chorrillos fishing pier', 0.5, 1],
    ['MSO', 'Morro Solar', 0.5, 1],
  ],
  sanIsidroAndPuebloLibre: [
    ['OLI', 'El Olivar park', 0.5, 1],
    ['HHU', 'Huaca Huallamarca', 0.5, 1],
    ['LAC', 'Larco Museum', 0.5, 1],
    ['MNA', 'National Museum of Archaeology', 0.5, 1],
    ['BOD', 'Antigua Taberna Queirolo', 0.5, 1, 'pm'],
    ['PLE', 'Parque de las Leyendas', 0.5, 1],
  ],
  food: [
    ['CEV', 'Ceviche lunch', 0.5, 1],
    ['TAS', 'Tasting menu at a top restaurant', 0.5, 1, 'pm'],
    ['PIS', 'Pisco sour', 0.5, 1, 'pm'],
    ['ANT', 'Anticuchos', 0.5, 1, 'pm'],
    ['COO', 'Peruvian cooking class', 0.5, 1],
    ['SUQ', 'Surquillo market', 0.5, 1, 'am'],
  ],
  coastAndThePort: [
    ['CAL', 'Callao\'s Real Felipe fortress', 0.5, 1],
    ['MON', 'Callao Monumental street art', 0.5, 1],
    ['PAL', 'Palomino Islands sea lion swim', 0.5, 1],
    ['PUN', 'Punta Hermosa', 1, 2],
    ['LPU', 'La Punta', 0.5, 1],
  ],
  dayTrips: [
    ['PAC', 'Pachacamac', 0.5, 1],
    ['CAR', 'Caral', 1, 1],
    ['PAT', 'Paracas and the Ballestas Islands', 1, 1],
    ['HUC', 'Huacachina dunes', 1, 1],
    ['NAZ', 'Nazca Lines flight', 1, 1],
    ['LOM', 'Lomas de Lúcumo', 0.5, 1],
    ['MAR', 'Marcahuasi', 1, 1],
    ['APV', 'Antioquía painted village', 1, 1],
    ['LIM', 'Jorge Chávez Airport', 0.5, 1],
  ],
  transport: [
    ['$FLT', 'Flight to Cusco', 0.5, 1],
    ['$MET', 'Metropolitano', 0.5, 2],
    ['$AZU', 'Corredor Azul', 0.5, 2],
    ['$CAL', 'Combi to Callao', 0.5, 2],
    ['$PAN', 'Bus down the Panamericana', 0.5, 2],
    ['$CIE', 'Combi to Cieneguilla', 0.5, 1],
    ['$CHO', 'Bus up the Rímac valley', 0.5, 2],
    ['$CRN', 'Bus north to Huacho', 0.5, 2],
    ['$CRS', 'Cruz del Sur south', 0.5, 2],
    ['$AIR', 'Airport Express Lima', 0.5, 2],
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
  ['$FLT', 'LIM'], ['$FLT', 'NAZ'],
  // retune: transport lines and new links
  ['$MET', 'historicCentre'], ['$MET', 'miraflores'], ['$MET', 'barranco'], ['$AZU', 'historicCentre'], ['$AZU', 'sanIsidroAndPuebloLibre'], ['$AZU', 'miraflores'], ['$CAL', 'historicCentre'],
  ['$CAL', 'coastAndThePort'], ['$PAN', 'barranco'], ['$PAN', 'PAC'], ['$PAN', 'LOM'], ['$PAN', 'PUN'], ['$CIE', 'PAC'], ['$CIE', 'LOM'],
  ['$CIE', 'APV'], ['$CHO', 'historicCentre'], ['$CHO', 'MAR'], ['$CRN', 'historicCentre'], ['$CRN', 'CAR'], ['$CRS', 'miraflores'], ['$CRS', 'PAT'],
  ['$CRS', 'HUC'], ['$CRS', 'NAZ'], ['$AIR', 'LIM'], ['$AIR', 'miraflores'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['CAR', 'PAC'], ['CAR', 'PAT'], ['CAR', 'HUC'], ['CAR', 'NAZ'], ['CAR', 'LOM'], ['CAR', 'MAR'], ['CAR', 'APV'], ['CAR', 'LIM'],
  ['PAT', 'PAC'], ['PAT', 'LOM'], ['PAT', 'MAR'], ['PAT', 'APV'], ['PAT', 'LIM'], ['HUC', 'PAC'], ['HUC', 'LOM'], ['HUC', 'MAR'],
  ['HUC', 'APV'], ['HUC', 'LIM'], ['NAZ', 'PAC'], ['NAZ', 'LOM'], ['NAZ', 'MAR'], ['NAZ', 'APV'], ['NAZ', 'LIM'], ['MAR', 'PAC'],
  ['MAR', 'LOM'], ['MAR', 'APV'], ['PUN', 'CAL'], ['PUN', 'MON'], ['PUN', 'PAL'], ['PUN', 'LPU'], ['PUN', 'PAC'], ['PUN', '$CAL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
