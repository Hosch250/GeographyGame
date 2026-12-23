// Constantinople (537) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City
// deck under the Byzantine Empire. Not balanced yet.
// Justinian's capital the year Hagia Sophia was dedicated, five years after the Nika riots burned the centre: the
// Great Palace, the Hippodrome and its factions, the cisterns, the walls of Theodosius and the Golden Horn.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Constantinople537Deck',
  title: 'Constantinople',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.18, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 537,
};

export const areas = {
  augustaeum: [
    ['HSO', 'Hagia Sophia\'s dedication', 0.5, 4], ['DOM', 'Under the great dome', 0.5, 4], ['AUG', 'The Augustaeum square', 0.5, 4],
    ['MIL', 'The Milion', 0.5, 4], ['HIR', 'Hagia Irene', 0.5, 4], ['STE', 'Justinian\'s statue', 0.5, 4],
  ],
  palace: [
    ['CHA', 'The Chalke gate', 0.5, 4], ['PAL', 'The Great Palace', 0.5, 4], ['MOS', 'The palace mosaics', 0.5, 4],
    ['AUD', 'An audience with Justinian and Theodora', 0.5, 3, 'am'], ['SER', 'Sergius and Bacchus', 0.5, 4], ['BUK', 'The Boukoleon harbour', 0.5, 4],
  ],
  hippodrome: [
    ['HIP', 'Chariot races', 0.5, 3, 'pm'], ['BLU', 'The Blues', 0.5, 4], ['GRN', 'The Greens', 0.5, 4],
    ['SPN', 'The serpent column', 0.5, 4], ['OBE', 'The obelisk of Theodosius', 0.5, 4], ['KAT', 'The imperial box', 0.5, 4],
  ],
  mese: [
    ['MES', 'The Mese', 0.5, 4], ['CON', 'The Forum of Constantine', 0.5, 4], ['SLK', 'The silk workshops', 0.5, 4, 'am'],
    ['TAU', 'The Forum of Theodosius', 0.5, 4], ['BAZ', 'The Artopoleia bakers', 0.5, 4, 'am'], ['ZEU', 'The Baths of Zeuxippus', 0.5, 4, 'pm'],
  ],
  cisterns: [
    ['BAS', 'The Basilica Cistern', 0.5, 4], ['PHI', 'The cistern of Philoxenos', 0.5, 4], ['VAL', 'The Aqueduct of Valens', 0.5, 4],
    ['APO', 'The Holy Apostles', 0.5, 4], ['HOS', 'The hospital of Sampson', 0.5, 4],
  ],
  goldenHorn: [
    ['HRN', 'The Golden Horn quays', 0.5, 4], ['VEN', 'Foreign merchants', 0.5, 4], ['NEO', 'The Neorion dockyard', 0.5, 4],
    ['CHN', 'The harbour chain', 0.5, 4], ['FSH', 'The fish market', 0.5, 3, 'am'],
  ],
  walls: [
    ['GLD', 'The Golden Gate', 0.5, 4], ['LND', 'The land walls', 0.5, 4], ['STD', 'The monastery of Stoudios', 0.5, 4],
    ['BLA', 'Blachernae', 0.5, 4],
  ],
  dayTrips: [
    ['BOS', 'Up the Bosphorus', 1, 3], ['CHL', 'Chalcedon', 1, 3], ['PRI', 'The Princes\' Islands', 1, 3],
    ['HEB', 'The Hebdomon parade ground', 1, 3], ['NIC', 'Nicomedia', 1, 3], ['BLK', 'To the Black Sea mouth', 1, 3],
    ['SEL', 'Selymbria', 1, 3], ['ANA', 'Hunting in Bithynia', 1, 3],
  ],
  transport: [
    ['$FRY', 'A Bosphorus ferry', 0.5, 3], ['$LIT', 'A litter', 0.5, 4], ['$HRS', 'A horse along the Via Egnatia', 0.5, 3],
  ],
};

export const links = [
  ['augustaeum', 'palace'], ['augustaeum', 'hippodrome'], ['augustaeum', 'mese'], ['palace', 'hippodrome'],
  ['mese', 'cisterns'], ['mese', 'goldenHorn'], ['cisterns', 'walls'], ['mese', 'walls'], ['augustaeum', 'goldenHorn'],
  ['$FRY', 'goldenHorn'], ['$FRY', 'BUK'], ['$FRY', 'BOS'], ['$FRY', 'CHL'], ['$FRY', 'PRI'], ['$FRY', 'BLK'], ['$FRY', 'NIC'],
  ['$LIT', 'augustaeum'], ['$LIT', 'mese'], ['$LIT', 'palace'], ['$HRS', 'walls'], ['$HRS', 'HEB'], ['$HRS', 'SEL'], ['$HRS', 'ANA'],
  ['BOS', 'BLK'], ['CHL', 'PRI'], ['NIC', 'ANA'], ['HEB', 'SEL'], ['HEB', 'walls'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
