// Costa Rica destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// San José (SJO) and Liberia (LIR) are the airports; tourist shuttles and small planes join the regions.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CostaricaDeck',
  title: 'Costa Rica',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  sanJoseAndTheCentralValley: [
    ['SJO', 'San José Airport', 0.5, 2],
    ['TNA', 'National Theatre', 0.5, 2],
    ['GOL', 'Pre-Columbian Gold Museum', 0.5, 2],
    ['MER', 'Mercado Central', 0.5, 2, 'am'],
    ['POA', 'Poás Volcano', 1, 2],
    ['IRA', 'Irazú Volcano', 1, 2],
    ['LAP', 'La Paz Waterfall Gardens', 1, 2],
    ['COF', 'Coffee farm tour', 0.5, 2],
    ['CAR', 'Cartago Basilica', 0.5, 2],
    ['ORO', 'Orosi Valley', 1, 2],
  ],
  arenal: [
    ['ARE', 'Arenal Volcano', 1, 2],
    ['HOT', 'Tabacón hot springs', 0.5, 2, 'pm'],
    ['HBR', 'Hanging bridges', 0.5, 2],
    ['LFF', 'La Fortuna Waterfall', 0.5, 2],
    ['ZIP', 'Zip lining', 0.5, 2],
    ['LAK', 'Lake Arenal kayak', 0.5, 2],
    ['RIO', 'Río Celeste', 1, 2],
    ['CAV', 'Venado caves', 1, 2],
  ],
  monteverde: [
    ['MON', 'Monteverde Cloud Forest', 0.5, 2, 'am'],
    ['SAN', 'Santa Elena reserve', 0.5, 2],
    ['NIT', 'Night walk', 0.5, 2, 'pm'],
    ['SLO', 'Sloth sanctuary', 0.5, 2],
    ['HUM', 'Hummingbird garden', 0.5, 2],
  ],
  guanacaste: [
    ['LIR', 'Liberia Airport', 0.5, 2],
    ['RIN', 'Rincón de la Vieja', 1, 2],
    ['TAM', 'Tamarindo surf', 1, 2],
    ['NOS', 'Nosara yoga and surf', 1, 2],
    ['SAM', 'Sámara', 1, 2],
    ['PPA', 'Playa Conchal', 1, 2],
    ['PAP', 'Papagayo Peninsula', 1, 2],
    ['LBR', 'Llanos de Cortés waterfall', 0.5, 2],
    ['PTV', 'Palo Verde wetlands', 1, 2],
  ],
  nicoyaAndThePacific: [
    ['MAL', 'Malpaís and Santa Teresa', 1, 2],
    ['MOT', 'Montezuma waterfalls', 1, 2],
    ['TOR', 'Tortuga Island', 1, 2],
    ['JAC', 'Jacó', 1, 2],
    ['TAR', 'Tárcoles crocodile bridge', 0.5, 2],
    ['CNP', 'Carara National Park macaws', 0.5, 2, 'am'],
    ['MAN', 'Manuel Antonio', 1, 2],
    ['UVI', 'Uvita\'s whale tail', 1, 2],
    ['MAR', 'Marino Ballena whale watching', 1, 2],
    ['DOM', 'Dominical surf', 1, 2],
    ['NAU', 'Nauyaca Waterfalls', 1, 2],
  ],
  south: [
    ['COR', 'Corcovado', 1, 2],
    ['DRA', 'Drake Bay', 1, 2],
    ['CAN', 'Caño Island diving', 1, 2],
    ['CHI', 'Chirripó summit', 1, 2],
    ['GOF', 'Golfo Dulce', 1, 2],
  ],
  caribbean: [
    ['TOT', 'Tortuguero turtles', 1, 2],
    ['TCN', 'Tortuguero canals', 1, 2],
    ['PVI', 'Puerto Viejo', 1, 2],
    ['CAH', 'Cahuita National Park', 1, 2],
    ['JAG', 'Jaguar Rescue Center', 0.5, 2],
    ['CHO', 'Chocolate tour', 0.5, 2],
    ['MAZ', 'Manzanillo', 1, 2],
  ],
  adventure: [
    ['PAC', 'Pacuare River rafting', 1, 2],
    ['CAY', 'Canyoning', 0.5, 2],
    ['SUR', 'Surf lesson', 0.5, 2],
    ['TUR', 'Turtle nesting night', 0.5, 2, 'pm'],
  ],
  transport: [
    ['$SHU', 'Tourist shuttle', 0.5, 2],
    ['$CAR', '4x4 rental', 0.5, 2],
    ['$BOA', 'Boat', 0.5, 2],
    ['$FLT', 'Small-plane flight', 0.5, 2],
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
  ['$SHU', 'SJO'], ['$SHU', 'ARE'], ['$SHU', 'MON'], ['$SHU', 'LIR'], ['$SHU', 'TAM'], ['$SHU', 'MAN'],
  ['$SHU', 'PVI'], ['$SHU', 'JAC'], ['$CAR', 'SJO'], ['$CAR', 'LIR'], ['$CAR', 'ARE'], ['$CAR', 'UVI'],
  ['$CAR', 'MAL'], ['$CAR', 'NOS'], ['$BOA', 'TCN'], ['$BOA', 'TOT'], ['$BOA', 'DRA'], ['$BOA', 'TOR'],
  ['$BOA', 'MOT'], ['$FLT', 'SJO'], ['$FLT', 'LIR'], ['$FLT', 'DRA'], ['$FLT', 'TOT'], ['$FLT', 'TAM'],
  ['$FLT', 'GOF'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
