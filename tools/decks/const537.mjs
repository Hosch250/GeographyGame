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
  summary: 'mean + 1 SD of reshuffles before a win is 4.8 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 537,
};

export const areas = {
  augustaeum: [
    ['HSO', 'Hagia Sophia\'s dedication', 0.5, 3], ['DOM', 'Under the great dome', 0.5, 3], ['AUG', 'The Augustaeum square', 0.5, 3],
    ['MIL', 'The Milion', 0.5, 3], ['HIR', 'Hagia Irene', 0.5, 3], ['STE', 'Justinian\'s statue', 0.5, 3],
  ],
  palace: [
    ['CHA', 'The Chalke gate', 0.5, 3], ['PAL', 'The Great Palace', 0.5, 3], ['MOS', 'The palace mosaics', 0.5, 3],
    ['AUD', 'An audience with Justinian and Theodora', 0.5, 2, 'am'], ['SER', 'Sergius and Bacchus', 0.5, 3], ['BUK', 'The Boukoleon harbour', 0.5, 3],
  ],
  hippodrome: [
    ['HIP', 'Chariot races', 0.5, 2, 'pm'], ['BLU', 'The Blues', 0.5, 3], ['GRN', 'The Greens', 0.5, 3],
    ['SPN', 'The serpent column', 0.5, 3], ['OBE', 'The obelisk of Theodosius', 0.5, 3], ['KAT', 'The imperial box', 0.5, 3],
  ],
  mese: [
    ['MES', 'The Mese', 0.5, 3], ['CON', 'The Forum of Constantine', 0.5, 3], ['SLK', 'The silk workshops', 0.5, 3, 'am'],
    ['TAU', 'The Forum of Theodosius', 0.5, 3], ['BAZ', 'The Artopoleia bakers', 0.5, 3, 'am'], ['ZEU', 'The Baths of Zeuxippus', 0.5, 3, 'pm'],
  ],
  cisterns: [
    ['BAS', 'The Basilica Cistern', 0.5, 3], ['PHI', 'The cistern of Philoxenos', 0.5, 3], ['VAL', 'The Aqueduct of Valens', 0.5, 3],
    ['APO', 'The Holy Apostles', 0.5, 3], ['HOS', 'The hospital of Sampson', 0.5, 3],
  ],
  goldenHorn: [
    ['HRN', 'The Golden Horn quays', 0.5, 3], ['VEN', 'Foreign merchants', 0.5, 3], ['NEO', 'The Neorion dockyard', 0.5, 3],
    ['CHN', 'The harbour chain', 0.5, 3], ['FSH', 'The fish market', 0.5, 2, 'am'],
  ],
  walls: [
    ['GLD', 'The Golden Gate', 0.5, 3], ['LND', 'The land walls', 0.5, 3], ['STD', 'The monastery of Stoudios', 0.5, 3],
    ['BLA', 'Blachernae', 0.5, 3],
  ],
  dayTrips: [
    ['BOS', 'Up the Bosphorus', 1, 2], ['CHL', 'Chalcedon', 1, 2], ['PRI', 'The Princes\' Islands', 1, 2],
    ['HEB', 'The Hebdomon parade ground', 1, 3], ['NIC', 'Nicomedia', 1, 2], ['BLK', 'To the Black Sea mouth', 1, 2],
    ['SEL', 'Selymbria', 1, 2], ['ANA', 'Hunting in Bithynia', 1, 2],
  ],
  transport: [
    ['$FRY', 'A Bosphorus ferry', 0.5, 3], ['$LIT', 'A litter', 0.5, 3], ['$HRS', 'A horse along the Via Egnatia', 0.5, 2],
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
