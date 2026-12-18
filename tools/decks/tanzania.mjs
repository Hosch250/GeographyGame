// Tanzania destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Kilimanjaro (JRO), Dar es Salaam (DAR) and Zanzibar (ZNZ) are the hubs; safari jeeps run the northern circuit, bush flights reach the far parks, and ferries cross to Zanzibar.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TanzaniaDeck',
  title: 'Tanzania',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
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
    ['TAN', 'Tanzanite mine', 0.5, 2],
  ],
  northernCircuit: [
    ['SER', 'Serengeti game drive', 1, 2],
    ['MIG', 'Wildebeest migration', 1, 2],
    ['CAL', 'Ndutu calving season', 1, 2],
    ['BAL', 'Serengeti balloon', 0.5, 2, 'am'],
    ['GRU', 'Grumeti River crossing', 1, 2],
    ['NGO', 'Ngorongoro Crater', 1, 2],
    ['OLD', 'Olduvai Gorge', 0.5, 2],
    ['TAR', 'Tarangire elephants', 1, 2],
    ['MAN', 'Lake Manyara tree-climbing lions', 1, 2],
    ['NAT', 'Lake Natron flamingos', 1, 2],
    ['ODL', 'Ol Doinyo Lengai', 1, 2],
    ['EYA', 'Lake Eyasi Hadzabe hunters', 1, 2],
    ['KAR', 'Karatu coffee farm', 0.5, 2],
    ['MAA', 'Maasai boma', 0.5, 2],
    ['NIG', 'Night drive', 0.5, 2, 'pm'],
    ['SUN', 'Sundowner', 0.5, 2, 'pm'],
  ],
  southernAndWesternParks: [
    ['NYE', 'Nyerere (Selous) boat safari', 1, 2],
    ['RUA', 'Ruaha', 1, 2],
    ['MIK', 'Mikumi', 1, 2],
    ['UDZ', 'Udzungwa waterfalls', 1, 2],
    ['KAT', 'Katavi', 1, 2],
    ['MAH', 'Mahale chimpanzees', 1, 2],
    ['GOM', 'Gombe Stream', 1, 2],
    ['TGK', 'Lake Tanganyika', 1, 2],
    ['RUB', 'Rubondo Island', 1, 2],
  ],
  darEsSalaamAndTheCoast: [
    ['DAR', 'Dar es Salaam Airport', 0.5, 2],
    ['KIV', 'Kivukoni fish market', 0.5, 2, 'am'],
    ['NAM', 'National Museum', 0.5, 2],
    ['MBU', 'Mbudya Island', 0.5, 2],
    ['BAG', 'Bagamoyo', 1, 2],
    ['SAA', 'Saadani', 1, 2],
    ['KIL', 'Kilwa Kisiwani ruins', 1, 2],
    ['MAF', 'Mafia Island whale sharks', 1, 2],
    ['PAN', 'Pangani', 1, 2],
  ],
  zanzibar: [
    ['ZNZ', 'Zanzibar Airport', 0.5, 2],
    ['STN', 'Stone Town', 0.5, 2],
    ['FOR', 'Forodhani night market', 0.5, 2, 'pm'],
    ['SPI', 'Spice farm', 0.5, 2],
    ['PRI', 'Prison Island tortoises', 0.5, 2],
    ['JOZ', 'Jozani Forest', 0.5, 2, 'am'],
    ['NUN', 'Nungwi Beach', 1, 2],
    ['PAJ', 'Paje kitesurf', 1, 2],
    ['MNE', 'Mnemba snorkel', 1, 2],
    ['ROC', 'The Rock restaurant', 0.5, 2, 'pm'],
    ['DHO', 'Sunset dhow', 0.5, 2, 'pm'],
    ['PEM', 'Pemba Island', 1, 2],
  ],
  lakeVictoria: [
    ['MWZ', 'Mwanza\'s Bismarck Rock', 1, 2],
    ['UKE', 'Ukerewe Island', 1, 2],
  ],
  transport: [
    ['$JEE', 'Safari jeep', 0.5, 2],
    ['$FLT', 'Bush flight', 0.5, 2],
    ['$FER', 'Ferry to Zanzibar', 0.5, 2],
    ['$TAZ', 'TAZARA railway', 0.5, 2],
    ['$DAL', 'Dala-dala', 0.5, 2],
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

export const buildDeck = (counts) => makeDeck(areas, links, counts);
