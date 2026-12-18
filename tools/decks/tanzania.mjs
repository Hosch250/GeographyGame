// Tanzania destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Kilimanjaro (JRO), Dar es Salaam (DAR) and Zanzibar (ZNZ) are the hubs; safari jeeps run the northern circuit, bush flights reach the far parks, and ferries cross to Zanzibar.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TanzaniaDeck',
  title: 'Tanzania',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 4.9 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  arushaAndKilimanjaro: [
    ['JRO', 'Kilimanjaro Airport', 0.5, 2],
    ['ARU', 'Arusha market', 0.5, 2],
    ['ANP', 'Arusha National Park canoe', 1, 2],
    ['MER', 'Mount Meru', 1, 2],
    ['MAT', 'Materuni waterfall and coffee', 1, 2],
    ['KIG', 'Kilimanjaro Machame Gate day hike', 1, 2],
    ['CHE', 'Chemka hot springs', 1, 2],
    ['MOS', 'Moshi', 0.5, 2],
    ['TAN', 'Tanzanite mine', 0.5, 1],
  ],
  northernCircuit: [
    ['SER', 'Serengeti game drive', 1, 1],
    ['MIG', 'Wildebeest migration', 1, 1],
    ['CAL', 'Ndutu calving season', 1, 1],
    ['BAL', 'Serengeti balloon', 0.5, 1, 'am'],
    ['GRU', 'Grumeti River crossing', 1, 1],
    ['NGO', 'Ngorongoro Crater', 1, 2],
    ['OLD', 'Olduvai Gorge', 0.5, 1],
    ['TAR', 'Tarangire elephants', 1, 1],
    ['MAN', 'Lake Manyara tree-climbing lions', 1, 2],
    ['NAT', 'Lake Natron flamingos', 1, 1],
    ['ODL', 'Ol Doinyo Lengai', 1, 1],
    ['EYA', 'Lake Eyasi Hadzabe hunters', 1, 1],
    ['KAR', 'Karatu coffee farm', 0.5, 2],
    ['MAA', 'Maasai boma', 0.5, 2],
    ['NIG', 'Night drive', 0.5, 1, 'pm'],
    ['SUN', 'Sundowner', 0.5, 1, 'pm'],
  ],
  southernAndWesternParks: [
    ['NYE', 'Nyerere (Selous) boat safari', 1, 2],
    ['RUA', 'Ruaha', 1, 1],
    ['MIK', 'Mikumi', 1, 2],
    ['UDZ', 'Udzungwa waterfalls', 1, 1],
    ['KAT', 'Katavi', 1, 2],
    ['MAH', 'Mahale chimpanzees', 1, 2],
    ['GOM', 'Gombe Stream', 1, 2],
    ['TGK', 'Lake Tanganyika', 1, 1],
    ['RUB', 'Rubondo Island', 1, 1],
  ],
  darEsSalaamAndTheCoast: [
    ['DAR', 'Dar es Salaam Airport', 0.5, 2],
    ['KIV', 'Kivukoni fish market', 0.5, 1, 'am'],
    ['NAM', 'National Museum', 0.5, 2],
    ['MBU', 'Mbudya Island', 0.5, 1],
    ['BAG', 'Bagamoyo', 1, 2],
    ['SAA', 'Saadani', 1, 2],
    ['KIL', 'Kilwa Kisiwani ruins', 1, 2],
    ['MAF', 'Mafia Island whale sharks', 1, 2],
    ['PAN', 'Pangani', 1, 2],
  ],
  zanzibar: [
    ['ZNZ', 'Zanzibar Airport', 0.5, 1],
    ['STN', 'Stone Town', 0.5, 1],
    ['FOR', 'Forodhani night market', 0.5, 1, 'pm'],
    ['SPI', 'Spice farm', 0.5, 1],
    ['PRI', 'Prison Island tortoises', 0.5, 1],
    ['JOZ', 'Jozani Forest', 0.5, 1, 'am'],
    ['NUN', 'Nungwi Beach', 1, 2],
    ['PAJ', 'Paje kitesurf', 1, 2],
    ['MNE', 'Mnemba snorkel', 1, 2],
    ['ROC', 'The Rock restaurant', 0.5, 1, 'pm'],
    ['DHO', 'Sunset dhow', 0.5, 1, 'pm'],
    ['PEM', 'Pemba Island', 1, 1],
  ],
  lakeVictoria: [
    ['MWZ', 'Mwanza\'s Bismarck Rock', 1, 1],
    ['UKE', 'Ukerewe Island', 1, 1],
  ],
  transport: [
    ['$JEE', 'Safari jeep', 0.5, 2],
    ['$FLT', 'Bush flight', 0.5, 2],
    ['$FER', 'Ferry to Zanzibar', 0.5, 1],
    ['$TAZ', 'TAZARA railway', 0.5, 1],
    ['$DAL', 'Dala-dala', 0.5, 1],
  ],
};

export const links = [
  // Arusha and Kilimanjaro
  ['JRO', 'ARU'], ['ARU', 'TAN'], ['ARU', 'ANP'], ['ANP', 'MER'], ['JRO', 'MOS'], ['MOS', 'MAT'], ['MOS', 'KIG'],
  ['MOS', 'CHE'],
  // the northern circuit
  ['ARU', 'TAR'], ['TAR', 'MAN'], ['MAN', 'KAR'], ['KAR', 'NGO'], ['NGO', 'OLD'], ['OLD', 'SER'], ['SER', 'BAL'],
  ['SER', 'MIG'], ['SER', 'GRU'], ['SER', 'NIG'], ['OLD', 'CAL'], ['KAR', 'EYA'], ['MAN', 'NAT'], ['NAT', 'ODL'],
  ['MAA', 'NGO'], ['SUN', 'SER'],
  // the southern and western parks
  ['NYE', 'MIK'], ['MIK', 'UDZ'], ['MIK', 'RUA'], ['KAT', 'MAH'], ['MAH', 'GOM'], ['GOM', 'TGK'],
  // Dar es Salaam and the coast
  ['DAR', 'KIV'], ['KIV', 'NAM'], ['KIV', 'MBU'], ['DAR', 'BAG'], ['BAG', 'SAA'], ['SAA', 'PAN'], ['DAR', 'NYE'],
  ['DAR', 'KIL'], ['KIL', 'MAF'], ['PAN', 'MOS'],
  // Zanzibar
  ['DAR', 'STN'], ['ZNZ', 'STN'], ['STN', 'FOR'], ['STN', 'PRI'], ['STN', 'SPI'], ['SPI', 'JOZ'], ['JOZ', 'PAJ'],
  ['PAJ', 'ROC'], ['STN', 'NUN'], ['NUN', 'MNE'], ['STN', 'DHO'],
  // Lake Victoria
  ['MWZ', 'UKE'], ['MWZ', 'RUB'], ['GRU', 'MWZ'],
  // transport
  ['$JEE', 'ARU'], ['$JEE', 'SER'], ['$JEE', 'NGO'], ['$JEE', 'TAR'], ['$JEE', 'MAN'], ['$JEE', 'RUA'],
  ['$JEE', 'MIK'], ['$FLT', 'JRO'], ['$FLT', 'DAR'], ['$FLT', 'ZNZ'], ['$FLT', 'SER'], ['$FLT', 'RUA'],
  ['$FLT', 'KAT'], ['$FLT', 'MAH'], ['$FLT', 'MAF'], ['$FLT', 'MWZ'], ['$FLT', 'PEM'], ['$FLT', 'NYE'],
  ['$FER', 'DAR'], ['$FER', 'STN'], ['$FER', 'PEM'], ['$FER', 'MAF'], ['$TAZ', 'DAR'], ['$TAZ', 'NYE'],
  ['$TAZ', 'MIK'], ['$DAL', 'DAR'], ['$DAL', 'KIV'], ['$DAL', 'ARU'], ['$DAL', 'MOS'], ['$DAL', 'STN'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['SER', 'TAR'], ['GRU', 'SER'], ['NGO', 'TAR'], ['CAL', 'MAN'], ['SER', 'SUN'], ['MIG', 'NGO'], ['BAL', 'GRU'], ['OLD', 'TAR'],
  ['MAN', 'NAT'], ['EYA', 'ODL'], ['KAR', 'MAA'], ['MIG', 'NIG'], ['CAL', 'SER'], ['BAL', 'NGO'], ['GRU', 'OLD'], ['MAN', 'TAR'],
  ['NAT', 'ODL'], ['EYA', 'KAR'], ['MAA', 'NIG'], ['DAR', 'STN'], ['MIG', 'SUN'], ['CAL', 'GRU'], ['BAL', 'SER'], ['NGO', 'OLD'],
  ['MAN', 'ODL'], ['NAT', 'TAR'], ['EYA', 'MAA'], ['KAR', 'NIG'], ['PEM', 'STN'], ['CAL', 'SUN'], ['MIG', 'SER'], ['BAL', 'OLD'],
  ['GRU', 'NGO'], ['MAN', 'NIG'], ['NAT', 'SUN'], ['ODL', 'TAR'], ['DAR', 'NYE'], ['STN', 'ZNZ'], ['CAL', 'EYA'], ['BAL', 'KAR'],
  ['GRU', 'MAA'], ['FOR', 'PEM'], ['$FLT', 'DAR'], ['ARU', 'TAR'], ['MIG', 'OLD'], ['NGO', 'SER'], ['MAN', 'SUN'], ['NAT', 'NIG'],
  ['KAR', 'ODL'], ['SPI', 'ZNZ'], ['PRI', 'STN'], ['JOZ', 'NUN'], ['PAJ', 'ROC'], ['MNE', 'PEM'], ['CAL', 'MAA'], ['BAL', 'EYA'],
  ['DAR', 'MAF'], ['DHO', 'ZNZ'], ['ARU', 'MOS'], ['MIG', 'TAR'], ['GRU', 'MAN'], ['NGO', 'ODL'], ['OLD', 'SER'], ['EYA', 'NAT'],
  ['KAR', 'SUN'], ['NYE', 'RUA'], ['FOR', 'STN'], ['PRI', 'SPI'], ['JOZ', 'PAJ'], ['NUN', 'ROC'], ['DHO', 'MNE'], ['$FLT', 'PEM'],
  ['CAL', 'NIG'], ['BAL', 'MAA'], ['MIK', 'NYE'], ['DAR', 'KIV'], ['JRO', 'MOS'], ['MIG', 'NAT'], ['GRU', 'TAR'], ['NGO', 'NIG'],
  ['OLD', 'SUN'], ['MAN', 'SER'], ['MAA', 'ODL'], ['RUA', 'RUB'], ['KAT', 'MIK'], ['DAR', 'PAN'], ['FOR', 'ZNZ'], ['SPI', 'STN'],
  ['PRI', 'ROC'], ['JOZ', 'MNE'], ['NUN', 'PAJ'], ['DHO', 'PEM'], ['$FLT', 'MAH'], ['ARU', 'JRO'], ['CAL', 'KAR'], ['EYA', 'SER'],
  ['KIV', 'MAF'], ['ARU', 'MER'], ['ANP', 'MAT'], ['KIG', 'MOS'], ['CHE', 'TAN'], ['MIG', 'ODL'], ['BAL', 'TAR'], ['GRU', 'NAT'],
  ['NGO', 'SUN'], ['MAN', 'OLD'], ['EYA', 'NIG'], ['NYE', 'UDZ'], ['RUA', 'TGK'], ['MIK', 'RUB'], ['KAT', 'MAH'], ['DAR', 'NAM'],
  ['MBU', 'SAA'], ['BAG', 'KIL'], ['MAF', 'PAN'], ['FOR', 'SPI'], ['PRI', 'ZNZ'], ['JOZ', 'STN'], ['NUN', 'PEM'], ['MNE', 'PAJ'],
  ['DHO', 'ROC'], ['GRU', 'KAR'], ['MAA', 'SER'], ['GOM', 'NYE'], ['$FLT', 'JRO'], ['ARU', 'MAT'], ['ANP', 'MER'], ['KIG', 'TAN'],
  ['CHE', 'MOS'], ['CAL', 'MIG'], ['BAL', 'MAN'], ['NAT', 'NGO'], ['ODL', 'OLD'], ['EYA', 'TAR'], ['MAA', 'SUN'], ['RUA', 'UDZ'],
  ['MIK', 'TGK'], ['KAT', 'RUB'], ['GOM', 'MAH'], ['DAR', 'MBU'], ['KIV', 'NAM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
