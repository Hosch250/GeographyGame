// Karakorum (1254) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Möngke Khan's capital the year the friar William of Rubruck stayed there: a small walled town of Muslim and Chinese
// quarters, twelve temples, two mosques and a church, a silver fountain tree that poured four drinks, and the great
// tent camps of the court around it.
// Source: William of Rubruck's report to Louis IX; excavations in the Orkhon valley.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Karakorum1254Deck',
  title: 'Karakorum',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.8 (mean 0.98, 1.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1254,
};

export const areas = {
  palace: [
    ['PAL', 'The khan\'s palace', 0.5, 2], ['TRE', 'The silver fountain tree', 0.5, 1], ['MNG', 'An audience with Möngke', 0.5, 1, 'am'],
    ['FST', 'A drinking feast', 0.5, 1, 'pm'], ['DBT', 'The debate of religions', 0.5, 2], ['BOU', 'Guillaume Boucher, the Paris goldsmith', 0.5, 1],
  ],
  muslimQuarter: [
    ['MSQ', 'The mosques', 0.5, 1], ['BZR', 'The bazaar', 0.5, 1, 'am'], ['MRC', 'Merchants from Persia', 0.5, 2],
    ['PPR', 'Paper money', 0.5, 2], ['KMS', 'Kumis sellers', 0.5, 2],
  ],
  chineseQuarter: [
    ['CRF', 'Chinese craftsmen', 0.5, 2], ['KLN', 'The kilns', 0.5, 2], ['BUD', 'The Buddhist temples', 0.5, 2],
    ['TAO', 'A Daoist hall', 0.5, 2], ['GRN', 'The granaries', 0.5, 1],
  ],
  gates: [
    ['MLT', 'The millet market gate', 0.5, 2], ['SHP', 'The sheep and goat gate', 0.5, 2], ['OXG', 'The ox and cart gate', 0.5, 2],
    ['HRG', 'The horse gate', 0.5, 2], ['TRT', 'The stone turtles', 0.5, 2],
  ],
  camps: [
    ['ORD', 'The court ordo', 0.5, 2], ['GER', 'A great ger on a cart', 0.5, 2], ['SRM', 'A shaman', 0.5, 2],
    ['NST', 'The Nestorian church', 0.5, 2], ['ENV', 'Foreign envoys\' camp', 0.5, 2], ['ARC', 'Archery contest', 0.5, 2],
    ['SRG', 'The monk Sergius\'s chapel', 0.5, 2],
  ],
  steppe: [
    ['ORK', 'The Orkhon river', 0.5, 2], ['HRD', 'The horse herds', 0.5, 1, 'am'], ['WRS', 'Wrestling', 0.5, 1, 'pm'],
    ['EGL', 'Eagle hunters', 0.5, 1], ['YAM', 'A yam relay station', 0.5, 2], ['NGT', 'Throat singing under the stars', 0.5, 1, 'pm'],
  ],
  dayTrips: [
    ['ORB', 'Ordu-Baliq ruins', 1, 2], ['KHS', 'The Khöshöö Tsaidam stones', 1, 2], ['ORF', 'The Orkhon falls', 1, 2],
    ['KHA', 'The Khangai mountains', 1, 2], ['TVK', 'Tövkhön hermitage', 1, 2], ['HNT', 'A great ring hunt', 1, 2],
    ['SPC', 'Möngke\'s spring camp', 1, 2],
  ],
  nad: [['NAD', 'A summer naadam', 0.5, 1]],
  transport: [
    ['$HRS', 'A Mongol horse', 0.5, 1], ['$CRT', 'An ox cart', 0.5, 1], ['$PZA', 'A paiza pass', 0.5, 1],
  ],
};

export const links = [
  ['DBT', 'PPR'], ['TRE', 'MRC'], ['DBT', 'BUD'], ['MNG', 'GRN'], ['MRC', 'SHP'], ['KMS', 'HRG'], ['KLN', 'MLT'],
  ['BUD', 'TRT'], ['MLT', 'NST'], ['TRT', 'SRG'], ['SRM', 'WRS'], ['SRG', 'NGT'], ['DBT', 'NST'], ['FST', 'SRG'],
  ['$HRS', 'WRS'], ['$HRS', 'ORB'], ['$HRS', 'KHS'], ['$HRS', 'ORF'], ['$HRS', 'HNT'], ['$HRS', 'NAD'], ['$CRT', 'HRG'],
  ['$CRT', 'NST'], ['$CRT', 'SPC'], ['$CRT', 'KHA'], ['$PZA', 'FST'], ['$PZA', 'YAM'], ['$PZA', 'TVK'], ['$PZA', 'ENV'],
  ['SRG', 'NST'],
  // retune: transport lines and new links
  ['DBT', 'TRT'], ['TRE', 'TRT'], ['PAL', 'TRT'], ['TAO', 'NST'], ['MNG', 'TRT'], ['PPR', 'NST'], ['FST', 'TRT'],
  ['GRN', 'MLT'], ['CRF', 'MLT'], ['TAO', 'MLT'], ['PPR', 'TAO'], ['PPR', 'BUD'],
  // retune: transport lines and new links
  ['NAD', 'WRS'], ['NAD', 'ARC'],
  // retune: transport lines and new links
  ['BUD', 'MLT'], ['MSQ', 'SHP'], ['BZR', 'SHP'], ['BOU', 'OXG'], ['PPR', 'CRF'], ['PPR', 'SHP'], ['KMS', 'TAO'],
  ['BZR', 'TAO'], ['BZR', 'BUD'], ['KMS', 'BUD'],
  // retune: transport lines and new links
  ['KMS', 'SHP'], ['MRC', 'TAO'], ['MRC', 'BUD'], ['MNG', 'OXG'], ['PPR', 'KLN'], ['KMS', 'CRF'], ['FST', 'OXG'],
  ['BZR', 'CRF'], ['PAL', 'OXG'], ['DBT', 'OXG'],
  // retune: transport lines and new links
  ['ORB', 'ORK'], ['KHS', 'ORK'], ['KHS', 'YAM'], ['ORF', 'ORK'], ['KHA', 'HRD'], ['TVK', 'YAM'], ['HNT', 'HRD'],
  ['HNT', 'EGL'], ['SPC', 'ORD'], ['SPC', 'GER'], ['ORB', 'YAM'], ['ORF', 'HRD'], ['TVK', 'EGL'], ['KHA', 'YAM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
