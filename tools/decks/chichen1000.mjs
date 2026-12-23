// Chichén Itzá (1000) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City
// deck under Mesoamerica. Not balanced yet.
// The northern Yucatán city at its height: the Castillo pyramid of Kukulcán, the Great Ballcourt, the Temple of the
// Warriors, the Caracol observatory and the Sacred Cenote, with Maya and central Mexican styles side by side.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ChichenItza1000Deck',
  title: 'Chichén Itzá',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.22, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1000,
};

export const areas = {
  castillo: [
    ['CAS', 'El Castillo', 0.5, 4], ['SRP', 'The serpent of light', 0.5, 3, 'pm'], ['CHO', 'The chirping echo', 0.5, 4],
    ['INR', 'The jaguar throne inside', 0.5, 4], ['VNS', 'Venus platform', 0.5, 4],
  ],
  ballcourt: [
    ['BLC', 'The Great Ballcourt', 0.5, 3], ['GME', 'A ball game', 0.5, 3, 'pm'], ['RNG', 'The stone rings', 0.5, 3],
    ['JGT', 'The Temple of the Jaguars', 0.5, 3], ['TZP', 'The skull rack', 0.5, 3],
  ],
  warriors: [
    ['WRR', 'The Temple of the Warriors', 0.5, 3], ['CHM', 'The chacmool', 0.5, 3], ['THC', 'The Thousand Columns', 0.5, 2],
    ['MKT', 'The market hall', 0.5, 3, 'am'], ['STB', 'The steam bath', 0.5, 3],
  ],
  cenote: [
    ['CNT', 'The Sacred Cenote', 0.5, 3], ['OFR', 'Offerings of jade and gold', 0.5, 3, 'am'], ['SCB', 'The sacbe to the cenote', 0.5, 3],
    ['XTL', 'Cenote Xtoloc', 0.5, 3], ['PRY', 'Praying for rain to Chaac', 0.5, 3],
  ],
  oldChichen: [
    ['CRC', 'The Caracol observatory', 0.5, 4], ['STR', 'Watching Venus rise', 0.5, 3, 'am'], ['NNS', 'The Nunnery', 0.5, 3],
    ['IGL', 'La Iglesia\'s Chaac masks', 0.5, 4], ['ACK', 'Akab Dzib', 0.5, 4], ['OSR', 'The Ossuary', 0.5, 3],
  ],
  town: [
    ['HSE', 'Thatched houses', 0.5, 4], ['SLT', 'Salt traders', 0.5, 4], ['CCO', 'Cacao', 0.5, 4],
    ['HNY', 'Stingless bee honey', 0.5, 4], ['WEV', 'Cotton weavers', 0.5, 3], ['FST', 'A feast', 0.5, 3, 'pm'],
  ],
  dayTrips: [
    ['BLK', 'The Balankanche cave', 1, 3], ['IKK', 'Cenote Ik Kil', 1, 3], ['EKB', 'Ek\' Balam', 1, 3], ['ISC', 'Isla Cerritos port', 1, 3],
    ['YXN', 'Yaxuná', 1, 3], ['UXM', 'Uxmal', 1, 3], ['COB', 'Cobá', 1, 3], ['SLP', 'The salt flats', 1, 3],
  ],
  transport: [
    ['$SAC', 'A sacbe', 0.5, 3], ['$CNO', 'A trading canoe', 0.5, 3], ['$LTR', 'A litter', 0.5, 3],
  ],
};

export const links = [
  ['castillo', 'ballcourt'], ['castillo', 'warriors'], ['castillo', 'cenote'], ['castillo', 'oldChichen'], ['warriors', 'town'],
  ['oldChichen', 'town'], ['ballcourt', 'town'],
  ['$SAC', 'cenote'], ['$SAC', 'town'], ['$SAC', 'YXN'], ['$SAC', 'COB'], ['$SAC', 'EKB'], ['$SAC', 'IKK'], ['$CNO', 'ISC'],
  ['$CNO', 'SLP'], ['$LTR', 'castillo'], ['$LTR', 'oldChichen'], ['$LTR', 'BLK'], ['$LTR', 'UXM'], ['$LTR', 'IKK'],
  ['BLK', 'IKK'], ['YXN', 'COB'], ['IKK', 'cenote'], ['ISC', 'SLP'], ['$CNO', 'town'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
