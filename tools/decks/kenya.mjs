// Kenya destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Nairobi (NBO) and Mombasa (MBA) are the hubs; the Madaraka Express joins them past Tsavo, and bush flights reach the parks.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KenyaDeck',
  title: 'Kenya',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.76, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  nairobi: [
    ['NBO', 'Nairobi Airport', 0.5, 3],
    ['NNP', 'Nairobi National Park', 0.5, 3, 'am'],
    ['SHE', 'Sheldrick elephant orphanage', 0.5, 2, 'am'],
    ['GIR', 'Giraffe Centre', 0.5, 3],
    ['KAR', 'Karen Blixen Museum', 0.5, 3],
    ['BOM', 'Bomas of Kenya', 0.5, 3],
    ['KAZ', 'Kazuri beads', 0.5, 3],
    ['NAM', 'Nairobi National Museum', 0.5, 3],
    ['CAR', 'Carnivore restaurant', 0.5, 3, 'pm'],
    ['MAA', 'Maasai Market', 0.5, 3],
    ['KIB', 'Kibera tour', 0.5, 3],
  ],
  masaiMara: [
    ['MMR', 'Masai Mara game drive', 1, 3],
    ['MIG', 'Great Migration river crossing', 1, 2],
    ['BAL', 'Mara balloon safari', 0.5, 2, 'am'],
    ['MAV', 'Maasai village', 0.5, 2],
    ['BUS', 'Bush breakfast', 0.5, 2, 'am'],
    ['NIG', 'Night game drive', 0.5, 2, 'pm'],
    ['SUN', 'Sundowner', 0.5, 2, 'pm'],
  ],
  riftValley: [
    ['NAI', 'Lake Naivasha boat', 1, 3],
    ['CRE', 'Crescent Island walking safari', 0.5, 3],
    ['HEL', 'Hell\'s Gate by bike', 1, 3],
    ['LON', 'Mount Longonot', 1, 3],
    ['NAK', 'Lake Nakuru rhinos', 1, 3],
    ['BOG', 'Lake Bogoria flamingos', 1, 3],
    ['BAR', 'Lake Baringo', 1, 3],
  ],
  centralHighlands: [
    ['KEN', 'Mount Kenya', 1, 3],
    ['OLP', 'Ol Pejeta rhinos', 1, 3],
    ['ABD', 'Aberdares and Treetops', 1, 3],
    ['NAN', 'Nanyuki and the equator', 0.5, 3],
    ['LEW', 'Lewa Conservancy', 1, 3],
    ['SAM', 'Samburu', 1, 3],
    ['TEA', 'Kericho tea estates', 1, 3],
  ],
  south: [
    ['AMB', 'Amboseli under Kilimanjaro', 1, 3],
    ['TSE', 'Tsavo East', 1, 3],
    ['TSW', 'Tsavo West', 1, 3],
    ['MZI', 'Mzima Springs', 0.5, 2],
    ['CHY', 'Chyulu Hills', 1, 2],
  ],
  coast: [
    ['MBA', 'Mombasa Airport', 0.5, 3],
    ['FTJ', 'Fort Jesus', 0.5, 3],
    ['OTM', 'Mombasa Old Town', 0.5, 3],
    ['DIA', 'Diani Beach', 1, 3],
    ['SHI', 'Shimba Hills', 1, 3],
    ['WAS', 'Wasini Island and Kisite dolphins', 1, 3],
    ['WAT', 'Watamu', 1, 3],
    ['GED', 'Gede Ruins', 0.5, 3],
    ['MAL', 'Malindi', 1, 3],
    ['LAM', 'Lamu Old Town', 1, 3],
    ['DHO', 'Lamu dhow sailing', 0.5, 3, 'pm'],
    ['SHL', 'Shela beach', 1, 3],
  ],
  westAndNorth: [
    ['KAK', 'Kakamega Forest', 1, 2],
    ['VIC', 'Lake Victoria at Kisumu', 1, 2],
    ['TUR', 'Lake Turkana', 1, 2],
    ['MAR', 'Marsabit', 1, 2],
  ],
  experiences: [
    ['NYA', 'Nyama choma', 0.5, 2, 'pm'],
    ['RUN', 'Run with Kenyan athletes in Iten', 0.5, 2, 'am'],
  ],
  transport: [
    ['$SGR', 'Madaraka Express train', 0.5, 2],
    ['$FLT', 'Bush flight', 0.5, 3],
    ['$MAT', 'Matatu', 0.5, 3],
    ['$JEE', 'Safari jeep', 0.5, 3],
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
  ['$SGR', 'NBO'], ['$SGR', 'TSE'], ['$SGR', 'MBA'], ['$FLT', 'NBO'], ['$FLT', 'MMR'], ['$FLT', 'SAM'],
  ['$FLT', 'AMB'], ['$FLT', 'LAM'], ['$FLT', 'TUR'], ['$FLT', 'MAR'], ['$FLT', 'MBA'], ['$MAT', 'NBO'],
  ['$MAT', 'NAI'], ['$MAT', 'NAK'], ['$MAT', 'NAN'], ['$MAT', 'VIC'], ['$JEE', 'MMR'], ['$JEE', 'AMB'],
  ['$JEE', 'TSE'], ['$JEE', 'TSW'], ['$JEE', 'SAM'], ['$JEE', 'OLP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
