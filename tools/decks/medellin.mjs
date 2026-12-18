// Medellín destination deck (Grand Tour plan). City deck under Colombia. Not balanced yet.
// Day trips leave from the Terminal del Norte for Guatapé and Santa Fe, the Terminal del Sur for Jardín and Jericó, or the airport (MDE) in Rionegro.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MedellinDeck',
  title: 'Medellín',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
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
  ],
  comuna13: [
    ['CGT', 'Comuna 13 graffiti tour', 0.5, 2],
    ['ESC', 'Comuna 13 outdoor escalators', 0.5, 2],
    ['HIP', 'Hip-hop dancers', 0.5, 2],
  ],
  elPoblado: [
    ['POB', 'El Poblado nights', 0.5, 2, 'pm'],
    ['PLL', 'Parque Lleras', 0.5, 2, 'pm'],
    ['PRV', 'Provenza', 0.5, 2, 'pm'],
    ['MAM', 'MAMM, Museum of Modern Art', 0.5, 2],
    ['ROO', 'Rooftop bar', 0.5, 2, 'pm'],
    ['SAL', 'Salsa club', 0.5, 2, 'pm'],
  ],
  northAndLaureles: [
    ['JBO', 'Botanical Garden', 0.5, 2],
    ['EXP', 'Parque Explora', 0.5, 2],
    ['PDL', 'Parque de los Deseos', 0.5, 2],
    ['UNI', 'Universidad de Antioquia', 0.5, 2],
    ['LAU', 'Laureles', 0.5, 2],
    ['MAN', 'Atanasio Girardot football', 0.5, 2, 'pm'],
    ['CEV', 'Cerro El Volador', 0.5, 2],
  ],
  hills: [
    ['ARV', 'Parque Arví', 1, 2],
    ['SDE', 'Santa Elena flower farms', 0.5, 2],
    ['SIL', 'Silleteros flower parade', 0.5, 2],
    ['PIC', 'Picacho hill', 0.5, 2],
  ],
  foodAndCoffee: [
    ['BAN', 'Bandeja paisa', 0.5, 2],
    ['ARE', 'Arepas', 0.5, 2],
    ['CFE', 'Coffee tasting', 0.5, 2],
    ['FRU', 'Exotic fruit tour', 0.5, 2],
  ],
  dayTrips: [
    ['GUA', 'Guatapé and El Peñol rock', 1, 2],
    ['GPT', 'Guatapé boat on the reservoir', 0.5, 2],
    ['SFA', 'Santa Fe de Antioquia', 1, 2],
    ['JAR', 'Jardín', 1, 2],
    ['JCC', 'Jardín\'s Cave of Splendor', 1, 2],
    ['RDC', 'Río Claro canyon', 1, 2],
    ['POS', 'Paragliding over San Félix', 0.5, 2],
    ['COC', 'Coffee farm in Fredonia', 1, 2],
    ['SAT', 'Salento and the Cocora Valley', 1, 2],
    ['JER', 'Jericó', 1, 2],
    ['MDE', 'José María Córdova Airport', 0.5, 2],
  ],
  transport: [
    ['$MET', 'Medellín Metro', 0.5, 2],
    ['$CAB', 'Metrocable', 0.5, 2],
    ['$TRV', 'Tranvía', 0.5, 2],
    ['$BUS', 'Coach', 0.5, 2],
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
  ['$MET', 'BOT'], ['$MET', 'PAR'], ['$MET', 'PSA'], ['$MET', 'POB'], ['$MET', 'UNI'], ['$MET', 'PDL'],
  ['$MET', 'CGT'], ['$CAB', 'ARV'], ['$CAB', 'CGT'], ['$CAB', 'PIC'], ['$CAB', 'UNI'], ['$TRV', 'PSA'],
  ['$TRV', 'MIN'], ['$BUS', 'PDL'], ['$BUS', 'POB'], ['$BUS', 'GUA'], ['$BUS', 'SFA'], ['$BUS', 'JAR'],
  ['$BUS', 'JER'], ['$BUS', 'RDC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
