// Seville destination deck (Grand Tour plan). City deck under Spain. Not balanced yet.
// Day trips leave from Santa Justa for the AVE, the Plaza de Armas and Prado bus stations for the white villages and Cádiz, or Seville Airport (SVQ).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SevilleDeck',
  title: 'Seville',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.69, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  santaCruz: [
    ['ALC', 'Real Alcázar', 0.5, 3, 'am'],
    ['ALG', 'Alcázar gardens', 0.5, 3],
    ['CAT', 'Seville Cathedral', 0.5, 2],
    ['GIR', 'La Giralda', 0.5, 3],
    ['ROO', 'Cathedral rooftop tour', 0.5, 3],
    ['IND', 'Archive of the Indies', 0.5, 3],
    ['BAR', 'Barrio Santa Cruz lanes', 0.5, 3],
    ['PIL', 'Casa de Pilatos', 0.5, 3],
    ['HOS', 'Hospital de los Venerables', 0.5, 3],
  ],
  centro: [
    ['SET', 'Las Setas (Metropol Parasol) at sunset', 0.5, 2, 'pm'],
    ['ENC', 'Mercado de la Encarnación', 0.5, 2, 'am'],
    ['DUE', 'Palacio de las Dueñas', 0.5, 3],
    ['LEB', 'Palacio de Lebrija', 0.5, 3],
    ['SAL', 'El Salvador church', 0.5, 3],
    ['SIE', 'Calle Sierpes', 0.5, 3],
    ['BEL', 'Museo de Bellas Artes', 0.5, 3],
    ['ALM', 'Alameda de Hércules', 0.5, 2, 'pm'],
  ],
  plazaDeEspanaAndThePark: [
    ['PES', 'Plaza de España', 0.5, 3],
    ['BOA', 'Rowing on the Plaza de España canal', 0.5, 2],
    ['MLU', 'María Luisa Park', 0.5, 3],
    ['ARQ', 'Archaeological Museum', 0.5, 2],
    ['TOB', 'Royal Tobacco Factory', 0.5, 3],
  ],
  arenalAndTheRiver: [
    ['MAE', 'Maestranza bullring', 0.5, 3],
    ['TOR', 'Torre del Oro', 0.5, 1],
    ['CRU', 'Guadalquivir cruise', 0.5, 3, 'pm'],
    ['CAR', 'Hospital de la Caridad', 0.5, 2],
  ],
  triana: [
    ['TRI', 'Triana', 0.5, 3],
    ['TRM', 'Triana market', 0.5, 1, 'am'],
    ['CER', 'Ceramics workshops', 0.5, 2],
    ['CAS', 'Castillo de San Jorge', 0.5, 2],
    ['BET', 'Calle Betis riverside bars', 0.5, 2, 'pm'],
  ],
  flamencoAndFood: [
    ['FLA', 'Flamenco tablao', 0.5, 2, 'pm'],
    ['FMU', 'Flamenco Dance Museum', 0.5, 3],
    ['PEN', 'Peña flamenca', 0.5, 2, 'pm'],
    ['TAP', 'Tapas crawl', 0.5, 3, 'pm'],
    ['JAM', 'Jamón ibérico tasting', 0.5, 3],
    ['SHE', 'Sherry bodega bar', 0.5, 2, 'pm'],
    ['ARA', 'Arab baths', 0.5, 3],
    ['CHU', 'Churros breakfast', 0.5, 2, 'am'],
  ],
  furtherOut: [
    ['ISL', 'Isla Mágica', 1, 2],
    ['CRT', 'Cartuja monastery', 0.5, 2],
    ['MAC', 'Macarena basilica', 0.5, 2],
    ['ITA', 'Itálica Roman ruins', 0.5, 2],
  ],
  dayTrips: [
    ['COR', 'Córdoba\'s Mezquita', 1, 2],
    ['GRA', 'Granada\'s Alhambra', 1, 3],
    ['CAD', 'Cádiz', 1, 2],
    ['JER', 'Jerez sherry and horses', 1, 3],
    ['RON', 'Ronda', 1, 3],
    ['CMO', 'Carmona', 0.5, 3],
    ['PWT', 'Pueblos blancos', 1, 3],
    ['DON', 'Doñana National Park', 1, 3],
    ['OSU', 'Osuna', 1, 3],
    ['SVQ', 'Seville Airport', 0.5, 2],
  ],
  transport: [
    ['$TRM', 'Metrocentro tram', 0.5, 2],
    ['$MET', 'Seville Metro', 0.5, 2],
    ['$CAR', 'Horse carriage', 0.5, 2],
    ['$AVE', 'AVE from Santa Justa', 0.5, 2],
    ['$BIK', 'Sevici bike', 0.5, 2],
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
  ['$TRM', 'CAT'], ['$TRM', 'SIE'], ['$TRM', 'TOB'], ['$TRM', 'PES'], ['$MET', 'TOB'], ['$MET', 'PES'],
  ['$MET', 'TRI'], ['$MET', 'SVQ'], ['$CAR', 'CAT'], ['$CAR', 'PES'], ['$CAR', 'MLU'], ['$CAR', 'ALC'],
  ['$AVE', 'SVQ'], ['$AVE', 'COR'], ['$AVE', 'CAD'], ['$BIK', 'ALM'], ['$BIK', 'TRI'], ['$BIK', 'MLU'],
  ['$BIK', 'ISL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
