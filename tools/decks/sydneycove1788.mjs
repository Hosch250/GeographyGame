// Sydney Cove (1788) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Warrane, the cove on Gadigal country where the First Fleet landed convicts and marines in January 1788: the tents
// and huts, the governor's house, the hungry first year, and the Eora people whose land it was.
// Sources: the journals of Watkin Tench, Arthur Phillip and others; Eora history.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SydneyCove1788Deck',
  title: 'Sydney Cove',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 4.0 (mean 1.32, 2.8% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1788,
};

export const areas = {
  cove: [
    ['CVE', 'Warrane, Sydney Cove', 0.5, 2], ['TNK', 'The Tank Stream', 0.5, 1], ['LND', 'The First Fleet landing', 0.5, 1, 'am'],
    ['FLG', 'The flag raising', 0.5, 1], ['SHP', 'The ships at anchor', 0.5, 1],
  ],
  government: [
    ['GVH', 'Governor Phillip\'s canvas house', 0.5, 2], ['GVG', 'The governor\'s garden', 0.5, 2], ['STR', 'The stores', 0.5, 2],
    ['HSP', 'The hospital', 0.5, 2], ['CRT', 'The court', 0.5, 1],
  ],
  rocks: [
    ['RCK', 'The Rocks', 0.5, 1], ['CNV', 'Convict huts', 0.5, 2], ['WRK', 'Work gangs', 0.5, 1, 'am'],
    ['BRK', 'Brickmaking', 0.5, 2], ['DWS', 'Dawes Point observatory', 0.5, 2],
    ['CKB', 'Cockle Bay', 0.5, 1],
  ],
  eora: [
    ['GDG', 'The Gadigal', 0.5, 2], ['BNL', 'Bennelong', 0.5, 2], ['FSH', 'Women fishing from nawi canoes', 0.5, 1, 'am'],
    ['ENG', 'Rock engravings', 0.5, 2], ['FIR', 'Fires along the shore', 0.5, 1, 'pm'], ['SMP', 'Smallpox', 0.5, 1],
  ],
  harbour: [
    ['BNG', 'Bennelong Point', 0.5, 2], ['GRD', 'Garden Island', 0.5, 2], ['FRM', 'Farm Cove', 0.5, 2],
    ['PNP', 'Pinchgut island', 0.5, 2], ['HRB', 'The harbour', 0.5, 2, 'pm'],
    ['WLM', 'Woolloomooloo', 0.5, 2],
    ['CMP', 'Camp Cove', 0.5, 2],
    ['STH', 'South Head', 0.5, 2],
    ['RSB', 'Rose Bay', 0.5, 2],
    ['SHK', 'Shark Island', 0.5, 2],
  ],
  camp: [
    ['MRN', 'The marines\' camp', 0.5, 1], ['DRL', 'Drill', 0.5, 1, 'am'], ['HNG', 'Hunger rations', 0.5, 2],
    ['TNC', 'Watkin Tench\'s journal', 0.5, 1], ['SNG', 'Songs in the evening', 0.5, 1, 'pm'], ['THF', 'Thieves in the stores', 0.5, 2],
  ],
  dayTrips: [
    ['BTB', 'Botany Bay', 1, 2], ['RSH', 'Rose Hill farm', 1, 2], ['MNL', 'Manly', 1, 2], ['BKB', 'Broken Bay', 1, 2],
    ['PRR', 'The Parramatta river', 1, 2], ['BLM', 'The Blue Mountains seen from afar', 1, 2],
    ['LPR', 'La Pérouse\'s camp', 1, 2],
  ],
  nrf: [['NRF', 'Norfolk Island ship', 1, 1]],
  transport: [
    ['$ROW', 'A rowing boat', 0.5, 1], ['$WLK', 'A bush track', 0.5, 2], ['$NAW', 'A nawi canoe', 0.5, 1],
  ],
};

export const links = [
  ['FLG', 'GVH'], ['LND', 'HSP'], ['LND', 'WRK'], ['CVE', 'CNV'], ['LND', 'SNG'], ['CVE', 'THF'], ['STR', 'THF'],
  ['HSP', 'SNG'], ['DWS', 'BNG'], ['WRK', 'FRM'], ['BNG', 'BNL'], ['PNP', 'FIR'], ['GVG', 'FRM'], ['STR', 'BNG'],
  ['GDG', 'HNG'], ['SMP', 'MRN'], ['$ROW', 'HRB'], ['$ROW', 'MNL'], ['$ROW', 'PRR'], ['$ROW', 'BKB'], ['$ROW', 'NRF'],
  ['$WLK', 'BTB'], ['$WLK', 'RSH'], ['$WLK', 'LPR'], ['$WLK', 'BLM'], ['$WLK', 'TNC'], ['$NAW', 'ENG'], ['$NAW', 'MNL'],
  ['$NAW', 'HRB'],
  // retune: transport lines and new links
  ['STR', 'HNG'], ['WRK', 'SNG'], ['CNV', 'SNG'], ['STR', 'MRN'], ['HSP', 'WRK'], ['SMP', 'BNG'], ['STR', 'DRL'],
  ['CRT', 'THF'], ['STR', 'TNC'], ['CRT', 'MRN'], ['CRT', 'HNG'], ['CRT', 'DRL'],
  // retune: transport lines and new links
  ['BTB', 'BRK'], ['RSH', 'HRB'], ['BKB', 'ENG'], ['PRR', 'HRB'], ['NRF', 'HRB'], ['BLM', 'RCK'], ['LPR', 'BRK'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['STR', 'HNG'], ['WRK', 'SNG'], ['CNV', 'SNG'], ['STR', 'MRN'], ['HSP', 'WRK'], ['SMP', 'BNG'], ['STR', 'DRL'], ['CRT', 'THF'],
  ['STR', 'TNC'], ['CRT', 'MRN'], ['CRT', 'HNG'], ['CRT', 'DRL'], ['BLM', 'RCK'], ['LPR', 'BRK'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
