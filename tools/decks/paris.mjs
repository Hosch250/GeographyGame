// Paris destination deck (Grand Tour plan). City deck under France. Not balanced yet.
// Day trips leave from Saint-Lazare for Giverny, Gare de l'Est for Reims, Montparnasse for Mont-Saint-Michel and the Loire, the RER for Versailles, or Charles de Gaulle (CDG).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ParisDeck',
  title: 'Paris',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 1.04, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  ileDeLaCiteAndIleSaintLouis: [
    ['NDM', 'Notre-Dame', 0.5, 1],
    ['SCH', 'Sainte-Chapelle', 0.5, 1],
    ['CON', 'Conciergerie', 0.5, 1],
    ['ISL', 'Île Saint-Louis ice cream at Berthillon', 0.5, 1],
  ],
  louvreAndTuileries: [
    ['LOU', 'The Louvre', 0.5, 2],
    ['TUI', 'Tuileries Garden', 0.5, 1],
    ['ORA', 'Musée de l\'Orangerie (Monet\'s Water Lilies)', 0.5, 2],
    ['PRO', 'Palais-Royal and its columns', 0.5, 1],
    ['GAL', 'Galeries Lafayette rooftop', 0.5, 2],
    ['PAS', 'Covered passages', 0.5, 1],
  ],
  leftBank: [
    ['ORS', 'Musée d\'Orsay', 0.5, 2],
    ['SGP', 'Saint-Germain-des-Prés cafés', 0.5, 2],
    ['LUX', 'Luxembourg Gardens', 0.5, 2],
    ['PAN', 'Panthéon', 0.5, 2],
    ['SHA', 'Shakespeare and Company', 0.5, 2],
    ['LAT', 'Latin Quarter dinner', 0.5, 1, 'pm'],
    ['CLU', 'Musée de Cluny', 0.5, 2],
    ['ARE', 'Arènes de Lutèce', 0.5, 2],
    ['MOU', 'Rue Mouffetard market', 0.5, 2],
  ],
  eiffelTowerAndTrocadero: [
    ['EIF', 'Eiffel Tower summit', 0.5, 2],
    ['TRO', 'Trocadéro at sunrise', 0.5, 1, 'am'],
    ['SPK', 'Eiffel Tower sparkle from Champ de Mars', 0.5, 1, 'pm'],
    ['QBR', 'Musée du Quai Branly', 0.5, 1],
    ['INV', 'Les Invalides and Napoleon\'s tomb', 0.5, 2],
    ['ROD', 'Musée Rodin', 0.5, 1],
    ['MMO', 'Musée Marmottan Monet', 0.5, 1],
  ],
  champsElysees: [
    ['ARC', 'Arc de Triomphe rooftop', 0.5, 2],
    ['CHE', 'Champs-Élysées stroll', 0.5, 1],
    ['OPE', 'Palais Garnier opera house', 0.5, 1],
    ['MAD', 'La Madeleine and Place de la Concorde', 0.5, 1],
    ['PPA', 'Petit Palais', 0.5, 1],
  ],
  marais: [
    ['MAR', 'Marais and Place des Vosges', 0.5, 1],
    ['PIC', 'Musée Picasso', 0.5, 1],
    ['POM', 'Centre Pompidou', 0.5, 1],
    ['FAL', 'Falafel on Rue des Rosiers', 0.5, 1],
    ['CAR', 'Musée Carnavalet', 0.5, 1],
  ],
  montmartre: [
    ['SAC', 'Sacré-Cœur', 0.5, 1],
    ['TER', 'Place du Tertre painters', 0.5, 1],
    ['MRO', 'Moulin Rouge show', 0.5, 1, 'pm'],
    ['MMU', 'Musée de Montmartre', 0.5, 1],
    ['SOF', 'Saint-Ouen flea market', 0.5, 1],
  ],
  eastParis: [
    ['PLC', 'Père Lachaise Cemetery', 0.5, 1],
    ['CSM', 'Canal Saint-Martin picnic', 0.5, 2],
    ['BUT', 'Buttes-Chaumont park', 0.5, 1],
    ['BEL', 'Belleville street art', 0.5, 1],
    ['CVR', 'Coulée verte', 0.5, 1],
    ['VIL', 'Parc de la Villette', 0.5, 1],
  ],
  seine: [
    ['CRU', 'Seine river cruise', 0.5, 1],
    ['BOU', 'Bouquinistes along the Seine', 0.5, 1],
    ['CAT', 'The Catacombs', 0.5, 1],
    ['MAX', 'Marché d\'Aligre morning market', 0.5, 1, 'am'],
  ],
  dayTrips: [
    ['VER', 'Versailles', 1, 2],
    ['GIV', 'Giverny, Monet\'s garden', 1, 1],
    ['FON', 'Fontainebleau', 1, 1],
    ['CHA', 'Chantilly château', 1, 1],
    ['DIS', 'Disneyland Paris', 1, 2],
    ['MSM', 'Mont-Saint-Michel', 1, 1],
    ['REI', 'Reims Champagne houses', 1, 1],
    ['LOI', 'Loire Valley châteaux', 1, 1],
    ['VAU', 'Vaux-le-Vicomte by candlelight', 0.5, 1, 'pm'],
    ['AUV', 'Auvers-sur-Oise, Van Gogh\'s last town', 0.5, 1],
    ['CDG', 'Charles de Gaulle Airport', 0.5, 2],
    ['CHR', 'Chartres', 1, 1],
    ['PRV', 'Provins', 1, 1],
    ['ETR', 'Étretat', 1, 1],
  ],
  transport: [
    ['$VEL', 'Vélib\' bike', 0.5, 1],
    ['$BAT', 'Batobus river shuttle', 0.5, 1],
    ['$M1', 'Métro 1', 0.5, 2],
    ['$M4', 'Métro 4', 0.5, 2],
    ['$M6', 'Métro 6', 0.5, 2],
    ['$M2', 'Métro 2', 0.5, 2],
    ['$RRA', 'RER A', 0.5, 2],
    ['$RRB', 'RER B', 0.5, 2],
    ['$RRC', 'RER C', 0.5, 2],
    ['$SLZ', 'Trains from Saint-Lazare', 0.5, 1],
    ['$MSM', 'TGV to Mont-Saint-Michel', 0.5, 1],
    ['$REI', 'TGV to Reims', 0.5, 1],
    ['$LOI', 'Train to the Loire and Chartres', 0.5, 1],
    ['$GDL', 'Trains from Gare de Lyon', 0.5, 1],
    ['$PRV', 'Train to Provins', 0.5, 1],
    ['$NRD', 'Trains from Gare du Nord', 0.5, 1],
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
  
  ['$VEL', 'CSM'], ['$VEL', 'LUX'], ['$VEL', 'MAR'], ['$VEL', 'CHE'], ['$BAT', 'EIF'],
  ['$BAT', 'ORS'], ['$BAT', 'LOU'], ['$BAT', 'NDM'], ['$BAT', 'BOU'],
  // retune: transport lines and new links
  ['$M1', 'champsElysees'], ['$M1', 'louvreAndTuileries'], ['$M1', 'marais'], ['$M4', 'montmartre'], ['$M4', 'ileDeLaCiteAndIleSaintLouis'], ['$M4', 'leftBank'], ['$M4', 'CAT'],
  ['$M6', 'eiffelTowerAndTrocadero'], ['$M6', 'ARC'], ['$M6', 'CAT'], ['$M2', 'ARC'], ['$M2', 'montmartre'], ['$M2', 'eastParis'], ['$RRA', 'ARC'],
  ['$RRA', 'louvreAndTuileries'], ['$RRA', 'DIS'], ['$RRB', 'ileDeLaCiteAndIleSaintLouis'], ['$RRB', 'leftBank'], ['$RRB', 'CDG'], ['$RRC', 'eiffelTowerAndTrocadero'], ['$RRC', 'ORS'],
  ['$RRC', 'VER'], ['$SLZ', 'OPE'], ['$SLZ', 'MAD'], ['$SLZ', 'GIV'], ['$SLZ', 'ETR'], ['$MSM', 'SGP'], ['$MSM', 'MSM'],
  ['$REI', 'CSM'], ['$REI', 'REI'], ['$LOI', 'SGP'], ['$LOI', 'LOI'], ['$LOI', 'CHR'], ['$GDL', 'MAX'], ['$GDL', 'FON'],
  ['$GDL', 'VAU'], ['$PRV', 'CSM'], ['$PRV', 'PRV'], ['$NRD', 'SAC'], ['$NRD', 'CHA'], ['$NRD', 'AUV'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MSM', 'ETR'], ['MSM', 'VER'], ['MSM', 'GIV'], ['MSM', 'AUV'], ['MSM', 'FON'], ['MSM', 'VAU'], ['MSM', 'PRV'], ['MSM', 'CHA'],
  ['MSM', 'DIS'], ['MSM', 'REI'], ['MSM', 'LOI'], ['MSM', 'CHR'], ['MSM', 'CDG'], ['ETR', 'VER'], ['ETR', 'FON'], ['ETR', 'VAU'],
  ['ETR', 'PRV'], ['ETR', 'CHA'], ['ETR', 'DIS'], ['ETR', 'REI'], ['ETR', 'LOI'], ['ETR', 'CHR'], ['ETR', 'CDG'], ['REI', 'VER'],
  ['REI', 'GIV'], ['REI', 'AUV'], ['REI', 'FON'], ['REI', 'VAU'], ['REI', 'PRV'], ['REI', 'LOI'], ['REI', 'CHR'], ['LOI', 'GIV'],
  ['LOI', 'AUV'], ['LOI', 'FON'], ['LOI', 'VAU'], ['LOI', 'PRV'], ['LOI', 'CHA'], ['LOI', 'DIS'], ['LOI', 'CDG'], ['CHR', 'GIV'],
  ['CHR', 'AUV'], ['CHR', 'FON'], ['CHR', 'VAU'], ['CHR', 'PRV'], ['CHR', 'CHA'], ['CHR', 'DIS'], ['CHR', 'CDG'], ['FON', 'GIV'],
  ['FON', 'AUV'], ['FON', 'CHA'], ['FON', 'VER'], ['VAU', 'GIV'], ['VAU', 'AUV'], ['VAU', 'CHA'], ['VAU', 'VER'], ['PRV', 'GIV'],
  ['PRV', 'AUV'], ['PRV', 'CHA'], ['PRV', 'VER'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
