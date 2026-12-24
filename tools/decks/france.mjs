// France destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Paris (CDG), Lyon (LYS) and Nice (NCA) are the hubs; the TGV joins them, and ferries cross to Corsica.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'FranceDeck',
  title: 'France',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.78, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  paris: [
    ['CDG', 'Paris Charles de Gaulle Airport', 0.5, 2],
    ['EIF', 'Eiffel Tower', 0.5, 2],
    ['LOU', 'The Louvre', 0.5, 2],
    ['ORS', 'Musée d\'Orsay', 0.5, 2],
    ['NDM', 'Notre-Dame and Île de la Cité', 0.5, 2],
    ['MON', 'Montmartre and Sacré-Cœur', 0.5, 2],
    ['MAR', 'Le Marais', 0.5, 2],
    ['SEI', 'Seine cruise', 0.5, 1, 'pm'],
    ['VER', 'Versailles', 1, 2],
    ['DIS', 'Disneyland Paris', 1, 2],
    ['GIV', 'Giverny', 1, 2],
  ],
  northAndNormandy: [
    ['MSM', 'Mont-Saint-Michel', 1, 1],
    ['DDY', 'D-Day beaches', 1, 1],
    ['ETR', 'Étretat cliffs', 1, 1],
    ['ROU', 'Rouen', 1, 1],
    ['REI', 'Reims Champagne cellars', 1, 1],
    ['LIL', 'Lille', 1, 1],
  ],
  brittanyAndTheLoire: [
    ['SML', 'Saint-Malo', 1, 1],
    ['CAR', 'Carnac standing stones', 1, 1],
    ['CHM', 'Chambord', 1, 1],
    ['CHE', 'Chenonceau', 1, 1],
    ['AMB', 'Amboise and Clos Lucé', 1, 1],
  ],
  east: [
    ['STR', 'Strasbourg', 1, 1],
    ['COL', 'Colmar and the Alsace wine route', 1, 1],
    ['BEA', 'Beaune and Burgundy wine', 1, 1],
    ['LYO', 'Lyon\'s old town', 1, 1],
    ['BOU', 'Lyon bouchon dinner', 0.5, 1, 'pm'],
    ['LYS', 'Lyon Airport', 0.5, 1],
  ],
  alps: [
    ['CHA', 'Chamonix and the Aiguille du Midi', 1, 1],
    ['ANN', 'Annecy', 1, 1],
    ['VAL', 'Val d\'Isère skiing', 1, 1],
  ],
  provence: [
    ['AVI', 'Avignon\'s Palais des Papes', 1, 1],
    ['PDG', 'Pont du Gard', 1, 1],
    ['ARL', 'Arles', 1, 2],
    ['LUB', 'Luberon hill villages', 1, 1],
    ['LAV', 'Lavender fields of Valensole', 1, 1],
    ['GDV', 'Gorges du Verdon', 1, 1],
    ['AIX', 'Aix-en-Provence market', 0.5, 1, 'am'],
    ['MRS', 'Marseille\'s Vieux-Port', 1, 2],
    ['CAL', 'Calanques boat', 1, 1],
    ['CAM', 'The Camargue', 1, 1],
  ],
  riviera: [
    ['NCE', 'Nice', 1, 1],
    ['NCA', 'Nice Côte d\'Azur Airport', 0.5, 1],
    ['EZE', 'Èze', 0.5, 1],
    ['MCO', 'Monaco', 1, 1],
    ['CAN', 'Cannes', 1, 1],
    ['STT', 'Saint-Tropez', 1, 1],
    ['STP', 'Saint-Paul-de-Vence', 0.5, 1],
  ],
  southwest: [
    ['CCS', 'Carcassonne', 1, 1],
    ['TLS', 'Toulouse', 1, 1],
    ['BDX', 'Bordeaux', 1, 1],
    ['SEM', 'Saint-Émilion', 1, 1],
    ['DUN', 'Dune du Pilat', 1, 1],
    ['BIA', 'Biarritz', 1, 1],
    ['LOR', 'Lourdes', 1, 1],
    ['DOR', 'Dordogne and Lascaux', 1, 1],
    ['ROC', 'Rocamadour', 1, 1],
  ],
  corsica: [
    ['COR', 'Corsica\'s Calanques de Piana', 1, 1],
    ['BON', 'Bonifacio', 1, 1],
  ],
  transport: [
    ['$CAR', 'Rental car', 0.5, 1],
    ['$FER', 'Ferry to Corsica', 0.5, 1],
    ['$FLT', 'Domestic flight', 0.5, 1],
    ['$TSE', 'TGV Sud-Est', 0.5, 2],
    ['$TAT', 'TGV Atlantique', 0.5, 2],
    ['$TES', 'TGV Est', 0.5, 2],
    ['$TNO', 'TGV Nord', 0.5, 2],
    ['$TPC', 'TER Provence–Côte d\'Azur', 0.5, 1],
    ['$TLA', 'TER Lyon–Annecy', 0.5, 1],
  ],
};

export const links = [
  // Paris
  ['CDG', 'EIF'], ['EIF', 'SEI'], ['SEI', 'LOU'], ['LOU', 'ORS'], ['SEI', 'NDM'], ['NDM', 'MAR'], ['MAR', 'MON'],
  ['CDG', 'MON'], ['VER', 'EIF'], ['DIS', 'CDG'], ['GIV', 'LOU'],
  // the north, Normandy, Brittany and the Loire
  ['ROU', 'GIV'], ['ROU', 'ETR'], ['ROU', 'MSM'], ['MSM', 'DDY'], ['DDY', 'ROU'], ['REI', 'CDG'], ['LIL', 'CDG'],
  ['MSM', 'SML'], ['SML', 'CAR'], ['CHM', 'CHE'], ['CHE', 'AMB'], ['AMB', 'CHM'], ['CHM', 'CDG'], ['CAR', 'AMB'],
  // the east and the Alps
  ['STR', 'COL'], ['COL', 'BEA'], ['BEA', 'LYO'], ['LYO', 'BOU'], ['LYS', 'LYO'], ['STR', 'REI'], ['CHA', 'ANN'],
  ['ANN', 'LYS'], ['VAL', 'CHA'],
  // Provence and the Riviera
  ['AVI', 'PDG'], ['PDG', 'ARL'], ['ARL', 'CAM'], ['AVI', 'LUB'], ['LUB', 'LAV'], ['LAV', 'GDV'], ['AIX', 'LUB'],
  ['AIX', 'MRS'], ['MRS', 'CAL'], ['AVI', 'LYO'], ['NCA', 'NCE'], ['NCE', 'EZE'], ['EZE', 'MCO'], ['NCE', 'STP'],
  ['NCE', 'CAN'], ['CAN', 'STT'], ['STT', 'GDV'],
  // the southwest and Corsica
  ['CCS', 'TLS'], ['TLS', 'LOR'], ['TLS', 'BDX'], ['BDX', 'SEM'], ['BDX', 'DUN'], ['DUN', 'BIA'], ['BIA', 'LOR'],
  ['DOR', 'ROC'], ['SEM', 'DOR'], ['ROC', 'TLS'], ['CCS', 'ARL'], ['COR', 'BON'], ['COR', 'NCE'],
  // transport
  
  ['$CAR', 'MSM'], ['$CAR', 'LUB'], ['$CAR', 'GDV'],
  ['$CAR', 'DOR'], ['$CAR', 'CHM'], ['$CAR', 'DDY'], ['$FER', 'NCE'], ['$FER', 'MRS'], ['$FER', 'COR'],
  ['$FER', 'BON'], ['$FLT', 'CDG'], ['$FLT', 'NCA'], ['$FLT', 'LYS'], ['$FLT', 'TLS'], ['$FLT', 'BDX'],
  ['$FLT', 'COR'],
  // retune: transport lines and new links
  ['$TSE', 'paris'], ['$TSE', 'LYS'], ['$TSE', 'LYO'], ['$TSE', 'BOU'], ['$TSE', 'AVI'], ['$TSE', 'MRS'], ['$TSE', 'NCE'],
  ['$TSE', 'NCA'], ['$TAT', 'paris'], ['$TAT', 'BDX'], ['$TAT', 'SEM'], ['$TES', 'paris'], ['$TES', 'STR'], ['$TES', 'COL'],
  ['$TNO', 'paris'], ['$TNO', 'LIL'], ['$TPC', 'ARL'], ['$TPC', 'MRS'], ['$TPC', 'CAN'], ['$TPC', 'NCE'], ['$TPC', 'NCA'],
  ['$TLA', 'LYS'], ['$TLA', 'LYO'], ['$TLA', 'BOU'], ['$TLA', 'ANN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
