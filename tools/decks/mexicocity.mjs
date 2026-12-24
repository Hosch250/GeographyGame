// Mexico City destination deck. The Metrobús links the centre, Reforma, the airport and Guadalupe; long-distance
// buses leave Terminal Norte for the north and Taxqueña for Morelos and Guerrero.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MexicoCityDeck',
  title: 'Mexico City',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.82, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  centro: [
    ['ZOC', 'Zócalo', 0.5, 2],
    ['CAT', 'Metropolitan Cathedral', 0.5, 2],
    ['TMA', 'Templo Mayor', 0.5, 2],
    ['PNA', 'National Palace (Diego Rivera murals)', 0.5, 2],
    ['MUN', 'Palacio Postal', 0.5, 1],
    ['SAI', 'San Ildefonso', 0.5, 2],
    ['SEP', 'Rivera murals at the SEP', 0.5, 2],
    ['MAD', 'Calle Madero', 0.5, 2],
    ['SJU', 'Mercado de San Juan', 0.5, 2],
    ['OPE', 'Cantina La Ópera', 0.5, 2],
  ],
  alameda: [
    ['BEL', 'Palacio de Bellas Artes', 0.5, 2],
    ['ALA', 'Alameda Central', 0.5, 2],
    ['LAT', 'Torre Latinoamericana', 0.5, 2],
    ['AZU', 'Casa de los Azulejos', 0.5, 2],
    ['FRZ', 'Franz Mayer Museum', 0.5, 2],
    ['MRA', 'Diego Rivera Mural Museum', 0.5, 2],
    ['MAP', 'Museo de Arte Popular', 0.5, 2],
  ],
  garibaldi: [
    ['GAR', 'Plaza Garibaldi mariachis', 0.5, 1, 'pm'],
    ['TEQ', 'Tequila and Mezcal Museum', 0.5, 1],
  ],
  lucha: [['LUC', 'Lucha libre at Arena México', 0.5, 1, 'pm']],
  reforma: [
    ['ANG', 'Angel of Independence & Paseo de la Reforma', 0.5, 2],
    ['MON', 'Monument to the Revolution', 0.5, 1],
  ],
  chapultepec: [
    ['ANT', 'National Museum of Anthropology', 0.5, 2],
    ['CAS', 'Chapultepec Castle', 0.5, 2],
    ['TAM', 'Museo Tamayo', 0.5, 2],
    ['LAG', 'Chapultepec lake rowboats', 0.5, 2],
    ['ZOO', 'Chapultepec Zoo', 0.5, 2],
    ['MAM', 'Museo de Arte Moderno', 0.5, 2],
  ],
  polanco: [
    ['SOU', 'Museo Soumaya', 0.5, 1],
    ['JUM', 'Museo Jumex', 0.5, 2],
    ['MAS', 'Avenida Masaryk', 0.5, 1],
    ['LIN', 'Lincoln Park', 0.5, 2],
  ],
  condesaRoma: [
    ['CON', 'Condesa', 0.5, 2],
    ['ROM', 'Roma Norte', 0.5, 2],
    ['PME', 'Parque México', 0.5, 2],
    ['MRO', 'Mercado Roma', 0.5, 2],
    ['TAC', 'Tacos al pastor crawl', 0.5, 2],
    ['CMZ', 'Mezcalería night', 0.5, 2],
    ['RIO', 'Plaza Río de Janeiro', 0.5, 2],
  ],
  coyoacan: [
    ['FRI', 'Frida Kahlo Museum (Casa Azul)', 0.5, 2],
    ['COY', 'Coyoacán market & plaza', 0.5, 2],
    ['TRO', 'Leon Trotsky House', 0.5, 2],
    ['VIV', 'Viveros de Coyoacán', 0.5, 2],
    ['ANA', 'Anahuacalli', 0.5, 2],
  ],
  sanAngel: [
    ['SAN', 'San Ángel Saturday bazaar', 0.5, 2],
    ['RDS', 'Diego Rivera & Frida Kahlo Studio Museum', 0.5, 1],
    ['MCA', 'Museo del Carmen', 0.5, 1],
  ],
  unam: [
    ['UNA', 'UNAM campus & Central Library murals', 0.5, 1],
    ['ESP', 'Espacio Escultórico', 0.5, 1],
    ['MUA', 'MUAC', 0.5, 1],
  ],
  azteca: [['AZT', 'Estadio Azteca', 0.5, 1]],
  xochimilco: [
    ['XOC', 'Xochimilco trajineras', 0.5, 2],
    ['DOL', 'Island of the Dolls', 0.5, 1],
    ['AXO', 'Axolotl museum', 0.5, 1],
  ],
  guadalupe: [['GUA', 'Basilica of Our Lady of Guadalupe', 0.5, 2]],
  airport: [['MEX', 'Mexico City International Airport', 0.5, 1]],
  teotihuacan: [
    ['TEO', 'Teotihuacán', 1, 1],
    ['BAL', 'Hot-air balloon over Teotihuacán', 0.5, 1, 'am'],
  ],
  puebla: [
    ['PUE', 'Puebla', 1, 1],
    ['CHO', 'Cholula pyramid', 0.5, 1],
  ],
  izta: [['POP', 'Izta-Popo National Park', 1, 1]],
  morelos: [
    ['CUE', 'Cuernavaca', 1, 1],
    ['TEP', 'Tepoztlán', 1, 1],
  ],
  taxco: [['TAX', 'Taxco silver town', 1, 1]],
  toluca: [['TOL', 'Nevado de Toluca crater lakes', 1, 1]],
  valle: [['VAL', 'Valle de Bravo', 1, 1]],
  monarchs: [['MAR', 'Monarch butterfly sanctuary (El Rosario)', 1, 1]],
  hidalgo: [
    ['GRA', 'Las Grutas de Tolantongo', 1, 1],
    ['PRI', 'Prismas Basálticos & Huasca de Ocampo', 1, 1],
  ],
  sanMiguel: [['SMA', 'San Miguel de Allende', 1, 1]],
  transport: [
    ['$MB', 'Metrobús', 0.5, 2],
    ['$BN', 'Buses from Terminal Norte', 0.5, 2],
    ['$BS', 'Buses from Taxqueña', 0.5, 1],
    ['$M2', 'Metro Line 2', 0.5, 2],
    ['$M1', 'Metro Line 1', 0.5, 2],
    ['$M7', 'Metrobús on Reforma', 0.5, 2],
    ['$MI', 'Metrobús on Insurgentes', 0.5, 2],
    ['$TL', 'Tren Ligero', 0.5, 2],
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
  // retune: transport lines and new links
  ['$M2', 'centro'], ['$M2', 'alameda'], ['$M2', 'coyoacan'], ['$M1', 'centro'], ['$M1', 'chapultepec'], ['$M1', 'condesaRoma'], ['$M7', 'alameda'],
  ['$M7', 'reforma'], ['$M7', 'chapultepec'], ['$M7', 'polanco'], ['$M7', 'guadalupe'], ['$MI', 'condesaRoma'], ['$MI', 'reforma'], ['$MI', 'sanAngel'],
  ['$MI', 'unam'], ['$TL', 'coyoacan'], ['$TL', 'azteca'], ['$TL', 'xochimilco'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
