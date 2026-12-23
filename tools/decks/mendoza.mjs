// Mendoza destination deck (Grand Tour plan). City deck under Argentina. Not balanced yet.
// Mendoza Airport (MEN) and the bus terminal are the hubs; Route 7 climbs the Andes to the Chilean border, and Route 40 runs south through the Uco Valley.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MendozaDeck',
  title: 'Mendoza',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.79, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  city: [
    ['PIN', 'Plaza Independencia', 0.5, 3],
    ['PES', 'Plaza España tiles', 0.5, 2],
    ['SMP', 'Parque General San Martín', 0.5, 2],
    ['CDG', 'Cerro de la Gloria', 0.5, 3],
    ['ARI', 'Avenida Arístides bars', 0.5, 2, 'pm'],
    ['ACE', 'Acequias and plane trees', 0.5, 2],
    ['CEN', 'Mercado Central', 0.5, 2, 'am'],
    ['FUN', 'Área Fundacional ruins', 0.5, 2],
    ['MOD', 'MMAMM modern art museum', 0.5, 2],
    ['ASA', 'Asado dinner', 0.5, 2, 'pm'],
    ['VEN', 'Vendimia harvest festival', 0.5, 2, 'pm'],
    ['MEN', 'Mendoza Airport', 0.5, 2],
  ],
  lujanDeCuyo: [
    ['CAT', 'Catena Zapata pyramid winery', 0.5, 2],
    ['NOR', 'Norton winery', 0.5, 2],
    ['CHA', 'Chandon sparkling cellars', 0.5, 2],
    ['LUJ', 'Luján de Cuyo winery lunch', 0.5, 2],
    ['BIK', 'Wine tour by bike', 0.5, 2],
    ['OLI', 'Olive oil farm', 0.5, 2],
    ['CAC', 'Cacheuta hot springs', 1, 2],
  ],
  maipu: [
    ['MAI', 'Maipú bodegas', 0.5, 2],
    ['MUS', 'Wine museum', 0.5, 2],
    ['BEE', 'Beer garden at a microbrewery', 0.5, 2, 'pm'],
  ],
  ucoValley: [
    ['UCO', 'Uco Valley', 1, 2],
    ['ZUC', 'Zuccardi Valle de Uco', 0.5, 2],
    ['SAL', 'Salentein and its gallery', 0.5, 2],
    ['TUP', 'Tupungato', 1, 2],
    ['MAN', 'Manzano Histórico', 1, 2],
    ['LAG', 'Laguna del Diamante', 1, 2],
  ],
  andes: [
    ['POT', 'Potrerillos dam', 1, 3],
    ['RAF', 'Mendoza River rafting', 0.5, 3],
    ['ZIP', 'Zip line', 0.5, 3],
    ['HOR', 'Horseback ride with gauchos', 0.5, 3],
    ['PDI', 'Puente del Inca', 0.5, 3],
    ['ACO', 'Aconcagua Park and Plaza Francia', 1, 3],
    ['CRI', 'Christ the Redeemer of the Andes', 1, 3],
    ['USP', 'Uspallata', 1, 3],
    ['PEN', 'Penitentes', 1, 3],
    ['LAS', 'Las Leñas skiing', 1, 3],
    ['VAL', 'Villavicencio', 1, 3],
    ['CAR', 'Caracoles road', 0.5, 3],
    ['PAR', 'Paragliding at Cerro Arco', 0.5, 3],
  ],
  south: [
    ['SRF', 'San Rafael', 1, 2],
    ['ATU', 'Atuel Canyon', 1, 2],
    ['PAY', 'La Payunia volcanoes', 1, 2],
    ['MAL', 'Malargüe planetarium', 1, 2],
    ['CBR', 'Caverna de las Brujas', 1, 2],
  ],
  transport: [
    ['$MET', 'Metrotranvía', 0.5, 2],
    ['$BUS', 'Andesmar bus', 0.5, 2],
    ['$BAN', 'Bus over the Andes to Santiago', 0.5, 2],
    ['$CAR', 'Rental car', 0.5, 2],
  ],
};

export const links = [
  // the city
  ['PIN', 'PES'], ['PIN', 'CEN'], ['CEN', 'FUN'], ['FUN', 'PES'], ['PIN', 'ACE'], ['ACE', 'ARI'], ['ARI', 'SMP'],
  ['SMP', 'CDG'], ['MOD', 'PIN'], ['ASA', 'ARI'], ['VEN', 'SMP'], ['MEN', 'PIN'],
  // Luján de Cuyo
  ['CAT', 'NOR'], ['NOR', 'CHA'], ['CHA', 'LUJ'], ['LUJ', 'BIK'], ['BIK', 'OLI'], ['LUJ', 'CAC'], ['SMP', 'NOR'],
  // Maipú
  ['MAI', 'MUS'], ['MUS', 'BEE'], ['MAI', 'BIK'], ['MAI', 'CEN'],
  // the Uco Valley
  ['UCO', 'ZUC'], ['ZUC', 'SAL'], ['SAL', 'TUP'], ['UCO', 'MAN'], ['MAN', 'LAG'], ['LUJ', 'UCO'],
  // the Andes
  ['CAC', 'POT'], ['POT', 'RAF'], ['RAF', 'ZIP'], ['POT', 'HOR'], ['POT', 'USP'], ['USP', 'PDI'], ['PDI', 'PEN'],
  ['PEN', 'ACO'], ['ACO', 'CRI'], ['CRI', 'CAR'], ['USP', 'VAL'], ['VAL', 'MEN'], ['PAR', 'CDG'],
  // the south
  ['UCO', 'SRF'], ['SRF', 'ATU'], ['ATU', 'MAL'], ['MAL', 'PAY'], ['MAL', 'CBR'], ['LAS', 'MAL'],
  // transport
  ['$MET', 'PIN'], ['$MET', 'MAI'], ['$MET', 'LUJ'], ['$BUS', 'PIN'], ['$BUS', 'SRF'], ['$BUS', 'MAL'],
  ['$BUS', 'USP'], ['$BUS', 'UCO'], ['$BAN', 'PIN'], ['$BAN', 'USP'], ['$BAN', 'PDI'], ['$BAN', 'CRI'],
  ['$CAR', 'UCO'], ['$CAR', 'LAG'], ['$CAR', 'LAS'], ['$CAR', 'PAY'], ['$CAR', 'TUP'], ['$CAR', 'CAC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
