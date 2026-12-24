// Manila destination deck (Grand Tour plan). City deck under the Philippines. Not balanced yet.
// Day trips leave from Ninoy Aquino Airport (MNL), the Pasay bus terminals or the Mall of Asia ferry terminal for Corregidor.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ManilaDeck',
  title: 'Manila',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.91, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  intramuros: [
    ['INT', 'Intramuros walls', 0.5, 2],
    ['FTS', 'Fort Santiago', 0.5, 2],
    ['SAN', 'San Agustin Church', 0.5, 2],
    ['CAT', 'Manila Cathedral', 0.5, 2],
    ['CAS', 'Casa Manila', 0.5, 2],
    ['BAM', 'Bambike tour', 0.5, 2],
    ['KAL', 'Kalesa ride', 0.5, 2],
    ['ILU', 'Intramuros light and sound', 0.5, 1, 'pm'],
    ['BSD', 'Baluarte de San Diego', 0.5, 2],
    ['BTS', 'Bahay Tsinoy', 0.5, 2],
  ],
  rizalParkAndErmita: [
    ['RIZ', 'Rizal Park', 0.5, 1],
    ['NMF', 'National Museum of Fine Arts', 0.5, 1],
    ['NMA', 'National Museum of Anthropology', 0.5, 1],
    ['NMN', 'National Museum of Natural History', 0.5, 1],
    ['MOA', 'Manila Ocean Park', 0.5, 1],
    ['BAY', 'Manila Bay sunset', 0.5, 1, 'pm'],
    ['MAL', 'Malate nightlife', 0.5, 1, 'pm'],
    ['PAC', 'Paco Park', 0.5, 1],
  ],
  binondoAndQuiapo: [
    ['BIN', 'Binondo, the oldest Chinatown', 0.5, 2],
    ['BFW', 'Binondo food walk', 0.5, 2],
    ['QUI', 'Quiapo Church', 0.5, 2],
    ['QMK', 'Quiapo market', 0.5, 2],
    ['DIV', 'Divisoria', 0.5, 2],
    ['SEB', 'San Sebastian Basilica', 0.5, 2],
    ['CHC', 'Chinese Cemetery', 0.5, 2],
    ['ESC', 'Escolta', 0.5, 2],
  ],
  makatiAndBgc: [
    ['AYA', 'Ayala Museum', 0.5, 2],
    ['GRE', 'Greenbelt', 0.5, 2],
    ['POB', 'Poblacion bars', 0.5, 1, 'pm'],
    ['LEG', 'Legazpi Sunday Market', 0.5, 1, 'am'],
    ['BGC', 'Bonifacio Global City murals', 0.5, 2],
    ['MIN', 'Mind Museum', 0.5, 2],
    ['VEN', 'Venice Grand Canal Mall', 0.5, 2],
    ['ROO', 'Rooftop bar', 0.5, 1, 'pm'],
    ['SSM', 'Salcedo Saturday market', 0.5, 2],
    ['ATG', 'Ayala Triangle Gardens', 0.5, 2],
    ['KAP', 'Kapitolyo food streets', 0.5, 2],
    ['MAC', 'Manila American Cemetery', 0.5, 2],
    ['PTX', 'PITX bus terminal', 0.5, 2],
  ],
  pasayAndQuezonCity: [
    ['SMO', 'SM Mall of Asia', 0.5, 2],
    ['SEA', 'Mall of Asia seaside', 0.5, 1, 'pm'],
    ['COC', 'Cultural Center of the Philippines', 0.5, 1, 'pm'],
    ['QCM', 'Quezon Memorial Circle', 0.5, 2],
    ['UPD', 'UP Diliman', 0.5, 1],
    ['MAR', 'Maginhawa food street', 0.5, 1],
    ['LME', 'La Mesa Ecopark', 0.5, 1],
    ['CUB', 'Cubao Expo', 0.5, 2],
  ],
  food: [
    ['ADO', 'Adobo', 0.5, 1],
    ['LEC', 'Lechon', 0.5, 1],
    ['HAL', 'Halo-halo', 0.5, 1],
    ['JOL', 'Jollibee', 0.5, 1],
    ['BAL', 'Balut', 0.5, 1, 'pm'],
    ['KAR', 'Karaoke night', 0.5, 1, 'pm'],
    ['SIS', 'Sisig', 0.5, 1],
    ['KKR', 'Kare-kare', 0.5, 1],
    ['PCT', 'Pancit', 0.5, 1],
  ],
  dayTrips: [
    ['TAA', 'Taal Volcano', 1, 1],
    ['TAG', 'Tagaytay', 1, 1],
    ['PAG', 'Pagsanjan Falls', 1, 2],
    ['COR', 'Corregidor', 1, 1],
    ['LBA', 'Los Baños hot springs', 1, 2],
    ['PIN', 'Pinatubo crater lake', 1, 1],
    ['MAS', 'Masungi Georeserve', 1, 1],
    ['ANI', 'Anilao diving', 1, 1],
    ['PUE', 'Puerto Galera', 1, 1],
    ['BOR', 'Boracay', 1, 1],
    ['PAL', 'Palawan\'s El Nido', 1, 1],
    ['MNL', 'Ninoy Aquino Airport', 0.5, 2],
    ['PNT', 'Pinto Art Museum', 0.5, 1],
    ['LPB', 'Las Piñas Bamboo Organ', 0.5, 2],
  ],
  south: [
    ['CRS', 'Rizal Shrine, Calamba', 0.5, 1],
    ['BTP', 'Batangas port', 0.5, 1],
  ],
  islands: [
    ['CTC', 'Caticlan jetty', 0.5, 1],
    ['ELT', 'El Nido town', 0.5, 1],
  ],
  transport: [
    ['$FLT', 'Domestic flight', 0.5, 1],
    ['$LR1', 'LRT-1', 0.5, 2],
    ['$LR2', 'LRT-2', 0.5, 2],
    ['$MRT', 'MRT-3', 0.5, 2],
    ['$JEE', 'Jeepney', 0.5, 2],
    ['$PAS', 'Pasig River ferry', 0.5, 2],
    ['$UBE', 'Airport bus', 0.5, 1],
    ['$PIN', 'Bus to Pampanga', 0.5, 1],
    ['$COR', 'Ferry to Corregidor', 0.5, 1],
    ['$MAS', 'Ride to Masungi', 0.5, 1],
    ['$TAG', 'Bus to Tagaytay', 0.5, 1],
    ['$BAT', 'Bus to Batangas', 0.5, 1],
    ['$LAG', 'Bus to Laguna', 0.5, 1],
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
  ['$FLT', 'MNL'], ['$FLT', 'BOR'], ['$FLT', 'PAL'],
  // retune: transport lines and new links
  ['$LR1', 'intramuros'], ['$LR1', 'rizalParkAndErmita'], ['$LR1', 'binondoAndQuiapo'], ['$LR1', 'SMO'], ['$LR2', 'binondoAndQuiapo'], ['$LR2', 'CUB'], ['$LR2', 'MAR'],
  ['$LR2', 'PNT'], ['$MRT', 'makatiAndBgc'], ['$MRT', 'CUB'], ['$MRT', 'QCM'], ['$MRT', 'SMO'], ['$MRT', 'SEA'], ['$JEE', 'intramuros'],
  ['$JEE', 'rizalParkAndErmita'], ['$JEE', 'binondoAndQuiapo'], ['$PAS', 'intramuros'], ['$PAS', 'binondoAndQuiapo'], ['$PAS', 'makatiAndBgc'], ['$UBE', 'MNL'], ['$UBE', 'SMO'],
  ['$PIN', 'CUB'], ['$PIN', 'PIN'], ['$COR', 'SEA'], ['$COR', 'COR'],
  ['$MAS', 'BGC'], ['$MAS', 'MAS'], ['$MAS', 'PNT'],
  // retune: transport lines and new links
  ['CRS', 'LBA'], ['CRS', 'PAG'], ['BTP', 'ANI'], ['BTP', 'PUE'], ['$TAG', 'PTX'], ['$TAG', 'LPB'], ['$TAG', 'TAG'],
  ['$TAG', 'TAA'], ['$BAT', 'PTX'], ['$BAT', 'BTP'], ['$BAT', 'ANI'], ['$BAT', 'PUE'], ['$LAG', 'CUB'], ['$LAG', 'CRS'],
  ['$LAG', 'LBA'], ['$LAG', 'PAG'],
  // retune: transport lines and new links
  ['CTC', 'BOR'], ['ELT', 'PAL'], ['$FLT', 'CTC'], ['$FLT', 'ELT'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['BOR', 'TAA'], ['BOR', 'TAG'], ['BOR', 'PAG'], ['BOR', 'LBA'], ['BOR', 'COR'], ['BOR', 'PIN'], ['BOR', 'MAS'], ['BOR', 'PNT'],
  ['BOR', 'ANI'], ['BOR', 'PUE'], ['BOR', 'LPB'], ['PAL', 'TAA'], ['PAL', 'TAG'], ['PAL', 'PAG'], ['PAL', 'LBA'], ['PAL', 'COR'],
  ['PAL', 'PIN'], ['PAL', 'MAS'], ['PAL', 'PNT'], ['PAL', 'ANI'], ['PAL', 'PUE'], ['PAL', 'LPB'], ['PIN', 'TAA'], ['PIN', 'TAG'],
  ['PIN', 'PAG'], ['PIN', 'LBA'], ['PIN', 'MAS'], ['PIN', 'PNT'], ['PIN', 'ANI'], ['PIN', 'PUE'], ['PIN', 'LPB'], ['PIN', 'COR'],
  ['ANI', 'PAG'], ['ANI', 'LBA'], ['ANI', 'MAS'], ['ANI', 'PNT'], ['ANI', 'COR'], ['PUE', 'PAG'], ['PUE', 'LBA'], ['PUE', 'MAS'],
  ['PUE', 'PNT'], ['PUE', 'COR'], ['COR', 'TAA'], ['COR', 'TAG'], ['COR', 'PAG'], ['COR', 'LBA'], ['COR', 'MAS'], ['COR', 'PNT'],
  ['MAS', 'TAA'], ['MAS', 'TAG'], ['PNT', 'TAA'], ['PNT', 'TAG'], ['CRS', 'BTP'], ['CTC', 'ELT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
