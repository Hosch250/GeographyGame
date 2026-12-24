// Tanzania destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Kilimanjaro (JRO), Dar es Salaam (DAR) and Zanzibar (ZNZ) are the hubs; safari jeeps run the northern circuit, bush flights reach the far parks, and ferries cross to Zanzibar.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TanzaniaDeck',
  title: 'Tanzania',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.76, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  arushaAndKilimanjaro: [
    ['JRO', 'Kilimanjaro Airport', 0.5, 1],
    ['ARU', 'Arusha market', 0.5, 1],
    ['ANP', 'Arusha National Park canoe', 1, 1],
    ['MER', 'Mount Meru', 1, 1],
    ['MAT', 'Materuni waterfall and coffee', 1, 1],
    ['KIG', 'Kilimanjaro Machame Gate day hike', 1, 1],
    ['CHE', 'Chemka hot springs', 1, 1],
    ['MOS', 'Moshi', 0.5, 1],
    ['TAN', 'Tanzanite mine', 0.5, 1],
    ['DUL', 'Lake Duluti canoe', 0.5, 1],
    ['CHG', 'Marangu Chagga caves', 0.5, 1],
  ],
  northernCircuit: [
    ['SER', 'Serengeti game drive', 1, 2],
    ['MIG', 'Wildebeest migration', 1, 1],
    ['CAL', 'Ndutu calving season', 1, 1],
    ['BAL', 'Serengeti balloon', 0.5, 1, 'am'],
    ['GRU', 'Grumeti River crossing', 1, 1],
    ['NGO', 'Ngorongoro Crater', 1, 2],
    ['OLD', 'Olduvai Gorge', 0.5, 1],
    ['TAR', 'Tarangire elephants', 1, 2],
    ['MAN', 'Lake Manyara tree-climbing lions', 1, 2],
    ['NAT', 'Lake Natron flamingos', 1, 1],
    ['ODL', 'Ol Doinyo Lengai', 1, 1],
    ['EYA', 'Lake Eyasi Hadzabe hunters', 1, 2],
    ['KAR', 'Karatu coffee farm', 0.5, 2],
    ['MAA', 'Maasai boma', 0.5, 2],
    ['NIG', 'Night drive', 0.5, 1, 'pm'],
    ['SUN', 'Sundowner', 0.5, 1, 'pm'],
    ['EMP', 'Empakaai crater hike', 1, 2],
    ['SWS', 'Serengeti walking safari', 0.5, 1],
    ['MTO', 'Mto wa Mbu village by bike', 0.5, 1],
  ],
  southernAndWesternParks: [
    ['NYE', 'Nyerere (Selous) boat safari', 1, 1],
    ['RUA', 'Ruaha', 1, 1],
    ['MIK', 'Mikumi', 1, 1],
    ['UDZ', 'Udzungwa waterfalls', 1, 1],
    ['KAT', 'Katavi', 1, 1],
    ['MAH', 'Mahale chimpanzees', 1, 1],
    ['GOM', 'Gombe Stream', 1, 1],
    ['TGK', 'Lake Tanganyika', 1, 1],
    ['RUB', 'Rubondo Island', 1, 1],
    ['KIT', 'Kitulo Plateau flowers', 1, 1],
  ],
  darEsSalaamAndTheCoast: [
    ['DAR', 'Dar es Salaam Airport', 0.5, 1],
    ['KIV', 'Kivukoni fish market', 0.5, 1, 'am'],
    ['NAM', 'National Museum', 0.5, 1],
    ['MBU', 'Mbudya Island', 0.5, 1],
    ['BAG', 'Bagamoyo', 1, 1],
    ['SAA', 'Saadani', 1, 1],
    ['KIL', 'Kilwa Kisiwani ruins', 1, 1],
    ['MAF', 'Mafia Island whale sharks', 1, 1],
    ['PAN', 'Pangani', 1, 1],
    ['KAK', 'Kariakoo market', 0.5, 1],
  ],
  zanzibar: [
    ['ZNZ', 'Zanzibar Airport', 0.5, 1],
    ['STN', 'Stone Town', 0.5, 1],
    ['FOR', 'Forodhani night market', 0.5, 1, 'pm'],
    ['SPI', 'Spice farm', 0.5, 1],
    ['PRI', 'Prison Island tortoises', 0.5, 1],
    ['JOZ', 'Jozani Forest', 0.5, 1, 'am'],
    ['NUN', 'Nungwi Beach', 1, 1],
    ['PAJ', 'Paje kitesurf', 1, 1],
    ['MNE', 'Mnemba snorkel', 1, 1],
    ['ROC', 'The Rock restaurant', 0.5, 1, 'pm'],
    ['DHO', 'Sunset dhow', 0.5, 1, 'pm'],
    ['PEM', 'Pemba Island', 1, 1],
    ['KIZ', 'Kizimkazi dolphins', 0.5, 1, 'am'],
    ['MSC', 'Mangapwani slave caves', 0.5, 1],
  ],
  lakeVictoria: [
    ['MWZ', 'Mwanza\'s Bismarck Rock', 1, 1],
    ['UKE', 'Ukerewe Island', 1, 1],
    ['SNI', 'Saanane Island', 0.5, 1],
  ],
  transport: [
    ['$FER', 'Ferry to Zanzibar', 0.5, 1],
    ['$TAZ', 'TAZARA railway', 0.5, 1],
    ['$DAL', 'Dala-dala', 0.5, 1],
    ['$FKS', 'Flight Kilimanjaro–Serengeti–Mwanza', 0.5, 1],
    ['$FAZ', 'Flight Arusha–Zanzibar–Dar', 0.5, 1],
    ['$FSP', 'Flight to the southern parks', 0.5, 1],
    ['$LTC', 'Lake Tanganyika charter', 0.5, 1],
    ['$SJC', 'Safari jeep over the crater highlands', 0.5, 1],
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
  
  ['$FER', 'DAR'], ['$FER', 'STN'], ['$FER', 'PEM'], ['$FER', 'MAF'], ['$TAZ', 'DAR'], ['$TAZ', 'NYE'],
  ['$TAZ', 'MIK'], ['$DAL', 'DAR'], ['$DAL', 'KIV'], ['$DAL', 'ARU'], ['$DAL', 'MOS'], ['$DAL', 'STN'],
  // retune: transport lines and new links
  ['$FKS', 'JRO'], ['$FKS', 'SER'], ['$FKS', 'MWZ'], ['$FAZ', 'JRO'], ['$FAZ', 'ZNZ'], ['$FAZ', 'DAR'], ['$FSP', 'DAR'],
  ['$FSP', 'NYE'], ['$LTC', 'RUA'], ['$LTC', 'KAT'], ['$LTC', 'MAH'], ['$SJC', 'NGO'], ['$SJC', 'NAT'], ['$SJC', 'SER'],
];
// Links that do not hold: the far sides of spread-out areas.
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['KAT', 'NYE'], ['KAT', 'RUA'], ['KAT', 'MIK'], ['KAT', 'UDZ'], ['KAT', 'KIT'], ['MAH', 'NYE'], ['MAH', 'RUA'], ['MAH', 'MIK'],
  ['MAH', 'UDZ'], ['MAH', 'KIT'], ['GOM', 'NYE'], ['GOM', 'RUA'], ['GOM', 'MIK'], ['GOM', 'UDZ'], ['GOM', 'KIT'], ['TGK', 'NYE'],
  ['TGK', 'RUA'], ['TGK', 'MIK'], ['TGK', 'UDZ'], ['TGK', 'KIT'], ['NAT', 'GRU'], ['NAT', 'CAL'], ['NAT', 'MIG'], ['NAT', 'SWS'],
  ['NAT', 'BAL'], ['ODL', 'GRU'], ['ODL', 'CAL'], ['ODL', 'MIG'], ['ODL', 'SWS'], ['ODL', 'BAL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
