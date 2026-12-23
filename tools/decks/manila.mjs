// Manila destination deck (Grand Tour plan). City deck under the Philippines. Not balanced yet.
// Day trips leave from Ninoy Aquino Airport (MNL), the Pasay bus terminals or the Mall of Asia ferry terminal for Corregidor.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ManilaDeck',
  title: 'Manila',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.71, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  intramuros: [
    ['INT', 'Intramuros walls', 0.5, 3],
    ['FTS', 'Fort Santiago', 0.5, 3],
    ['SAN', 'San Agustin Church', 0.5, 3],
    ['CAT', 'Manila Cathedral', 0.5, 3],
    ['CAS', 'Casa Manila', 0.5, 3],
    ['BAM', 'Bambike tour', 0.5, 3],
    ['KAL', 'Kalesa ride', 0.5, 3],
    ['ILU', 'Intramuros light and sound', 0.5, 2, 'pm'],
  ],
  rizalParkAndErmita: [
    ['RIZ', 'Rizal Park', 0.5, 3],
    ['NMF', 'National Museum of Fine Arts', 0.5, 2],
    ['NMA', 'National Museum of Anthropology', 0.5, 2],
    ['NMN', 'National Museum of Natural History', 0.5, 1],
    ['MOA', 'Manila Ocean Park', 0.5, 2],
    ['BAY', 'Manila Bay sunset', 0.5, 2, 'pm'],
    ['MAL', 'Malate nightlife', 0.5, 2, 'pm'],
  ],
  binondoAndQuiapo: [
    ['BIN', 'Binondo, the oldest Chinatown', 0.5, 3],
    ['BFW', 'Binondo food walk', 0.5, 3],
    ['QUI', 'Quiapo Church', 0.5, 3],
    ['QMK', 'Quiapo market', 0.5, 3],
    ['DIV', 'Divisoria', 0.5, 3],
    ['SEB', 'San Sebastian Basilica', 0.5, 3],
    ['CHC', 'Chinese Cemetery', 0.5, 3],
  ],
  makatiAndBgc: [
    ['AYA', 'Ayala Museum', 0.5, 3],
    ['GRE', 'Greenbelt', 0.5, 3],
    ['POB', 'Poblacion bars', 0.5, 2, 'pm'],
    ['LEG', 'Legazpi Sunday Market', 0.5, 2, 'am'],
    ['BGC', 'Bonifacio Global City murals', 0.5, 3],
    ['MIN', 'Mind Museum', 0.5, 2],
    ['VEN', 'Venice Grand Canal Mall', 0.5, 2],
    ['ROO', 'Rooftop bar', 0.5, 3, 'pm'],
  ],
  pasayAndQuezonCity: [
    ['SMO', 'SM Mall of Asia', 0.5, 3],
    ['SEA', 'Mall of Asia seaside', 0.5, 3, 'pm'],
    ['COC', 'Cultural Center of the Philippines', 0.5, 2, 'pm'],
    ['QCM', 'Quezon Memorial Circle', 0.5, 3],
    ['UPD', 'UP Diliman', 0.5, 2],
    ['MAR', 'Maginhawa food street', 0.5, 2],
  ],
  food: [
    ['ADO', 'Adobo', 0.5, 2],
    ['LEC', 'Lechon', 0.5, 2],
    ['HAL', 'Halo-halo', 0.5, 2],
    ['JOL', 'Jollibee', 0.5, 2],
    ['BAL', 'Balut', 0.5, 2, 'pm'],
    ['KAR', 'Karaoke night', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['TAA', 'Taal Volcano', 1, 3],
    ['TAG', 'Tagaytay', 1, 3],
    ['PAG', 'Pagsanjan Falls', 1, 3],
    ['COR', 'Corregidor', 1, 3],
    ['LBA', 'Los Baños hot springs', 1, 3],
    ['PIN', 'Pinatubo crater lake', 1, 3],
    ['MAS', 'Masungi Georeserve', 1, 3],
    ['ANI', 'Anilao diving', 1, 3],
    ['PUE', 'Puerto Galera', 1, 3],
    ['BOR', 'Boracay', 1, 2],
    ['PAL', 'Palawan\'s El Nido', 1, 3],
    ['MNL', 'Ninoy Aquino Airport', 0.5, 2],
  ],
  transport: [
    ['$JEE', 'Jeepney', 0.5, 3],
    ['$LRT', 'LRT', 0.5, 2],
    ['$PAS', 'Pasig River ferry', 0.5, 2],
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$TRI', 'Tricycle', 0.5, 2],
  ],
};

export const links = [
  // Intramuros
  ['INT', 'FTS'], ['INT', 'SAN'], ['SAN', 'CAS'], ['INT', 'CAT'], ['CAT', 'FTS'], ['BAM', 'INT'], ['KAL', 'INT'],
  ['ILU', 'FTS'],
  // Rizal Park and Ermita
  ['INT', 'RIZ'], ['RIZ', 'NMF'], ['RIZ', 'NMA'], ['NMA', 'NMN'], ['RIZ', 'MOA'], ['MOA', 'BAY'], ['BAY', 'MAL'],
  // Binondo and Quiapo
  ['FTS', 'BIN'], ['BIN', 'BFW'], ['BIN', 'DIV'], ['BIN', 'CHC'], ['QUI', 'QMK'], ['QMK', 'SEB'], ['QUI', 'BIN'],
  // Makati and BGC
  ['AYA', 'GRE'], ['GRE', 'POB'], ['GRE', 'LEG'], ['BGC', 'MIN'], ['BGC', 'VEN'], ['BGC', 'GRE'], ['ROO', 'POB'],
  // Pasay and Quezon City
  ['SMO', 'SEA'], ['SEA', 'BAY'], ['COC', 'SMO'], ['QCM', 'UPD'], ['UPD', 'MAR'], ['SMO', 'MNL'], ['QUI', 'QCM'],
  // food
  ['ADO', 'BIN'], ['LEC', 'POB'], ['HAL', 'MAL'], ['JOL', 'SMO'], ['BAL', 'QMK'], ['KAR', 'MAL'],
  // day trips
  ['MNL', 'TAG'], ['TAG', 'TAA'], ['TAG', 'LBA'], ['LBA', 'PAG'], ['ANI', 'TAG'], ['MAS', 'BGC'], ['PIN', 'QCM'],
  ['COR', 'SEA'], ['PUE', 'ANI'],
  // transport
  ['$JEE', 'INT'], ['$JEE', 'QUI'], ['$JEE', 'MAL'], ['$JEE', 'BIN'], ['$JEE', 'AYA'], ['$JEE', 'QCM'],
  ['$LRT', 'RIZ'], ['$LRT', 'SMO'], ['$LRT', 'QUI'], ['$LRT', 'QCM'], ['$LRT', 'MAL'], ['$PAS', 'INT'],
  ['$PAS', 'BIN'], ['$PAS', 'QUI'], ['$PAS', 'BGC'], ['$FLT', 'MNL'], ['$FLT', 'BOR'], ['$FLT', 'PAL'],
  ['$TRI', 'INT'], ['$TRI', 'BIN'], ['$TRI', 'MAR'], ['$TRI', 'LBA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
