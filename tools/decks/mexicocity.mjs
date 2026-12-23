// Mexico City destination deck. The Metrobús links the centre, Reforma, the airport and Guadalupe; long-distance
// buses leave Terminal Norte for the north and Taxqueña for Morelos and Guerrero.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MexicoCityDeck',
  title: 'Mexico City',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.71, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  centro: [
    ['ZOC', 'Zócalo', 0.5, 4],
    ['CAT', 'Metropolitan Cathedral', 0.5, 3],
    ['TMA', 'Templo Mayor', 0.5, 3],
    ['PNA', 'National Palace (Diego Rivera murals)', 0.5, 3],
  ],
  alameda: [
    ['BEL', 'Palacio de Bellas Artes', 0.5, 3],
    ['ALA', 'Alameda Central', 0.5, 3],
    ['LAT', 'Torre Latinoamericana', 0.5, 3],
    ['AZU', 'Casa de los Azulejos', 0.5, 3],
  ],
  garibaldi: [['GAR', 'Plaza Garibaldi mariachis', 0.5, 3, 'pm']],
  lucha: [['LUC', 'Lucha libre at Arena México', 0.5, 3, 'pm']],
  reforma: [['ANG', 'Angel of Independence & Paseo de la Reforma', 0.5, 3]],
  chapultepec: [
    ['ANT', 'National Museum of Anthropology', 0.5, 3],
    ['CAS', 'Chapultepec Castle', 0.5, 3],
    ['TAM', 'Museo Tamayo', 0.5, 3],
  ],
  polanco: [
    ['SOU', 'Museo Soumaya', 0.5, 3],
    ['JUM', 'Museo Jumex', 0.5, 3],
  ],
  condesaRoma: [
    ['CON', 'Condesa', 0.5, 3],
    ['ROM', 'Roma Norte', 0.5, 3],
  ],
  coyoacan: [
    ['FRI', 'Frida Kahlo Museum (Casa Azul)', 0.5, 3],
    ['COY', 'Coyoacán market & plaza', 0.5, 4],
    ['TRO', 'Leon Trotsky House', 0.5, 3],
  ],
  sanAngel: [
    ['SAN', 'San Ángel Saturday bazaar', 0.5, 3],
    ['RDS', 'Diego Rivera & Frida Kahlo Studio Museum', 0.5, 3],
  ],
  unam: [['UNA', 'UNAM campus & Central Library murals', 0.5, 3]],
  azteca: [['AZT', 'Estadio Azteca', 0.5, 3]],
  xochimilco: [
    ['XOC', 'Xochimilco trajineras', 0.5, 3],
    ['DOL', 'Island of the Dolls', 0.5, 3],
  ],
  guadalupe: [['GUA', 'Basilica of Our Lady of Guadalupe', 0.5, 3]],
  airport: [['MEX', 'Mexico City International Airport', 0.5, 3]],
  teotihuacan: [
    ['TEO', 'Teotihuacán', 1, 3],
    ['BAL', 'Hot-air balloon over Teotihuacán', 0.5, 3, 'am'],
  ],
  puebla: [
    ['PUE', 'Puebla', 1, 3],
    ['CHO', 'Cholula pyramid', 0.5, 3],
  ],
  izta: [['POP', 'Izta-Popo National Park', 1, 3]],
  morelos: [
    ['CUE', 'Cuernavaca', 1, 3],
    ['TEP', 'Tepoztlán', 1, 3],
  ],
  taxco: [['TAX', 'Taxco silver town', 1, 3]],
  toluca: [['TOL', 'Nevado de Toluca crater lakes', 1, 3]],
  valle: [['VAL', 'Valle de Bravo', 1, 3]],
  monarchs: [['MAR', 'Monarch butterfly sanctuary (El Rosario)', 1, 3]],
  hidalgo: [
    ['GRA', 'Las Grutas de Tolantongo', 1, 3],
    ['PRI', 'Prismas Basálticos & Huasca de Ocampo', 1, 3],
  ],
  sanMiguel: [['SMA', 'San Miguel de Allende', 1, 3]],
  transport: [
    ['$MB', 'Metrobús', 0.5, 3],
    ['$BN', 'Buses from Terminal Norte', 0.5, 3],
    ['$BS', 'Buses from Taxqueña', 0.5, 3],
  ],
};

export const links = [
  // the centre
  ['ZOC', 'AZU'], ['CAT', 'LAT'], ['GAR', 'BEL'], ['GAR', 'ALA'], ['LUC', 'ALA'], ['LUC', 'ROM'],
  ['ANG', 'ALA'], ['ANG', 'CAS'], ['ANG', 'ROM'], ['polanco', 'ANT'], ['CON', 'CAS'],
  // the south
  ['SAN', 'COY'], ['UNA', 'SAN'], ['UNA', 'COY'], ['AZT', 'XOC'], ['AZT', 'COY'], ['XOC', 'COY'],
  ['$MB', 'ALA'], ['$MB', 'ANG'], ['$MB', 'ZOC'], ['$MB', 'MEX'], ['$MB', 'GUA'], ['$MB', 'ROM'],
  // out of the city
  ['GUA', 'TEO'], ['MEX', 'PUE'], ['PUE', 'ZOC'], ['POP', 'PUE'], ['POP', 'XOC'], ['TAX', 'CUE'],
  ['TOL', 'CAS'], ['VAL', 'TOL'], ['MAR', 'VAL'],
  ['$BN', 'GUA'], ['$BN', 'TEO'], ['$BN', 'hidalgo'], ['$BN', 'SMA'],
  ['$BS', 'COY'], ['$BS', 'morelos'], ['$BS', 'TAX'],
  // tours from the Zócalo and the south
  ['TEO', 'ZOC'], ['TEO', 'ANT'], ['PRI', 'GUA'], ['GRA', 'GUA'], ['SMA', 'GUA'], ['morelos', 'COY'], ['TAX', 'COY'],
  ['TOL', 'SAN'], ['POP', 'ZOC'], ['VAL', 'CAS'], ['MAR', 'ANG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
