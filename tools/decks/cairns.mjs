// Cairns destination deck (Grand Tour plan). City deck under Australia. Not balanced yet.
// Day trips leave from the airport (CAI) or the Reef Fleet Terminal; the Captain Cook Highway runs north to Port Douglas and the Daintree.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CairnsDeck',
  title: 'Cairns',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.76, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  city: [
    ['ESP', 'Esplanade Lagoon', 0.5, 3],
    ['NIG', 'Night Markets', 0.5, 2, 'pm'],
    ['AQU', 'Cairns Aquarium', 0.5, 2],
    ['BOT', 'Botanic Gardens', 0.5, 2],
    ['MDF', 'Mount Whitfield', 0.5, 2, 'am'],
    ['RUS', 'Rusty\'s Markets', 0.5, 2, 'am'],
    ['CRE', 'Crocodile Adventures', 0.5, 2],
    ['MAR', 'Marina sunset', 0.5, 2, 'pm'],
    ['CAI', 'Cairns Airport', 0.5, 2],
  ],
  greatBarrierReef: [
    ['OUT', 'Outer reef snorkel', 1, 3],
    ['DIV', 'Scuba dive', 1, 2],
    ['GRE', 'Green Island', 1, 3],
    ['FIT', 'Fitzroy Island', 1, 3],
    ['MIC', 'Michaelmas Cay', 1, 3],
    ['SEA', 'Reef seaplane', 0.5, 3],
    ['HEL', 'Reef helicopter', 0.5, 2],
    ['PON', 'Reef pontoon overnight', 1, 3],
    ['SEM', 'Semi-submarine', 0.5, 3],
    ['SAI', 'Sailing day', 1, 3],
    ['MIN', 'Minke whale swim', 1, 3],
  ],
  northernBeaches: [
    ['PAL', 'Palm Cove', 0.5, 3],
    ['TRI', 'Trinity Beach', 0.5, 3],
    ['ELL', 'Ellis Beach', 0.5, 3],
    ['HAR', 'Hartley\'s Crocodile Adventures', 0.5, 3],
    ['WIL', 'Wildlife Habitat Port Douglas', 0.5, 3],
    ['POR', 'Port Douglas', 1, 3],
    ['FOU', 'Four Mile Beach', 0.5, 3],
    ['LOW', 'Low Isles', 1, 3],
  ],
  rainforest: [
    ['KUR', 'Kuranda village', 1, 3],
    ['BUT', 'Kuranda butterfly sanctuary', 0.5, 2],
    ['BAR', 'Barron Gorge', 0.5, 3],
    ['CRY', 'Crystal Cascades', 0.5, 3],
    ['DAI', 'Daintree Rainforest', 1, 3],
    ['MOS', 'Mossman Gorge', 0.5, 3],
    ['CAP', 'Cape Tribulation', 1, 3],
    ['RIV', 'Daintree River croc cruise', 0.5, 2],
    ['BIR', 'Birdwatching', 0.5, 2, 'am'],
    ['NIH', 'Night walk', 0.5, 2, 'pm'],
  ],
  tablelands: [
    ['ATH', 'Atherton Tablelands', 1, 3],
    ['MIL', 'Millaa Millaa Falls', 1, 3],
    ['CUR', 'Curtain Fig Tree', 0.5, 3],
    ['PLA', 'Platypus at Yungaburra', 0.5, 2, 'am'],
    ['LAK', 'Lake Eacham', 0.5, 3],
    ['MAL', 'Mareeba coffee', 0.5, 3],
    ['BAL', 'Hot-air balloon', 0.5, 2, 'am'],
    ['BAB', 'Babinda Boulders', 1, 3],
    ['JOS', 'Josephine Falls', 1, 3],
    ['PAR', 'Paronella Park', 1, 2],
    ['RAF', 'Tully River rafting', 1, 3],
    ['SKD', 'Skydiving', 0.5, 3],
  ],
  transport: [
    ['$SKY', 'Skyrail Rainforest Cableway', 0.5, 2],
    ['$KSR', 'Kuranda Scenic Railway', 0.5, 2],
    ['$CAT', 'Reef catamaran', 0.5, 3],
    ['$CAR', 'Rental car', 0.5, 3],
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

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MAR', 'OUT'], ['MAR', 'MIC'], ['CAI', 'MAR'], ['GRE', 'MAR'], ['FIT', 'MAR'], ['BOT', 'MAR'], ['MAR', 'SEA'], ['MAR', 'PON'],
  ['KUR', 'MAL'], ['ATH', 'MIL'], ['BAB', 'PAR'], ['MAR', 'SEM'], ['CAI', 'SKD'], ['BAR', 'KUR'], ['MAR', 'SAI'], ['DIV', 'OUT'],
  ['GRE', 'MIC'], ['FIT', 'HEL'], ['ATH', 'CUR'], ['MIL', 'PLA'], ['LAK', 'MAL'], ['BAL', 'JOS'], ['BAB', 'RAF'], ['PAR', 'SKD'],
  ['MAR', 'MIN'], ['BAR', 'CRY'], ['BOT', 'CAI'], ['OUT', 'SEA'], ['DIV', 'GRE'], ['FIT', 'MIC'], ['HEL', 'PON'], ['SAI', 'SEM'],
  ['KUR', 'MOS'], ['BAR', 'DAI'], ['ATH', 'PLA'], ['MIL', 'PAR'], ['CUR', 'LAK'], ['MAL', 'RAF'], ['BAL', 'SKD'], ['BAB', 'JOS'],
  ['DIV', 'MIN'], ['MOS', 'POR'], ['ESP', 'MAR'], ['BOT', 'CRY'], ['OUT', 'PON'], ['GRE', 'SEA'], ['FIT', 'SEM'], ['MIC', 'SAI'],
  ['HEL', 'MIN'], ['KUR', 'RIV'], ['BUT', 'DAI'], ['BAR', 'CAP'], ['BIR', 'NIH'], ['ATH', 'LAK'], ['MIL', 'RAF'], ['CUR', 'PLA'],
  ['MAL', 'PAR'], ['BAB', 'BAL'], ['JOS', 'SKD'], ['AQU', 'CAI'], ['PAL', 'POR'], ['ESP', 'NIG'], ['BOT', 'MDF'], ['CRE', 'RUS'],
  ['OUT', 'SEM'], ['DIV', 'FIT'], ['GRE', 'HEL'], ['MIC', 'SEA'], ['PON', 'SAI'], ['LOW', 'POR'], ['KUR', 'NIH'], ['BUT', 'CRY'],
  ['BAR', 'MOS'], ['DAI', 'RIV'], ['BIR', 'CAP'], ['ATH', 'MAL'], ['MIL', 'SKD'], ['CUR', 'JOS'], ['PLA', 'RAF'], ['LAK', 'PAR'],
  ['BAB', 'CAI'], ['AQU', 'MAR'], ['GRE', 'MIN'], ['ATH', 'BAL'], ['ESP', 'MDF'], ['NIG', 'RUS'], ['BOT', 'CRE'], ['CAI', 'PAL'],
  ['OUT', 'SAI'], ['DIV', 'MIC'], ['FIT', 'SEA'], ['HEL', 'SEM'], ['MIN', 'PON'], ['TRI', 'WIL'], ['ELL', 'HAR'], ['FOU', 'POR'],
  ['BUT', 'KUR'], ['BAR', 'RIV'], ['CRY', 'DAI'], ['MOS', 'NIH'], ['CUR', 'MIL'], ['PLA', 'SKD'], ['LAK', 'RAF'], ['BAL', 'MAL'],
  ['JOS', 'PAR'], ['$CAT', 'MAR'], ['ELL', 'LOW'], ['BUT', 'CAP'], ['BAR', 'BIR'], ['ATH', 'BAB'], ['ESP', 'RUS'], ['AQU', 'NIG'],
  ['CRE', 'MDF'], ['DIV', 'SEA'], ['GRE', 'OUT'], ['FIT', 'PON'], ['MIC', 'SEM'], ['HEL', 'SAI'], ['PAL', 'TRI'], ['HAR', 'WIL'],
  ['FOU', 'LOW'], ['CRY', 'KUR'], ['DAI', 'MOS'], ['CAP', 'RIV'], ['CUR', 'MAL'], ['LAK', 'MIL'], ['BAL', 'PLA'], ['BAB', 'SKD'],
  ['JOS', 'RAF'], ['$CAT', 'POR'], ['$CAR', 'CAI'], ['AQU', 'BOT'], ['CRE', 'MAR'], ['FIT', 'MIN'], ['BUT', 'NIH'], ['BIR', 'KUR'],
  ['ATH', 'PAR'], ['BOT', 'ESP'], ['MDF', 'NIG'], ['MAR', 'RUS'], ['DIV', 'HEL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
