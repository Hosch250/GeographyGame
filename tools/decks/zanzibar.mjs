// Zanzibar City destination deck (Grand Tour plan). City deck under Tanzania. Not balanced yet.
// Day trips leave from the Stone Town port for the Azam ferry and the sandbank boats, the Darajani dala-dala stand for the coasts, or the airport (ZNZ).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ZanzibarDeck',
  title: 'Zanzibar City',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.4 (mean 1.04, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  stoneTown: [
    ['HOW', 'House of Wonders', 0.5, 2],
    ['OLD', 'Old Fort', 0.5, 2],
    ['PAL', 'Palace Museum', 0.5, 2],
    ['SLA', 'Slave Market memorial and Anglican cathedral', 0.5, 2],
    ['DAR', 'Darajani Market', 0.5, 2, 'am'],
    ['FOR', 'Forodhani Gardens night food', 0.5, 2, 'pm'],
    ['DOO', 'Carved doors walk', 0.5, 2],
    ['MER', 'Freddie Mercury House', 0.5, 2],
    ['HAM', 'Hamamni Persian Baths', 0.5, 2],
    ['TIP', 'Tippu Tip\'s House', 0.5, 2],
    ['AFR', 'Africa House sunset bar', 0.5, 2, 'pm'],
    ['ROO', 'Rooftop dinner at Emerson', 0.5, 1, 'pm'],
    ['TAA', 'Taarab music', 0.5, 1, 'pm'],
    ['COO', 'Swahili cooking class', 0.5, 2],
    ['BIZ', 'Biryani and Zanzibar pizza', 0.5, 2],
    ['CHM', 'Christ Church on the slave market', 0.5, 2],
    ['PEP', 'Persian bathhouse at Mtoni', 0.5, 2],
  ],
  nearStoneTown: [
    ['PRI', 'Prison Island tortoises', 0.5, 2],
    ['SPI', 'Spice farm tour', 0.5, 2],
    ['MAR', 'Maruhubi Palace ruins', 0.5, 2],
    ['MTO', 'Mtoni Palace', 0.5, 2],
    ['CHA', 'Changuu sandbank', 0.5, 2],
    ['NAK', 'Nakupenda sandbank', 0.5, 2],
    ['DHO', 'Sunset dhow cruise', 0.5, 1, 'pm'],
    ['KDI', 'Kidichi Persian baths', 0.5, 1],
  ],
  northCoast: [
    ['NUN', 'Nungwi Beach', 0.5, 2],
    ['KEN', 'Kendwa Beach', 0.5, 1],
    ['KFM', 'Kendwa full-moon party', 0.5, 1, 'pm'],
    ['TUR', 'Mnarani turtle aquarium', 0.5, 1],
    ['DHB', 'Dhow-building yard', 0.5, 2],
    ['MNE', 'Mnemba Atoll snorkel', 1, 2],
    ['DIV', 'Scuba diving', 1, 1],
    ['TUM', 'Tumbatu island dhow', 0.5, 1],
  ],
  eastCoast: [
    ['PAJ', 'Paje kitesurfing', 0.5, 2],
    ['JAM', 'Jambiani', 0.5, 2],
    ['SEA', 'Seaweed centre', 0.5, 2],
    ['ROC', 'The Rock restaurant', 0.5, 1, 'pm'],
    ['MCH', 'Michamvi sunset', 0.5, 1, 'pm'],
    ['KUZ', 'Kuza Cave', 0.5, 2],
    ['BWE', 'Bwejuu', 0.5, 2],
    ['MAT', 'Matemwe', 0.5, 2],
    ['UZI', 'Uzi island', 0.5, 2],
    ['PON', 'Pongwe beach', 0.5, 2],
  ],
  southAndTheForest: [
    ['JOZ', 'Jozani Forest red colobus', 0.5, 1, 'am'],
    ['MAN', 'Mangrove boardwalk', 0.5, 1],
    ['KIZ', 'Kizimkazi dolphins', 0.5, 1, 'am'],
    ['MTW', 'Mtende beach', 0.5, 1],
    ['SAL', 'Salaam Cave', 0.5, 1],
    ['MNA', 'Menai Bay Safari Blue', 1, 1],
    ['KIK', 'Kikwajuni old Zanzibari quarter', 0.5, 1],
  ],
  furtherIslands: [
    ['PEM', 'Pemba Island', 1, 1],
    ['MIS', 'Misali Island', 1, 1],
    ['MAF', 'Mafia Island whale sharks', 1, 1],
    ['CHU', 'Chumbe coral park', 1, 1],
  ],
  dayTrips: [
    ['DES', 'Dar es Salaam', 1, 1],
    ['SEL', 'Nyerere (Selous) safari fly-in', 1, 1],
    ['BAG', 'Bagamoyo', 1, 1],
    ['ZNZ', 'Abeid Amani Karume Airport', 0.5, 1],
    ['MIK', 'Mikumi National Park', 1, 1],
  ],
  transport: [
    ['$WLK', 'On foot through Stone Town', 0.5, 2],
    ['$D1', 'Dala-dala north', 0.5, 2],
    ['$D2', 'Dala-dala east', 0.5, 1],
    ['$D3', 'Dala-dala south', 0.5, 2],
    ['$D4', 'Dala-dala to Kizimkazi', 0.5, 1],
    ['$BOA', 'Boat from Forodhani', 0.5, 1],
    ['$MNB', 'Boat to Mnemba', 0.5, 1],
    ['$FER', 'Fast ferry to Dar', 0.5, 1],
    ['$PEF', 'Ferry to Pemba', 0.5, 1],
    ['$PLN', 'Small plane', 0.5, 1],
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
  // retune: transport lines and new links
  ['$WLK', 'stoneTown'], ['$D1', 'DAR'], ['$D1', 'nearStoneTown'], ['$D1', 'NUN'], ['$D1', 'KEN'], ['$D1', 'TUR'], ['$D1', 'DHB'],
  ['$D1', 'TUM'], ['$D2', 'DAR'], ['$D2', 'MAT'], ['$D2', 'PON'], ['$D2', 'BWE'], ['$D2', 'MCH'], ['$D3', 'DAR'],
  ['$D3', 'JOZ'], ['$D3', 'MAN'], ['$D3', 'PAJ'], ['$D3', 'JAM'], ['$D3', 'SEA'], ['$D3', 'ROC'], ['$D3', 'KUZ'],
  ['$D3', 'UZI'], ['$D4', 'DAR'], ['$D4', 'KIK'], ['$D4', 'KIZ'], ['$D4', 'MTW'], ['$D4', 'SAL'], ['$D4', 'MNA'],
  ['$BOA', 'FOR'], ['$BOA', 'PRI'], ['$BOA', 'CHA'], ['$BOA', 'NAK'], ['$BOA', 'DHO'], ['$BOA', 'CHU'], ['$MNB', 'MAT'],
  ['$MNB', 'MNE'], ['$MNB', 'DIV'], ['$FER', 'FOR'], ['$FER', 'DES'], ['$FER', 'BAG'], ['$PEF', 'FOR'], ['$PEF', 'PEM'],
  ['$PEF', 'MIS'], ['$PLN', 'ZNZ'], ['$PLN', 'PEM'], ['$PLN', 'MAF'], ['$PLN', 'SEL'], 
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MIK', 'BAG'], ['MIK', 'PEM'], ['MIK', 'MIS'], ['MIK', 'MAF'], ['MIK', 'CHU'], ['CHU', 'PEM'], ['CHU', 'MIS'], ['CHU', 'MAF'],
  ['CHU', 'DES'], ['CHU', 'SEL'], ['CHU', 'BAG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
