// Paris destination deck (Grand Tour plan). City deck under France. Not balanced yet.
// Day trips leave from Saint-Lazare for Giverny, Gare de l'Est for Reims, Montparnasse for Mont-Saint-Michel and the Loire, the RER for Versailles, or Charles de Gaulle (CDG).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ParisDeck',
  title: 'Paris',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.50, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  ileDeLaCiteAndIleSaintLouis: [
    ['NDM', 'Notre-Dame', 0.5, 3],
    ['SCH', 'Sainte-Chapelle', 0.5, 2],
    ['CON', 'Conciergerie', 0.5, 3],
    ['ISL', 'Île Saint-Louis ice cream at Berthillon', 0.5, 3],
  ],
  louvreAndTuileries: [
    ['LOU', 'The Louvre', 0.5, 3],
    ['TUI', 'Tuileries Garden', 0.5, 3],
    ['ORA', 'Musée de l\'Orangerie (Monet\'s Water Lilies)', 0.5, 3],
    ['PRO', 'Palais-Royal and its columns', 0.5, 2],
    ['GAL', 'Galeries Lafayette rooftop', 0.5, 3],
  ],
  leftBank: [
    ['ORS', 'Musée d\'Orsay', 0.5, 3],
    ['SGP', 'Saint-Germain-des-Prés cafés', 0.5, 3],
    ['LUX', 'Luxembourg Gardens', 0.5, 3],
    ['PAN', 'Panthéon', 0.5, 3],
    ['SHA', 'Shakespeare and Company', 0.5, 3],
    ['LAT', 'Latin Quarter dinner', 0.5, 2, 'pm'],
    ['CLU', 'Musée de Cluny', 0.5, 3],
  ],
  eiffelTowerAndTrocadero: [
    ['EIF', 'Eiffel Tower summit', 0.5, 3],
    ['TRO', 'Trocadéro at sunrise', 0.5, 2, 'am'],
    ['SPK', 'Eiffel Tower sparkle from Champ de Mars', 0.5, 2, 'pm'],
    ['QBR', 'Musée du Quai Branly', 0.5, 2],
    ['INV', 'Les Invalides and Napoleon\'s tomb', 0.5, 3],
    ['ROD', 'Musée Rodin', 0.5, 3],
  ],
  champsElysees: [
    ['ARC', 'Arc de Triomphe rooftop', 0.5, 2],
    ['CHE', 'Champs-Élysées stroll', 0.5, 3],
    ['OPE', 'Palais Garnier opera house', 0.5, 3],
    ['MAD', 'La Madeleine and Place de la Concorde', 0.5, 3],
  ],
  marais: [
    ['MAR', 'Marais and Place des Vosges', 0.5, 3],
    ['PIC', 'Musée Picasso', 0.5, 2],
    ['POM', 'Centre Pompidou', 0.5, 3],
    ['FAL', 'Falafel on Rue des Rosiers', 0.5, 2],
  ],
  montmartre: [
    ['SAC', 'Sacré-Cœur', 0.5, 2],
    ['TER', 'Place du Tertre painters', 0.5, 2],
    ['MRO', 'Moulin Rouge show', 0.5, 2, 'pm'],
    ['MMU', 'Musée de Montmartre', 0.5, 2],
  ],
  eastParis: [
    ['PLC', 'Père Lachaise Cemetery', 0.5, 3],
    ['CSM', 'Canal Saint-Martin picnic', 0.5, 3],
    ['BUT', 'Buttes-Chaumont park', 0.5, 2],
    ['BEL', 'Belleville street art', 0.5, 2],
  ],
  seine: [
    ['CRU', 'Seine river cruise', 0.5, 3],
    ['BOU', 'Bouquinistes along the Seine', 0.5, 3],
    ['CAT', 'The Catacombs', 0.5, 2],
    ['MAX', 'Marché d\'Aligre morning market', 0.5, 2, 'am'],
  ],
  dayTrips: [
    ['VER', 'Versailles', 1, 3],
    ['GIV', 'Giverny, Monet\'s garden', 1, 3],
    ['FON', 'Fontainebleau', 1, 3],
    ['CHA', 'Chantilly château', 1, 3],
    ['DIS', 'Disneyland Paris', 1, 3],
    ['MSM', 'Mont-Saint-Michel', 1, 3],
    ['REI', 'Reims Champagne houses', 1, 3],
    ['LOI', 'Loire Valley châteaux', 1, 3],
    ['VAU', 'Vaux-le-Vicomte by candlelight', 0.5, 3, 'pm'],
    ['AUV', 'Auvers-sur-Oise, Van Gogh\'s last town', 0.5, 3],
    ['CDG', 'Charles de Gaulle Airport', 0.5, 3],
  ],
  transport: [
    ['$MET', 'Métro', 0.5, 3],
    ['$RER', 'RER train', 0.5, 3],
    ['$TGV', 'TGV from Gare de Lyon or Gare de l\'Est', 0.5, 3],
    ['$VEL', 'Vélib\' bike', 0.5, 3],
    ['$BAT', 'Batobus river shuttle', 0.5, 3],
  ],
};

export const links = [
  // the islands
  ['NDM', 'SCH'], ['SCH', 'CON'], ['NDM', 'ISL'],
  // the Louvre and Tuileries
  ['LOU', 'TUI'], ['TUI', 'ORA'], ['LOU', 'PRO'], ['PRO', 'GAL'], ['CON', 'LOU'],
  // the Left Bank
  ['ORS', 'SGP'], ['SGP', 'LUX'], ['LUX', 'PAN'], ['PAN', 'LAT'], ['LAT', 'CLU'], ['CLU', 'SHA'], ['SHA', 'NDM'],
  ['ORS', 'TUI'],
  // the Eiffel Tower and Trocadéro
  ['EIF', 'TRO'], ['TRO', 'SPK'], ['EIF', 'QBR'], ['EIF', 'INV'], ['INV', 'ROD'], ['ROD', 'ORS'],
  // the Champs-Élysées
  ['ARC', 'CHE'], ['CHE', 'ORA'], ['ARC', 'TRO'], ['OPE', 'GAL'], ['OPE', 'MAD'], ['MAD', 'ORA'],
  // the Marais
  ['MAR', 'PIC'], ['MAR', 'FAL'], ['FAL', 'POM'], ['POM', 'LOU'], ['ISL', 'MAR'],
  // Montmartre
  ['SAC', 'TER'], ['TER', 'MMU'], ['MMU', 'SAC'], ['SAC', 'MRO'], ['MRO', 'OPE'],
  // east Paris
  ['PLC', 'BEL'], ['BEL', 'BUT'], ['BUT', 'CSM'], ['CSM', 'POM'], ['PLC', 'MAX'], ['MAX', 'MAR'],
  // the Seine
  ['CRU', 'EIF'], ['CRU', 'NDM'], ['BOU', 'SHA'], ['BOU', 'LOU'], ['CAT', 'LUX'],
  // day trips
  ['INV', 'VER'], ['VER', 'VAU'], ['VAU', 'FON'], ['FON', 'LOI'], ['GIV', 'AUV'], ['AUV', 'CHA'], ['CHA', 'CDG'],
  ['CDG', 'DIS'], ['DIS', 'REI'], ['MSM', 'LOI'],
  // transport
  ['$MET', 'LOU'], ['$MET', 'CHE'], ['$MET', 'SAC'], ['$MET', 'PLC'], ['$MET', 'MAR'], ['$MET', 'EIF'],
  ['$MET', 'LAT'], ['$MET', 'OPE'], ['$RER', 'NDM'], ['$RER', 'EIF'], ['$RER', 'VER'], ['$RER', 'DIS'],
  ['$RER', 'CDG'], ['$RER', 'AUV'], ['$RER', 'FON'], ['$TGV', 'MSM'], ['$TGV', 'REI'], ['$TGV', 'LOI'],
  ['$TGV', 'CDG'], ['$VEL', 'CSM'], ['$VEL', 'LUX'], ['$VEL', 'MAR'], ['$VEL', 'CHE'], ['$BAT', 'EIF'],
  ['$BAT', 'ORS'], ['$BAT', 'LOU'], ['$BAT', 'NDM'], ['$BAT', 'BOU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
