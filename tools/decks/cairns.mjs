// Cairns destination deck (Grand Tour plan). City deck under Australia. Not balanced yet.
// Day trips leave from the airport (CAI) or the Reef Fleet Terminal; the Captain Cook Highway runs north to Port Douglas and the Daintree.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CairnsDeck',
  title: 'Cairns',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  city: [
    ['ESP', 'Esplanade Lagoon', 0.5, 1],
    ['NIG', 'Night Markets', 0.5, 1, 'pm'],
    ['AQU', 'Cairns Aquarium', 0.5, 1],
    ['BOT', 'Botanic Gardens', 0.5, 2],
    ['MDF', 'Mount Whitfield', 0.5, 1, 'am'],
    ['RUS', 'Rusty\'s Markets', 0.5, 1, 'am'],
    ['CRE', 'Crocodile Adventures', 0.5, 1],
    ['MAR', 'Marina sunset', 0.5, 2, 'pm'],
    ['CAI', 'Cairns Airport', 0.5, 2],
  ],
  greatBarrierReef: [
    ['OUT', 'Outer reef snorkel', 1, 2],
    ['DIV', 'Scuba dive', 1, 2],
    ['GRE', 'Green Island', 1, 2],
    ['FIT', 'Fitzroy Island', 1, 2],
    ['MIC', 'Michaelmas Cay', 1, 2],
    ['SEA', 'Reef seaplane', 0.5, 2],
    ['HEL', 'Reef helicopter', 0.5, 2],
    ['PON', 'Reef pontoon overnight', 1, 2],
    ['SEM', 'Semi-submarine', 0.5, 2],
    ['SAI', 'Sailing day', 1, 2],
    ['MIN', 'Minke whale swim', 1, 2],
  ],
  northernBeaches: [
    ['PAL', 'Palm Cove', 0.5, 1],
    ['TRI', 'Trinity Beach', 0.5, 1],
    ['ELL', 'Ellis Beach', 0.5, 1],
    ['HAR', 'Hartley\'s Crocodile Adventures', 0.5, 1],
    ['WIL', 'Wildlife Habitat Port Douglas', 0.5, 1],
    ['POR', 'Port Douglas', 1, 2],
    ['FOU', 'Four Mile Beach', 0.5, 1],
    ['LOW', 'Low Isles', 1, 1],
  ],
  rainforest: [
    ['KUR', 'Kuranda village', 1, 2],
    ['BUT', 'Kuranda butterfly sanctuary', 0.5, 1],
    ['BAR', 'Barron Gorge', 0.5, 2],
    ['CRY', 'Crystal Cascades', 0.5, 2],
    ['DAI', 'Daintree Rainforest', 1, 2],
    ['MOS', 'Mossman Gorge', 0.5, 2],
    ['CAP', 'Cape Tribulation', 1, 1],
    ['RIV', 'Daintree River croc cruise', 0.5, 1],
    ['BIR', 'Birdwatching', 0.5, 1, 'am'],
    ['NIH', 'Night walk', 0.5, 1, 'pm'],
  ],
  tablelands: [
    ['ATH', 'Atherton Tablelands', 1, 2],
    ['MIL', 'Millaa Millaa Falls', 1, 2],
    ['CUR', 'Curtain Fig Tree', 0.5, 2],
    ['PLA', 'Platypus at Yungaburra', 0.5, 1, 'am'],
    ['LAK', 'Lake Eacham', 0.5, 2],
    ['MAL', 'Mareeba coffee', 0.5, 2],
    ['BAL', 'Hot-air balloon', 0.5, 1, 'am'],
    ['BAB', 'Babinda Boulders', 1, 2],
    ['JOS', 'Josephine Falls', 1, 2],
    ['PAR', 'Paronella Park', 1, 2],
    ['RAF', 'Tully River rafting', 1, 2],
    ['SKD', 'Skydiving', 0.5, 2],
  ],
  transport: [
    ['$SKY', 'Skyrail Rainforest Cableway', 0.5, 1],
    ['$KSR', 'Kuranda Scenic Railway', 0.5, 1],
    ['$CAT', 'Reef catamaran', 0.5, 1],
    ['$CAR', 'Rental car', 0.5, 1],
  ],
};

export const links = [
  // the city
  ['ESP', 'NIG'], ['NIG', 'RUS'], ['ESP', 'AQU'], ['ESP', 'MAR'], ['BOT', 'MDF'], ['CAI', 'BOT'], ['CRE', 'CAI'],
  ['MAR', 'greatBarrierReef'],
  // the northern beaches and the rainforest
  ['CAI', 'PAL'], ['PAL', 'TRI'], ['TRI', 'ELL'], ['ELL', 'HAR'], ['HAR', 'POR'], ['WIL', 'POR'], ['POR', 'FOU'],
  ['POR', 'LOW'], ['POR', 'MOS'], ['MOS', 'DAI'], ['DAI', 'RIV'], ['DAI', 'CAP'], ['CAP', 'NIH'], ['BIR', 'RIV'],
  ['BOT', 'BAR'], ['BAR', 'KUR'], ['KUR', 'BUT'], ['CRY', 'BOT'],
  // the Tablelands and the south
  ['KUR', 'MAL'], ['MAL', 'ATH'], ['ATH', 'CUR'], ['CUR', 'PLA'], ['PLA', 'LAK'], ['ATH', 'MIL'], ['MAL', 'BAL'],
  ['MIL', 'JOS'], ['JOS', 'BAB'], ['BAB', 'CAI'], ['PAR', 'JOS'], ['PAR', 'RAF'], ['SKD', 'CAI'],
  // transport
  ['$SKY', 'BAR'], ['$SKY', 'KUR'], ['$SKY', 'BOT'], ['$KSR', 'ESP'], ['$KSR', 'BAR'], ['$KSR', 'KUR'],
  ['$CAT', 'MAR'], ['$CAT', 'GRE'], ['$CAT', 'FIT'], ['$CAT', 'OUT'], ['$CAT', 'POR'], ['$CAT', 'LOW'],
  ['$CAT', 'MIC'], ['$CAR', 'CAI'], ['$CAR', 'POR'], ['$CAR', 'DAI'], ['$CAR', 'ATH'], ['$CAR', 'MIL'],
  ['$CAR', 'PAR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
