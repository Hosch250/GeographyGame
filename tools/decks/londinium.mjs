// Londinium (AD 120) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Roman London at its height under Hadrian, who visited in 122: the great basilica and forum, the fort, the bridge and
// the wharves on the Thames. Year per the history tree.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LondiniumDeck',
  title: 'Londinium',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.17, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 120,
};

export const areas = {
  forum: [
    ['BAS', 'The basilica', 0.5, 3], ['FOR', 'The forum market', 0.5, 3, 'am'], ['CUR', 'The council chamber', 0.5, 3],
    ['MER', 'Merchants\' offices', 0.5, 3], ['LET', 'Writing tablets at Bloomberg', 0.5, 3], ['JUP', 'Temple of Jupiter', 0.5, 3],
  ],
  wharves: [
    ['BRG', 'The London bridge', 0.5, 3], ['WHF', 'The timber wharves', 0.5, 3], ['WIN', 'Wine and olive oil unloading', 0.5, 2, 'am'],
    ['WAR', 'The warehouses', 0.5, 2], ['FSH', 'Oysters from the estuary', 0.5, 3], ['SHP', 'A Rhine barge', 0.5, 3],
  ],
  fort: [
    ['CRP', 'The Cripplegate fort', 0.5, 3], ['DRL', 'The garrison drill', 0.5, 2, 'am'], ['ARM', 'The armoury', 0.5, 3],
    ['GOV', 'The governor\'s guard', 0.5, 3], ['BAR', 'The barracks', 0.5, 3],
  ],
  walbrook: [
    ['WBK', 'The Walbrook stream', 0.5, 3], ['WKS', 'Leather and metal workshops', 0.5, 3], ['SPR', 'Votive offerings in the stream', 0.5, 3],
    ['TAN', 'A tannery', 0.5, 3], ['GLS', 'Glassworks', 0.5, 3],
  ],
  amphitheatre: [
    ['AMP', 'Games at the amphitheatre', 0.5, 2, 'pm'], ['BTH', 'The Cheapside baths', 0.5, 2, 'pm'], ['HUG', 'The Huggin Hill baths', 0.5, 2, 'pm'],
    ['TAV', 'A tavern', 0.5, 2, 'pm'], ['DIC', 'A dice game', 0.5, 3],
  ],
  southwark: [
    ['SWK', 'Southwark\'s roadside town', 0.5, 2], ['MAN', 'The governor\'s palace', 0.5, 1], ['MRS', 'The Thames marshes', 0.5, 2],
    ['TMP', 'The temple quarter', 0.5, 2], ['INN', 'A mansio for travellers', 0.5, 3], ['CEM', 'The roadside cemetery', 0.5, 3],
  ],
  dayTrips: [
    ['VER', 'Verulamium', 1, 2], ['CAM', 'Camulodunum', 1, 2], ['DUR', 'Durovernum', 1, 2], ['RUT', 'Rutupiae', 1, 2],
    ['FIS', 'Fishbourne palace', 1, 2], ['SIL', 'Calleva Atrebatum', 1, 2], ['BOU', 'Where Boudica burned the town', 1, 3],
    ['THM', 'Up the Thames by boat', 1, 2],
  ],
  transport: [
    ['$WAT', 'Watling Street', 0.5, 3], ['$ERM', 'Ermine Street', 0.5, 2], ['$BOT', 'A Thames boat', 0.5, 2],
  ],
};

export const links = [
  ['forum', 'wharves'], ['forum', 'fort'], ['forum', 'walbrook'], ['forum', 'amphitheatre'], ['fort', 'amphitheatre'],
  ['wharves', 'walbrook'], ['wharves', 'southwark'], ['BRG', 'southwark'], ['BOU', 'forum'],
  ['$WAT', 'VER'], ['$WAT', 'DUR'], ['$WAT', 'RUT'], ['$WAT', 'southwark'], ['$WAT', 'fort'], ['$ERM', 'CAM'], ['$ERM', 'fort'],
  ['$ERM', 'SIL'], ['$ERM', 'FIS'], ['$BOT', 'wharves'], ['$BOT', 'THM'], ['$BOT', 'RUT'], ['$BOT', 'MRS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
