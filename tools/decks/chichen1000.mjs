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
  summary: 'mean + 1 SD of reshuffles before a win is 5.0 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1000,
};

export const areas = {
  castillo: [
    ['CAS', 'El Castillo', 0.5, 3], ['SRP', 'The serpent of light', 0.5, 2, 'pm'], ['CHO', 'The chirping echo', 0.5, 3],
    ['INR', 'The jaguar throne inside', 0.5, 3], ['VNS', 'Venus platform', 0.5, 3],
  ],
  ballcourt: [
    ['BLC', 'The Great Ballcourt', 0.5, 3], ['GME', 'A ball game', 0.5, 2, 'pm'], ['RNG', 'The stone rings', 0.5, 3],
    ['JGT', 'The Temple of the Jaguars', 0.5, 3], ['TZP', 'The skull rack', 0.5, 3],
  ],
  warriors: [
    ['WRR', 'The Temple of the Warriors', 0.5, 2], ['CHM', 'The chacmool', 0.5, 3], ['THC', 'The Thousand Columns', 0.5, 3],
    ['MKT', 'The market hall', 0.5, 2, 'am'], ['STB', 'The steam bath', 0.5, 3],
  ],
  cenote: [
    ['CNT', 'The Sacred Cenote', 0.5, 2], ['OFR', 'Offerings of jade and gold', 0.5, 2, 'am'], ['SCB', 'The sacbe to the cenote', 0.5, 2],
    ['XTL', 'Cenote Xtoloc', 0.5, 2], ['PRY', 'Praying for rain to Chaac', 0.5, 2],
  ],
  oldChichen: [
    ['CRC', 'The Caracol observatory', 0.5, 3], ['STR', 'Watching Venus rise', 0.5, 2, 'am'], ['NNS', 'The Nunnery', 0.5, 3],
    ['IGL', 'La Iglesia\'s Chaac masks', 0.5, 3], ['ACK', 'Akab Dzib', 0.5, 3], ['OSR', 'The Ossuary', 0.5, 3],
  ],
  town: [
    ['HSE', 'Thatched houses', 0.5, 3], ['SLT', 'Salt traders', 0.5, 3], ['CCO', 'Cacao', 0.5, 3],
    ['HNY', 'Stingless bee honey', 0.5, 3], ['WEV', 'Cotton weavers', 0.5, 3], ['FST', 'A feast', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['BLK', 'The Balankanche cave', 1, 2], ['IKK', 'Cenote Ik Kil', 1, 3], ['EKB', 'Ek\' Balam', 1, 2], ['ISC', 'Isla Cerritos port', 1, 2],
    ['YXN', 'Yaxuná', 1, 2], ['UXM', 'Uxmal', 1, 2], ['COB', 'Cobá', 1, 2], ['SLP', 'The salt flats', 1, 2],
  ],
  transport: [
    ['$SAC', 'A sacbe', 0.5, 3], ['$CNO', 'A trading canoe', 0.5, 2], ['$LTR', 'A litter', 0.5, 2],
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
