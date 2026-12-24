// Londinium (AD 120) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Roman London at its height under Hadrian, who visited in 122: the great basilica and forum, the fort, the bridge and
// the wharves on the Thames. Year per the history tree.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LondiniumDeck',
  title: 'Londinium',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.6 (mean 1.08, 0.8% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 120,
};

export const areas = {
  forum: [
    ['BAS', 'The basilica', 0.5, 1], ['FOR', 'The forum market', 0.5, 1, 'am'], ['CUR', 'The council chamber', 0.5, 1],
    ['MER', 'Merchants\' offices', 0.5, 2], ['LET', 'Writing tablets at Bloomberg', 0.5, 2], ['JUP', 'Temple of Jupiter', 0.5, 2],
  ],
  wharves: [
    ['BRG', 'The London bridge', 0.5, 2], ['WHF', 'The timber wharves', 0.5, 2], ['WIN', 'Wine and olive oil unloading', 0.5, 1, 'am'],
    ['WAR', 'The warehouses', 0.5, 1], ['FSH', 'Oysters from the estuary', 0.5, 1], ['SHP', 'A Rhine barge', 0.5, 2],
  ],
  fort: [
    ['CRP', 'The Cripplegate fort', 0.5, 1], ['DRL', 'The garrison drill', 0.5, 1, 'am'], ['ARM', 'The armoury', 0.5, 1],
    ['GOV', 'The governor\'s guard', 0.5, 2], ['BAR', 'The barracks', 0.5, 2],
  ],
  walbrook: [
    ['WBK', 'The Walbrook stream', 0.5, 2], ['WKS', 'Leather and metal workshops', 0.5, 2], ['SPR', 'Votive offerings in the stream', 0.5, 1],
    ['TAN', 'A tannery', 0.5, 2], ['GLS', 'Glassworks', 0.5, 2],
  ],
  amphitheatre: [
    ['AMP', 'Games at the amphitheatre', 0.5, 1, 'pm'], ['BTH', 'The Cheapside baths', 0.5, 1, 'pm'], ['HUG', 'The Huggin Hill baths', 0.5, 2, 'pm'],
    ['TAV', 'A tavern', 0.5, 1, 'pm'], ['DIC', 'A dice game', 0.5, 2],
  ],
  southwark: [
    ['SWK', 'Southwark\'s roadside town', 0.5, 2], ['MAN', 'The governor\'s palace', 0.5, 2], ['MRS', 'The Thames marshes', 0.5, 2],
    ['TMP', 'The temple quarter', 0.5, 2], ['INN', 'A mansio for travellers', 0.5, 2], ['CEM', 'The roadside cemetery', 0.5, 2],
  ],
  dayTrips: [
    ['VER', 'Verulamium', 1, 2], ['CAM', 'Camulodunum', 1, 2], ['DUR', 'Durovernum', 1, 2], ['RUT', 'Rutupiae', 1, 2],
    ['FIS', 'Fishbourne palace', 1, 2], ['SIL', 'Calleva Atrebatum', 1, 2], ['BOU', 'Where Boudica burned the town', 1, 2],
    ['THM', 'Up the Thames by boat', 1, 2],
    ['ROC', 'Durobrivae on the Medway', 1, 2],
    ['LUL', 'The Lullingstone villa', 1, 2],
    ['DOV', 'The lighthouse at Dubris', 1, 2],
  ],
  westRoad: [
    ['FLT', 'The Fleet crossing', 0.5, 1],
    ['BRK', 'The Brockley Hill potteries', 0.5, 1],
  ],
  eastRoad: [
    ['GRN', 'The temple at Greenwich', 0.5, 1],
  ],
  transport: [
    ['$WAT', 'Watling Street', 0.5, 2], ['$ERM', 'Ermine Street', 0.5, 1], ['$BOT', 'A Thames boat', 0.5, 2],
  ],
};

export const links = [
  ['FOR', 'WAR'], ['MER', 'WIN'], ['LET', 'BAR'], ['JUP', 'GOV'], ['LET', 'WBK'], ['JUP', 'WKS'], ['JUP', 'TAV'],
  ['LET', 'BTH'], ['BAR', 'AMP'], ['GOV', 'DIC'], ['WHF', 'WBK'], ['WIN', 'WKS'], ['WHF', 'MAN'], ['SHP', 'SWK'],
  ['MAN', 'BRG'], ['JUP', 'BOU'], ['$WAT', 'VER'], ['$WAT', 'DUR'], ['$WAT', 'RUT'], ['$WAT', 'MAN'], ['$WAT', 'ARM'],
  ['$ERM', 'CAM'], ['$ERM', 'DRL'], ['$ERM', 'SIL'], ['$ERM', 'FIS'], ['$BOT', 'BRG'], ['$BOT', 'THM'], ['$BOT', 'RUT'],
  ['$BOT', 'MRS'], ['FLT', '$WAT'], ['SHP', 'FLT'], ['BRK', '$WAT'], ['BRK', 'VER'], 
  ['GRN', 'MRS'], ['GRN', '$BOT'], ['ROC', '$WAT'], ['ROC', 'DUR'], ['LUL', 'ROC'],
  ['DOV', 'DUR'], ['DOV', '$BOT'],
  // retune: transport lines and new links
  ['FLT', 'SIL'], ['WHF', 'THM'], ['$WAT', 'LUL'], ['$BOT', 'ROC'], ['BRG', 'BOU'], ['WHF', '$BOT'],
  // retune: transport lines and new links
  ['TAN', 'DIC'], ['LET', 'WKS'], ['GLS', 'DIC'], ['TAN', 'TAV'], ['GLS', 'TAV'], ['MER', 'WHF'], ['LET', 'MAN'],
  ['JUP', 'WBK'], ['WKS', 'DIC'], ['WKS', 'TAV'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
