// Pompeii (AD 79) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md,
// design/historical-geography-mockup.html). City deck under the Roman Empire. Not balanced yet.
// The town in its last summer, before Vesuvius buried it: the Forum, the houses, the baths, the theatres and the
// amphitheatre, with the villas outside the walls and day trips round the Bay of Naples. Mornings and afternoons
// follow Roman habits: the market and the patron's morning call before noon, the baths and dinner after it.
// Not registered by register.mjs: the past has its own tree (GeographyGame.Games/HistoryTree.cs) and no client yet,
// so its TileSet and its rows in DestinationDecks.cs and DestinationDeckTests.cs were added by hand.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PompeiiDeck',
  title: 'Pompeii',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.83, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 79,
};

export const areas = {
  forum: [
    ['MAR', 'Porta Marina', 0.5, 2],
    ['FOR', 'The Forum', 0.5, 2],
    ['BAS', 'The Basilica', 0.5, 2],
    ['APO', 'Temple of Apollo', 0.5, 2],
    ['JUP', 'Temple of Jupiter', 0.5, 2],
    ['MAC', 'The Macellum', 0.5, 1, 'am'],
    ['EUM', 'Building of Eumachia', 0.5, 2],
    ['MEN', 'The official weights', 0.5, 1, 'am'],
    ['FBA', 'Forum Baths', 0.5, 1, 'pm'],
    ['LAR', 'Sanctuary of the Public Lares', 0.5, 2],
    ['VEN', 'Temple of Venus', 0.5, 2],
    ['GAR', 'House of Umbricius Scaurus, the garum maker', 0.5, 2],
  ],
  houses: [
    ['FAU', 'House of the Faun', 0.5, 2],
    ['VET', 'House of the Vettii', 0.5, 2],
    ['TRA', 'House of the Tragic Poet', 0.5, 2],
    ['SUR', 'House of the Surgeon', 0.5, 1],
    ['SAL', 'Morning call on a patron', 0.5, 1, 'am'],
    ['ARR', 'Insula Arriana Polliana', 0.5, 1],
    ['ERC', 'Porta Ercolano', 0.5, 2],
    ['CAS', 'The water tower', 0.5, 2],
  ],
  viaStabiana: [
    ['STB', 'Stabian Baths', 0.5, 1, 'pm'],
    ['CEN', 'Central Baths building site', 0.5, 1],
    ['BAK', 'Bakery of Modestus', 0.5, 1, 'am'],
    ['HOL', 'Holconius crossroads', 0.5, 2],
    ['STE', 'Stepping stones', 0.5, 1],
    ['ELE', 'Painted election notices', 0.5, 1],
  ],
  theatres: [
    ['THE', 'The Large Theatre', 0.5, 2],
    ['ODE', 'The Odeon', 0.5, 1],
    ['TRI', 'Triangular Forum and the Doric Temple', 0.5, 1],
    ['GLA', 'Gladiators\' barracks', 0.5, 1],
    ['ISI', 'Temple of Isis', 0.5, 1],
    ['PST', 'Porta Stabia', 0.5, 2],
  ],
  viaDellAbbondanza: [
    ['THM', 'Thermopolium of Vetutius Placidus', 0.5, 1],
    ['FUL', 'Fullery of Stephanus', 0.5, 1, 'am'],
    ['MND', 'House of Menander', 0.5, 2],
    ['JUL', 'Estate of Julia Felix', 0.5, 2],
    ['OCT', 'House of Octavius Quartio', 0.5, 1],
    ['DIN', 'Dinner in a garden dining room', 0.5, 1, 'pm'],
  ],
  amphitheatre: [
    ['AMP', 'Games at the Amphitheatre', 1, 1],
    ['PAL', 'The Great Palaestra', 0.5, 1],
    ['VIN', 'The vineyard by the amphitheatre', 0.5, 1],
    ['NOC', 'Porta Nocera tombs', 0.5, 1],
  ],
  outsideTheWalls: [
    ['MYS', 'Villa of the Mysteries', 0.5, 1],
    ['DIO', 'Villa of Diomedes', 0.5, 1],
    ['TOM', 'Street of Tombs', 0.5, 2],
    ['POR', 'River port on the Sarnus', 0.5, 2],
    ['VES', 'Up Vesuvius', 1, 1],
  ],
  bayOfNaples: [
    ['HER', 'Herculaneum', 1, 2],
    ['OPL', 'Oplontis', 1, 2],
    ['NEA', 'Neapolis', 1, 2],
    ['PUT', 'Puteoli', 1, 1],
    ['BAI', 'Baiae', 1, 2],
    ['MIS', 'Misenum and the fleet', 1, 2],
    ['CAP', 'Capreae', 1, 2],
  ],
  southAndInland: [
    ['STA', 'Stabiae', 1, 1],
    ['NUC', 'Nuceria', 1, 1],
  ],
  transport: [
    ['$LIT', 'Litter bearers', 0.5, 2],
    ['$RAE', 'Hired carriage', 0.5, 2],
    ['$BOA', 'Boat from the river port', 0.5, 2],
  ],
};

export const links = [
  ['FOR', 'FAU'], ['JUP', 'TRA'], ['FBA', 'TRA'], ['FBA', 'FAU'], ['MAC', 'BAK'], ['EUM', 'HOL'], ['FOR', 'STE'],
  ['LAR', 'ELE'], ['MAR', 'POR'], ['GAR', 'TOM'], ['ERC', 'TOM'], ['ERC', 'MYS'], ['ERC', 'DIO'], ['SUR', 'ERC'],
  ['CAS', 'VES'], ['CAS', 'STE'], ['CAS', 'CEN'], ['VET', 'CEN'], ['SAL', 'BAK'], ['HOL', 'TRI'], ['HOL', 'THE'],
  ['STB', 'THE'], ['STB', 'ISI'], ['HOL', 'FUL'], ['ELE', 'THM'], ['STE', 'PST'], ['MND', 'THE'], ['MND', 'GLA'],
  ['JUL', 'PAL'], ['JUL', 'AMP'], ['OCT', 'PAL'], ['OCT', 'VIN'], ['DIN', 'VIN'], ['THM', 'NOC'], ['PST', 'STA'],
  ['PST', 'POR'], ['NOC', 'NUC'], ['STA', 'POR'], ['TOM', 'HER'], ['TOM', 'OPL'], ['VES', 'HER'], ['VES', 'OPL'],
  ['NUC', 'STA'], ['$LIT', 'FOR'], ['$LIT', 'FAU'], ['$LIT', 'VET'], ['$LIT', 'MND'], ['$LIT', 'THE'], ['$LIT', 'AMP'],
  ['$LIT', 'JUL'], ['$RAE', 'ERC'], ['$RAE', 'NOC'], ['$RAE', 'PST'], ['$RAE', 'HER'], ['$RAE', 'NUC'], ['$RAE', 'NEA'],
  ['$RAE', 'STA'], ['$BOA', 'POR'], ['$BOA', 'NEA'], ['$BOA', 'PUT'], ['$BOA', 'MIS'], ['$BOA', 'CAP'], ['$BOA', 'STA'],
  ['$BOA', 'BAI'], ['$BOA', 'HER'],
  // retune: transport lines and new links
  ['ELE', 'FUL'], ['HOL', 'ISI'], ['ELE', 'MND'], ['JUL', 'VIN'], ['TRA', 'BAK'], ['ODE', 'MND'], ['ELE', 'ODE'],
  ['ELE', 'ISI'], ['FAU', 'BAK'], ['ODE', 'FUL'], ['ARR', 'BAK'], ['STE', 'ISI'],
  // retune: transport lines and new links
  ['OPL', 'MYS'], ['CAP', 'POR'], ['PUT', 'POR'], ['BAI', 'POR'], ['MIS', 'POR'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['ELE', 'FUL'], ['HOL', 'ISI'], ['ELE', 'MND'], ['JUL', 'VIN'], ['TRA', 'BAK'], ['ODE', 'MND'], ['ELE', 'ODE'], ['ELE', 'ISI'],
  ['FAU', 'BAK'], ['ODE', 'FUL'], ['ARR', 'BAK'], ['STE', 'ISI'], ['CAP', 'POR'], ['PUT', 'POR'], ['BAI', 'POR'], ['MIS', 'POR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
