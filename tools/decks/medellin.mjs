// Medellín destination deck (Grand Tour plan). City deck under Colombia. Not balanced yet.
// Day trips leave from the Terminal del Norte for Guatapé and Santa Fe, the Terminal del Sur for Jardín and Jericó, or the airport (MDE) in Rionegro.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MedellinDeck',
  title: 'Medellín',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 0.97, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  centro: [
    ['BOT', 'Plaza Botero', 0.5, 2],
    ['MUA', 'Museo de Antioquia', 0.5, 2],
    ['RAF', 'Palace of Culture', 0.5, 2],
    ['PSA', 'Parque San Antonio', 0.5, 2],
    ['PLC', 'Plaza Cisneros lights', 0.5, 2],
    ['PAR', 'Parque Berrío', 0.5, 2],
    ['JUN', 'Junín pedestrian street', 0.5, 2],
    ['MIN', 'Minorista market', 0.5, 2, 'am'],
    ['PPI', 'Pueblito Paisa on Nutibara Hill', 0.5, 2],
    ['CAS', 'Casa de la Memoria', 0.5, 2],
    ['VER', 'Iglesia de la Veracruz', 0.5, 2],
    ['CAR', 'Paseo Carabobo', 0.5, 2],
    ['PPD', 'Parque de los Pies Descalzos', 0.5, 2],
    ['BEP', 'EPM Library', 0.5, 2],
    ['TPT', 'Teatro Pablo Tobón Uribe', 0.5, 2],
    ['PRA', 'Barrio Prado', 0.5, 2],
  ],
  comuna13: [
    ['CGT', 'Comuna 13 graffiti tour', 0.5, 1],
    ['ESC', 'Comuna 13 outdoor escalators', 0.5, 1],
    ['HIP', 'Hip-hop dancers', 0.5, 1],
  ],
  elPoblado: [
    ['POB', 'El Poblado nights', 0.5, 2, 'pm'],
    ['PLL', 'Parque Lleras', 0.5, 1, 'pm'],
    ['PRV', 'Provenza', 0.5, 1, 'pm'],
    ['MAM', 'MAMM, Museum of Modern Art', 0.5, 2],
    ['ROO', 'Rooftop bar', 0.5, 1, 'pm'],
    ['SAL', 'Salsa club', 0.5, 1, 'pm'],
    ['ECA', 'Museo El Castillo', 0.5, 2],
    ['CDR', 'Parque Ciudad del Río', 0.5, 2],
    ['PEP', 'Parque El Poblado', 0.5, 2],
    ['VIA', 'Vía Primavera boutiques', 0.5, 2],
    ['ZOO', 'Santa Fe Zoo', 0.5, 2],
  ],
  northAndLaureles: [
    ['JBO', 'Botanical Garden', 0.5, 2],
    ['EXP', 'Parque Explora', 0.5, 2],
    ['PDL', 'Parque de los Deseos', 0.5, 2],
    ['UNI', 'Universidad de Antioquia', 0.5, 2],
    ['LAU', 'Laureles', 0.5, 1],
    ['MAN', 'Atanasio Girardot football', 0.5, 1, 'pm'],
    ['CEV', 'Cerro El Volador', 0.5, 2],
    ['PLN', 'Planetarium', 0.5, 2],
    ['MOR', 'Moravia hill garden', 0.5, 2],
    ['SET', 'La Setenta bars', 0.5, 1],
  ],
  hills: [
    ['ARV', 'Parque Arví', 1, 2],
    ['SDE', 'Santa Elena flower farms', 0.5, 1],
    ['SIL', 'Silleteros flower parade', 0.5, 1],
    ['PIC', 'Picacho hill', 0.5, 2],
    ['PAL', 'Las Palmas lookout', 0.5, 1],
  ],
  foodAndCoffee: [
    ['BAN', 'Bandeja paisa', 0.5, 2],
    ['ARE', 'Arepas', 0.5, 2],
    ['CFE', 'Coffee tasting', 0.5, 2],
    ['FRU', 'Exotic fruit tour', 0.5, 2],
    ['MON', 'Mondongo soup', 0.5, 2],
    ['CHI', 'Chicharrón', 0.5, 2],
    ['AGU', 'Aguardiente night', 0.5, 1],
  ],
  dayTrips: [
    ['GUA', 'Guatapé and El Peñol rock', 1, 1],
    ['GPT', 'Guatapé boat on the reservoir', 0.5, 1],
    ['SFA', 'Santa Fe de Antioquia', 1, 1],
    ['JAR', 'Jardín', 1, 2],
    ['JCC', 'Jardín\'s Cave of Splendor', 1, 2],
    ['RDC', 'Río Claro canyon', 1, 1],
    ['POS', 'Paragliding over San Félix', 0.5, 2],
    ['COC', 'Coffee farm in Fredonia', 1, 2],
    ['SAT', 'Salento and the Cocora Valley', 1, 2],
    ['JER', 'Jericó', 1, 2],
    ['MDE', 'José María Córdova Airport', 0.5, 2],
  ],
  transport: [
    ['$MLA', 'Metro line A', 0.5, 2],
    ['$MLB', 'Metro line B', 0.5, 1],
    ['$TRV', 'Ayacucho tram', 0.5, 1],
    ['$ARV', 'Metrocable to Arví', 0.5, 2],
    ['$PAL', 'Bus over Las Palmas', 0.5, 1],
    
    ['$TNO', 'Bus from Terminal Norte to the west', 0.5, 1],
    ['$TNE', 'Bus from Terminal Norte to the east', 0.5, 1],
    ['$TSU', 'Bus from Terminal Sur', 0.5, 1],
    ['$CFT', 'Bus to the coffee region', 0.5, 1],
  ],
};

export const links = [
  // the centre
  ['BOT', 'MUA'], ['MUA', 'RAF'], ['RAF', 'PAR'], ['PAR', 'JUN'], ['JUN', 'PSA'], ['BOT', 'PLC'], ['PLC', 'MIN'],
  ['MIN', 'CAS'], ['CAS', 'PAR'], ['PSA', 'PPI'],
  // Comuna 13
  ['CGT', 'ESC'], ['ESC', 'HIP'], ['PPI', 'CGT'],
  // El Poblado
  ['POB', 'PLL'], ['PLL', 'PRV'], ['PRV', 'ROO'], ['POB', 'MAM'], ['MAM', 'PSA'], ['SAL', 'PLL'],
  // the north and Laureles
  ['JBO', 'EXP'], ['EXP', 'PDL'], ['PDL', 'UNI'], ['UNI', 'JBO'], ['LAU', 'MAN'], ['MAN', 'CEV'], ['CEV', 'PDL'],
  ['LAU', 'PPI'], ['BOT', 'JBO'],
  // the hills
  ['ARV', 'SDE'], ['SDE', 'SIL'], ['PIC', 'CGT'], ['ARV', 'MDE'],
  // food and coffee
  ['BAN', 'POB'], ['ARE', 'MIN'], ['CFE', 'PRV'], ['FRU', 'MIN'],
  // day trips
  ['MDE', 'GUA'], ['GUA', 'GPT'], ['GUA', 'RDC'], ['SFA', 'POS'], ['POS', 'PDL'], ['JAR', 'JCC'], ['JAR', 'JER'],
  ['JER', 'COC'], ['COC', 'POB'], ['JAR', 'SAT'],
  // transport
  // retune: transport lines and new links
  ['$MLA', 'UNI'], ['$MLA', 'JBO'], ['$MLA', 'EXP'], ['$MLA', 'PDL'], ['$MLA', 'PAR'], ['$MLA', 'BOT'], ['$MLA', 'PSA'],
  ['$MLA', 'POB'], ['$MLA', 'CDR'], ['$MLB', 'PSA'], ['$MLB', 'LAU'], ['$MLB', 'MAN'], ['$MLB', 'SET'], ['$MLB', 'CGT'],
  ['$TRV', 'PSA'], ['$TRV', 'MIN'], ['$TRV', 'CAS'], ['$ARV', 'JBO'], ['$ARV', 'MOR'], ['$ARV', 'ARV'], ['$ARV', 'SDE'],
  ['$ARV', 'SIL'], ['$PAL', 'POB'], ['$PAL', 'PAL'], ['$PAL', 'PIC'], ['$PAL', 'MDE'], 
  
  // retune: transport lines and new links
  ['$TNO', 'EXP'], ['$TNO', 'JBO'], ['$TNO', 'SFA'], ['$TNO', 'POS'], ['$TNE', 'UNI'], ['$TNE', 'EXP'], ['$TNE', 'GUA'],
  ['$TNE', 'GPT'], ['$TNE', 'RDC'], ['$TSU', 'ZOO'], ['$TSU', 'CDR'], ['$TSU', 'JAR'], ['$TSU', 'JCC'], ['$TSU', 'JER'],
  ['$CFT', 'ZOO'], ['$CFT', 'POB'], ['$CFT', 'COC'], ['$CFT', 'SAT'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['SAT', 'GUA'], ['SAT', 'GPT'], ['SAT', 'SFA'], ['SAT', 'RDC'], ['SAT', 'POS'], ['RDC', 'JAR'], ['RDC', 'JCC'], ['RDC', 'JER'],
  ['RDC', 'SFA'], ['RDC', 'COC'], ['GUA', 'JAR'], ['GUA', 'JCC'], ['GUA', 'JER'], ['GUA', 'COC'], ['GPT', 'JAR'], ['GPT', 'JCC'],
  ['GPT', 'JER'], ['GPT', 'COC'], ['SFA', 'JAR'], ['SFA', 'JCC'], ['SFA', 'JER'], ['SFA', 'COC'], ['SFA', 'GUA'], ['SFA', 'GPT'],
  ['POS', 'JAR'], ['POS', 'JCC'], ['POS', 'JER'], ['POS', 'RDC'], ['LAU', 'JBO'], ['LAU', 'EXP'], ['LAU', 'PDL'], ['LAU', 'UNI'],
  ['LAU', 'MOR'], ['LAU', 'PLN'], ['SET', 'JBO'], ['SET', 'EXP'], ['SET', 'PDL'], ['SET', 'UNI'], ['SET', 'MOR'], ['SET', 'PLN'],
  ['MAN', 'JBO'], ['MAN', 'EXP'], ['MAN', 'PDL'], ['MAN', 'UNI'], ['MAN', 'MOR'], ['MAN', 'PLN'], ['CEV', 'JBO'], ['CEV', 'EXP'],
  ['POB', 'COC'], ['PDL', 'POS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
