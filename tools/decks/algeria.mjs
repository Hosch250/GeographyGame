// Algeria destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Algiers Houari Boumediene (ALG) is the hub. Trains run east along the coast and inland to Constantine; the Roman
// cities of Djémila and Timgad lie in the hills; flights reach the M'zab valley at Ghardaïa and the Sahara beyond.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AlgeriaDeck',
  title: 'Algeria',
  tripDays: 8,
  templateFullDays: 2,
  highlights: ['CSB', 'NDA', 'TIP', 'DJM', 'CBR', 'GHD'],
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.79, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  algiers: [
    ['ALG', 'Algiers Airport', 0.5, 2],
    ['CSB', 'The Casbah of Algiers', 0.5, 2],
    ['NDA', 'Notre-Dame d\'Afrique', 0.5, 2],
    ['MSH', 'Maqam Echahid', 0.5, 2],
    ['JKB', 'Ketchaoua Mosque', 0.5, 2],
    ['BRD', 'Bardo Museum', 0.5, 2],
    ['JDE', 'Jardin d\'Essai', 0.5, 2],
    ['GPO', 'Grande Poste', 0.5, 2],
    ['DDM', 'Djamaa El Djazaïr', 0.5, 2],
    ['COR', 'Couscous and chorba', 0.5, 2],
    ['SEA', 'Seafront promenade at dusk', 0.5, 1, 'pm'],
    ['CHB', 'Chaabi music café', 0.5, 1, 'pm'],
    ['VAB', 'Villa Abdeltif', 0.5, 2],
    ['PDR', 'Palais des Raïs', 0.5, 2],
    ['MSQ', 'Martyrs\' Square', 0.5, 2],
    ['SAB', 'Sidi Abderrahmane mausoleum', 0.5, 2],
    ['MBA', 'National Museum of Fine Arts', 0.5, 2],
    ['DMC', 'Didouche Mourad cafés', 0.5, 2],
    ['BEO', 'Bab El Oued market', 0.5, 1, 'am'],
    ['MOU', 'Musée du Moudjahid', 0.5, 2],
    ['TEL', 'Telemly stairways', 0.5, 2],
    ['SFJ', 'Sidi Fredj marina', 0.5, 2],
  ],
  coast: [
    ['TIP', 'Tipasa', 0.5, 2],
    ['TRC', 'Royal Mausoleum of Mauretania', 0.5, 1],
    ['CHR', 'Cherchell', 0.5, 2],
    ['BJA', 'Béjaïa', 0.5, 2],
    ['TZO', 'Tizi Ouzou and Kabylie villages', 0.5, 2],
    ['CCL', 'Cap Carbon lighthouse', 0.5, 1],
    ['YGP', 'Yemma Gouraya park', 0.5, 1],
    ['AOK', 'Aokas beach and caves', 0.5, 1],
    ['KHE', 'Kherrata gorge', 0.5, 1],
    ['TIG', 'Tigzirt Roman ruins', 0.5, 1],
    ['AZE', 'Azeffoun', 0.5, 1],
    ['TCY', 'Tichy beach', 0.5, 1],
  ],
  constantine: [
    ['CBR', 'Constantine\'s bridges', 0.5, 2],
    ['AHB', 'Ahmed Bey Palace', 0.5, 2],
    ['MNM', 'Monument aux Morts', 0.5, 2],
    ['EAQ', 'Emir Abdelkader Mosque', 0.5, 2],
    ['CZF', 'Constantine medina', 0.5, 2],
    ['TMR', 'Tiddis', 0.5, 2],
    ['CZM', 'Chakhchoukha dinner', 0.5, 1, 'pm'],
    ['CIM', 'Cirta Museum', 0.5, 2],
    ['MIL', 'Mila old town', 0.5, 1],
    ['SAS', 'Souk El Asser', 0.5, 1],
    ['HMK', 'Hammam Meskoutine', 0.5, 2],
    ['OUA', 'Djebel El Ouahch forest', 0.5, 1],
  ],
  oran: [
    ['ORN', 'Oran', 0.5, 1],
    ['SDC', 'Santa Cruz Fort', 0.5, 1],
    ['TLM', 'Tlemcen', 0.5, 1],
    ['RAI', 'A raï concert', 0.5, 1, 'pm'],
    ['SEH', 'Sidi El Houari quarter', 0.5, 1],
    ['FDM', 'Front de Mer, Oran', 0.5, 1],
    ['PNO', 'Place du 1er Novembre', 0.5, 1],
    ['AND', 'Les Andalouses beach', 0.5, 1],
    ['GMT', 'Great Mosque of Tlemcen', 0.5, 1],
    ['MAN', 'Mansourah ruins', 0.5, 1],
    ['LST', 'Lalla Setti plateau', 0.5, 1],
  ],
  sahara: [
    ['GHD', 'Ghardaïa', 0.5, 2],
    ['BGN', 'Beni Isguen', 0.5, 1],
    ['MLK', 'El Atteuf', 0.5, 1],
    ['DTE', 'Dates fresh from the palm', 0.5, 1, 'am'],
    ['TMN', 'Timimoun', 0.5, 1],
    ['KSM', 'Ksar of Melika', 0.5, 1],
    ['TAG', 'Taghit dunes', 1, 1],
    ['GMS', 'Ghardaïa market square', 0.5, 1],
    ['TKS', 'Ksar of Taghit', 0.5, 1],
    ['FOG', 'Timimoun\'s foggaras', 0.5, 1],
    ['BAB', 'Beni Abbès', 0.5, 1],
  ],
  dayTrips: [
    ['DJM', 'Djémila', 1, 2],
    ['TMG', 'Timgad', 1, 1],
    ['TAS', 'Tassili n\'Ajjer', 1, 2],
    ['ASK', 'Assekrem and the Hoggar', 1, 2],
    ['ERG', 'Grand Erg Occidental', 1, 2],
    ['GDJ', 'Djurdjura National Park', 1, 2],
    ['GBM', 'Ghoufi Canyon', 1, 1],
    ['ELO', 'El Oued', 1, 2],
    ['HRB', 'Hippo Regius at Annaba', 1, 1],
    ['BSA', 'Bou Saâda oasis', 1, 1],
    ['KBH', 'Kalâa of Beni Hammad', 1, 1],
    ['MED', 'Medracen mausoleum', 1, 1],
    ['EKP', 'El Kala National Park', 1, 1],
    ['CHE', 'Chréa cedar forest', 1, 2],
    ['TDR', 'Tadrart Rouge', 1, 1],
    ['ASF', 'Aïn Sefra dunes', 1, 1],
    ['BAU', 'Basilica of St Augustine, Annaba', 0.5, 1],
    ['DJA', 'Djanet', 0.5, 2],
    ['TAM', 'Tamanrasset market', 0.5, 2],
    ['BIS', 'Biskra palm groves', 0.5, 1],
    ['SER', 'Seraïdi above Annaba', 0.5, 1],
  ],
  transport: [
    ['$LOU', 'Louage', 0.5, 1],
    ['$MTR', 'Algiers metro and tram', 0.5, 1],
    ['$SAO', 'SNTF Algiers–Oran', 0.5, 2],
    ['$SEL', 'SNTF east line', 0.5, 2],
    ['$FDS', 'Flight to the deep south', 0.5, 1],
    ['$TCD', 'Taxi collectif to Djémila', 0.5, 2],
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
  ['$LOU', 'GHD'], ['$LOU', 'BGN'], ['$LOU', 'TIP'],
  ['$LOU', 'CBR'], ['$MTR', 'GPO'], ['$MTR', 'MSH'], ['$MTR', 'JDE'], ['$MTR', 'DDM'],
  // retune: transport lines and new links
  ['$SAO', 'algiers'], ['$SAO', 'oran'], ['$SEL', 'algiers'], ['$SEL', 'coast'], ['$SEL', 'constantine'], ['$FDS', 'ALG'], ['$FDS', 'GHD'],
  ['$FDS', 'ASK'], ['$TCD', 'constantine'], ['$TCD', 'DJM'], ['$TCD', 'TMG'], ['$TCD', 'MED'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['TAS', 'TMG'], ['TAS', 'GBM'], ['TAS', 'MED'], ['TAS', 'KBH'], ['ASK', 'TMG'], ['ASK', 'GBM'], ['ASK', 'MED'], ['ASK', 'KBH'],
  ['ERG', 'TMG'], ['ERG', 'GBM'], ['ERG', 'MED'], ['ERG', 'KBH'], ['ELO', 'TMG'], ['ELO', 'GBM'], ['ELO', 'MED'], ['ELO', 'KBH'],
  ['TDR', 'TMG'], ['TDR', 'GBM'], ['TDR', 'MED'], ['TDR', 'KBH'], ['ASF', 'TMG'], ['ASF', 'GBM'], ['ASF', 'MED'], ['ASF', 'KBH'],
  ['BSA', 'TMG'], ['BSA', 'GBM'], ['BSA', 'MED'], ['BSA', 'KBH'], ['TAS', 'HRB'], ['TAS', 'EKP'], ['TAS', 'BAU'], ['ASK', 'HRB'],
  ['ASK', 'EKP'], ['ASK', 'BAU'], ['ERG', 'HRB'], ['ERG', 'EKP'], ['ERG', 'BAU'], ['ELO', 'HRB'], ['ELO', 'EKP'], ['ELO', 'BAU'],
  ['TDR', 'HRB'], ['TDR', 'EKP'], ['TDR', 'BAU'], ['ASF', 'HRB'], ['ASF', 'EKP'], ['ASF', 'BAU'], ['BSA', 'HRB'], ['BSA', 'EKP'],
  ['BSA', 'BAU'], ['TMG', 'HRB'], ['TMG', 'EKP'], ['TMG', 'BAU'], ['GBM', 'HRB'], ['GBM', 'EKP'], ['GBM', 'BAU'], ['MED', 'HRB'],
  ['MED', 'EKP'], ['MED', 'BAU'], ['KBH', 'HRB'], ['KBH', 'EKP'], ['KBH', 'BAU'], ['DJA', 'TMG'], ['DJA', 'GBM'], ['DJA', 'MED'],
  ['DJA', 'KBH'], ['DJA', 'HRB'], ['DJA', 'EKP'], ['DJA', 'BAU'], ['TAM', 'TMG'], ['TAM', 'GBM'], ['TAM', 'MED'], ['TAM', 'KBH'],
  ['TAM', 'HRB'], ['TAM', 'EKP'], ['TAM', 'BAU'], ['TAS', 'BIS'], ['ASK', 'BIS'], ['ERG', 'BIS'], ['ELO', 'BIS'], ['TDR', 'BIS'],
  ['ASF', 'BIS'], ['BSA', 'BIS'], ['BIS', 'HRB'], ['BIS', 'EKP'], ['BIS', 'BAU'], ['TAS', 'SER'], ['ASK', 'SER'], ['ERG', 'SER'],
  ['ELO', 'SER'], ['TDR', 'SER'], ['ASF', 'SER'], ['BSA', 'SER'], ['TMG', 'SER'], ['GBM', 'SER'], ['MED', 'SER'], ['KBH', 'SER'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
