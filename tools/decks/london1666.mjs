// London (1666) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Europe of 1648. Not balanced yet.
// London in the summer before the Great Fire, the plague just past: old St Paul's, London Bridge with houses on it,
// Pepys at the Navy Office, the coffeehouses and the Royal Society, and the theatres reopened after the Restoration.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'London1666Deck',
  title: 'London',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 10.2 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1666,
};

export const areas = {
  city: [
    ['PAU', 'Old St Paul\'s', 0.5, 4], ['PWK', 'Paul\'s Walk gossip', 0.5, 4, 'am'], ['CHE', 'Cheapside', 0.5, 4],
    ['GLD', 'The Guildhall', 0.5, 4], ['RXC', 'The Royal Exchange', 0.5, 4, 'am'], ['BKS', 'The booksellers of Paternoster Row', 0.5, 4],
  ],
  bridge: [
    ['LBR', 'London Bridge\'s houses', 0.5, 4], ['TRT', 'Traitors\' heads on the gate', 0.5, 4], ['PDL', 'Pudding Lane bakery', 0.5, 4],
    ['FSH', 'Billingsgate', 0.5, 4, 'am'], ['STM', 'The Steelyard', 0.5, 4],
  ],
  tower: [
    ['TWR', 'The Tower', 0.5, 4], ['MNT', 'The Royal Mint', 0.5, 4], ['NAV', 'Pepys at the Navy Office', 0.5, 4, 'am'],
    ['SOL', 'St Olave\'s', 0.5, 4], ['ALL', 'All Hallows tower', 0.5, 4],
  ],
  coffee: [
    ['COF', 'A coffeehouse', 0.5, 4], ['RSC', 'The Royal Society at Gresham', 0.5, 4], ['TAV', 'The Mitre tavern', 0.5, 4, 'pm'],
    ['BEA', 'Bear-baiting at Bankside', 0.5, 4, 'pm'], ['THE', 'The King\'s Theatre', 0.5, 4, 'pm'], ['DUK', 'The Duke\'s Theatre', 0.5, 4, 'pm'],
  ],
  westminster: [
    ['WAB', 'Westminster Abbey', 0.5, 4], ['WHL', 'Whitehall Palace', 0.5, 4], ['BNQ', 'The Banqueting House', 0.5, 4],
    ['PAR', 'Parliament', 0.5, 4], ['STJ', 'Pall Mall in St James\'s Park', 0.5, 4], ['STR', 'The Strand palaces', 0.5, 4],
  ],
  liberties: [
    ['SMF', 'Smithfield market', 0.5, 4, 'am'], ['BRT', 'Bartholomew Fair', 0.5, 4], ['FLE', 'Fleet Street', 0.5, 4],
    ['TMP', 'The Temple', 0.5, 4], ['MRF', 'Moorfields', 0.5, 4], ['BED', 'Bedlam', 0.5, 4],
  ],
  dayTrips: [
    ['GRE', 'Greenwich', 1, 4], ['HMP', 'Hampton Court', 1, 4], ['WIN', 'Windsor', 1, 4], ['DEP', 'Deptford dockyard', 1, 4],
    ['RCH', 'Richmond', 1, 4], ['ISL', 'Islington\'s spas', 1, 4], ['EPS', 'Epsom wells', 1, 4], ['WOO', 'Woolwich', 1, 4],
  ],
  transport: [
    ['$WTM', 'A Thames waterman', 0.5, 4], ['$HCB', 'A hackney coach', 0.5, 4], ['$SDN', 'A sedan chair', 0.5, 4],
  ],
};

export const links = [
  ['city', 'bridge'], ['city', 'coffee'], ['city', 'liberties'], ['bridge', 'tower'], ['tower', 'city'], ['liberties', 'westminster'],
  ['coffee', 'liberties'], ['BEA', 'LBR'], ['STR', 'TMP'],
  ['$WTM', 'bridge'], ['$WTM', 'westminster'], ['$WTM', 'GRE'], ['$WTM', 'DEP'], ['$WTM', 'WOO'], ['$WTM', 'RCH'], ['$WTM', 'HMP'],
  ['$WTM', 'BEA'], ['$HCB', 'WIN'], ['$HCB', 'ISL'], ['$HCB', 'EPS'], ['$HCB', 'liberties'], ['$SDN', 'city'], ['$SDN', 'westminster'],
  ['GRE', 'DEP'], ['DEP', 'WOO'], ['HMP', 'RCH'], ['HMP', 'WIN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
