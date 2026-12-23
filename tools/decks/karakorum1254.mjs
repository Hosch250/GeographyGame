// Karakorum (1254) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Möngke Khan's capital the year the friar William of Rubruck stayed there: a small walled town of Muslim and Chinese
// quarters, twelve temples, two mosques and a church, a silver fountain tree that poured four drinks, and the great
// tent camps of the court around it.
// Source: William of Rubruck's report to Louis IX; excavations in the Orkhon valley.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Karakorum1254Deck',
  title: 'Karakorum',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.20, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1254,
};

export const areas = {
  palace: [
    ['PAL', 'The khan\'s palace', 0.5, 3], ['TRE', 'The silver fountain tree', 0.5, 3], ['MNG', 'An audience with Möngke', 0.5, 3, 'am'],
    ['FST', 'A drinking feast', 0.5, 3, 'pm'], ['DBT', 'The debate of religions', 0.5, 3], ['BOU', 'Guillaume Boucher, the Paris goldsmith', 0.5, 3],
  ],
  muslimQuarter: [
    ['MSQ', 'The mosques', 0.5, 3], ['BZR', 'The bazaar', 0.5, 2, 'am'], ['MRC', 'Merchants from Persia', 0.5, 2],
    ['PPR', 'Paper money', 0.5, 3], ['KMS', 'Kumis sellers', 0.5, 3],
  ],
  chineseQuarter: [
    ['CRF', 'Chinese craftsmen', 0.5, 3], ['KLN', 'The kilns', 0.5, 3], ['BUD', 'The Buddhist temples', 0.5, 3],
    ['TAO', 'A Daoist hall', 0.5, 3], ['GRN', 'The granaries', 0.5, 3],
  ],
  gates: [
    ['MLT', 'The millet market gate', 0.5, 3], ['SHP', 'The sheep and goat gate', 0.5, 3], ['OXG', 'The ox and cart gate', 0.5, 3],
    ['HRG', 'The horse gate', 0.5, 2], ['TRT', 'The stone turtles', 0.5, 3],
  ],
  camps: [
    ['ORD', 'The court ordo', 0.5, 3], ['GER', 'A great ger on a cart', 0.5, 3], ['SRM', 'A shaman', 0.5, 3],
    ['NST', 'The Nestorian church', 0.5, 3], ['ENV', 'Foreign envoys\' camp', 0.5, 3], ['ARC', 'Archery contest', 0.5, 3],
  ],
  steppe: [
    ['ORK', 'The Orkhon river', 0.5, 3], ['HRD', 'The horse herds', 0.5, 3, 'am'], ['WRS', 'Wrestling', 0.5, 1, 'pm'],
    ['EGL', 'Eagle hunters', 0.5, 3], ['YAM', 'A yam relay station', 0.5, 3], ['NGT', 'Throat singing under the stars', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['ORB', 'Ordu-Baliq ruins', 1, 2], ['KHS', 'The Khöshöö Tsaidam stones', 1, 3], ['ORF', 'The Orkhon falls', 1, 2],
    ['KHA', 'The Khangai mountains', 1, 3], ['TVK', 'Tövkhön hermitage', 1, 2], ['HNT', 'A great ring hunt', 1, 3],
    ['NAD', 'A summer naadam', 1, 3], ['SPC', 'Möngke\'s spring camp', 1, 2],
  ],
  transport: [
    ['$HRS', 'A Mongol horse', 0.5, 3], ['$CRT', 'An ox cart', 0.5, 3], ['$PZA', 'A paiza pass', 0.5, 3],
  ],
};

export const links = [
  ['palace', 'muslimQuarter'], ['palace', 'chineseQuarter'], ['muslimQuarter', 'gates'], ['chineseQuarter', 'gates'],
  ['gates', 'camps'], ['camps', 'steppe'], ['palace', 'camps'],
  ['$HRS', 'steppe'], ['$HRS', 'ORB'], ['$HRS', 'KHS'], ['$HRS', 'ORF'], ['$HRS', 'HNT'], ['$HRS', 'NAD'], ['$CRT', 'gates'],
  ['$CRT', 'camps'], ['$CRT', 'SPC'], ['$CRT', 'KHA'], ['$PZA', 'palace'], ['$PZA', 'YAM'], ['$PZA', 'TVK'], ['$PZA', 'ENV'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
