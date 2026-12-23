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
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.16, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1666,
};

export const areas = {
  city: [
    ['PAU', 'Old St Paul\'s', 0.5, 3], ['PWK', 'Paul\'s Walk gossip', 0.5, 2, 'am'], ['CHE', 'Cheapside', 0.5, 3],
    ['GLD', 'The Guildhall', 0.5, 3], ['RXC', 'The Royal Exchange', 0.5, 2, 'am'], ['BKS', 'The booksellers of Paternoster Row', 0.5, 3],
  ],
  bridge: [
    ['LBR', 'London Bridge\'s houses', 0.5, 3], ['TRT', 'Traitors\' heads on the gate', 0.5, 3], ['PDL', 'Pudding Lane bakery', 0.5, 3],
    ['FSH', 'Billingsgate', 0.5, 2, 'am'], ['STM', 'The Steelyard', 0.5, 3],
  ],
  tower: [
    ['TWR', 'The Tower', 0.5, 3], ['MNT', 'The Royal Mint', 0.5, 3], ['NAV', 'Pepys at the Navy Office', 0.5, 3, 'am'],
    ['SOL', 'St Olave\'s', 0.5, 3], ['ALL', 'All Hallows tower', 0.5, 3],
  ],
  coffee: [
    ['COF', 'A coffeehouse', 0.5, 3], ['RSC', 'The Royal Society at Gresham', 0.5, 3], ['TAV', 'The Mitre tavern', 0.5, 2, 'pm'],
    ['BEA', 'Bear-baiting at Bankside', 0.5, 2, 'pm'], ['THE', 'The King\'s Theatre', 0.5, 1, 'pm'], ['DUK', 'The Duke\'s Theatre', 0.5, 2, 'pm'],
  ],
  westminster: [
    ['WAB', 'Westminster Abbey', 0.5, 2], ['WHL', 'Whitehall Palace', 0.5, 3], ['BNQ', 'The Banqueting House', 0.5, 3],
    ['PAR', 'Parliament', 0.5, 3], ['STJ', 'Pall Mall in St James\'s Park', 0.5, 3], ['STR', 'The Strand palaces', 0.5, 2],
  ],
  liberties: [
    ['SMF', 'Smithfield market', 0.5, 2, 'am'], ['BRT', 'Bartholomew Fair', 0.5, 3], ['FLE', 'Fleet Street', 0.5, 3],
    ['TMP', 'The Temple', 0.5, 3], ['MRF', 'Moorfields', 0.5, 3], ['BED', 'Bedlam', 0.5, 2],
  ],
  dayTrips: [
    ['GRE', 'Greenwich', 1, 2], ['HMP', 'Hampton Court', 1, 2], ['WIN', 'Windsor', 1, 2], ['DEP', 'Deptford dockyard', 1, 2],
    ['RCH', 'Richmond', 1, 2], ['ISL', 'Islington\'s spas', 1, 2], ['EPS', 'Epsom wells', 1, 2], ['WOO', 'Woolwich', 1, 2],
  ],
  transport: [
    ['$WTM', 'A Thames waterman', 0.5, 3], ['$HCB', 'A hackney coach', 0.5, 2], ['$SDN', 'A sedan chair', 0.5, 2],
  ],
};

export const links = [
  ['city', 'bridge'], ['city', 'coffee'], ['city', 'liberties'], ['bridge', 'tower'], ['tower', 'city'], ['liberties', 'westminster'],
  ['coffee', 'liberties'], ['BEA', 'LBR'], ['STR', 'TMP'],
  ['$WTM', 'bridge'], ['$WTM', 'westminster'], ['$WTM', 'GRE'], ['$WTM', 'DEP'], ['$WTM', 'WOO'], ['$WTM', 'RCH'], ['$WTM', 'HMP'],
  ['$WTM', 'BEA'], ['$HCB', 'WIN'], ['$HCB', 'ISL'], ['$HCB', 'EPS'], ['$HCB', 'liberties'], ['$SDN', 'city'], ['$SDN', 'westminster'],
  ['GRE', 'DEP'], ['DEP', 'WOO'], ['HMP', 'RCH'], ['HMP', 'WIN'],
  // straight from a half-day place to a day trip, as the balanced decks have
  ['NAV', 'DEP'], ['NAV', 'WOO'], ['WHL', 'HMP'], ['MRF', 'ISL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
