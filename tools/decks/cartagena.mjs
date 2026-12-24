// Cartagena destination deck (Grand Tour plan). City deck under Colombia. Not balanced yet.
// Day trips leave from the Muelle de la Bodeguita for the islands, or from Rafael Núñez Airport (CTG) and the bus terminal for the coast.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CartagenaDeck',
  title: 'Cartagena',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.86, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  walledCity: [
    ['WAL', 'Sunset on the city walls', 0.5, 1, 'pm'],
    ['CLO', 'Clock Tower', 0.5, 2],
    ['COC', 'Plaza de los Coches', 0.5, 2],
    ['SDO', 'Plaza Santo Domingo and the Botero', 0.5, 2],
    ['CAT', 'Cartagena Cathedral', 0.5, 2],
    ['SPC', 'San Pedro Claver church', 0.5, 2],
    ['INQ', 'Palace of the Inquisition', 0.5, 2],
    ['GOL', 'Gold Museum', 0.5, 2],
    ['BOL', 'Plaza Bolívar', 0.5, 2],
    ['NAV', 'Naval Museum', 0.5, 2],
    ['CAF', 'Café del Mar on the walls', 0.5, 1, 'pm'],
    ['PAL', 'Palenquera fruit sellers', 0.5, 2],
    ['COD', 'Las Bóvedas', 0.5, 2],
    ['SDG', 'San Diego neighborhood', 0.5, 2],
    ['GGM', 'Gabriel García Márquez\'s house', 0.5, 2],
    ['CAR', 'Horse carriage at night', 0.5, 2, 'pm'],
    ['EMR', 'Emerald shop', 0.5, 2],
    ['SCL', 'Santa Clara convent', 0.5, 2],
    ['MAM', 'Museum of Modern Art', 0.5, 2],
  ],
  getsemani: [
    ['GET', 'Getsemaní street art', 0.5, 1],
    ['TRI', 'Plaza de la Trinidad at night', 0.5, 1, 'pm'],
    ['SAL', 'Salsa at Café Havana', 0.5, 1, 'pm'],
    ['CAL', 'Callejón Angosto', 0.5, 1],
    ['STR', 'Street food tour', 0.5, 1, 'pm'],
    ['ROO', 'Getsemaní rooftop bar', 0.5, 1],
    ['CEN', 'Parque Centenario sloths', 0.5, 1],
  ],
  fortressesAndHills: [
    ['SFE', 'Castillo San Felipe', 0.5, 1],
    ['POP', 'La Popa monastery', 0.5, 1],
    ['TUN', 'San Felipe tunnels', 0.5, 1],
  ],
  newTown: [
    ['BOC', 'Bocagrande', 0.5, 2],
    ['MAN', 'Manga mansions', 0.5, 2],
    ['BAZ', 'Bazurto Market', 0.5, 1, 'am'],
    ['CEV', 'Ceviche and arepas de huevo', 0.5, 2],
    ['CGR', 'Castillogrande promenade', 0.5, 2],
    ['PAS', 'Fort of El Pastelillo', 0.5, 2],
  ],
  food: [
    ['RUM', 'Rum tasting', 0.5, 1, 'pm'],
    ['COO', 'Colombian cooking class', 0.5, 1],
    ['CHO', 'Chocolate workshop', 0.5, 1],
    ['COF', 'Coffee tasting', 0.5, 1],
    ['ARE', 'Arepa de huevo', 0.5, 1],
    ['LIM', 'Limonada de coco', 0.5, 1],
  ],
  islandsAndBeaches: [
    ['ROS', 'Rosario Islands', 1, 1],
    ['BAR', 'Playa Blanca, Barú', 1, 1],
    ['CHL', 'Cholón party boat', 1, 1],
    ['TIE', 'Tierra Bomba', 0.5, 1],
    ['PLA', 'Bioluminescent plankton', 0.5, 1, 'pm'],
    ['SBR', 'San Bernardo Islands', 1, 1],
    ['ISP', 'Isla del Pirata', 1, 1],
  ],
  coastAndInland: [
    ['TOT', 'Totumo mud volcano', 0.5, 1],
    ['LAB', 'La Boquilla mangroves', 0.5, 1],
    ['SAP', 'San Basilio de Palenque', 1, 1],
    ['AVI', 'Aviary National Park', 0.5, 1],
    ['MOM', 'Mompox', 1, 1],
    ['BAQ', 'Barranquilla', 1, 1],
    ['SMA', 'Santa Marta', 1, 1],
    ['TAY', 'Tayrona National Park', 1, 1],
    ['CTG', 'Rafael Núñez Airport', 0.5, 1],
    ['KIT', 'Kitesurfing at La Boquilla', 0.5, 1],
  ],
  transport: [
    ['$TRC', 'Transcaribe', 0.5, 2],
    ['$CHI', 'Chiva party bus', 0.5, 2],
    ['$LRO', 'Boat to the Rosario Islands', 0.5, 2],
    ['$LTB', 'Boat to Tierra Bomba', 0.5, 1],
    ['$LSB', 'Boat to San Bernardo', 0.5, 2],
    ['$BAR', 'Bus to Barú', 0.5, 1],
    ['$BOQ', 'Bus to La Boquilla', 0.5, 2],
    ['$BER', 'Bus to Barranquilla and Santa Marta', 0.5, 1],
    ['$MOM', 'Bus to Mompox', 0.5, 1],
    ['$SAP', 'Bus to Palenque', 0.5, 1],
    ['$TAY', 'Bus to Santa Marta and Tayrona', 0.5, 1],
  ],
};

export const links = [
  // the walled city and Getsemaní
  ['CLO', 'COC'], ['CLO', 'GET'], ['COC', 'SDO'], ['SDO', 'CAT'], ['CAT', 'BOL'], ['BOL', 'GOL'], ['BOL', 'INQ'],
  ['SPC', 'NAV'], ['WAL', 'CAF'], ['SDG', 'COD'], ['GGM', 'SDG'], ['CAR', 'CLO'], ['EMR', 'BOL'], ['PAL', 'SDO'],
  ['GET', 'TRI'], ['TRI', 'SAL'], ['CAL', 'GET'], ['STR', 'TRI'],
  // the fortresses and the new town
  ['SFE', 'GET'], ['SFE', 'TUN'], ['POP', 'SFE'], ['BOC', 'NAV'], ['MAN', 'SFE'], ['BAZ', 'MAN'], ['CEV', 'BAZ'],
  // food
  ['RUM', 'SDO'], ['COO', 'GET'], ['CHO', 'SDG'], ['COF', 'SDO'],
  // islands and beaches
  ['ROS', 'BAR'], ['BAR', 'CHL'], ['TIE', 'BOC'], ['PLA', 'BAR'], ['SBR', 'ROS'], ['ISP', 'ROS'], ['ROS', 'SPC'],
  // the coast and inland
  ['LAB', 'CTG'], ['TOT', 'LAB'], ['CTG', 'SDG'], ['CTG', 'AVI'], ['SAP', 'CTG'], ['MOM', 'SAP'], ['BAQ', 'LAB'],
  ['SMA', 'BAQ'], ['TAY', 'SMA'], ['AVI', 'BAR'],
  // transport
  // retune: transport lines and new links
  ['CHL', 'BAR'], ['PLA', 'BAR'],
  // retune: transport lines and new links
  ['$TRC', 'walledCity'], ['$TRC', 'getsemani'], ['$TRC', 'newTown'], ['$CHI', 'newTown'], ['$CHI', 'walledCity'], ['$CHI', 'fortressesAndHills'], ['$LRO', 'walledCity'],
  ['$LRO', 'ROS'], ['$LRO', 'ISP'], ['$LRO', 'BAR'], ['$LTB', 'newTown'], ['$LTB', 'TIE'], ['$LSB', 'walledCity'], ['$LSB', 'SBR'],
  ['$BAR', 'newTown'], ['$BAR', 'BAR'], ['$BAR', 'PLA'], ['$BAR', 'AVI'], ['$BOQ', 'walledCity'], ['$BOQ', 'LAB'], ['$BOQ', 'KIT'],
  ['$BOQ', 'TOT'], ['$BOQ', 'CTG'], ['$BER', 'newTown'], ['$BER', 'BAQ'], ['$BER', 'SMA'], 
  ['$MOM', 'newTown'], ['$MOM', 'MOM'], ['$SAP', 'newTown'], ['$SAP', 'SAP'],
  // retune: transport lines and new links
  ['$TAY', 'CAR'], ['$TAY', 'SMA'], ['$TAY', 'TAY'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MOM', 'TOT'], ['MOM', 'LAB'], ['MOM', 'KIT'], ['MOM', 'SAP'], ['MOM', 'AVI'], ['MOM', 'BAQ'], ['MOM', 'SMA'], ['MOM', 'TAY'],
  ['MOM', 'CTG'], ['BAQ', 'LAB'], ['BAQ', 'KIT'], ['BAQ', 'SAP'], ['BAQ', 'AVI'], ['SMA', 'LAB'], ['SMA', 'KIT'], ['SMA', 'SAP'],
  ['SMA', 'AVI'], ['TAY', 'LAB'], ['TAY', 'KIT'], ['TAY', 'SAP'], ['TAY', 'AVI'], ['CTG', 'SMA'], ['CTG', 'TAY'], ['SAP', 'TOT'],
  ['SAP', 'LAB'], ['SAP', 'KIT'], ['SAP', 'AVI'], ['AVI', 'TOT'], ['AVI', 'LAB'], ['AVI', 'KIT'], ['TAY', 'TOT'], ['SMA', 'TOT'],
  ['SBR', 'TIE'], ['SBR', 'PLA'], ['SBR', 'CHL'], ['SBR', 'BAR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
