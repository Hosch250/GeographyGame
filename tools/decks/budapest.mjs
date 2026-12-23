// Budapest destination deck (Grand Tour plan). City deck under Hungary. Not balanced yet.
// Day trips leave from Nyugati or Keleti station, from Batthyány tér on the HÉV, or from the airport.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BudapestDeck',
  title: 'Budapest',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.39, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  castleHill: [
    ['CAS', 'Buda Castle', 0.5, 3],
    ['NGH', 'Hungarian National Gallery', 0.5, 3],
    ['FIS', 'Fisherman\'s Bastion', 0.5, 3, 'am'],
    ['MAT', 'Matthias Church', 0.5, 4],
    ['LAB', 'Labyrinth under the castle', 0.5, 3],
    ['HRC', 'Hospital in the Rock', 0.5, 3],
    ['SAN', 'Sándor Palace guard change', 0.5, 3],
    ['RUS', 'Ruszwurm cake', 0.5, 3],
  ],
  gellertHillAndTheBudaBank: [
    ['CIT', 'Citadella and Liberty Statue', 0.5, 2, 'pm'],
    ['GEL', 'Gellért Baths', 0.5, 2],
    ['RUD', 'Rudas Baths rooftop pool', 0.5, 3],
    ['CAV', 'Gellért Hill Cave Church', 0.5, 3],
    ['KIR', 'Király Baths', 0.5, 3],
  ],
  parliamentAndLipotvaros: [
    ['PAR', 'Parliament tour', 0.5, 3],
    ['SHO', 'Shoes on the Danube Bank', 0.5, 3],
    ['BAS', 'St Stephen\'s Basilica', 0.5, 3],
    ['BDM', 'Basilica dome', 0.5, 3],
    ['LIB', 'Liberty Square', 0.5, 3],
    ['GRE', 'Gresham Palace', 0.5, 3],
  ],
  belvaros: [
    ['GMH', 'Great Market Hall', 0.5, 2, 'am'],
    ['VAC', 'Váci utca', 0.5, 2],
    ['VOR', 'Vörösmarty Square and Gerbeaud', 0.5, 3],
    ['INN', 'Inner City Parish Church', 0.5, 2],
  ],
  jewishQuarter: [
    ['DOH', 'Dohány Street Synagogue', 0.5, 2],
    ['RUI', 'Szimpla Kert ruin bar', 0.5, 2, 'pm'],
    ['GOZ', 'Gozsdu Courtyard', 0.5, 2, 'pm'],
    ['KAZ', 'Kazinczy Street street food', 0.5, 2],
    ['STR', 'Street art walk', 0.5, 2],
  ],
  andrassyAndTheVarosliget: [
    ['AND', 'Andrássy Avenue', 0.5, 3],
    ['OPE', 'Hungarian State Opera', 0.5, 3, 'pm'],
    ['TER', 'House of Terror', 0.5, 3],
    ['HER', 'Heroes\' Square', 0.5, 3],
    ['SZE', 'Széchenyi Baths', 0.5, 3],
    ['SPA', 'Széchenyi night sparty', 0.5, 3, 'pm'],
    ['VAJ', 'Vajdahunyad Castle', 0.5, 3],
    ['FIN', 'Museum of Fine Arts', 0.5, 3],
    ['ZOO', 'Budapest Zoo', 0.5, 3],
    ['ICE', 'City Park ice rink', 0.5, 3],
    ['HOM', 'House of Music', 0.5, 3],
  ],
  danube: [
    ['CRU', 'Danube night cruise', 0.5, 2, 'pm'],
    ['MAR', 'Margaret Island', 0.5, 3],
    ['PAL', 'Palatinus Baths', 0.5, 2],
    ['CHB', 'Chain Bridge', 0.5, 3],
    ['AQU', 'Óbuda and Aquincum ruins', 0.5, 3],
  ],
  foodAndDrink: [
    ['GOU', 'Goulash and lángos', 0.5, 2],
    ['TOK', 'Tokaji wine tasting', 0.5, 2, 'pm'],
    ['PAP', 'Paprika and Unicum', 0.5, 2],
    ['NYG', 'New York Café', 0.5, 2],
  ],
  budaHills: [
    ['CHR', 'Children\'s Railway', 0.5, 2],
    ['ELI', 'Elizabeth Lookout', 0.5, 2],
    ['MEM', 'Memento Park', 0.5, 2],
  ],
  dayTrips: [
    ['SZT', 'Szentendre', 0.5, 3],
    ['VIS', 'Visegrád', 1, 3],
    ['ESZ', 'Esztergom Basilica', 1, 3],
    ['GOD', 'Gödöllő Palace', 1, 3],
    ['BAL', 'Lake Balaton', 1, 3],
    ['EGE', 'Eger', 1, 3],
    ['HEV', 'Lake Hévíz thermal lake', 1, 3],
    ['BUD', 'Budapest Airport', 0.5, 3],
  ],
  transport: [
    ['$MET', 'Metro Line 1', 0.5, 3],
    ['$TRM', 'Tram 2', 0.5, 3],
    ['$FUN', 'Castle Hill funicular', 0.5, 2],
    ['$BOA', 'BKK river boat', 0.5, 3],
    ['$HEV', 'HÉV suburban train', 0.5, 2],
  ],
};

export const links = [
  // Buda
  ['CAS', 'NGH'], ['CAS', 'SAN'], ['SAN', 'MAT'], ['MAT', 'FIS'], ['FIS', 'RUS'], ['CAS', 'LAB'], ['LAB', 'HRC'],
  ['CAS', 'CIT'], ['CIT', 'GEL'], ['CIT', 'CAV'], ['GEL', 'CAV'], ['RUD', 'CIT'], ['KIR', 'FIS'],
  // Pest
  ['PAR', 'SHO'], ['PAR', 'LIB'], ['LIB', 'BAS'], ['BAS', 'BDM'], ['BAS', 'GRE'], ['GRE', 'VOR'], ['VOR', 'VAC'],
  ['VAC', 'GMH'], ['GMH', 'INN'], ['DOH', 'GOZ'], ['GOZ', 'BAS'], ['DOH', 'RUI'], ['RUI', 'KAZ'], ['KAZ', 'STR'],
  ['AND', 'BAS'], ['AND', 'OPE'], ['OPE', 'TER'], ['TER', 'HER'], ['HER', 'SZE'], ['SZE', 'SPA'], ['SZE', 'VAJ'],
  ['HER', 'FIN'], ['ZOO', 'SZE'], ['ICE', 'VAJ'], ['HOM', 'VAJ'],
  // the Danube and the hills
  ['CRU', 'PAR'], ['CHB', 'GRE'], ['CHB', 'CAS'], ['MAR', 'PAL'], ['MAR', 'PAR'], ['AQU', 'MAR'], ['CHR', 'ELI'],
  ['ELI', 'MEM'], ['MEM', 'RUD'],
  // food and drink
  ['GOU', 'GMH'], ['TOK', 'VOR'], ['PAP', 'GMH'], ['NYG', 'OPE'],
  // day trips
  ['SZT', 'AQU'], ['VIS', 'SZT'], ['ESZ', 'VIS'], ['GOD', 'HER'], ['BAL', 'HEV'], ['EGE', 'GOD'], ['BUD', 'VOR'],
  ['BUD', 'dayTrips'],
  // transport
  ['$MET', 'VOR'], ['$MET', 'AND'], ['$MET', 'OPE'], ['$MET', 'HER'], ['$MET', 'SZE'], ['$TRM', 'PAR'],
  ['$TRM', 'CHB'], ['$TRM', 'GMH'], ['$TRM', 'SHO'], ['$FUN', 'CHB'], ['$FUN', 'CAS'], ['$BOA', 'MAR'],
  ['$BOA', 'PAR'], ['$BOA', 'GMH'], ['$BOA', 'AQU'], ['$BOA', 'RUD'], ['$HEV', 'SZT'], ['$HEV', 'AQU'],
  ['$HEV', 'GOD'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
