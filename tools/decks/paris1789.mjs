// Paris (1789) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Paris in the summer of the Revolution: the Palais-Royal cafés, the Bastille, the Estates-General at Versailles, the
// salons and the bread queues, with the old city still mostly medieval.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Paris1789Deck',
  title: 'Paris',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 0.98, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1789,
};

export const areas = {
  palaisRoyal: [
    ['PRY', 'The Palais-Royal', 0.5, 2], ['DES', 'Desmoulins on a café table', 0.5, 2], ['CFF', 'Café de Foy', 0.5, 1, 'pm'],
    ['BKS', 'Pamphlet sellers', 0.5, 2], ['CMD', 'The Comédie-Française', 0.5, 1, 'pm'],
  ],
  cite: [
    ['NDM', 'Notre-Dame', 0.5, 2], ['STC', 'The Sainte-Chapelle', 0.5, 2], ['CON', 'The Conciergerie', 0.5, 2],
    ['PNF', 'The Pont Neuf', 0.5, 2], ['HDV', 'The Hôtel de Ville', 0.5, 2], ['GRV', 'The Place de Grève', 0.5, 2],
    ['HDU', 'The Hôtel-Dieu', 0.5, 2],
    ['PCH', 'The Pont au Change', 0.5, 2],
  ],
  faubourg: [
    ['BST', 'The Bastille', 0.5, 2], ['STA', 'The Faubourg Saint-Antoine', 0.5, 1], ['RVL', 'The Réveillon wallpaper works', 0.5, 1],
    ['BRD', 'A bread queue', 0.5, 1, 'am'], ['MRS', 'The Marais mansions', 0.5, 2], ['VOS', 'The Place Royale', 0.5, 1],
  ],
  leftBank: [
    ['SOR', 'The Sorbonne', 0.5, 2], ['LUX', 'The Luxembourg garden', 0.5, 2], ['COR', 'The Cordeliers club', 0.5, 1, 'pm'],
    ['PRC', 'The Café Procope', 0.5, 2], ['STG', 'The new Sainte-Geneviève', 0.5, 2], ['INV', 'The Invalides armoury', 0.5, 2],
    ['SSU', 'Saint-Sulpice', 0.5, 2],
    ['SGP', 'Saint-Germain-des-Prés', 0.5, 2],
    ['MNA', 'The Hôtel des Monnaies', 0.5, 2],
    ['FSG', 'The Faubourg Saint-Germain mansions', 0.5, 2],
  ],
  royal: [
    ['TUI', 'The Tuileries garden', 0.5, 1], ['LVR', 'The Louvre Salon', 0.5, 2], ['LXV', 'The Place Louis XV', 0.5, 1],
    ['CHE', 'The Champs-Élysées', 0.5, 2], ['ACD', 'The Académie', 0.5, 2],
  ],
  markets: [
    ['HAL', 'Les Halles', 0.5, 1, 'am'], ['STE', 'Saint-Eustache', 0.5, 1], ['INN', 'The Cemetery of the Innocents', 0.5, 2],
    ['SLN', 'Madame Geoffrin\'s old salon', 0.5, 1, 'pm'], ['OPR', 'The Opéra', 0.5, 1, 'pm'], ['BLV', 'The boulevards', 0.5, 2],
  ],
  dayTrips: [
    ['VER', 'The Estates-General at Versailles', 1, 2], ['TEN', 'The Tennis Court Oath', 1, 2], ['STD', 'Saint-Denis', 1, 2],
    ['MON', 'The Montmartre windmills', 1, 2], ['SCL', 'Saint-Cloud', 1, 2], ['FON', 'Fontainebleau', 1, 2],
    ['SEV', 'The Sèvres porcelain works', 1, 2], ['VIN', 'Vincennes', 1, 2],
    ['MRL', 'The château of Marly', 1, 2],
    ['CHN', 'Chantilly', 1, 2],
    ['RMB', 'Rambouillet and the queen\'s dairy', 1, 2],
    ['ERM', 'Rousseau\'s tomb at Ermenonville', 1, 2],
  ],
  south: [
    ['JDR', 'The Jardin du Roi', 0.5, 1],
    ['OBS', 'The Observatory', 0.5, 1],
    ['VDG', 'The Val-de-Grâce', 0.5, 1],
  ],
  west: [
    ['EML', 'The École Militaire', 0.5, 1],
    ['MCU', 'The Parc Monceau', 0.5, 1],
  ],
  north: [
    ['PVI', 'The Place des Victoires', 0.5, 2],
    ['SRC', 'Saint-Roch', 0.5, 2],
    ['SLZ', 'The Saint-Lazare monastery', 0.5, 1],
    ['BVL', 'The Barrière de la Villette', 0.5, 1],
    ['TMP', 'The Temple', 0.5, 1],
  ],
  transport: [
    ['$FCR', 'A fiacre', 0.5, 2], ['$COC', 'The coche d\'eau', 0.5, 1], ['$CAR', 'The Versailles carabas', 0.5, 2],
  ],
};

export const links = [
  ['PRY', 'LVR'], ['BKS', 'ACD'], ['BKS', 'SLN'], ['DES', 'STE'], ['PNF', 'MNA'], ['STC', 'PRC'], ['HDV', 'BRD'],
  ['GRV', 'MRS'], ['PCH', 'INN'], ['PNF', 'HAL'], ['ACD', 'MNA'], ['LVR', 'SGP'], ['MRS', 'INN'], ['BRD', 'HAL'],
  ['HDV', 'BST'], ['BST', 'VIN'], ['BLV', 'MON'], ['$FCR', 'DES'], ['$FCR', 'MRS'], ['$FCR', 'MNA'], ['$FCR', 'BLV'],
  ['$FCR', 'MON'], ['$FCR', 'VIN'], ['$COC', 'HDV'], ['$COC', 'SCL'], ['$COC', 'SEV'], ['$COC', 'STD'], ['$CAR', 'VER'],
  ['$CAR', 'TEN'], ['$CAR', 'CHE'], ['$CAR', 'FON'], ['VDG', 'STG'], ['OBS', 'LUX'], ['MCU', 'CHE'], ['EML', 'LXV'],
  ['EML', 'INV'], ['MCU', 'FSG'], ['SRC', 'SLN'], ['PVI', 'STE'], ['PVI', 'DES'], ['SRC', 'BKS'], ['TMP', 'MRS'],
  ['PVI', 'BRD'], ['MRL', '$CAR'], ['MRL', 'SCL'], ['CHN', 'STD'], ['CHN', '$FCR'], ['RMB', '$CAR'], ['RMB', 'EML'],
  ['ERM', 'STD'], ['ERM', '$FCR'],
  // retune: transport lines and new links
  ['CMD', 'COR'], ['CFF', 'PVI'], ['CMD', 'SSU'], ['CMD', 'SOR'], ['BKS', 'PVI'], ['PRY', 'PVI'], ['TUI', 'SLN'],
  ['CFF', 'SRC'], ['PRY', 'SRC'], ['DES', 'SRC'], ['CMD', 'PRC'], ['PRY', 'ACD'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
