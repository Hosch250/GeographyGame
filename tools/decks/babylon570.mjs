// Babylon (570 BC) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Nebuchadnezzar II's Babylon at its height: the Ishtar Gate and the Processional Way, the Esagila and its ziggurat,
// the palaces, the Euphrates bridge, and the exiles from Judah. Whether the hanging gardens stood here is argued over.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Babylon570BCDeck',
  title: 'Babylon',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.98, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: -570,
};

export const areas = {
  ishtar: [
    ['ISH', 'The Ishtar Gate', 0.5, 2], ['PRO', 'The Processional Way', 0.5, 2], ['LIO', 'The lion reliefs', 0.5, 2],
    ['AKT', 'The Akitu festival', 0.5, 1, 'am'], ['NIN', 'Temple of Ninmakh', 0.5, 2],
  ],
  palaces: [
    ['SPL', 'The Southern Palace', 0.5, 2], ['THR', 'The throne room', 0.5, 2], ['NPL', 'The Northern Palace', 0.5, 1],
    ['HNG', 'The hanging gardens?', 0.5, 2], ['MUS', 'The palace museum of old statues', 0.5, 1], ['AUD', 'An audience with Nebuchadnezzar', 0.5, 1, 'am'],
  ],
  esagila: [
    ['ESG', 'The Esagila', 0.5, 1], ['MRD', 'The statue of Marduk', 0.5, 1], ['ETM', 'Etemenanki, the ziggurat', 0.5, 1],
    ['PRS', 'The priests\' offerings', 0.5, 1, 'am'], ['STR', 'The astronomers\' diaries', 0.5, 1, 'pm'], ['DIV', 'A diviner reading omens', 0.5, 2],
  ],
  river: [
    ['BRG', 'The Euphrates bridge', 0.5, 2], ['QAY', 'The river quays', 0.5, 2], ['KAR', 'The karum market', 0.5, 1, 'am'],
    ['BOT', 'Round reed boats', 0.5, 2], ['EGB', 'The Egibi family bank', 0.5, 2], ['WAL', 'The river walls', 0.5, 2],
  ],
  quarters: [
    ['MRK', 'The Merkes houses', 0.5, 2], ['SCR', 'A scribal school', 0.5, 2], ['TAV', 'A beer house', 0.5, 1, 'pm'],
    ['JUD', 'The Judean exiles', 0.5, 2], ['AKD', 'The Ishtar temple of Akkad', 0.5, 2], ['BRK', 'Brickmakers stamping the king\'s name', 0.5, 2],
  ],
  walls: [
    ['INW', 'The inner walls', 0.5, 2], ['OTW', 'The outer walls', 0.5, 2], ['MOA', 'The moat', 0.5, 2],
    ['SUM', 'The summer palace', 0.5, 2], ['GTE', 'The Enlil gate', 0.5, 2],
  ],
  dayTrips: [
    ['BOR', 'Borsippa\'s ziggurat', 1, 2], ['SIP', 'Sippar', 1, 2], ['NIP', 'Nippur', 1, 2],
    ['CUT', 'Kutha', 1, 2], ['MED', 'The Median Wall', 1, 2], 
    ['DIL', 'Dilbat', 1, 2],
  ],
  gates: [
    ['URS', 'The Urash gate', 0.5, 2],
    ['MDG', 'The Marduk gate', 0.5, 1],
    ['ZAB', 'The Zababa gate', 0.5, 2],
  ],
  temples: [
    ['NNR', 'The temple of Ninurta', 0.5, 1],
    ['GUL', 'The temple of Gula', 0.5, 1],
    ['NSK', 'The temple of Nabû of the tablets', 0.5, 2],
  ],
  westBank: [
    ['WCT', 'The western city', 0.5, 1],
  ],
  ksh: [['KSH', 'Kish', 0.5, 1]],
  dte: [['DTE', 'The date groves', 0.5, 1]],
  cnl: [['CNL', 'The royal canal', 0.5, 1]],
  transport: [
    ['$BOT', 'A river boat', 0.5, 2], ['$DNK', 'A donkey', 0.5, 2], ['$CHR', 'A chariot', 0.5, 1],
  ],
};

export const links = [
  ['ISH', 'HNG'], ['PRO', 'AUD'], ['NIN', 'DIV'], ['PRO', 'STR'], ['LIO', 'INW'], ['ISH', 'MOA'], ['ETM', 'KAR'],
  ['STR', 'QAY'], ['DIV', 'SCR'], ['STR', 'MRK'], ['EGB', 'MRK'], ['WAL', 'AKD'], ['THR', 'WAL'], ['AUD', 'EGB'],
  ['BRK', 'GTE'], ['JUD', 'INW'], ['$BOT', 'BOT'], ['$BOT', 'BOR'], ['$BOT', 'SIP'], ['$BOT', 'NIP'], ['$BOT', 'CNL'],
  ['$DNK', 'BRK'], ['$DNK', 'DTE'], ['$DNK', 'CUT'], ['$DNK', 'KSH'], ['$CHR', 'SUM'], ['$CHR', 'AKT'], ['$CHR', 'MED'],
  ['$CHR', 'KSH'], ['ZAB', 'OTW'], ['URS', 'GTE'], ['NNR', 'BRK'], ['NSK', 'AKD'], ['NNR', 'DIV'], ['NSK', 'STR'],
  ['WCT', 'BRG'], ['URS', 'DIL'], ['ZAB', 'KSH'], ['ZAB', '$CHR'], ['MDG', '$DNK'], ['DIL', '$DNK'],
  // retune: transport lines and new links
  ['AUD', 'NSK'], ['THR', 'NSK'], ['NIN', 'AKD'], ['LIO', 'HNG'], ['EGB', 'TAV'], ['EGB', 'SCR'], ['EGB', 'AKD'],
  ['SPL', 'NSK'], ['PRO', 'HNG'], ['PRO', 'NSK'], ['ISH', 'SPL'], ['ISH', 'AUD'],
  // retune: transport lines and new links
  ['BOR', 'URS'], ['SIP', 'ISH'], ['NIP', 'MDG'], ['CUT', 'ZAB'], ['MED', 'ISH'], ['CNL', 'QAY'], ['DTE', 'WCT'],
  ['BOR', 'WCT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
