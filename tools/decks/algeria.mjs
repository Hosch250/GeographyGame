// Algeria destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Algiers Houari Boumediene (ALG) is the hub. Trains run east along the coast and inland to Constantine; the Roman
// cities of Djémila and Timgad lie in the hills; flights reach the M'zab valley at Ghardaïa and the Sahara beyond.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AlgeriaDeck',
  title: 'Algeria',
  tripDays: 8,
  templateFullDays: 1,
  highlights: ['CSB', 'NDA', 'TIP', 'DJM', 'CBR', 'GHD'],
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.72, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  algiers: [
    ['ALG', 'Algiers Airport', 0.5, 3],
    ['CSB', 'The Casbah of Algiers', 0.5, 3],
    ['NDA', 'Notre-Dame d\'Afrique', 0.5, 3],
    ['MSH', 'Maqam Echahid', 0.5, 3],
    ['JKB', 'Ketchaoua Mosque', 0.5, 3],
    ['BRD', 'Bardo Museum', 0.5, 3],
    ['JDE', 'Jardin d\'Essai', 0.5, 3],
    ['GPO', 'Grande Poste', 0.5, 3],
    ['DDM', 'Djamaa El Djazaïr', 0.5, 3],
    ['COR', 'Couscous and chorba', 0.5, 3],
    ['SEA', 'Seafront promenade at dusk', 0.5, 2, 'pm'],
    ['CHB', 'Chaabi music café', 0.5, 2, 'pm'],
  ],
  coast: [
    ['TIP', 'Tipasa', 0.5, 2],
    ['TRC', 'Royal Mausoleum of Mauretania', 0.5, 2],
    ['CHR', 'Cherchell', 0.5, 2],
    ['BJA', 'Béjaïa', 0.5, 2],
    ['TZO', 'Tizi Ouzou and Kabylie villages', 0.5, 2],
  ],
  constantine: [
    ['CBR', 'Constantine\'s bridges', 0.5, 3],
    ['AHB', 'Ahmed Bey Palace', 0.5, 2],
    ['MNM', 'Monument aux Morts', 0.5, 2],
    ['EAQ', 'Emir Abdelkader Mosque', 0.5, 2],
    ['CZF', 'Constantine medina', 0.5, 2],
    ['TMR', 'Tiddis', 0.5, 2],
    ['CZM', 'Chakhchoukha dinner', 0.5, 2, 'pm'],
  ],
  oran: [
    ['ORN', 'Oran', 0.5, 2],
    ['SDC', 'Santa Cruz Fort', 0.5, 2],
    ['TLM', 'Tlemcen', 0.5, 2],
    ['RAI', 'A raï concert', 0.5, 2, 'pm'],
  ],
  sahara: [
    ['GHD', 'Ghardaïa', 0.5, 3],
    ['BGN', 'Beni Isguen', 0.5, 2],
    ['MLK', 'El Atteuf', 0.5, 2],
    ['DTE', 'Dates fresh from the palm', 0.5, 2, 'am'],
    ['TMN', 'Timimoun', 0.5, 2],
  ],
  dayTrips: [
    ['DJM', 'Djémila', 1, 3],
    ['TMG', 'Timgad', 1, 3],
    ['TAS', 'Tassili n\'Ajjer', 1, 3],
    ['ASK', 'Assekrem and the Hoggar', 1, 2],
    ['ERG', 'Grand Erg Occidental', 1, 3],
    ['GDJ', 'Djurdjura National Park', 1, 3],
    ['GBM', 'Ghoufi Canyon', 1, 2],
    ['ELO', 'El Oued', 1, 3],
    ['HRB', 'Hippo Regius at Annaba', 1, 3],
  ],
  transport: [
    ['$SNF', 'SNTF train', 0.5, 2],
    ['$AIR', 'Air Algérie flight', 0.5, 2],
    ['$LOU', 'Louage', 0.5, 2],
    ['$MTR', 'Algiers metro and tram', 0.5, 2],
  ],
};

export const links = [
  // Algiers and the coast
  ['CSB', 'TIP'], ['BRD', 'CHR'], ['ALG', 'TZO'], ['ALG', 'TIP'],
  // Kabylie and Constantine
  ['BJA', 'CBR'], ['TZO', 'CZF'],
  // the west
  ['ORN', 'ALG'], ['TLM', 'TIP'],
  // the Sahara
  ['GHD', 'ALG'], ['TMN', 'ALG'],
  // day trips
  ['DJM', 'CBR'], ['DJM', 'BJA'], ['DJM', 'AHB'], ['TMG', 'CBR'], ['TMG', 'GBM'], ['TMG', 'TMR'], ['TAS', 'GHD'],
  ['TAS', 'ALG'], ['ASK', 'ALG'], ['ASK', 'TAS'], ['ERG', 'TMN'], ['ERG', 'GHD'], ['GDJ', 'TZO'], ['GDJ', 'BJA'],
  ['GDJ', 'ALG'], ['GBM', 'CBR'], ['ELO', 'GHD'], ['ELO', 'CBR'], ['HRB', 'CBR'], ['HRB', 'BJA'], ['HRB', 'MNM'],
  // transport
  ['$SNF', 'ALG'], ['$SNF', 'GPO'], ['$SNF', 'CBR'], ['$SNF', 'ORN'], ['$SNF', 'BJA'], ['$SNF', 'TZO'], ['$AIR', 'ALG'],
  ['$AIR', 'GHD'], ['$AIR', 'TMN'], ['$AIR', 'CBR'], ['$AIR', 'ORN'], ['$LOU', 'GHD'], ['$LOU', 'BGN'], ['$LOU', 'TIP'],
  ['$LOU', 'CBR'], ['$MTR', 'GPO'], ['$MTR', 'MSH'], ['$MTR', 'JDE'], ['$MTR', 'DDM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
