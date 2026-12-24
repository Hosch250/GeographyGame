// Mendoza destination deck (Grand Tour plan). City deck under Argentina. Not balanced yet.
// Mendoza Airport (MEN) and the bus terminal are the hubs; Route 7 climbs the Andes to the Chilean border, and Route 40 runs south through the Uco Valley.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MendozaDeck',
  title: 'Mendoza',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 2.3 (mean 1.02, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  city: [
    ['PIN', 'Plaza Independencia', 0.5, 2],
    ['PES', 'Plaza España tiles', 0.5, 2],
    ['SMP', 'Parque General San Martín', 0.5, 2],
    ['CDG', 'Cerro de la Gloria', 0.5, 2],
    ['ARI', 'Avenida Arístides bars', 0.5, 2, 'pm'],
    ['ACE', 'Acequias and plane trees', 0.5, 2],
    ['CEN', 'Mercado Central', 0.5, 2, 'am'],
    ['FUN', 'Área Fundacional ruins', 0.5, 2],
    ['MOD', 'MMAMM modern art museum', 0.5, 2],
    ['ASA', 'Asado dinner', 0.5, 2, 'pm'],
    ['VEN', 'Vendimia harvest festival', 0.5, 2, 'pm'],
    ['MEN', 'Mendoza Airport', 0.5, 2],
    ['PSA', 'Peatonal Sarmiento', 0.5, 2],
    ['PCE', 'Parque Central', 0.5, 2],
    ['MPC', 'Museo del Pasado Cuyano', 0.5, 2],
    ['TIN', 'Teatro Independencia', 0.5, 2],
    ['BSF', 'Basílica de San Francisco', 0.5, 2],
    ['ECV', 'Avenida Emilio Civit', 0.5, 2],
    ['EMN', 'Empanadas mendocinas', 0.5, 2],
    ['ECO', 'Ecoparque', 0.5, 2],
  ],
  lujanDeCuyo: [
    ['CAT', 'Catena Zapata pyramid winery', 0.5, 1],
    ['NOR', 'Norton winery', 0.5, 1],
    ['CHA', 'Chandon sparkling cellars', 0.5, 1],
    ['LUJ', 'Luján de Cuyo winery lunch', 0.5, 1],
    ['BIK', 'Wine tour by bike', 0.5, 2],
    ['OLI', 'Olive oil farm', 0.5, 1],
    ['CAC', 'Cacheuta hot springs', 1, 1],
    ['CHC', 'Chacras de Coria', 0.5, 1],
    ['RUC', 'Lunch at a Luján winery', 0.5, 1],
    ['LGD', 'Lagarde winery', 0.5, 1],
  ],
  maipu: [
    ['MAI', 'Maipú bodegas', 0.5, 1],
    ['MUS', 'Wine museum', 0.5, 1],
    ['BEE', 'Beer garden at a microbrewery', 0.5, 1, 'pm'],
    ['TRP', 'Trapiche winery', 0.5, 1],
    ['LAU', 'Olive oil at Laur', 0.5, 1],
    ['GIO', 'Historic Bodega Giol', 0.5, 1],
  ],
  ucoValley: [
    ['UCO', 'Uco Valley', 1, 1],
    ['ZUC', 'Zuccardi Valle de Uco', 0.5, 1],
    ['SAL', 'Salentein and its gallery', 0.5, 1],
    ['TUP', 'Tupungato', 1, 1],
    ['MAN', 'Manzano Histórico', 1, 1],
    ['LAG', 'Laguna del Diamante', 1, 1],
    ['CLS', 'Clos de los Siete', 0.5, 1],
    ['DBQ', 'Domaine Bousquet', 0.5, 1],
  ],
  andes: [
    ['POT', 'Potrerillos dam', 1, 1],
    ['RAF', 'Mendoza River rafting', 0.5, 1],
    ['ZIP', 'Zip line', 0.5, 1],
    ['HOR', 'Horseback ride with gauchos', 0.5, 1],
    ['PDI', 'Puente del Inca', 0.5, 1],
    ['ACO', 'Aconcagua Park and Plaza Francia', 1, 1],
    ['CRI', 'Christ the Redeemer of the Andes', 1, 1],
    ['USP', 'Uspallata', 1, 2],
    ['PEN', 'Penitentes', 1, 1],
    ['LAS', 'Las Leñas skiing', 1, 1],
    ['VAL', 'Villavicencio', 1, 1],
    ['CAR', 'Caracoles road', 0.5, 1],
    ['PAR', 'Paragliding at Cerro Arco', 0.5, 1],
  ],
  south: [
    ['SRF', 'San Rafael', 1, 1],
    ['ATU', 'Atuel Canyon', 1, 1],
    ['PAY', 'La Payunia volcanoes', 1, 1],
    ['MAL', 'Malargüe planetarium', 1, 1],
    ['CBR', 'Caverna de las Brujas', 1, 1],
    ['VGR', 'Valle Grande', 0.5, 1],
    ['SRW', 'San Rafael wine route', 0.5, 1],
    ['MLG', 'Malargüe town', 0.5, 1],
  ],
  transport: [
    ['$MET', 'Metrotranvía', 0.5, 2],
    ['$BLU', 'Bus to Luján and Chacras', 0.5, 2],
    ['$UCO', 'Bus to the Uco Valley', 0.5, 2],
    ['$BAN', 'Bus over the Andes', 0.5, 2],
    ['$VIL', 'Road over the Caracoles', 0.5, 2],
    ['$BSR', 'Bus to San Rafael', 0.5, 2],
    ['$BSM', 'Bus south to Malargüe', 0.5, 1],
    ['$LLS', 'Ski shuttle to Las Leñas', 0.5, 1],
    ['$LGD', '4WD to Laguna del Diamante', 0.5, 1],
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
  // retune: transport lines and new links
  ['MAL', 'PAY'], ['CAC', 'POT'], ['LAG', 'MAN'],
  // retune: transport lines and new links
  ['$MET', 'city'], ['$MET', 'maipu'], ['$BLU', 'city'], ['$BLU', 'lujanDeCuyo'], ['$UCO', 'city'], ['$UCO', 'ZUC'], ['$UCO', 'SAL'],
  ['$UCO', 'TUP'], ['$UCO', 'UCO'], ['$UCO', 'CLS'], ['$UCO', 'DBQ'], ['$BAN', 'city'], ['$BAN', 'POT'], ['$BAN', 'USP'],
  ['$BAN', 'PDI'], ['$BAN', 'PEN'], ['$BAN', 'ACO'], ['$BAN', 'CRI'], ['$VIL', 'city'], ['$VIL', 'VAL'], ['$VIL', 'CAR'],
  ['$VIL', 'USP'], ['$BSR', 'city'], ['$BSR', 'SRF'], 
  // retune: transport lines and new links
  ['$BSM', 'SRW'], ['$BSM', 'MLG'], ['$BSM', 'MAL'], ['$LLS', 'MLG'], ['$LLS', 'LAS'],
  // retune: transport lines and new links
  ['$LGD', 'ZUC'], ['$LGD', 'LAG'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['LAS', 'POT'], ['LAS', 'RAF'], ['LAS', 'ZIP'], ['LAS', 'HOR'], ['LAS', 'PDI'], ['LAS', 'ACO'], ['LAS', 'CRI'], ['LAS', 'USP'],
  ['LAS', 'PEN'], ['LAS', 'VAL'], ['LAS', 'CAR'], ['LAS', 'PAR'], ['ACO', 'POT'], ['ACO', 'RAF'], ['ACO', 'ZIP'], ['ACO', 'PAR'],
  ['ACO', 'VAL'], ['ACO', 'CAR'], ['CRI', 'POT'], ['CRI', 'RAF'], ['CRI', 'ZIP'], ['CRI', 'PAR'], ['CRI', 'VAL'], ['CRI', 'CAR'],
  ['PEN', 'POT'], ['PEN', 'RAF'], ['PEN', 'ZIP'], ['PEN', 'PAR'], ['PEN', 'VAL'], ['PEN', 'CAR'], ['PDI', 'POT'], ['PDI', 'RAF'],
  ['PDI', 'ZIP'], ['PDI', 'PAR'], ['PDI', 'VAL'], ['PDI', 'CAR'], ['SRF', 'PAY'], ['SRF', 'MAL'], ['SRF', 'CBR'], ['ATU', 'PAY'],
  ['ATU', 'MAL'], ['ATU', 'CBR'], ['LAG', 'ZUC'], ['LAG', 'SAL'], ['LAG', 'TUP'], ['LAG', 'CLS'], ['LAG', 'DBQ'], ['VGR', 'PAY'],
  ['VGR', 'MAL'], ['VGR', 'CBR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
