// Nice destination deck (Grand Tour plan). City deck under France. Not balanced yet.
// Nice Côte d'Azur Airport (NCE) and Nice-Ville station are the hubs; the TER runs the coast both ways, buses climb to Èze and Saint-Paul, and boats reach Saint-Tropez.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NiceDeck',
  title: 'Nice',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.96, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  vieuxNice: [
    ['VIE', 'Vieux Nice lanes', 0.5, 2],
    ['SAL', 'Cours Saleya flower market', 0.5, 1, 'am'],
    ['SOC', 'Socca and pissaladière', 0.5, 2],
    ['CAT', 'Sainte-Réparate Cathedral', 0.5, 2],
    ['LAS', 'Palais Lascaris', 0.5, 2],
    ['ROS', 'Place Rossetti gelato', 0.5, 2],
    ['OPE', 'Opéra de Nice', 0.5, 1, 'pm'],
    ['MIR', 'Marché aux puces', 0.5, 2],
  ],
  seafront: [
    ['PRO', 'Promenade des Anglais', 0.5, 2],
    ['PLA', 'Pebble beach and a beach club', 0.5, 2],
    ['CHA', 'Castle Hill viewpoint', 0.5, 1, 'am'],
    ['CHW', 'Castle Hill waterfall', 0.5, 2],
    ['RAU', 'Rauba Capeu and the I ♥ Nice sign', 0.5, 2],
    ['NEG', 'Hôtel Negresco', 0.5, 1, 'pm'],
    ['MAS', 'Place Masséna', 0.5, 2],
    ['PRM', 'Promenade du Paillon', 0.5, 2],
  ],
  portAndTheEast: [
    ['POR', 'Port Lympia', 0.5, 2],
    ['COC', 'Coco Beach', 0.5, 1],
    ['MBO', 'Mont Boron', 0.5, 1],
    ['CLL', 'Coulée verte Mont Alban fort', 0.5, 1],
  ],
  cimiez: [
    ['MAT', 'Musée Matisse', 0.5, 1],
    ['CHG', 'Musée Chagall', 0.5, 2],
    ['ARE', 'Roman arena of Cimiez', 0.5, 1],
    ['MON', 'Cimiez Monastery gardens', 0.5, 1],
  ],
  museumsAndTheWest: [
    ['MAM', 'MAMAC rooftop', 0.5, 2],
    ['RUS', 'Russian Orthodox Cathedral', 0.5, 2],
    ['VMA', 'Villa Masséna', 0.5, 2],
    ['PHO', 'Parc Phoenix', 0.5, 2],
    ['BEL', 'Château de l\'Anglais and Belle Époque villas', 0.5, 2],
    ['ART', 'Musée des Beaux-Arts', 0.5, 2],
  ],
  food: [
    ['NIC', 'Salade niçoise lunch', 0.5, 1],
    ['WIN', 'Bellet wine tasting', 0.5, 1, 'pm'],
    ['MKT', 'Libération market', 0.5, 1, 'am'],
    ['PAN', 'Pan bagnat at the beach', 0.5, 1],
    ['GLA', 'Fenocchio ice cream', 0.5, 1],
  ],
  rivieraEast: [
    ['VIL', 'Villefranche-sur-Mer', 0.5, 2],
    ['CFE', 'Cap Ferrat coastal path', 0.5, 2],
    ['ROT', 'Villa Ephrussi de Rothschild', 0.5, 2],
    ['BEA', 'Beaulieu-sur-Mer', 0.5, 2],
    ['EZE', 'Èze village', 0.5, 2],
    ['NIE', 'Nietzsche Path', 0.5, 1, 'am'],
    ['MOC', 'Monaco and Monte-Carlo', 0.5, 2],
    ['CAS', 'Monte-Carlo Casino', 0.5, 1, 'pm'],
    ['OCE', 'Oceanographic Museum', 0.5, 2],
    ['MEN', 'Menton', 1, 2],
  ],
  rivieraWest: [
    ['ANT', 'Antibes and the Picasso Museum', 1, 2],
    ['JLP', 'Juan-les-Pins', 0.5, 2],
    ['CAN', 'Cannes', 1, 2],
    ['LER', 'Lérins Islands', 1, 2],
    ['STP', 'Saint-Paul-de-Vence', 0.5, 2],
    ['FON', 'Fondation Maeght', 0.5, 2],
    ['GRA', 'Grasse perfumeries', 1, 1],
    ['EST', 'Esterel red rocks', 1, 2],
    ['STT', 'Saint-Tropez', 1, 2],
  ],
  inland: [
    ['GRD', 'Gorges du Verdon', 1, 1],
    ['MER', 'Vallée des Merveilles', 1, 1],
    ['NCE', 'Nice Côte d\'Azur Airport', 0.5, 2],
    ['MEC', 'Mercantour wolves', 1, 1],
    ['SAO', 'Sospel and the Roya valley', 1, 1],
  ],
  transport: [
    ['$T1', 'Tram line 1', 0.5, 2],
    ['$T2', 'Tram line 2', 0.5, 2],
    ['$CHL', 'Castle Hill lift', 0.5, 2],
    ['$BEB', 'Bus to Mont Boron', 0.5, 1],
    ['$BEW', 'Bus west to the museums', 0.5, 2],
    ['$TRE', 'TER to Villefranche and Monaco', 0.5, 2],
    ['$B15', 'Bus 15 round Cap Ferrat', 0.5, 1],
    ['$B82', 'Bus up to Èze village', 0.5, 1],
    ['$TRW', 'TER to Antibes and Cannes', 0.5, 1],
    ['$B400', 'Bus to Saint-Paul-de-Vence', 0.5, 1],
    ['$B500', 'Bus to Grasse', 0.5, 1],
    ['$TRR', 'Train des Merveilles', 0.5, 1],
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
  // retune: transport lines and new links
  ['$T1', 'MAS'], ['$T1', 'PRM'], ['$T1', 'vieuxNice'], ['$T1', 'cimiez'], ['$T1', 'MKT'], ['$T2', 'NCE'], ['$T2', 'PHO'],
  ['$T2', 'seafront'], ['$T2', 'portAndTheEast'], ['$CHL', 'seafront'], ['$CHL', 'CHA'], ['$CHL', 'CHW'], ['$BEB', 'portAndTheEast'], ['$BEB', 'BEL'],
  ['$BEB', 'WIN'], ['$BEW', 'museumsAndTheWest'], ['$BEW', 'MAS'], ['$BEW', 'food'], ['$TRE', 'MAS'], ['$TRE', 'VIL'], ['$TRE', 'BEA'],
  ['$TRE', 'EZE'], ['$TRE', 'MOC'], ['$TRE', 'OCE'], ['$TRE', 'CAS'], ['$TRE', 'MEN'], ['$B15', 'VIL'], ['$B15', 'CFE'],
  ['$B15', 'ROT'], ['$B15', 'BEA'], ['$B82', 'POR'], ['$B82', 'EZE'], ['$B82', 'NIE'], ['$TRW', 'MAS'], ['$TRW', 'ANT'],
  ['$TRW', 'JLP'], ['$TRW', 'CAN'], ['$TRW', 'EST'], ['$B400', 'MAS'], ['$B400', 'STP'], ['$B400', 'FON'], ['$B500', 'STP'],
  ['$B500', 'GRA'], ['$TRR', 'MAS'], ['$TRR', 'SAO'], ['$TRR', 'MER'],
  ['$TRR', 'MEC'], 
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MEC', 'ANT'], ['MEC', 'CAN'], ['MEC', 'LER'], ['MEC', 'GRA'], ['MEC', 'EST'], ['MEC', 'STT'], ['MEC', 'GRD'], ['SAO', 'ANT'],
  ['SAO', 'CAN'], ['SAO', 'LER'], ['SAO', 'GRA'], ['SAO', 'EST'], ['SAO', 'STT'], ['SAO', 'GRD'], ['MER', 'ANT'], ['MER', 'CAN'],
  ['MER', 'LER'], ['MER', 'GRA'], ['MER', 'EST'], ['MER', 'STT'], ['MER', 'GRD'], ['GRD', 'MEN'], ['GRD', 'MOC'], ['GRD', 'LER'],
  ['GRD', 'EST'], ['GRD', 'STT'], ['STT', 'MEN'], ['STT', 'MOC'], ['EST', 'MEN'], ['EST', 'MOC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
