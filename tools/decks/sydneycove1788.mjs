// Sydney Cove (1788) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Warrane, the cove on Gadigal country where the First Fleet landed convicts and marines in January 1788: the tents
// and huts, the governor's house, the hungry first year, and the Eora people whose land it was.
// Sources: the journals of Watkin Tench, Arthur Phillip and others; Eora history.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SydneyCove1788Deck',
  title: 'Sydney Cove',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.18, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1788,
};

export const areas = {
  cove: [
    ['CVE', 'Warrane, Sydney Cove', 0.5, 4], ['TNK', 'The Tank Stream', 0.5, 4], ['LND', 'The First Fleet landing', 0.5, 4, 'am'],
    ['FLG', 'The flag raising', 0.5, 4], ['SHP', 'The ships at anchor', 0.5, 4],
  ],
  government: [
    ['GVH', 'Governor Phillip\'s canvas house', 0.5, 4], ['GVG', 'The governor\'s garden', 0.5, 4], ['STR', 'The stores', 0.5, 4],
    ['HSP', 'The hospital', 0.5, 4], ['CRT', 'The court', 0.5, 4],
  ],
  rocks: [
    ['RCK', 'The Rocks', 0.5, 4], ['CNV', 'Convict huts', 0.5, 4], ['WRK', 'Work gangs', 0.5, 2, 'am'],
    ['BRK', 'Brickmaking', 0.5, 4], ['DWS', 'Dawes Point observatory', 0.5, 4],
  ],
  eora: [
    ['GDG', 'The Gadigal', 0.5, 4], ['BNL', 'Bennelong', 0.5, 4], ['FSH', 'Women fishing from nawi canoes', 0.5, 3, 'am'],
    ['ENG', 'Rock engravings', 0.5, 4], ['FIR', 'Fires along the shore', 0.5, 3, 'pm'], ['SMP', 'Smallpox', 0.5, 4],
  ],
  harbour: [
    ['BNG', 'Bennelong Point', 0.5, 4], ['GRD', 'Garden Island', 0.5, 4], ['FRM', 'Farm Cove', 0.5, 4],
    ['PNP', 'Pinchgut island', 0.5, 4], ['HRB', 'The harbour', 0.5, 4, 'pm'],
  ],
  camp: [
    ['MRN', 'The marines\' camp', 0.5, 4], ['DRL', 'Drill', 0.5, 4, 'am'], ['HNG', 'Hunger rations', 0.5, 4],
    ['TNC', 'Watkin Tench\'s journal', 0.5, 4], ['SNG', 'Songs in the evening', 0.5, 4, 'pm'], ['THF', 'Thieves in the stores', 0.5, 4],
  ],
  dayTrips: [
    ['BTB', 'Botany Bay', 1, 4], ['RSH', 'Rose Hill farm', 1, 3], ['MNL', 'Manly', 1, 4], ['BKB', 'Broken Bay', 1, 4],
    ['PRR', 'The Parramatta river', 1, 4], ['NRF', 'Norfolk Island ship', 1, 4], ['BLM', 'The Blue Mountains seen from afar', 1, 4],
    ['LPR', 'La Pérouse\'s camp', 1, 4],
  ],
  transport: [
    ['$ROW', 'A rowing boat', 0.5, 4], ['$WLK', 'A bush track', 0.5, 4], ['$NAW', 'A nawi canoe', 0.5, 4],
  ],
};

export const links = [
  ['cove', 'government'], ['cove', 'rocks'], ['cove', 'camp'], ['government', 'camp'], ['rocks', 'harbour'], ['harbour', 'eora'],
  ['government', 'harbour'], ['eora', 'camp'],
  ['$ROW', 'harbour'], ['$ROW', 'MNL'], ['$ROW', 'PRR'], ['$ROW', 'BKB'], ['$ROW', 'NRF'], ['$WLK', 'BTB'], ['$WLK', 'RSH'],
  ['$WLK', 'LPR'], ['$WLK', 'BLM'], ['$WLK', 'camp'], ['$NAW', 'eora'], ['$NAW', 'MNL'], ['$NAW', 'harbour'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
