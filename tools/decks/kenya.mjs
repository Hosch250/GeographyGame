// Kenya destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Nairobi (NBO) and Mombasa (MBA) are the hubs; the Madaraka Express joins them past Tsavo, and bush flights reach the parks.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KenyaDeck',
  title: 'Kenya',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.76, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  nairobi: [
    ['NBO', 'Nairobi Airport', 0.5, 1],
    ['NNP', 'Nairobi National Park', 0.5, 1, 'am'],
    ['SHE', 'Sheldrick elephant orphanage', 0.5, 1, 'am'],
    ['GIR', 'Giraffe Centre', 0.5, 1],
    ['KAR', 'Karen Blixen Museum', 0.5, 1],
    ['BOM', 'Bomas of Kenya', 0.5, 1],
    ['KAZ', 'Kazuri beads', 0.5, 1],
    ['NAM', 'Nairobi National Museum', 0.5, 1],
    ['CAR', 'Carnivore restaurant', 0.5, 1, 'pm'],
    ['MAA', 'Maasai Market', 0.5, 1],
    ['KIB', 'Kibera tour', 0.5, 1],
    ['KRF', 'Karura Forest', 0.5, 1],
    ['RMU', 'Nairobi Railway Museum', 0.5, 1],
    ['NGH', 'Ngong Hills', 0.5, 1],
  ],
  masaiMara: [
    ['MMR', 'Masai Mara game drive', 1, 1],
    ['MIG', 'Great Migration river crossing', 1, 1],
    ['BAL', 'Mara balloon safari', 0.5, 1, 'am'],
    ['MAV', 'Maasai village', 0.5, 1],
    ['BUS', 'Bush breakfast', 0.5, 1, 'am'],
    ['NIG', 'Night game drive', 0.5, 1, 'pm'],
    ['SUN', 'Sundowner', 0.5, 1, 'pm'],
    ['NAB', 'Naboisho conservancy', 0.5, 1],
    ['OMC', 'Olare Motorogi conservancy', 0.5, 1],
  ],
  riftValley: [
    ['NAI', 'Lake Naivasha boat', 1, 1],
    ['CRE', 'Crescent Island walking safari', 0.5, 1],
    ['HEL', 'Hell\'s Gate by bike', 1, 1],
    ['LON', 'Mount Longonot', 1, 1],
    ['NAK', 'Lake Nakuru rhinos', 1, 1],
    ['BOG', 'Lake Bogoria flamingos', 1, 1],
    ['BAR', 'Lake Baringo', 1, 1],
    ['ELM', 'Lake Elmenteita', 0.5, 1],
    ['MEN', 'Menengai crater', 0.5, 1],
  ],
  centralHighlands: [
    ['KEN', 'Mount Kenya', 1, 1],
    ['OLP', 'Ol Pejeta rhinos', 1, 1],
    ['ABD', 'Aberdares and Treetops', 1, 1],
    ['NAN', 'Nanyuki and the equator', 0.5, 1],
    ['LEW', 'Lewa Conservancy', 1, 1],
    ['SAM', 'Samburu', 1, 1],
    ['TEA', 'Kericho tea estates', 1, 1],
    ['THO', 'Thomson\'s Falls', 0.5, 1],
    ['LCS', 'Laikipia camel safari', 1, 1],
  ],
  south: [
    ['AMB', 'Amboseli under Kilimanjaro', 1, 1],
    ['TSE', 'Tsavo East', 1, 1],
    ['TSW', 'Tsavo West', 1, 1],
    ['MZI', 'Mzima Springs', 0.5, 1],
    ['CHY', 'Chyulu Hills', 1, 1],
    ['TTH', 'Taita Hills sanctuary', 0.5, 1],
    ['LCH', 'Lake Chala', 0.5, 1],
    ['SHT', 'Shetani lava flow', 0.5, 1],
  ],
  coast: [
    ['MBA', 'Mombasa Airport', 0.5, 2],
    ['FTJ', 'Fort Jesus', 0.5, 1],
    ['OTM', 'Mombasa Old Town', 0.5, 1],
    ['DIA', 'Diani Beach', 1, 1],
    ['SHI', 'Shimba Hills', 1, 1],
    ['WAS', 'Wasini Island and Kisite dolphins', 1, 1],
    ['WAT', 'Watamu', 1, 2],
    ['GED', 'Gede Ruins', 0.5, 2],
    ['MAL', 'Malindi', 1, 2],
    ['LAM', 'Lamu Old Town', 1, 1],
    ['DHO', 'Lamu dhow sailing', 0.5, 1, 'pm'],
    ['SHL', 'Shela beach', 1, 1],
    ['HAP', 'Haller Park', 0.5, 1],
    ['KIL', 'Kilifi creek', 0.5, 2],
    ['MID', 'Mida Creek boardwalk', 0.5, 2],
    ['TIW', 'Tiwi beach', 0.5, 1],
    ['COB', 'Colobus conservation, Diani', 0.5, 2],
    ['BAM', 'Bamburi beach', 0.5, 2],
    ['DON', 'Lamu donkey sanctuary', 0.5, 1],
    ['TAK', 'Takwa ruins, Manda Island', 0.5, 1],
    ['ARA', 'Arabuko Sokoke forest', 0.5, 2],
    ['MMP', 'Malindi marine park', 0.5, 2],
  ],
  westAndNorth: [
    ['KAK', 'Kakamega Forest', 1, 1],
    ['VIC', 'Lake Victoria at Kisumu', 1, 1],
    ['TUR', 'Lake Turkana', 1, 1],
    ['MAR', 'Marsabit', 1, 1],
    ['SAI', 'Saiwa Swamp sitatungas', 0.5, 1],
    ['RUS', 'Rusinga Island', 0.5, 1],
    ['ELG', 'Mount Elgon caves', 0.5, 1],
  ],
  experiences: [
    ['NYA', 'Nyama choma', 0.5, 1, 'pm'],
    ['RUN', 'Run with Kenyan athletes in Iten', 0.5, 1, 'am'],
  ],
  transport: [
    ['$SGR', 'Madaraka Express train', 0.5, 1],
    ['$JEE', 'Safari jeep', 0.5, 1],
    ['$SLM', 'Safarilink to the Mara', 0.5, 1],
    ['$BFN', 'Bush flight north', 0.5, 1],
    ['$FLA', 'Flight to Lamu', 0.5, 1],
    ['$MCR', 'Matatu along the coast road', 0.5, 1],
  ],
};

export const links = [
  // Nairobi
  ['NBO', 'NNP'], ['NNP', 'SHE'], ['SHE', 'GIR'], ['GIR', 'KAR'], ['KAR', 'KAZ'], ['KAR', 'BOM'], ['NAM', 'MAA'],
  ['MAA', 'CAR'], ['CAR', 'NNP'], ['KIB', 'KAR'], ['NAM', 'NBO'], ['NYA', 'CAR'], ['RUN', 'NBO'],
  // the Masai Mara
  ['MMR', 'MIG'], ['MMR', 'BAL'], ['MMR', 'MAV'], ['MMR', 'BUS'], ['MMR', 'NIG'], ['MMR', 'SUN'],
  // the Rift Valley
  ['NAM', 'NAI'], ['NAI', 'CRE'], ['NAI', 'HEL'], ['HEL', 'LON'], ['NAI', 'NAK'], ['NAK', 'BOG'], ['BOG', 'BAR'],
  ['NAI', 'MMR'],
  // the central highlands
  ['NAM', 'NAN'], ['NAN', 'KEN'], ['NAN', 'OLP'], ['OLP', 'LEW'], ['LEW', 'SAM'], ['KEN', 'ABD'], ['ABD', 'NAI'],
  ['NAK', 'TEA'],
  // the south
  ['NBO', 'AMB'], ['AMB', 'CHY'], ['CHY', 'TSW'], ['TSW', 'MZI'], ['TSW', 'TSE'],
  // the coast
  ['MBA', 'FTJ'], ['FTJ', 'OTM'], ['MBA', 'DIA'], ['DIA', 'SHI'], ['DIA', 'WAS'], ['MBA', 'WAT'], ['WAT', 'GED'],
  ['GED', 'MAL'], ['LAM', 'DHO'], ['LAM', 'SHL'], ['TSE', 'MBA'],
  // the west
  ['TEA', 'KAK'], ['KAK', 'VIC'],
  // transport
  ['$SGR', 'NBO'], ['$SGR', 'TSE'], ['$SGR', 'MBA'], 
  ['$JEE', 'MMR'], ['$JEE', 'AMB'],
  ['$JEE', 'TSE'], ['$JEE', 'TSW'], ['$JEE', 'SAM'], ['$JEE', 'OLP'],
  // retune: transport lines and new links
  ['$SLM', 'NBO'], ['$SLM', 'MMR'], ['$BFN', 'NBO'], ['$BFN', 'SAM'], ['$BFN', 'TUR'], ['$FLA', 'NBO'], ['$FLA', 'LAM'],
  ['$MCR', 'MBA'], ['$MCR', 'WAT'], ['$MCR', 'MAL'],
];
// Links that do not hold: the far sides of spread-out areas.
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['LAM', 'MBA'], ['LAM', 'FTJ'], ['LAM', 'OTM'], ['LAM', 'DIA'], ['LAM', 'SHI'], ['LAM', 'WAS'], ['LAM', 'HAP'], ['SHL', 'MBA'],
  ['SHL', 'FTJ'], ['SHL', 'OTM'], ['SHL', 'DIA'], ['SHL', 'SHI'], ['SHL', 'WAS'], ['SHL', 'HAP'], ['DHO', 'MBA'], ['DHO', 'FTJ'],
  ['DHO', 'OTM'], ['DHO', 'DIA'], ['DHO', 'SHI'], ['DHO', 'WAS'], ['DHO', 'HAP'], ['LAM', 'TIW'], ['SHL', 'TIW'], ['DHO', 'TIW'],
  ['LAM', 'COB'], ['SHL', 'COB'], ['DHO', 'COB'], ['LAM', 'BAM'], ['SHL', 'BAM'], ['DHO', 'BAM'], ['DON', 'MBA'], ['DON', 'FTJ'],
  ['DON', 'OTM'], ['DON', 'DIA'], ['DON', 'SHI'], ['DON', 'WAS'], ['DON', 'HAP'], ['TAK', 'MBA'], ['TAK', 'FTJ'], ['TAK', 'OTM'],
  ['TAK', 'DIA'], ['TAK', 'SHI'], ['TAK', 'WAS'], ['TAK', 'HAP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
