// Cancún destination deck (Grand Tour plan). City deck under Mexico. Not balanced yet.
// Day trips leave from Cancún Airport (CUN), the ADO terminal downtown or the Puerto Juárez ferry dock.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CancunDeck',
  title: 'Cancún',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 1.10, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  hotelZone: [
    ['PDE', 'Playa Delfines', 0.5, 2],
    ['PLA', 'Playa Langosta', 0.5, 2],
    ['MUS', 'Underwater Museum (MUSA) snorkel', 0.5, 1, 'am'],
    ['MAY', 'Maya Museum and San Miguelito', 0.5, 2],
    ['REY', 'El Rey ruins', 0.5, 2],
    ['COC', 'Coco Bongo show', 0.5, 1, 'pm'],
    ['LAG', 'Nichupté lagoon jet ski', 0.5, 2],
    ['SCE', 'Scenic Tower', 0.5, 2],
    ['MAN', 'Mangrove kayak', 0.5, 2],
    ['PCA', 'Playa Caracol', 0.5, 2],
    ['PGA', 'Playa Gaviota Azul', 0.5, 2],
    ['CHA', 'Playa Chac Mool', 0.5, 2],
  ],
  downtown: [
    ['PAR', 'Parque de las Palapas street food', 0.5, 1, 'pm'],
    ['MVT', 'Mercado 28', 0.5, 1],
    ['MAR', 'Puerto Juárez seafood', 0.5, 1],
    ['MER2', 'Mercado 23', 0.5, 1],
    ['TAQ', 'Tacos al pastor on Tulum Avenue', 0.5, 1],
    ['PAL', 'Parque de las Palapas night food', 0.5, 1],
  ],
  islaMujeres: [
    ['NOR', 'Playa Norte', 0.5, 2],
    ['PUN', 'Punta Sur', 0.5, 1],
    ['TUR', 'Turtle farm', 0.5, 1],
    ['GOL', 'Golf cart round the island', 0.5, 1],
    ['WHA', 'Whale shark swim', 1, 1],
    ['ISC', 'Isla Mujeres town', 0.5, 1],
    ['MIA', 'Mia beach club', 0.5, 1],
  ],
  rivieraMaya: [
    ['PDC', 'Playa del Carmen\'s Fifth Avenue', 0.5, 2],
    ['XCA', 'Xcaret park', 1, 2],
    ['XEL', 'Xel-Há', 1, 2],
    ['XPL', 'Xplor zip lines', 1, 2],
    ['PUE', 'Puerto Morelos reef', 0.5, 2],
    ['AKU', 'Akumal turtles', 0.5, 2],
    ['TUL', 'Tulum ruins', 0.5, 2, 'am'],
    ['TUB', 'Tulum beach clubs', 0.5, 1, 'pm'],
    ['SIA', 'Sian Ka\'an Biosphere', 1, 2],
    ['COZ', 'Cozumel diving', 1, 2],
    ['FIF', 'Fifth Avenue, Playa del Carmen', 0.5, 2],
    ['PUN2', 'Punta Esmeralda', 0.5, 2],
  ],
  cenotes: [
    ['DOS', 'Dos Ojos', 0.5, 2],
    ['GRC', 'Gran Cenote', 0.5, 2],
    ['IKK', 'Ik Kil', 0.5, 2],
    ['SUY', 'Suytun', 0.5, 2],
    ['RUT', 'Ruta de los Cenotes', 1, 2],
    ['CAL', 'Calavera cenote', 0.5, 1],
    ['AZU', 'Cenote Azul', 0.5, 2],
    ['CHO', 'Cenote Chooj Ha', 0.5, 1],
  ],
  mayaSites: [
    ['CHI', 'Chichén Itzá', 1, 1],
    ['COB', 'Cobá', 0.5, 1],
    ['EKB', 'Ek Balam', 0.5, 1],
    ['UXM', 'Uxmal', 1, 1],
    ['MUY', 'Muyil', 0.5, 1],
  ],
  towns: [
    ['VAL', 'Valladolid', 0.5, 2],
    ['IZA', 'Izamal, the Yellow City', 1, 2],
    ['MER', 'Mérida', 1, 2],
    ['BAC', 'Bacalar Lagoon of Seven Colors', 1, 2],
    ['HOL', 'Holbox flamingos', 1, 1],
    ['LCO', 'Las Coloradas pink lakes', 1, 1],
    ['RIO', 'Río Lagartos', 1, 2],
    ['PUM', 'Puerto Morelos village', 0.5, 2],
  ],
  foodAndNights: [
    ['COS', 'Cochinita pibil', 0.5, 1],
    ['TEQ', 'Tequila tasting', 0.5, 1, 'pm'],
    ['SUN', 'Sunset catamaran', 0.5, 1, 'pm'],
    ['TEM', 'Temazcal ceremony', 0.5, 1],
    ['CUN', 'Cancún Airport', 0.5, 1],
  ],
  transport: [
    ['$R1', 'R-1 bus down the Hotel Zone', 0.5, 2],
    ['$ULT', 'Ultramar to Isla Mujeres', 0.5, 2],
    ['$ADO', 'ADO bus down the Riviera', 0.5, 1],
    ['$COL', 'Colectivo on Highway 307', 0.5, 2],
    ['$COZ', 'Ferry to Cozumel', 0.5, 1],
    ['$TMC', 'Tren Maya to Valladolid', 0.5, 2],
    ['$TMS', 'Tren Maya south', 0.5, 1],
    ['$HOL', 'Bus and ferry to Holbox', 0.5, 2],
    ['$RLB', 'Bus to Río Lagartos', 0.5, 1],
    ['$WSB', 'Whale shark boat', 0.5, 1],
    ['$RTC', 'Ruta de los Cenotes shuttle', 0.5, 1],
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
  // retune: transport lines and new links
  ['$R1', 'hotelZone'], ['$R1', 'downtown'], ['$ULT', 'MAR'], ['$ULT', 'PLA'], ['$ULT', 'islaMujeres'], ['$ADO', 'CUN'], ['$ADO', 'PAR'],
  ['$ADO', 'PUM'], ['$ADO', 'PUE'], ['$ADO', 'PDC'], ['$ADO', 'FIF'], ['$ADO', 'PUN2'], ['$COL', 'rivieraMaya'], ['$COL', 'cenotes'],
  ['$COL', 'PUM'], ['$COZ', 'PDC'], ['$COZ', 'COZ'], ['$TMC', 'CUN'], ['$TMC', 'VAL'], ['$TMC', 'CHI'], ['$TMC', 'IKK'],
  ['$TMC', 'SUY'], ['$TMC', 'EKB'], ['$TMC', 'IZA'], ['$TMC', 'MER'], ['$TMS', 'PDC'], ['$TMS', 'TUL'], ['$TMS', 'COB'],
  ['$TMS', 'MUY'], ['$TMS', 'BAC'], ['$TMS', 'SIA'], ['$HOL', 'PAR'], ['$HOL', 'HOL'], ['$RLB', 'VAL'], ['$RLB', 'RIO'],
  ['$RLB', 'LCO'], ['$WSB', 'NOR'], ['$WSB', 'WHA'], ['$RTC', 'PUE'], ['$RTC', 'RUT'], 
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
