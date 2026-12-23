// Cancún destination deck (Grand Tour plan). City deck under Mexico. Not balanced yet.
// Day trips leave from Cancún Airport (CUN), the ADO terminal downtown or the Puerto Juárez ferry dock.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CancunDeck',
  title: 'Cancún',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.76, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  hotelZone: [
    ['PDE', 'Playa Delfines', 0.5, 3],
    ['PLA', 'Playa Langosta', 0.5, 3],
    ['MUS', 'Underwater Museum (MUSA) snorkel', 0.5, 2, 'am'],
    ['MAY', 'Maya Museum and San Miguelito', 0.5, 2],
    ['REY', 'El Rey ruins', 0.5, 2],
    ['COC', 'Coco Bongo show', 0.5, 2, 'pm'],
    ['LAG', 'Nichupté lagoon jet ski', 0.5, 2],
    ['SCE', 'Scenic Tower', 0.5, 2],
    ['MAN', 'Mangrove kayak', 0.5, 2],
  ],
  downtown: [
    ['PAR', 'Parque de las Palapas street food', 0.5, 2, 'pm'],
    ['MVT', 'Mercado 28', 0.5, 2],
    ['MAR', 'Puerto Juárez seafood', 0.5, 2],
  ],
  islaMujeres: [
    ['NOR', 'Playa Norte', 0.5, 2],
    ['PUN', 'Punta Sur', 0.5, 2],
    ['TUR', 'Turtle farm', 0.5, 2],
    ['GOL', 'Golf cart round the island', 0.5, 2],
    ['WHA', 'Whale shark swim', 1, 2],
  ],
  rivieraMaya: [
    ['PDC', 'Playa del Carmen\'s Fifth Avenue', 0.5, 3],
    ['XCA', 'Xcaret park', 1, 3],
    ['XEL', 'Xel-Há', 1, 3],
    ['XPL', 'Xplor zip lines', 1, 3],
    ['PUE', 'Puerto Morelos reef', 0.5, 3],
    ['AKU', 'Akumal turtles', 0.5, 3],
    ['TUL', 'Tulum ruins', 0.5, 3, 'am'],
    ['TUB', 'Tulum beach clubs', 0.5, 2, 'pm'],
    ['SIA', 'Sian Ka\'an Biosphere', 1, 3],
    ['COZ', 'Cozumel diving', 1, 3],
  ],
  cenotes: [
    ['DOS', 'Dos Ojos', 0.5, 2],
    ['GRC', 'Gran Cenote', 0.5, 2],
    ['IKK', 'Ik Kil', 0.5, 2],
    ['SUY', 'Suytun', 0.5, 2],
    ['RUT', 'Ruta de los Cenotes', 1, 2],
    ['CAL', 'Calavera cenote', 0.5, 2],
  ],
  mayaSites: [
    ['CHI', 'Chichén Itzá', 1, 3],
    ['COB', 'Cobá', 0.5, 2],
    ['EKB', 'Ek Balam', 0.5, 2],
    ['UXM', 'Uxmal', 1, 2],
    ['MUY', 'Muyil', 0.5, 2],
  ],
  towns: [
    ['VAL', 'Valladolid', 0.5, 3],
    ['IZA', 'Izamal, the Yellow City', 1, 2],
    ['MER', 'Mérida', 1, 3],
    ['BAC', 'Bacalar Lagoon of Seven Colors', 1, 3],
    ['HOL', 'Holbox flamingos', 1, 2],
    ['LCO', 'Las Coloradas pink lakes', 1, 2],
    ['RIO', 'Río Lagartos', 1, 2],
  ],
  foodAndNights: [
    ['COS', 'Cochinita pibil', 0.5, 2],
    ['TEQ', 'Tequila tasting', 0.5, 2, 'pm'],
    ['SUN', 'Sunset catamaran', 0.5, 2, 'pm'],
    ['TEM', 'Temazcal ceremony', 0.5, 2],
    ['CUN', 'Cancún Airport', 0.5, 2],
  ],
  transport: [
    ['$FER', 'Ultramar ferry', 0.5, 2],
    ['$ADO', 'ADO bus', 0.5, 3],
    ['$COL', 'Colectivo van', 0.5, 2],
    ['$TRM', 'Tren Maya', 0.5, 2],
  ],
};

export const links = [
  // the Hotel Zone
  ['PDE', 'REY'], ['REY', 'MAY'], ['MAY', 'SCE'], ['PLA', 'MUS'], ['LAG', 'COC'], ['COC', 'SCE'], ['MAN', 'LAG'],
  ['PDE', 'CUN'],
  // downtown and Isla Mujeres
  ['PAR', 'MVT'], ['MAR', 'PAR'], ['MAR', 'NOR'], ['NOR', 'GOL'], ['GOL', 'PUN'], ['PUN', 'TUR'], ['WHA', 'NOR'],
  ['COC', 'PAR'],
  // the Riviera Maya
  ['CUN', 'PUE'], ['PUE', 'PDC'], ['PDC', 'XCA'], ['XCA', 'XPL'], ['PDC', 'COZ'], ['PDC', 'AKU'], ['AKU', 'XEL'],
  ['XEL', 'TUL'], ['TUL', 'TUB'], ['TUL', 'SIA'], ['TUL', 'MUY'], ['AKU', 'DOS'], ['DOS', 'TUL'], ['GRC', 'TUL'],
  ['CAL', 'GRC'], ['RUT', 'PUE'],
  // the Maya sites and the towns
  ['TUL', 'COB'], ['COB', 'VAL'], ['VAL', 'SUY'], ['VAL', 'IKK'], ['IKK', 'CHI'], ['VAL', 'EKB'], ['CHI', 'IZA'],
  ['IZA', 'MER'], ['MER', 'UXM'], ['EKB', 'RIO'], ['RIO', 'LCO'], ['HOL', 'RIO'], ['MUY', 'BAC'],
  // food and nights
  ['COS', 'PAR'], ['TEQ', 'COC'], ['SUN', 'PLA'], ['TEM', 'PDC'],
  // transport
  ['$FER', 'MAR'], ['$FER', 'NOR'], ['$FER', 'PDC'], ['$FER', 'COZ'], ['$ADO', 'CUN'], ['$ADO', 'PAR'],
  ['$ADO', 'PDC'], ['$ADO', 'TUL'], ['$ADO', 'VAL'], ['$ADO', 'CHI'], ['$ADO', 'MER'], ['$ADO', 'BAC'],
  ['$COL', 'PDC'], ['$COL', 'TUL'], ['$COL', 'AKU'], ['$COL', 'PUE'], ['$COL', 'XEL'], ['$TRM', 'CUN'],
  ['$TRM', 'PDC'], ['$TRM', 'TUL'], ['$TRM', 'VAL'], ['$TRM', 'MER'], ['$TRM', 'BAC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
