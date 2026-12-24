// Budapest destination deck (Grand Tour plan). City deck under Hungary. Not balanced yet.
// Day trips leave from Nyugati or Keleti station, from Batthyány tér on the HÉV, or from the airport.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BudapestDeck',
  title: 'Budapest',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 1.02, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  castleHill: [
    ['CAS', 'Buda Castle', 0.5, 2],
    ['NGH', 'Hungarian National Gallery', 0.5, 2],
    ['FIS', 'Fisherman\'s Bastion', 0.5, 2, 'am'],
    ['MAT', 'Matthias Church', 0.5, 2],
    ['LAB', 'Labyrinth under the castle', 0.5, 2],
    ['HRC', 'Hospital in the Rock', 0.5, 2],
    ['SAN', 'Sándor Palace guard change', 0.5, 2],
    ['RUS', 'Ruszwurm cake', 0.5, 2],
    ['VKB', 'Castle Garden Bazaar', 0.5, 2],
    ['DEL', 'Déli station', 0.5, 2],
  ],
  gellertHillAndTheBudaBank: [
    ['CIT', 'Citadella and Liberty Statue', 0.5, 1, 'pm'],
    ['GEL', 'Gellért Baths', 0.5, 2],
    ['RUD', 'Rudas Baths rooftop pool', 0.5, 2],
    ['CAV', 'Gellért Hill Cave Church', 0.5, 1],
    ['KIR', 'Király Baths', 0.5, 2],
    ['LBR', 'Liberty Bridge', 0.5, 1],
  ],
  parliamentAndLipotvaros: [
    ['PAR', 'Parliament tour', 0.5, 2],
    ['SHO', 'Shoes on the Danube Bank', 0.5, 2],
    ['BAS', 'St Stephen\'s Basilica', 0.5, 2],
    ['BDM', 'Basilica dome', 0.5, 2],
    ['LIB', 'Liberty Square', 0.5, 2],
    ['GRE', 'Gresham Palace', 0.5, 2],
    ['NYU', 'Nyugati station', 0.5, 2],
    ['POS', 'Postal Savings Bank', 0.5, 2],
  ],
  belvaros: [
    ['GMH', 'Great Market Hall', 0.5, 1, 'am'],
    ['VAC', 'Váci utca', 0.5, 1],
    ['VOR', 'Vörösmarty Square and Gerbeaud', 0.5, 2],
    ['INN', 'Inner City Parish Church', 0.5, 2],
    ['NMU', 'Hungarian National Museum', 0.5, 2],
    ['SZL', 'Szabó Ervin Library', 0.5, 1],
    ['PRU', 'Párisi udvar', 0.5, 1],
  ],
  jewishQuarter: [
    ['DOH', 'Dohány Street Synagogue', 0.5, 2],
    ['RUI', 'Szimpla Kert ruin bar', 0.5, 1, 'pm'],
    ['GOZ', 'Gozsdu Courtyard', 0.5, 1, 'pm'],
    ['KAZ', 'Kazinczy Street street food', 0.5, 1],
    ['STR', 'Street art walk', 0.5, 1],
    ['RUM', 'Rumbach Synagogue', 0.5, 1],
    ['KRV', 'Karaván street food', 0.5, 2],
  ],
  andrassyAndTheVarosliget: [
    ['AND', 'Andrássy Avenue', 0.5, 2],
    ['OPE', 'Hungarian State Opera', 0.5, 2, 'pm'],
    ['TER', 'House of Terror', 0.5, 2],
    ['HER', 'Heroes\' Square', 0.5, 2],
    ['SZE', 'Széchenyi Baths', 0.5, 2],
    ['SPA', 'Széchenyi night sparty', 0.5, 2, 'pm'],
    ['VAJ', 'Vajdahunyad Castle', 0.5, 2],
    ['FIN', 'Museum of Fine Arts', 0.5, 2],
    ['ZOO', 'Budapest Zoo', 0.5, 2],
    ['ICE', 'City Park ice rink', 0.5, 2],
    ['HOM', 'House of Music', 0.5, 2],
    ['LIS', 'Liszt Academy', 0.5, 2],
    ['MUC', 'Műcsarnok Kunsthalle', 0.5, 2],
  ],
  danube: [
    ['CRU', 'Danube night cruise', 0.5, 1, 'pm'],
    ['MAR', 'Margaret Island', 0.5, 2],
    ['PAL', 'Palatinus Baths', 0.5, 1],
    ['CHB', 'Chain Bridge', 0.5, 2],
    ['AQU', 'Óbuda and Aquincum ruins', 0.5, 2],
    ['BLN', 'Bálna', 0.5, 2],
    ['KOP', 'Kopaszi Dam', 0.5, 1],
  ],
  foodAndDrink: [
    ['GOU', 'Goulash and lángos', 0.5, 1],
    ['TOK', 'Tokaji wine tasting', 0.5, 1, 'pm'],
    ['PAP', 'Paprika and Unicum', 0.5, 1],
    ['NYG', 'New York Café', 0.5, 1],
  ],
  budaHills: [
    ['CHR', 'Children\'s Railway', 0.5, 1],
    ['ELI', 'Elizabeth Lookout', 0.5, 1],
    ['MEM', 'Memento Park', 0.5, 2],
    ['NOR', 'Normafa', 0.5, 1],
    ['PVC', 'Pál-völgyi Cave', 0.5, 1],
  ],
  dayTrips: [
    ['SZT', 'Szentendre', 0.5, 2],
    ['VIS', 'Visegrád', 1, 2],
    ['ESZ', 'Esztergom Basilica', 1, 2],
    ['GOD', 'Gödöllő Palace', 1, 2],
    ['BAL', 'Lake Balaton', 1, 2],
    ['EGE', 'Eger', 1, 2],
    ['HEV', 'Lake Hévíz thermal lake', 1, 2],
    ['BUD', 'Budapest Airport', 0.5, 1],
    ['PEC', 'Pécs', 1, 2],
    ['TKJ', 'Tokaj wine region', 1, 2],
  ],
  jozsefvaros: [
    ['KER', 'Kerepesi Cemetery', 0.5, 1],
    ['KEL', 'Keleti station', 0.5, 2],
  ],
  balaton: [
    ['TIH', 'Tihany abbey', 0.5, 1],
    ['KFP', 'Festetics Palace, Keszthely', 0.5, 1],
  ],
  eger: [
    ['ECA', 'Eger Castle', 0.5, 1],
  ],
  pecs: [
    ['ZSQ', 'Zsolnay Quarter, Pécs', 0.5, 1],
  ],
  tokaj: [
    ['TKC', 'Tokaj town cellars', 0.5, 1],
  ],
  danubeBend: [
    ['SZM', 'Szentendre Marzipan Museum', 0.5, 1],
  ],
  transport: [
    ['$FUN', 'Castle Hill funicular', 0.5, 1],
    
    
    ['$HEV', 'HÉV to Szentendre', 0.5, 2],
    ['$COG', 'Cogwheel railway', 0.5, 2],
    
    ['$PEC', 'Train to Pécs', 0.5, 1],
    ['$TKJ', 'Train to Tokaj', 0.5, 1],
    ['$M1', 'Metro M1', 0.5, 1],
    ['$M2', 'Metro M2', 0.5, 1],
    ['$M3', 'Metro M3', 0.5, 1],
    ['$M4', 'Metro M4', 0.5, 1],
    ['$T2', 'Tram 2', 0.5, 1],
    ['$T46', 'Trams 4 and 6', 0.5, 1],
    ['$T19', 'Tram 19', 0.5, 1],
    ['$BOA', 'Danube boat', 0.5, 2],
    ['$100', 'Airport bus 100E', 0.5, 1],
    ['$TKE', 'Train from Keleti', 0.5, 1],
    ['$TDE', 'Train from Déli', 0.5, 1],
    ['$TNY', 'Train from Nyugati', 0.5, 1],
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
  ['$FUN', 'CHB'], ['$FUN', 'CAS'], 
  // retune: transport lines and new links
  ['$HEV', 'castleHill'], ['$HEV', 'AQU'], ['$HEV', 'SZT'],
  ['$COG', 'castleHill'], ['$COG', 'budaHills'], 
  // retune: transport lines and new links
  ['$PEC', 'KEL'], ['$PEC', 'PEC'], ['$TKJ', 'KEL'], ['$TKJ', 'TKJ'],
  // retune: transport lines and new links
  ['$M1', 'VOR'], ['$M1', 'AND'], ['$M1', 'OPE'], ['$M1', 'HER'], ['$M1', 'SZE'], ['$M2', 'DEL'], ['$M2', 'PAR'],
  ['$M2', 'VOR'], ['$M2', 'DOH'], ['$M2', 'KEL'], ['$M3', 'NYU'], ['$M3', 'BAS'], ['$M3', 'VOR'], ['$M3', 'NMU'],
  ['$M4', 'GEL'], ['$M4', 'GMH'], ['$M4', 'NMU'], ['$M4', 'KEL'], ['$T2', 'PAR'], ['$T2', 'SHO'], ['$T2', 'CHB'],
  ['$T2', 'GMH'], ['$T46', 'MAR'], ['$T46', 'NYU'], ['$T46', 'KRV'], ['$T46', 'GOZ'], ['$T46', 'KER'], ['$T19', 'GEL'],
  ['$T19', 'RUD'], ['$T19', 'CHB'], ['$T19', 'KIR'], ['$BOA', 'AQU'], ['$BOA', 'MAR'], ['$BOA', 'PAR'], ['$BOA', 'VOR'],
  ['$BOA', 'GEL'], ['$BOA', 'BLN'], ['$100', 'BUD'], ['$100', 'VOR'], ['$TKE', 'KEL'], ['$TKE', 'GOD'], ['$TKE', 'EGE'],
  ['$TDE', 'DEL'], ['$TDE', 'BAL'], ['$TDE', 'HEV'], ['$TNY', 'NYU'], ['$TNY', 'VIS'], ['$TNY', 'ESZ'],
  // retune: transport lines and new links
  ['TIH', 'BAL'], ['KFP', 'BAL'], ['KFP', 'HEV'], ['$TDE', 'TIH'], ['$TDE', 'KFP'], ['ECA', 'EGE'], ['$TKE', 'ECA'],
  ['ZSQ', 'PEC'], ['$PEC', 'ZSQ'], ['TKC', 'TKJ'], ['$TKJ', 'TKC'], ['SZM', 'SZT'], ['SZM', 'VIS'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['SZT', 'GOD'], ['SZT', 'BAL'], ['SZT', 'EGE'], ['SZT', 'HEV'], ['SZT', 'PEC'], ['SZT', 'TKJ'], ['BUD', 'VIS'], ['BUD', 'ESZ'],
  ['BUD', 'GOD'], ['BUD', 'BAL'], ['BUD', 'EGE'], ['BUD', 'HEV'], ['BUD', 'PEC'], ['BUD', 'TKJ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
