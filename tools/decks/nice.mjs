// Nice destination deck (Grand Tour plan). City deck under France. Not balanced yet.
// Nice Côte d'Azur Airport (NCE) and Nice-Ville station are the hubs; the TER runs the coast both ways, buses climb to Èze and Saint-Paul, and boats reach Saint-Tropez.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NiceDeck',
  title: 'Nice',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.73, 0.3% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  vieuxNice: [
    ['VIE', 'Vieux Nice lanes', 0.5, 2],
    ['SAL', 'Cours Saleya flower market', 0.5, 2, 'am'],
    ['SOC', 'Socca and pissaladière', 0.5, 2],
    ['CAT', 'Sainte-Réparate Cathedral', 0.5, 2],
    ['LAS', 'Palais Lascaris', 0.5, 2],
    ['ROS', 'Place Rossetti gelato', 0.5, 2],
    ['OPE', 'Opéra de Nice', 0.5, 2, 'pm'],
  ],
  seafront: [
    ['PRO', 'Promenade des Anglais', 0.5, 2],
    ['PLA', 'Pebble beach and a beach club', 0.5, 2],
    ['CHA', 'Castle Hill viewpoint', 0.5, 2, 'am'],
    ['CHW', 'Castle Hill waterfall', 0.5, 2],
    ['RAU', 'Rauba Capeu and the I ♥ Nice sign', 0.5, 2],
    ['NEG', 'Hôtel Negresco', 0.5, 2, 'pm'],
    ['MAS', 'Place Masséna', 0.5, 3],
    ['PRM', 'Promenade du Paillon', 0.5, 3],
  ],
  portAndTheEast: [
    ['POR', 'Port Lympia', 0.5, 2],
    ['COC', 'Coco Beach', 0.5, 2],
    ['MBO', 'Mont Boron', 0.5, 2],
  ],
  cimiez: [
    ['MAT', 'Musée Matisse', 0.5, 2],
    ['CHG', 'Musée Chagall', 0.5, 2],
    ['ARE', 'Roman arena of Cimiez', 0.5, 2],
    ['MON', 'Cimiez Monastery gardens', 0.5, 1],
  ],
  museumsAndTheWest: [
    ['MAM', 'MAMAC rooftop', 0.5, 2],
    ['RUS', 'Russian Orthodox Cathedral', 0.5, 2],
    ['VMA', 'Villa Masséna', 0.5, 2],
    ['PHO', 'Parc Phoenix', 0.5, 2],
  ],
  food: [
    ['NIC', 'Salade niçoise lunch', 0.5, 2],
    ['WIN', 'Bellet wine tasting', 0.5, 2, 'pm'],
    ['MKT', 'Libération market', 0.5, 2, 'am'],
  ],
  rivieraEast: [
    ['VIL', 'Villefranche-sur-Mer', 0.5, 3],
    ['CFE', 'Cap Ferrat coastal path', 0.5, 3],
    ['ROT', 'Villa Ephrussi de Rothschild', 0.5, 2],
    ['BEA', 'Beaulieu-sur-Mer', 0.5, 3],
    ['EZE', 'Èze village', 0.5, 3],
    ['NIE', 'Nietzsche Path', 0.5, 2, 'am'],
    ['MOC', 'Monaco and Monte-Carlo', 0.5, 2],
    ['CAS', 'Monte-Carlo Casino', 0.5, 2, 'pm'],
    ['OCE', 'Oceanographic Museum', 0.5, 2],
    ['MEN', 'Menton', 1, 3],
  ],
  rivieraWest: [
    ['ANT', 'Antibes and the Picasso Museum', 1, 3],
    ['JLP', 'Juan-les-Pins', 0.5, 2],
    ['CAN', 'Cannes', 1, 3],
    ['LER', 'Lérins Islands', 1, 3],
    ['STP', 'Saint-Paul-de-Vence', 0.5, 3],
    ['FON', 'Fondation Maeght', 0.5, 3],
    ['GRA', 'Grasse perfumeries', 1, 3],
    ['EST', 'Esterel red rocks', 1, 3],
    ['STT', 'Saint-Tropez', 1, 3],
  ],
  inland: [
    ['GRD', 'Gorges du Verdon', 1, 2],
    ['MER', 'Vallée des Merveilles', 1, 2],
    ['NCE', 'Nice Côte d\'Azur Airport', 0.5, 2],
  ],
  transport: [
    ['$TRM', 'Nice tramway', 0.5, 2],
    ['$TER', 'TER coast train', 0.5, 2],
    ['$BUS', 'Bus to Èze', 0.5, 2],
    ['$HEL', 'Helicopter to Monaco', 0.5, 2],
    ['$BOA', 'Boat to Saint-Tropez', 0.5, 2],
  ],
};

export const links = [
  // Vieux Nice
  ['VIE', 'SAL'], ['SAL', 'SOC'], ['VIE', 'CAT'], ['CAT', 'ROS'], ['ROS', 'LAS'], ['LAS', 'VIE'], ['SAL', 'OPE'],
  // the seafront
  ['SAL', 'PRO'], ['PRO', 'PLA'], ['PRO', 'NEG'], ['NEG', 'MAS'], ['MAS', 'PRM'], ['PRM', 'VIE'], ['OPE', 'PRO'],
  ['SAL', 'RAU'], ['RAU', 'CHA'], ['CHA', 'CHW'],
  // the port and the east
  ['RAU', 'POR'], ['POR', 'COC'], ['COC', 'MBO'],
  // Cimiez
  ['MAT', 'ARE'], ['ARE', 'MON'], ['MAT', 'CHG'], ['CHG', 'PRM'],
  // museums and the west
  ['MAM', 'PRM'], ['RUS', 'CHG'], ['VMA', 'NEG'], ['PHO', 'NCE'], ['NCE', 'PRO'],
  // food
  ['NIC', 'SAL'], ['WIN', 'PHO'], ['MKT', 'CHG'],
  // the Riviera east
  ['MBO', 'VIL'], ['VIL', 'CFE'], ['CFE', 'ROT'], ['ROT', 'BEA'], ['BEA', 'EZE'], ['EZE', 'NIE'], ['NIE', 'BEA'],
  ['EZE', 'MOC'], ['MOC', 'CAS'], ['CAS', 'OCE'], ['MOC', 'MEN'],
  // the Riviera west
  ['NCE', 'ANT'], ['ANT', 'JLP'], ['JLP', 'CAN'], ['CAN', 'LER'], ['CAN', 'EST'], ['EST', 'STT'], ['NCE', 'STP'],
  ['STP', 'FON'], ['STP', 'GRA'], ['GRA', 'CAN'],
  // inland
  ['GRA', 'GRD'], ['MEN', 'MER'],
  // transport
  ['$TRM', 'NCE'], ['$TRM', 'MAS'], ['$TRM', 'PRM'], ['$TRM', 'POR'], ['$TRM', 'VIE'], ['$TER', 'MAS'],
  ['$TER', 'VIL'], ['$TER', 'BEA'], ['$TER', 'MOC'], ['$TER', 'MEN'], ['$TER', 'ANT'], ['$TER', 'CAN'],
  ['$BUS', 'MAS'], ['$BUS', 'EZE'], ['$BUS', 'STP'], ['$BUS', 'GRA'], ['$HEL', 'NCE'], ['$HEL', 'MOC'],
  ['$BOA', 'POR'], ['$BOA', 'STT'], ['$BOA', 'LER'], ['$BOA', 'MOC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
