// Babylon (570 BC) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Nebuchadnezzar II's Babylon at its height: the Ishtar Gate and the Processional Way, the Esagila and its ziggurat,
// the palaces, the Euphrates bridge, and the exiles from Judah. Whether the hanging gardens stood here is argued over.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Babylon570BCDeck',
  title: 'Babylon',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.17, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: -570,
};

export const areas = {
  ishtar: [
    ['ISH', 'The Ishtar Gate', 0.5, 4], ['PRO', 'The Processional Way', 0.5, 4], ['LIO', 'The lion reliefs', 0.5, 4],
    ['AKT', 'The Akitu festival', 0.5, 4, 'am'], ['NIN', 'Temple of Ninmakh', 0.5, 4],
  ],
  palaces: [
    ['SPL', 'The Southern Palace', 0.5, 4], ['THR', 'The throne room', 0.5, 4], ['NPL', 'The Northern Palace', 0.5, 4],
    ['HNG', 'The hanging gardens?', 0.5, 4], ['MUS', 'The palace museum of old statues', 0.5, 4], ['AUD', 'An audience with Nebuchadnezzar', 0.5, 3, 'am'],
  ],
  esagila: [
    ['ESG', 'The Esagila', 0.5, 4], ['MRD', 'The statue of Marduk', 0.5, 4], ['ETM', 'Etemenanki, the ziggurat', 0.5, 4],
    ['PRS', 'The priests\' offerings', 0.5, 4, 'am'], ['STR', 'The astronomers\' diaries', 0.5, 4, 'pm'], ['DIV', 'A diviner reading omens', 0.5, 4],
  ],
  river: [
    ['BRG', 'The Euphrates bridge', 0.5, 4], ['QAY', 'The river quays', 0.5, 4], ['KAR', 'The karum market', 0.5, 4, 'am'],
    ['BOT', 'Round reed boats', 0.5, 4], ['EGB', 'The Egibi family bank', 0.5, 4], ['WAL', 'The river walls', 0.5, 4],
  ],
  quarters: [
    ['MRK', 'The Merkes houses', 0.5, 4], ['SCR', 'A scribal school', 0.5, 4], ['TAV', 'A beer house', 0.5, 4, 'pm'],
    ['JUD', 'The Judean exiles', 0.5, 4], ['AKD', 'The Ishtar temple of Akkad', 0.5, 4], ['BRK', 'Brickmakers stamping the king\'s name', 0.5, 4],
  ],
  walls: [
    ['INW', 'The inner walls', 0.5, 4], ['OTW', 'The outer walls', 0.5, 4], ['MOA', 'The moat', 0.5, 4],
    ['SUM', 'The summer palace', 0.5, 3], ['GTE', 'The Enlil gate', 0.5, 4],
  ],
  dayTrips: [
    ['BOR', 'Borsippa\'s ziggurat', 1, 3], ['KSH', 'Kish', 1, 4], ['SIP', 'Sippar', 1, 3], ['NIP', 'Nippur', 1, 3],
    ['CUT', 'Kutha', 1, 3], ['MED', 'The Median Wall', 1, 3], ['CNL', 'The royal canal', 1, 3], ['DTE', 'The date groves', 1, 3],
  ],
  transport: [
    ['$BOT', 'A river boat', 0.5, 4], ['$DNK', 'A donkey', 0.5, 4], ['$CHR', 'A chariot', 0.5, 4],
  ],
};

export const links = [
  ['ishtar', 'palaces'], ['ishtar', 'esagila'], ['ishtar', 'walls'], ['esagila', 'river'], ['esagila', 'quarters'],
  ['river', 'quarters'], ['palaces', 'river'], ['quarters', 'walls'],
  ['$BOT', 'river'], ['$BOT', 'BOR'], ['$BOT', 'SIP'], ['$BOT', 'NIP'], ['$BOT', 'CNL'], ['$DNK', 'quarters'], ['$DNK', 'DTE'],
  ['$DNK', 'CUT'], ['$DNK', 'KSH'], ['$CHR', 'walls'], ['$CHR', 'ishtar'], ['$CHR', 'MED'], ['$CHR', 'KSH'], ['$CHR', 'SUM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
