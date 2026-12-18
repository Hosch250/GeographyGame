// Cartagena destination deck (Grand Tour plan). City deck under Colombia. Not balanced yet.
// Day trips leave from the Muelle de la Bodeguita for the islands, or from Rafael Núñez Airport (CTG) and the bus terminal for the coast.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CartagenaDeck',
  title: 'Cartagena',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 5.2 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  walledCity: [
    ['WAL', 'Sunset on the city walls', 0.5, 2, 'pm'],
    ['CLO', 'Clock Tower', 0.5, 3],
    ['COC', 'Plaza de los Coches', 0.5, 2],
    ['SDO', 'Plaza Santo Domingo and the Botero', 0.5, 3],
    ['CAT', 'Cartagena Cathedral', 0.5, 2],
    ['SPC', 'San Pedro Claver church', 0.5, 3],
    ['INQ', 'Palace of the Inquisition', 0.5, 2],
    ['GOL', 'Gold Museum', 0.5, 2],
    ['BOL', 'Plaza Bolívar', 0.5, 3],
    ['NAV', 'Naval Museum', 0.5, 3],
    ['CAF', 'Café del Mar on the walls', 0.5, 2, 'pm'],
    ['PAL', 'Palenquera fruit sellers', 0.5, 2],
    ['COD', 'Las Bóvedas', 0.5, 2],
    ['SDG', 'San Diego neighborhood', 0.5, 3],
    ['GGM', 'Gabriel García Márquez\'s house', 0.5, 2],
    ['CAR', 'Horse carriage at night', 0.5, 2, 'pm'],
    ['EMR', 'Emerald shop', 0.5, 2],
  ],
  getsemani: [
    ['GET', 'Getsemaní street art', 0.5, 2],
    ['TRI', 'Plaza de la Trinidad at night', 0.5, 2, 'pm'],
    ['SAL', 'Salsa at Café Havana', 0.5, 2, 'pm'],
    ['CAL', 'Callejón Angosto', 0.5, 2],
    ['STR', 'Street food tour', 0.5, 2, 'pm'],
  ],
  fortressesAndHills: [
    ['SFE', 'Castillo San Felipe', 0.5, 2],
    ['POP', 'La Popa monastery', 0.5, 2],
    ['TUN', 'San Felipe tunnels', 0.5, 2],
  ],
  newTown: [
    ['BOC', 'Bocagrande', 0.5, 2],
    ['MAN', 'Manga mansions', 0.5, 2],
    ['BAZ', 'Bazurto Market', 0.5, 2, 'am'],
    ['CEV', 'Ceviche and arepas de huevo', 0.5, 2],
  ],
  food: [
    ['RUM', 'Rum tasting', 0.5, 2, 'pm'],
    ['COO', 'Colombian cooking class', 0.5, 2],
    ['CHO', 'Chocolate workshop', 0.5, 2],
    ['COF', 'Coffee tasting', 0.5, 2],
  ],
  islandsAndBeaches: [
    ['ROS', 'Rosario Islands', 1, 2],
    ['BAR', 'Playa Blanca, Barú', 1, 2],
    ['CHL', 'Cholón party boat', 1, 2],
    ['TIE', 'Tierra Bomba', 0.5, 2],
    ['PLA', 'Bioluminescent plankton', 0.5, 2, 'pm'],
    ['SBR', 'San Bernardo Islands', 1, 2],
    ['ISP', 'Isla del Pirata', 1, 2],
  ],
  coastAndInland: [
    ['TOT', 'Totumo mud volcano', 0.5, 2],
    ['LAB', 'La Boquilla mangroves', 0.5, 2],
    ['SAP', 'San Basilio de Palenque', 1, 2],
    ['AVI', 'Aviary National Park', 0.5, 2],
    ['MOM', 'Mompox', 1, 2],
    ['BAQ', 'Barranquilla', 1, 2],
    ['SMA', 'Santa Marta', 1, 2],
    ['TAY', 'Tayrona National Park', 1, 2],
    ['CTG', 'Rafael Núñez Airport', 0.5, 2],
  ],
  transport: [
    ['$CHI', 'Chiva party bus', 0.5, 2],
    ['$LAN', 'Lancha speedboat', 0.5, 2],
    ['$TRC', 'TransCaribe bus', 0.5, 2],
    ['$BER', 'Berlinas shuttle to Santa Marta', 0.5, 2],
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
  ['$CHI', 'BOC'], ['$CHI', 'CLO'], ['$CHI', 'POP'], ['$CHI', 'SAL'], ['$LAN', 'SPC'], ['$LAN', 'ROS'],
  ['$LAN', 'BAR'], ['$LAN', 'TIE'], ['$LAN', 'SBR'], ['$LAN', 'CHL'], ['$TRC', 'BOC'], ['$TRC', 'CLO'],
  ['$TRC', 'BAZ'], ['$TRC', 'CTG'], ['$TRC', 'GET'], ['$BER', 'CTG'], ['$BER', 'BAQ'], ['$BER', 'SMA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
