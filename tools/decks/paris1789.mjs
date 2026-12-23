// Paris (1789) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Paris in the summer of the Revolution: the Palais-Royal cafés, the Bastille, the Estates-General at Versailles, the
// salons and the bread queues, with the old city still mostly medieval.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Paris1789Deck',
  title: 'Paris',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.28, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1789,
};

export const areas = {
  palaisRoyal: [
    ['PRY', 'The Palais-Royal', 0.5, 3], ['DES', 'Desmoulins on a café table', 0.5, 3], ['CFF', 'Café de Foy', 0.5, 2, 'pm'],
    ['BKS', 'Pamphlet sellers', 0.5, 3], ['CMD', 'The Comédie-Française', 0.5, 2, 'pm'],
  ],
  cite: [
    ['NDM', 'Notre-Dame', 0.5, 3], ['STC', 'The Sainte-Chapelle', 0.5, 3], ['CON', 'The Conciergerie', 0.5, 3],
    ['PNF', 'The Pont Neuf', 0.5, 3], ['HDV', 'The Hôtel de Ville', 0.5, 3], ['GRV', 'The Place de Grève', 0.5, 3],
  ],
  faubourg: [
    ['BST', 'The Bastille', 0.5, 3], ['STA', 'The Faubourg Saint-Antoine', 0.5, 3], ['RVL', 'The Réveillon wallpaper works', 0.5, 3],
    ['BRD', 'A bread queue', 0.5, 2, 'am'], ['MRS', 'The Marais mansions', 0.5, 3], ['VOS', 'The Place Royale', 0.5, 3],
  ],
  leftBank: [
    ['SOR', 'The Sorbonne', 0.5, 3], ['LUX', 'The Luxembourg garden', 0.5, 3], ['COR', 'The Cordeliers club', 0.5, 3, 'pm'],
    ['PRC', 'The Café Procope', 0.5, 1], ['STG', 'The new Sainte-Geneviève', 0.5, 3], ['INV', 'The Invalides armoury', 0.5, 3],
  ],
  royal: [
    ['TUI', 'The Tuileries garden', 0.5, 3], ['LVR', 'The Louvre Salon', 0.5, 3], ['LXV', 'The Place Louis XV', 0.5, 3],
    ['CHE', 'The Champs-Élysées', 0.5, 3], ['ACD', 'The Académie', 0.5, 3],
  ],
  markets: [
    ['HAL', 'Les Halles', 0.5, 3, 'am'], ['STE', 'Saint-Eustache', 0.5, 3], ['INN', 'The Cemetery of the Innocents', 0.5, 3],
    ['SLN', 'Madame Geoffrin\'s old salon', 0.5, 3, 'pm'], ['OPR', 'The Opéra', 0.5, 3, 'pm'], ['BLV', 'The boulevards', 0.5, 3],
  ],
  dayTrips: [
    ['VER', 'The Estates-General at Versailles', 1, 3], ['TEN', 'The Tennis Court Oath', 1, 3], ['STD', 'Saint-Denis', 1, 3],
    ['MON', 'The Montmartre windmills', 1, 3], ['SCL', 'Saint-Cloud', 1, 3], ['FON', 'Fontainebleau', 1, 3],
    ['SEV', 'The Sèvres porcelain works', 1, 3], ['VIN', 'Vincennes', 1, 3],
  ],
  transport: [
    ['$FCR', 'A fiacre', 0.5, 3], ['$COC', 'The coche d\'eau', 0.5, 3], ['$CAR', 'The Versailles carabas', 0.5, 3],
  ],
};

export const links = [
  ['palaisRoyal', 'royal'], ['palaisRoyal', 'markets'], ['cite', 'leftBank'], ['cite', 'faubourg'], ['cite', 'markets'],
  ['royal', 'leftBank'], ['faubourg', 'markets'], ['HDV', 'BST'], ['BST', 'VIN'], ['BLV', 'MON'],
  ['$FCR', 'palaisRoyal'], ['$FCR', 'faubourg'], ['$FCR', 'leftBank'], ['$FCR', 'markets'], ['$FCR', 'MON'], ['$FCR', 'VIN'],
  ['$COC', 'cite'], ['$COC', 'SCL'], ['$COC', 'SEV'], ['$COC', 'STD'], ['$CAR', 'VER'], ['$CAR', 'TEN'], ['$CAR', 'royal'],
  ['$CAR', 'FON'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
