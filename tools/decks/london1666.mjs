// London (1666) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Europe of 1648. Not balanced yet.
// London in the summer before the Great Fire, the plague just past: old St Paul's, London Bridge with houses on it,
// Pepys at the Navy Office, the coffeehouses and the Royal Society, and the theatres reopened after the Restoration.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'London1666Deck',
  title: 'London',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 1.08, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1666,
};

export const areas = {
  city: [
    ['PAU', 'Old St Paul\'s', 0.5, 2], ['PWK', 'Paul\'s Walk gossip', 0.5, 1, 'am'], ['CHE', 'Cheapside', 0.5, 2],
    ['GLD', 'The Guildhall', 0.5, 2], ['RXC', 'The Royal Exchange', 0.5, 1, 'am'], ['BKS', 'The booksellers of Paternoster Row', 0.5, 2],
    ['BOW', 'St Mary-le-Bow', 0.5, 2],
    ['LDH', 'Leadenhall market', 0.5, 2],
    ['BAY', 'Baynard\'s Castle', 0.5, 2],
  ],
  bridge: [
    ['LBR', 'London Bridge\'s houses', 0.5, 1], ['TRT', 'Traitors\' heads on the gate', 0.5, 1], ['PDL', 'Pudding Lane bakery', 0.5, 1],
    ['FSH', 'Billingsgate', 0.5, 1, 'am'], ['STM', 'The Steelyard', 0.5, 2],
  ],
  tower: [
    ['TWR', 'The Tower', 0.5, 1], ['MNT', 'The Royal Mint', 0.5, 1], ['NAV', 'Pepys at the Navy Office', 0.5, 1, 'am'],
    ['SOL', 'St Olave\'s', 0.5, 1], ['ALL', 'All Hallows tower', 0.5, 1],
  ],
  coffee: [
    ['COF', 'A coffeehouse', 0.5, 1], ['RSC', 'The Royal Society at Gresham', 0.5, 2], ['TAV', 'The Mitre tavern', 0.5, 1, 'pm'],
    ['BEA', 'Bear-baiting at Bankside', 0.5, 1, 'pm'], ['THE', 'The King\'s Theatre', 0.5, 1, 'pm'], ['DUK', 'The Duke\'s Theatre', 0.5, 1, 'pm'],
  ],
  westminster: [
    ['WAB', 'Westminster Abbey', 0.5, 2], ['WHL', 'Whitehall Palace', 0.5, 2], ['BNQ', 'The Banqueting House', 0.5, 1],
    ['PAR', 'Parliament', 0.5, 2], ['STJ', 'Pall Mall in St James\'s Park', 0.5, 1], ['STR', 'The Strand palaces', 0.5, 2],
  ],
  liberties: [
    ['SMF', 'Smithfield market', 0.5, 1, 'am'], ['BRT', 'Bartholomew Fair', 0.5, 2], ['FLE', 'Fleet Street', 0.5, 2],
    ['TMP', 'The Temple', 0.5, 2], ['MRF', 'Moorfields', 0.5, 1], ['BED', 'Bedlam', 0.5, 2],
  ],
  dayTrips: [
    ['GRE', 'Greenwich', 1, 2], ['HMP', 'Hampton Court', 1, 2], ['WIN', 'Windsor', 1, 2], ['DEP', 'Deptford dockyard', 1, 2],
    ['RCH', 'Richmond', 1, 2], ['ISL', 'Islington\'s spas', 1, 2], ['EPS', 'Epsom wells', 1, 2], ['WOO', 'Woolwich', 1, 2],
    ['CHA', 'Chatham dockyard', 1, 2],
    ['HAT', 'Hatfield House', 1, 2],
    ['OXF', 'Oxford', 1, 2],
    ['TUN', 'Tunbridge Wells', 1, 2],
  ],
  gates: [
    ['LDG', 'Ludgate', 0.5, 2],
    ['ALG', 'Aldgate', 0.5, 1],
    ['BIS', 'Bishopsgate', 0.5, 2],
    ['CHH', 'Christ\'s Hospital', 0.5, 2],
    ['CHT', 'The Charterhouse', 0.5, 1],
  ],
  southwark: [
    ['SSV', 'St Saviour\'s, Southwark', 0.5, 2],
    ['TAB', 'The Tabard inn', 0.5, 1],
    ['CLK', 'The Clink prison', 0.5, 2],
    ['VAU', 'The New Spring Garden', 0.5, 1],
    ['LAM', 'Lambeth Palace', 0.5, 2],
  ],
  west: [
    ['CVG', 'Covent Garden piazza', 0.5, 1],
    ['LIF', 'Lincoln\'s Inn Fields', 0.5, 1],
    ['HYD', 'The Tour in Hyde Park', 0.5, 1],
    ['TYB', 'The Tyburn gallows', 0.5, 1],
  ],
  east: [
    ['EXD', 'Execution Dock at Wapping', 0.5, 1],
  ],
  transport: [
    ['$WTM', 'A Thames waterman', 0.5, 2], ['$HCB', 'A hackney coach', 0.5, 2], ['$SDN', 'A sedan chair', 0.5, 1],
  ],
};

export const links = [
  ['LDH', 'PDL'], ['RXC', 'STM'], ['RXC', 'COF'], ['LDH', 'RSC'], ['BKS', 'BRT'], ['PWK', 'FLE'], ['FSH', 'ALL'],
  ['PDL', 'SOL'], ['SOL', 'LDH'], ['NAV', 'RXC'], ['TMP', 'STR'], ['FLE', 'WHL'], ['TAV', 'FLE'], ['RSC', 'BED'],
  ['BEA', 'LBR'], ['$WTM', 'STM'], ['$WTM', 'PAR'], ['$WTM', 'GRE'], ['$WTM', 'DEP'], ['$WTM', 'WOO'], ['$WTM', 'RCH'],
  ['$WTM', 'HMP'], ['$WTM', 'BEA'], ['$HCB', 'WIN'], ['$HCB', 'ISL'], ['$HCB', 'EPS'], ['$HCB', 'SMF'], ['$SDN', 'PAU'],
  ['$SDN', 'WAB'], ['GRE', 'DEP'], ['DEP', 'WOO'], ['HMP', 'RCH'], ['HMP', 'WIN'], ['NAV', 'DEP'], ['NAV', 'WOO'],
  ['WHL', 'HMP'], ['MRF', 'ISL'], ['CHH', 'BKS'], ['LDG', 'PWK'], ['BIS', 'BED'], ['LDG', 'FLE'], ['SSV', 'TRT'],
  ['CLK', 'STM'], ['CLK', 'BEA'], ['SSV', 'COF'], ['CVG', 'STR'], ['LIF', 'WHL'], ['LIF', 'TMP'], ['CVG', 'FLE'],
  ['EXD', 'TWR'], ['VAU', '$WTM'], ['LAM', '$WTM'], ['PAR', 'LAM'], ['HYD', '$HCB'], ['TYB', 'HYD'], ['EXD', '$WTM'],
  ['CHA', '$WTM'], ['CHA', 'DEP'], ['HAT', 'BIS'], ['HAT', '$HCB'], ['OXF', 'TYB'], ['OXF', '$HCB'], ['TUN', 'TAB'],
  ['TUN', '$HCB'],
  // retune: transport lines and new links
  ['DUK', 'LIF'], ['RSC', 'BIS'], ['THE', 'CVG'], ['BRT', 'CHH'], ['TAV', 'TMP'], ['PWK', 'CHH'], ['PAU', 'CHH'],
  ['THE', 'STR'], ['SMF', 'CHH'], ['TRT', 'CLK'], ['BKS', 'LDG'], ['PAU', 'LDG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
