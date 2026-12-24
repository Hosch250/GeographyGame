// Costa Rica destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// San José (SJO) and Liberia (LIR) are the airports; tourist shuttles and small planes join the regions.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CostaricaDeck',
  title: 'Costa Rica',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.72, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  sanJoseAndTheCentralValley: [
    ['SJO', 'San José Airport', 0.5, 2],
    ['TNA', 'National Theatre', 0.5, 1],
    ['GOL', 'Pre-Columbian Gold Museum', 0.5, 2],
    ['MER', 'Mercado Central', 0.5, 1, 'am'],
    ['POA', 'Poás Volcano', 1, 1],
    ['IRA', 'Irazú Volcano', 1, 2],
    ['LAP', 'La Paz Waterfall Gardens', 1, 2],
    ['COF', 'Coffee farm tour', 0.5, 2],
    ['CAR', 'Cartago Basilica', 0.5, 2],
    ['ORO', 'Orosi Valley', 1, 2],
    ['BAM', 'Barrio Amón walk', 0.5, 2],
    ['BDT', 'Bajos del Toro waterfalls', 0.5, 2],
  ],
  arenal: [
    ['ARE', 'Arenal Volcano', 1, 1],
    ['HOT', 'Tabacón hot springs', 0.5, 1, 'pm'],
    ['HBR', 'Hanging bridges', 0.5, 1],
    ['LFF', 'La Fortuna Waterfall', 0.5, 1],
    ['ZIP', 'Zip lining', 0.5, 1],
    ['LAK', 'Lake Arenal kayak', 0.5, 1],
    ['RIO', 'Río Celeste', 1, 1],
    ['CAV', 'Venado caves', 1, 1],
    ['ATR', 'Arenal 1968 trail', 0.5, 1],
  ],
  monteverde: [
    ['MON', 'Monteverde Cloud Forest', 0.5, 1, 'am'],
    ['SAN', 'Santa Elena reserve', 0.5, 1],
    ['NIT', 'Night walk', 0.5, 1, 'pm'],
    ['SLO', 'Sloth sanctuary', 0.5, 1],
    ['HUM', 'Hummingbird garden', 0.5, 1],
  ],
  guanacaste: [
    ['LIR', 'Liberia Airport', 0.5, 1],
    ['RIN', 'Rincón de la Vieja', 1, 1],
    ['TAM', 'Tamarindo surf', 1, 1],
    ['NOS', 'Nosara yoga and surf', 1, 1],
    ['SAM', 'Sámara', 1, 1],
    ['PPA', 'Playa Conchal', 1, 1],
    ['PAP', 'Papagayo Peninsula', 1, 1],
    ['LBR', 'Llanos de Cortés waterfall', 0.5, 1],
    ['PTV', 'Palo Verde wetlands', 1, 1],
    ['FLA', 'Playa Flamingo', 0.5, 1],
    ['BHC', 'Barra Honda caves', 0.5, 1],
  ],
  nicoyaAndThePacific: [
    ['MAL', 'Malpaís and Santa Teresa', 1, 1],
    ['MOT', 'Montezuma waterfalls', 1, 1],
    ['TOR', 'Tortuga Island', 1, 1],
    ['JAC', 'Jacó', 1, 1],
    ['TAR', 'Tárcoles crocodile bridge', 0.5, 1],
    ['CNP', 'Carara National Park macaws', 0.5, 1, 'am'],
    ['MAN', 'Manuel Antonio', 1, 1],
    ['UVI', 'Uvita\'s whale tail', 1, 1],
    ['MAR', 'Marino Ballena whale watching', 1, 1],
    ['DOM', 'Dominical surf', 1, 1],
    ['NAU', 'Nauyaca Waterfalls', 1, 1],
    ['ISL', 'Isla San Lucas', 0.5, 1],
    ['CUR', 'Curú wildlife refuge', 0.5, 1],
  ],
  south: [
    ['COR', 'Corcovado', 1, 1],
    ['DRA', 'Drake Bay', 1, 1],
    ['CAN', 'Caño Island diving', 1, 1],
    ['CHI', 'Chirripó summit', 1, 1],
    ['GOF', 'Golfo Dulce', 1, 1],
    ['SIE', 'Sierpe mangroves', 0.5, 1],
  ],
  caribbean: [
    ['TOT', 'Tortuguero turtles', 1, 1],
    ['TCN', 'Tortuguero canals', 1, 1],
    ['PVI', 'Puerto Viejo', 1, 1],
    ['CAH', 'Cahuita National Park', 1, 1],
    ['JAG', 'Jaguar Rescue Center', 0.5, 1],
    ['CHO', 'Chocolate tour', 0.5, 1],
    ['MAZ', 'Manzanillo', 1, 1],
    ['PUV', 'Punta Uva beach', 0.5, 1],
  ],
  adventure: [
    ['PAC', 'Pacuare River rafting', 1, 1],
    ['CAY', 'Canyoning', 0.5, 1],
    ['SUR', 'Surf lesson', 0.5, 1],
    ['TUR', 'Turtle nesting night', 0.5, 1, 'pm'],
  ],
  transport: [
    ['$CAR', '4x4 rental', 0.5, 1],
    ['$BOA', 'Boat', 0.5, 1],
    ['$FLT', 'Small-plane flight', 0.5, 1],
    ['$SAM', 'Shuttle San José–Arenal–Monteverde', 0.5, 2],
    ['$SMA', 'Shuttle to Manuel Antonio', 0.5, 2],
    ['$SPV', 'Shuttle to Puerto Viejo', 0.5, 2],
  ],
};

export const links = [
  // San José and the Central Valley
  ['SJO', 'TNA'], ['TNA', 'GOL'], ['GOL', 'MER'], ['POA', 'LAP'], ['SJO', 'POA'], ['COF', 'POA'], ['IRA', 'CAR'],
  ['CAR', 'ORO'], ['SJO', 'CAR'], ['PAC', 'ORO'],
  // Arenal and Monteverde
  ['ARE', 'HOT'], ['ARE', 'HBR'], ['ARE', 'LFF'], ['LFF', 'ZIP'], ['ARE', 'LAK'], ['RIO', 'ARE'], ['CAV', 'ARE'],
  ['LAP', 'ARE'], ['LAK', 'MON'], ['MON', 'SAN'], ['MON', 'NIT'], ['SAN', 'HUM'], ['SLO', 'ARE'], ['CAY', 'ARE'],
  // Guanacaste and Nicoya
  ['LIR', 'RIN'], ['RIN', 'LBR'], ['LIR', 'PAP'], ['LIR', 'PPA'], ['PPA', 'TAM'], ['TAM', 'NOS'], ['NOS', 'SAM'],
  ['PTV', 'LIR'], ['RIO', 'LIR'], ['MAL', 'MOT'], ['MOT', 'TOR'], ['SAM', 'MAL'], ['SUR', 'TAM'], ['TUR', 'TOR'],
  // the Pacific and the south
  ['JAC', 'TAR'], ['TAR', 'CNP'], ['JAC', 'MAN'], ['MAN', 'UVI'], ['UVI', 'MAR'], ['UVI', 'DOM'], ['DOM', 'NAU'],
  ['MAN', 'DOM'], ['JAC', 'SJO'], ['UVI', 'DRA'], ['DRA', 'COR'], ['DRA', 'CAN'], ['CHI', 'DOM'], ['GOF', 'COR'],
  ['TOR', 'JAC'],
  // the Caribbean
  ['SJO', 'TCN'], ['TCN', 'TOT'], ['TOT', 'TUR'], ['PVI', 'CAH'], ['PVI', 'JAG'], ['PVI', 'CHO'], ['PVI', 'MAZ'],
  ['CAH', 'TCN'],
  // transport
  ['$CAR', 'SJO'], ['$CAR', 'LIR'], ['$CAR', 'ARE'], ['$CAR', 'UVI'],
  ['$CAR', 'MAL'], ['$CAR', 'NOS'], ['$BOA', 'TCN'], ['$BOA', 'TOT'], ['$BOA', 'DRA'], ['$BOA', 'TOR'],
  ['$BOA', 'MOT'], ['$FLT', 'SJO'], ['$FLT', 'LIR'], ['$FLT', 'DRA'], ['$FLT', 'TOT'], ['$FLT', 'TAM'],
  ['$FLT', 'GOF'],
  // retune: transport lines and new links
  ['$SAM', 'sanJoseAndTheCentralValley'], ['$SAM', 'arenal'], ['$SAM', 'monteverde'], ['$SMA', 'sanJoseAndTheCentralValley'], ['$SMA', 'JAC'], ['$SMA', 'MAN'], ['$SPV', 'sanJoseAndTheCentralValley'],
  ['$SPV', 'PVI'], ['$SPV', 'CAH'], ['$SPV', 'JAG'], ['$SPV', 'CHO'], ['$SPV', 'MAZ'], ['$SPV', 'PUV'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
