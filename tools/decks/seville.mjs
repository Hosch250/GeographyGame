// Seville destination deck (Grand Tour plan). City deck under Spain. Not balanced yet.
// Day trips leave from Santa Justa for the AVE, the Plaza de Armas and Prado bus stations for the white villages and Cádiz, or Seville Airport (SVQ).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SevilleDeck',
  title: 'Seville',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.77, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  santaCruz: [
    ['ALC', 'Real Alcázar', 0.5, 1, 'am'],
    ['ALG', 'Alcázar gardens', 0.5, 2],
    ['CAT', 'Seville Cathedral', 0.5, 2],
    ['GIR', 'La Giralda', 0.5, 2],
    ['ROO', 'Cathedral rooftop tour', 0.5, 2],
    ['IND', 'Archive of the Indies', 0.5, 1],
    ['BAR', 'Barrio Santa Cruz lanes', 0.5, 2],
    ['PIL', 'Casa de Pilatos', 0.5, 2],
    ['HOS', 'Hospital de los Venerables', 0.5, 2],
    ['MUR', 'Murillo Gardens', 0.5, 2],
  ],
  centro: [
    ['SET', 'Las Setas (Metropol Parasol) at sunset', 0.5, 1, 'pm'],
    ['ENC', 'Mercado de la Encarnación', 0.5, 1, 'am'],
    ['DUE', 'Palacio de las Dueñas', 0.5, 2],
    ['LEB', 'Palacio de Lebrija', 0.5, 2],
    ['SAL', 'El Salvador church', 0.5, 2],
    ['SIE', 'Calle Sierpes', 0.5, 2],
    ['BEL', 'Museo de Bellas Artes', 0.5, 2],
    ['ALM', 'Alameda de Hércules', 0.5, 1, 'pm'],
    ['FER', 'Calle Feria market', 0.5, 2],
    ['GPO', 'Basílica del Gran Poder', 0.5, 2],
  ],
  plazaDeEspanaAndThePark: [
    ['PES', 'Plaza de España', 0.5, 2],
    ['BOA', 'Rowing on the Plaza de España canal', 0.5, 2],
    ['MLU', 'María Luisa Park', 0.5, 2],
    ['ARQ', 'Archaeological Museum', 0.5, 2],
    ['TOB', 'Royal Tobacco Factory', 0.5, 2],
  ],
  arenalAndTheRiver: [
    ['MAE', 'Maestranza bullring', 0.5, 2],
    ['TOR', 'Torre del Oro', 0.5, 1],
    ['CRU', 'Guadalquivir cruise', 0.5, 1, 'pm'],
    ['CAR', 'Hospital de la Caridad', 0.5, 1],
  ],
  triana: [
    ['TRI', 'Triana', 0.5, 2],
    ['TRM', 'Triana market', 0.5, 1, 'am'],
    ['CER', 'Ceramics workshops', 0.5, 2],
    ['CAS', 'Castillo de San Jorge', 0.5, 2],
    ['BET', 'Calle Betis riverside bars', 0.5, 1, 'pm'],
    ['CMA', 'Capilla de los Marineros', 0.5, 2],
    ['CMU', 'Triana Ceramics Centre', 0.5, 2],
  ],
  flamencoAndFood: [
    ['FLA', 'Flamenco tablao', 0.5, 1, 'pm'],
    ['FMU', 'Flamenco Dance Museum', 0.5, 2],
    ['PEN', 'Peña flamenca', 0.5, 1, 'pm'],
    ['TAP', 'Tapas crawl', 0.5, 1, 'pm'],
    ['JAM', 'Jamón ibérico tasting', 0.5, 2],
    ['SHE', 'Sherry bodega bar', 0.5, 1, 'pm'],
    ['ARA', 'Arab baths', 0.5, 2],
    ['CHU', 'Churros breakfast', 0.5, 1, 'am'],
    ['MON', 'Montaditos', 0.5, 2],
    ['SLM', 'Salmorejo', 0.5, 2],
    ['ESP', 'Espinacas con garbanzos', 0.5, 2],
    ['CDM', 'Casa de la Memoria', 0.5, 2],
  ],
  furtherOut: [
    ['ISL', 'Isla Mágica', 1, 1],
    ['CRT', 'Cartuja monastery', 0.5, 1],
    ['MAC', 'Macarena basilica', 0.5, 1],
    ['ITA', 'Itálica Roman ruins', 0.5, 2],
    ['TSV', 'Torre Sevilla lookout', 0.5, 1],
  ],
  dayTrips: [
    ['COR', 'Córdoba\'s Mezquita', 1, 1],
    ['GRA', 'Granada\'s Alhambra', 1, 1],
    ['CAD', 'Cádiz', 1, 1],
    ['JER', 'Jerez sherry and horses', 1, 1],
    ['RON', 'Ronda', 1, 1],
    ['CMO', 'Carmona', 0.5, 1],
    ['PWT', 'Pueblos blancos', 1, 2],
    ['DON', 'Doñana National Park', 1, 1],
    ['OSU', 'Osuna', 1, 2],
    ['SVQ', 'Seville Airport', 0.5, 2],
    ['ACN', 'Sierra de Aracena', 1, 1],
    ['MLG', 'Málaga', 1, 2],
  ],
  transport: [
    ['$T1', 'Metrocentro tram', 0.5, 2],
    ['$M1', 'Metro line 1', 0.5, 2],
    ['$CAR', 'Horse carriage', 0.5, 2],
    ['$BIK', 'Sevici bike', 0.5, 2],
    ['$C2', 'Bus to the Cartuja', 0.5, 2],
    ['$EA', 'Airport bus', 0.5, 2],
    ['$AVC', 'AVE to Córdoba and Málaga', 0.5, 1],
    ['$CAD', 'Train to Jerez and Cádiz', 0.5, 1],
    ['$GRA', 'Bus to Granada', 0.5, 1],
    ['$RON', 'Bus to Ronda and the white villages', 0.5, 1],
    ['$OSU', 'Bus to Carmona and Osuna', 0.5, 1],
    ['$DON', 'Bus to Doñana and Aracena', 0.5, 1],
  ],
};

export const links = [
  // Santa Cruz
  ['CAT', 'GIR'], ['GIR', 'ROO'], ['CAT', 'IND'], ['IND', 'ALC'], ['ALC', 'ALG'], ['ALC', 'BAR'], ['BAR', 'HOS'],
  ['BAR', 'PIL'], ['CAT', 'BAR'],
  // the centre
  ['CAT', 'SAL'], ['SAL', 'SIE'], ['SIE', 'ENC'], ['ENC', 'SET'], ['SET', 'DUE'], ['DUE', 'LEB'], ['LEB', 'SAL'],
  ['SET', 'ALM'], ['BEL', 'SIE'],
  // the Plaza de España and the park
  ['ALG', 'MLU'], ['MLU', 'PES'], ['PES', 'BOA'], ['MLU', 'ARQ'], ['PES', 'TOB'], ['TOB', 'ALC'],
  // the Arenal and the river
  ['CAT', 'MAE'], ['MAE', 'CAR'], ['CAR', 'TOR'], ['TOR', 'CRU'], ['TOR', 'TOB'],
  // Triana
  ['MAE', 'TRI'], ['TRI', 'TRM'], ['TRM', 'CAS'], ['TRI', 'CER'], ['TRI', 'BET'], ['BET', 'TOR'],
  // flamenco and food
  ['FLA', 'BAR'], ['FMU', 'PIL'], ['PEN', 'TRI'], ['TAP', 'BAR'], ['JAM', 'SAL'], ['SHE', 'MAE'], ['ARA', 'PIL'],
  ['CHU', 'SAL'],
  // further out
  ['BET', 'ISL'], ['ISL', 'CRT'], ['ALM', 'MAC'], ['CRT', 'ITA'],
  // day trips
  ['SVQ', 'CMO'], ['CMO', 'OSU'], ['OSU', 'RON'], ['RON', 'PWT'], ['PWT', 'JER'], ['JER', 'CAD'], ['CAD', 'DON'],
  ['ITA', 'DON'], ['SVQ', 'COR'], ['OSU', 'GRA'],
  // transport
  
  
  // retune: transport lines and new links
  ['$T1', 'santaCruz'], ['$T1', 'centro'], ['$T1', 'plazaDeEspanaAndThePark'], ['$M1', 'plazaDeEspanaAndThePark'], ['$M1', 'arenalAndTheRiver'], ['$M1', 'triana'], ['$CAR', 'santaCruz'],
  ['$CAR', 'plazaDeEspanaAndThePark'], ['$BIK', 'centro'], ['$BIK', 'triana'], ['$BIK', 'plazaDeEspanaAndThePark'], ['$BIK', 'furtherOut'], ['$C2', 'furtherOut'], ['$C2', 'triana'],
  ['$C2', 'centro'], ['$EA', 'SVQ'], ['$EA', 'plazaDeEspanaAndThePark'], ['$EA', 'centro'], ['$AVC', 'SET'], ['$AVC', 'ENC'], ['$AVC', 'COR'],
  ['$AVC', 'MLG'], ['$CAD', 'SET'], ['$CAD', 'ENC'], ['$CAD', 'JER'], ['$CAD', 'CAD'], ['$GRA', 'MAE'], ['$GRA', 'CAR'],
  ['$GRA', 'GRA'], ['$RON', 'TOB'], ['$RON', 'PES'], ['$RON', 'RON'], ['$RON', 'PWT'], ['$OSU', 'TOB'], ['$OSU', 'PES'],
  ['$OSU', 'CMO'], ['$OSU', 'OSU'], ['$DON', 'MAE'], ['$DON', 'CAR'], ['$DON', 'DON'], ['$DON', 'ACN'], ['$DON', 'ITA'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['GRA', 'CAD'], ['GRA', 'JER'], ['GRA', 'DON'], ['GRA', 'ACN'], ['GRA', 'RON'], ['GRA', 'PWT'], ['GRA', 'CMO'], ['MLG', 'CAD'],
  ['MLG', 'JER'], ['MLG', 'DON'], ['MLG', 'ACN'], ['CAD', 'COR'], ['CAD', 'OSU'], ['CAD', 'ACN'], ['CAD', 'CMO'], ['JER', 'COR'],
  ['JER', 'OSU'], ['JER', 'ACN'], ['JER', 'CMO'], ['DON', 'COR'], ['DON', 'OSU'], ['DON', 'RON'], ['DON', 'PWT'], ['DON', 'CMO'],
  ['ACN', 'COR'], ['ACN', 'OSU'], ['ACN', 'RON'], ['ACN', 'PWT'], ['ACN', 'CMO'], ['COR', 'RON'], ['COR', 'PWT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
