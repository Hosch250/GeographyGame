// Constantinople (537) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City
// deck under the Byzantine Empire. Not balanced yet.
// Justinian's capital the year Hagia Sophia was dedicated, five years after the Nika riots burned the centre: the
// Great Palace, the Hippodrome and its factions, the cisterns, the walls of Theodosius and the Golden Horn.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Constantinople537Deck',
  title: 'Constantinople',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 3.1 (mean 1.04, 1.6% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 537,
};

export const areas = {
  augustaeum: [
    ['HSO', 'Hagia Sophia\'s dedication', 0.5, 2], ['DOM', 'Under the great dome', 0.5, 2], ['AUG', 'The Augustaeum square', 0.5, 2],
    ['MIL', 'The Milion', 0.5, 2], ['HIR', 'Hagia Irene', 0.5, 2], ['STE', 'Justinian\'s statue', 0.5, 2],
    ['BKS', 'The Basilica\'s booksellers', 0.5, 2],
  ],
  palace: [
    ['CHA', 'The Chalke gate', 0.5, 2], ['PAL', 'The Great Palace', 0.5, 2], ['MOS', 'The palace mosaics', 0.5, 2],
    ['AUD', 'An audience with Justinian and Theodora', 0.5, 1, 'am'], ['SER', 'Sergius and Bacchus', 0.5, 2], ['BUK', 'The Boukoleon harbour', 0.5, 2],
    ['MAG', 'The Magnaura', 0.5, 2],
  ],
  hippodrome: [
    ['HIP', 'Chariot races', 0.5, 1, 'pm'], ['BLU', 'The Blues', 0.5, 2], ['GRN', 'The Greens', 0.5, 2],
    ['SPN', 'The serpent column', 0.5, 2], ['OBE', 'The obelisk of Theodosius', 0.5, 2], ['KAT', 'The imperial box', 0.5, 2],
  ],
  mese: [
    ['MES', 'The Mese', 0.5, 2], ['CON', 'The Forum of Constantine', 0.5, 2], ['SLK', 'The silk workshops', 0.5, 1, 'am'],
    ['TAU', 'The Forum of Theodosius', 0.5, 2], ['BAZ', 'The Artopoleia bakers', 0.5, 1, 'am'], ['ZEU', 'The Baths of Zeuxippus', 0.5, 1, 'pm'],
    ['BOU', 'The Forum of the Ox', 0.5, 2],
    ['ARC', 'The Forum of Arcadius', 0.5, 2],
    ['PHD', 'The Philadelphion', 0.5, 1],
  ],
  cisterns: [
    ['BAS', 'The Basilica Cistern', 0.5, 2], ['PHI', 'The cistern of Philoxenos', 0.5, 2], ['VAL', 'The Aqueduct of Valens', 0.5, 2],
    ['APO', 'The Holy Apostles', 0.5, 2], ['HOS', 'The hospital of Sampson', 0.5, 2],
    ['AET', 'The Cistern of Aetius', 0.5, 2],
    ['ASP', 'The Cistern of Aspar', 0.5, 2],
    ['POL', 'St Polyeuktos', 0.5, 2],
  ],
  goldenHorn: [
    ['HRN', 'The Golden Horn quays', 0.5, 1], ['VEN', 'Foreign merchants', 0.5, 1], ['NEO', 'The Neorion dockyard', 0.5, 2],
    ['CHN', 'The harbour chain', 0.5, 1], ['FSH', 'The fish market', 0.5, 1, 'am'],
    ['SYK', 'Sykai across the Horn', 0.5, 1],
  ],
  walls: [
    ['GLD', 'The Golden Gate', 0.5, 2], ['LND', 'The land walls', 0.5, 2], ['STD', 'The monastery of Stoudios', 0.5, 1],
    ['BLA', 'Blachernae', 0.5, 1],
    ['MOK', 'The Cistern of Mocius', 0.5, 1],
    ['PEG', 'The spring at Pege', 0.5, 1],
  ],
  dayTrips: [
    ['BOS', 'Up the Bosphorus', 1, 2], ['PRI', 'The Princes\' Islands', 1, 2],
    ['NIC', 'Nicomedia', 1, 2], ['BLK', 'To the Black Sea mouth', 1, 2],
    ['SEL', 'Selymbria', 1, 2], ['ANA', 'Hunting in Bithynia', 1, 2],
    ['PYT', 'The hot springs of Pythia', 1, 2],
    ['LWT', 'The Long Walls of Thrace', 1, 2],
    ['RHE', 'The bridge at Rhegion', 1, 2],
  ],
  marmaraShore: [
    ['JUL', 'The Harbour of Julian', 0.5, 1],
    ['THE', 'The Harbour of Theodosius', 0.5, 1],
  ],
  asianShore: [
    ['CHR', 'Chrysopolis', 0.5, 1],
  ],
  heb: [['HEB', 'The Hebdomon parade ground', 0.5, 1]],
  chl: [['CHL', 'Chalcedon', 0.5, 1]],
  transport: [
    ['$FRY', 'A Bosphorus ferry', 0.5, 2], ['$LIT', 'A litter', 0.5, 1], ['$HRS', 'A horse along the Via Egnatia', 0.5, 1],
  ],
};

export const links = [
  ['DOM', 'MAG'], ['AUG', 'CHA'], ['MIL', 'OBE'], ['BKS', 'KAT'], ['MIL', 'ZEU'], ['BKS', 'MES'], ['MOS', 'KAT'],
  ['PAL', 'SPN'], ['SLK', 'PHI'], ['ZEU', 'BAS'], ['MES', 'NEO'], ['TAU', 'VEN'], ['AET', 'BLA'], ['APO', 'LND'],
  ['ARC', 'MOK'], ['BOU', 'STD'], ['HIR', 'NEO'], ['HSO', 'CHN'], ['$FRY', 'SYK'], ['$FRY', 'BUK'], ['$FRY', 'BOS'],
  ['$FRY', 'CHL'], ['$FRY', 'PRI'], ['$FRY', 'BLK'], ['$FRY', 'NIC'], ['$LIT', 'HSO'], ['$LIT', 'MES'], ['$LIT', 'CHA'],
  ['$HRS', 'GLD'], ['$HRS', 'HEB'], ['$HRS', 'SEL'], ['$HRS', 'ANA'], ['BOS', 'BLK'], ['CHL', 'PRI'], ['NIC', 'ANA'],
  ['HEB', 'SEL'], ['GLD', 'HEB'], ['JUL', 'SER'], ['THE', 'MOS'], ['JUL', 'CON'], ['THE', 'ARC'], ['CHR', 'CHL'],
  ['CHR', '$FRY'], ['PYT', '$FRY'], ['PYT', 'PRI'], ['LWT', 'SEL'], ['LWT', '$HRS'], ['RHE', 'HEB'], ['RHE', '$HRS'],
  // retune: transport lines and new links
  ['BOS', 'CHR'], ['BLK', 'CHR'], ['NIC', 'CHR'], ['ANA', 'CHR'], ['PRI', 'BUK'], ['PYT', 'BUK'], ['SEL', 'GLD'],
  ['RHE', 'GLD'], ['LWT', 'LND'],
  // retune: transport lines and new links
  ['BKS', 'BAS'], ['MIL', 'BAS'], ['STE', 'MAG'], ['HIR', 'HOS'], ['HSO', 'MAG'], ['HSO', 'HOS'], ['AUG', 'MAG'],
  ['CHA', 'ZEU'], ['DOM', 'HOS'], ['PAL', 'KAT'], ['AUG', 'BAS'], ['STE', 'CHA'], ['MAG', 'HOS'], ['MOS', 'SPN'],
  ['MOS', 'OBE'],
  // retune: transport lines and new links
  ['AUD', 'KAT'], ['BLU', 'PHI'], ['MOS', 'HIP'], ['BLU', 'SLK'], ['GRN', 'PHI'], ['PAL', 'OBE'], ['HIP', 'PHI'],
  ['MIL', 'CHA'], ['PAL', 'HIP'], ['OBE', 'SLK'], ['PAL', 'GRN'], ['AUD', 'OBE'],
  // retune: transport lines and new links
  ['AUD', 'SPN'], ['AUD', 'HIP'], ['AUG', 'AUD'], ['MIL', 'KAT'], ['BKS', 'OBE'], ['AUG', 'KAT'], ['BKS', 'BLU'],
  ['BLU', 'CON'],
  // retune: transport lines and new links
  ['SER', 'GRN'], ['STE', 'SPN'], ['STE', 'BLU'], ['STE', 'HIP'], ['HIP', 'CON'], ['SER', 'SPN'], ['SER', 'BLU'],
  ['BUK', 'SPN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
