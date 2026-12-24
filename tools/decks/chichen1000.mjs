// Chichén Itzá (1000) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City
// deck under Mesoamerica. Not balanced yet.
// The northern Yucatán city at its height: the Castillo pyramid of Kukulcán, the Great Ballcourt, the Temple of the
// Warriors, the Caracol observatory and the Sacred Cenote, with Maya and central Mexican styles side by side.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ChichenItza1000Deck',
  title: 'Chichén Itzá',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 4.4 (mean 1.37, 3.6% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1000,
};

export const areas = {
  castillo: [
    ['CAS', 'El Castillo', 0.5, 2], ['SRP', 'The serpent of light', 0.5, 1, 'pm'], ['CHO', 'The chirping echo', 0.5, 2],
    ['INR', 'The jaguar throne inside', 0.5, 2], ['VNS', 'Venus platform', 0.5, 2],
  ],
  ballcourt: [
    ['BLC', 'The Great Ballcourt', 0.5, 2], ['GME', 'A ball game', 0.5, 1, 'pm'], ['RNG', 'The stone rings', 0.5, 2],
    ['JGT', 'The Temple of the Jaguars', 0.5, 2], ['TZP', 'The skull rack', 0.5, 2],
    ['PEJ', 'The Platform of the Eagles and Jaguars', 0.5, 2],
    ['TBM', 'The Temple of the Bearded Man', 0.5, 2],
  ],
  warriors: [
    ['WRR', 'The Temple of the Warriors', 0.5, 1], ['CHM', 'The chacmool', 0.5, 1], ['THC', 'The Thousand Columns', 0.5, 2],
    ['MKT', 'The market hall', 0.5, 1, 'am'], ['STB', 'The steam bath', 0.5, 2],
  ],
  cenote: [
    ['CNT', 'The Sacred Cenote', 0.5, 1], ['OFR', 'Offerings of jade and gold', 0.5, 1, 'am'], ['SCB', 'The sacbe to the cenote', 0.5, 1],
    ['XTL', 'Cenote Xtoloc', 0.5, 2], ['PRY', 'Praying for rain to Chaac', 0.5, 1],
  ],
  oldChichen: [
    ['CRC', 'The Caracol observatory', 0.5, 2], ['STR', 'Watching Venus rise', 0.5, 1, 'am'], ['NNS', 'The Nunnery', 0.5, 2],
    ['IGL', 'La Iglesia\'s Chaac masks', 0.5, 2], ['ACK', 'Akab Dzib', 0.5, 2], ['OSR', 'The Ossuary', 0.5, 2],
    ['RDH', 'The Red House', 0.5, 2],
    ['GIS', 'The Initial Series group', 0.5, 2],
  ],
  town: [
    ['HSE', 'Thatched houses', 0.5, 2], ['SLT', 'Salt traders', 0.5, 2], ['CCO', 'Cacao', 0.5, 2],
    ['HNY', 'Stingless bee honey', 0.5, 1], ['WEV', 'Cotton weavers', 0.5, 1], ['FST', 'A feast', 0.5, 1, 'pm'],
  ],
  dayTrips: [
    ['IKK', 'Cenote Ik Kil', 1, 2], ['EKB', 'Ek\' Balam', 1, 2], ['ISC', 'Isla Cerritos port', 1, 2],
    ['YXN', 'Yaxuná', 1, 2], ['UXM', 'Uxmal', 1, 1], ['COB', 'Cobá', 1, 2], ['SLP', 'The salt flats', 1, 2],
  ],
  blk: [['BLK', 'The Balankanche cave', 1, 1]],
  transport: [
    ['$SAC', 'A sacbe', 0.5, 2], ['$CNO', 'A trading canoe', 0.5, 1], ['$LTR', 'A litter', 0.5, 1],
  ],
};

export const links = [
  ['VNS', 'TZP'], ['INR', 'JGT'], ['SRP', 'STB'], ['VNS', 'CHM'], ['VNS', 'SCB'], ['CHO', 'XTL'], ['CHO', 'OSR'],
  ['SRP', 'STR'], ['MKT', 'CCO'], ['THC', 'SLT'], ['ACK', 'CCO'], ['CRC', 'SLT'], ['TZP', 'CCO'], ['JGT', 'SLT'],
  ['$SAC', 'XTL'], ['$SAC', 'HSE'], ['$SAC', 'YXN'], ['$SAC', 'COB'], ['$SAC', 'EKB'], ['$SAC', 'IKK'], ['$CNO', 'ISC'],
  ['$CNO', 'SLP'], ['$LTR', 'SRP'], ['$LTR', 'ACK'], ['$LTR', 'BLK'], ['$LTR', 'UXM'], ['$LTR', 'IKK'], ['BLK', 'IKK'],
  ['YXN', 'COB'], ['XTL', 'IKK'], ['ISC', 'SLP'], ['$CNO', 'HSE'],
  // retune: transport lines and new links
  ['XTL', 'STR'], ['XTL', 'CRC'], ['MKT', 'SLT'], ['XTL', 'OSR'], ['INR', 'TZP'], ['CAS', 'STB'], ['CHO', 'STB'],
  ['CAS', 'TZP'], ['STB', 'CCO'], ['INR', 'STB'], ['THC', 'CCO'], ['CHO', 'TZP'],
  // retune: transport lines and new links
  ['BLK', 'HSE'], ['YXN', 'NNS'], ['EKB', 'HSE'], ['COB', 'HSE'], ['ISC', 'HSE'], ['UXM', 'NNS'], ['SLP', 'HSE'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
