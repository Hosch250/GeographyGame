// Zanzibar City destination deck (Grand Tour plan). City deck under Tanzania. Not balanced yet.
// Day trips leave from the Stone Town port for the Azam ferry and the sandbank boats, the Darajani dala-dala stand for the coasts, or the airport (ZNZ).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ZanzibarDeck',
  title: 'Zanzibar City',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.70, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  stoneTown: [
    ['HOW', 'House of Wonders', 0.5, 3],
    ['OLD', 'Old Fort', 0.5, 3],
    ['PAL', 'Palace Museum', 0.5, 3],
    ['SLA', 'Slave Market memorial and Anglican cathedral', 0.5, 3],
    ['DAR', 'Darajani Market', 0.5, 3, 'am'],
    ['FOR', 'Forodhani Gardens night food', 0.5, 3, 'pm'],
    ['DOO', 'Carved doors walk', 0.5, 3],
    ['MER', 'Freddie Mercury House', 0.5, 3],
    ['HAM', 'Hamamni Persian Baths', 0.5, 3],
    ['TIP', 'Tippu Tip\'s House', 0.5, 3],
    ['AFR', 'Africa House sunset bar', 0.5, 2, 'pm'],
    ['ROO', 'Rooftop dinner at Emerson', 0.5, 2, 'pm'],
    ['TAA', 'Taarab music', 0.5, 2, 'pm'],
    ['COO', 'Swahili cooking class', 0.5, 3],
    ['BIZ', 'Biryani and Zanzibar pizza', 0.5, 3],
  ],
  nearStoneTown: [
    ['PRI', 'Prison Island tortoises', 0.5, 3],
    ['SPI', 'Spice farm tour', 0.5, 3],
    ['MAR', 'Maruhubi Palace ruins', 0.5, 3],
    ['MTO', 'Mtoni Palace', 0.5, 3],
    ['CHA', 'Changuu sandbank', 0.5, 3],
    ['NAK', 'Nakupenda sandbank', 0.5, 3],
    ['DHO', 'Sunset dhow cruise', 0.5, 2, 'pm'],
    ['KDI', 'Kidichi Persian baths', 0.5, 2],
  ],
  northCoast: [
    ['NUN', 'Nungwi Beach', 0.5, 3],
    ['KEN', 'Kendwa Beach', 0.5, 2],
    ['KFM', 'Kendwa full-moon party', 0.5, 2, 'pm'],
    ['TUR', 'Mnarani turtle aquarium', 0.5, 2],
    ['DHB', 'Dhow-building yard', 0.5, 2],
    ['MNE', 'Mnemba Atoll snorkel', 1, 3],
    ['DIV', 'Scuba diving', 1, 2],
  ],
  eastCoast: [
    ['PAJ', 'Paje kitesurfing', 0.5, 3],
    ['JAM', 'Jambiani', 0.5, 2],
    ['SEA', 'Seaweed centre', 0.5, 2],
    ['ROC', 'The Rock restaurant', 0.5, 2, 'pm'],
    ['MCH', 'Michamvi sunset', 0.5, 2, 'pm'],
    ['KUZ', 'Kuza Cave', 0.5, 2],
    ['BWE', 'Bwejuu', 0.5, 2],
    ['MAT', 'Matemwe', 0.5, 3],
  ],
  southAndTheForest: [
    ['JOZ', 'Jozani Forest red colobus', 0.5, 2, 'am'],
    ['MAN', 'Mangrove boardwalk', 0.5, 2],
    ['KIZ', 'Kizimkazi dolphins', 0.5, 2, 'am'],
    ['MTW', 'Mtende beach', 0.5, 2],
    ['SAL', 'Salaam Cave', 0.5, 2],
    ['MNA', 'Menai Bay Safari Blue', 1, 2],
  ],
  furtherIslands: [
    ['PEM', 'Pemba Island', 1, 2],
    ['MIS', 'Misali Island', 1, 2],
    ['MAF', 'Mafia Island whale sharks', 1, 2],
  ],
  dayTrips: [
    ['DES', 'Dar es Salaam', 1, 2],
    ['SEL', 'Nyerere (Selous) safari fly-in', 1, 2],
    ['BAG', 'Bagamoyo', 1, 2],
    ['ZNZ', 'Abeid Amani Karume Airport', 0.5, 2],
  ],
  transport: [
    ['$DAL', 'Dala-dala minibus', 0.5, 2],
    ['$BOA', 'Boat taxi', 0.5, 2],
    ['$FER', 'Azam ferry to Dar es Salaam', 0.5, 2],
    ['$PLN', 'Light aircraft', 0.5, 2],
  ],
};

export const links = [
  // Stone Town
  ['HOW', 'OLD'], ['OLD', 'FOR'], ['FOR', 'PAL'], ['PAL', 'HOW'], ['HOW', 'DOO'], ['DOO', 'MER'], ['MER', 'HAM'],
  ['HAM', 'TIP'], ['TIP', 'DOO'], ['DAR', 'SLA'], ['SLA', 'HAM'], ['AFR', 'FOR'], ['ROO', 'HOW'], ['TAA', 'OLD'],
  ['COO', 'DAR'], ['BIZ', 'FOR'],
  // near Stone Town
  ['FOR', 'PRI'], ['PRI', 'CHA'], ['CHA', 'NAK'], ['DHO', 'FOR'], ['DAR', 'SPI'], ['SPI', 'KDI'], ['KDI', 'MTO'],
  ['MTO', 'MAR'], ['MAR', 'DAR'],
  // the north coast
  ['NUN', 'KEN'], ['KEN', 'KFM'], ['NUN', 'TUR'], ['NUN', 'DHB'], ['NUN', 'MNE'], ['KEN', 'DIV'], ['MAT', 'MNE'],
  ['MTO', 'NUN'],
  // the east coast
  ['PAJ', 'JAM'], ['JAM', 'SEA'], ['PAJ', 'BWE'], ['BWE', 'MCH'], ['MCH', 'ROC'], ['PAJ', 'KUZ'], ['BWE', 'MAT'],
  // the south and the forest
  ['DAR', 'JOZ'], ['JOZ', 'MAN'], ['JOZ', 'PAJ'], ['JOZ', 'KIZ'], ['KIZ', 'MTW'], ['KIZ', 'SAL'], ['KIZ', 'MNA'],
  ['ZNZ', 'MNA'],
  // the further islands and day trips
  ['PEM', 'MIS'], ['DES', 'BAG'], ['ZNZ', 'DAR'],
  // transport
  ['$DAL', 'DAR'], ['$DAL', 'NUN'], ['$DAL', 'PAJ'], ['$DAL', 'JOZ'], ['$DAL', 'KIZ'], ['$DAL', 'ZNZ'],
  ['$BOA', 'FOR'], ['$BOA', 'PRI'], ['$BOA', 'CHA'], ['$BOA', 'NAK'], ['$BOA', 'MNE'], ['$FER', 'FOR'],
  ['$FER', 'DES'], ['$FER', 'PEM'], ['$PLN', 'ZNZ'], ['$PLN', 'PEM'], ['$PLN', 'MAF'], ['$PLN', 'SEL'],
  ['$PLN', 'DES'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
