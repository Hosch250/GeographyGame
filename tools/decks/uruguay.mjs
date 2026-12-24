// Uruguay destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// Carrasco Airport (MVD) and Tres Cruces are the hubs; COT coaches run both coasts, Buquebus sails from Colonia, and a rental car does the interior.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UruguayDeck',
  title: 'Uruguay',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.76, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  montevideo: [
    ['MVD', 'Carrasco Airport', 0.5, 1],
    ['CVJ', 'Ciudad Vieja', 0.5, 1],
    ['MDP', 'Mercado del Puerto', 0.5, 1],
    ['SOL', 'Teatro Solís', 0.5, 1, 'pm'],
    ['SAL', 'Palacio Salvo', 0.5, 1],
    ['RAM', 'Rambla', 0.5, 1, 'pm'],
    ['AND', 'Andes 1972 Museum', 0.5, 1],
    ['CAR', 'Carnival', 0.5, 1, 'pm'],
    ['CAN', 'Candombe', 0.5, 1, 'pm'],
    ['TRI', 'Tristán Narvaja fair', 0.5, 1, 'am'],
    ['CEN', 'Centenario stadium', 0.5, 1],
    ['POC', 'Pocitos beach', 0.5, 1],
    ['MAG', 'Mercado Agrícola', 0.5, 1],
    ['MCA', 'Carnival Museum', 0.5, 1],
    ['ROD', 'Parque Rodó', 0.5, 1],
    ['MNV', 'National Museum of Visual Arts', 0.5, 1],
    ['TGM', 'Torres García Museum', 0.5, 1],
    ['CER', 'Cerro de Montevideo fortress', 0.5, 1],
  ],
  west: [
    ['COL', 'Colonia del Sacramento', 1, 1],
    ['CDS', 'Calle de los Suspiros', 0.5, 1],
    ['LIG', 'Colonia lighthouse', 0.5, 1],
    ['CAM', 'Carmelo wineries', 1, 1],
    ['NUE', 'Nueva Helvecia', 1, 1],
    ['FRA', 'Fray Bentos meat factory', 1, 1],
    ['MER', 'Mercedes', 1, 1],
    ['PAY', 'Paysandú', 1, 1],
    ['SHS', 'Salto hot springs', 1, 1],
    ['ARA', 'Arapey hot springs', 1, 1],
    ['RSC', 'Real de San Carlos, Colonia', 0.5, 1],
    ['CON', 'Conchillas', 0.5, 1],
    ['DAY', 'Termas del Daymán', 0.5, 1],
    ['SGD', 'Salto Grande dam', 0.5, 1],
    ['CBK', 'Colonia by bike', 0.5, 1],
  ],
  canelonesAndTheInterior: [
    ['CNL', 'Canelones wineries', 1, 1],
    ['TAN', 'Tannat tasting', 0.5, 1, 'pm'],
    ['EST', 'Estancia stay', 1, 1],
    ['GAU', 'Gaucho show', 0.5, 1],
    ['TAC', 'Tacuarembó gaucho festival', 1, 1],
    ['VAL', 'Valle del Lunarejo', 1, 1],
    ['MIN', 'Minas', 1, 1],
    ['VIL', 'Villa Serrana', 1, 1],
    ['GRU', 'Gruta de Salamanca', 1, 1],
    ['BOU', 'Bodega Bouza', 0.5, 1],
    ['QDC', 'Quebrada de los Cuervos', 1, 1],
    ['ARE', 'Cerro Arequita', 0.5, 1],
    ['SPE', 'Salto del Penitente', 0.5, 1],
    ['COB', 'Cristo Obrero church, Atlántida', 0.5, 1],
  ],
  eastCoast: [
    ['PIR', 'Piriápolis', 1, 2],
    ['PDA', 'Punta del Este', 1, 2],
    ['HAN', 'La Mano', 0.5, 2],
    ['CPB', 'Casapueblo at sunset', 0.5, 1, 'pm'],
    ['LOB', 'Isla de Lobos sea lions', 1, 1],
    ['ISL', 'Isla Gorriti', 1, 1],
    ['JIG', 'José Ignacio', 1, 1],
    ['GAR', 'Garzón', 1, 2],
    ['LAG', 'Laguna Garzón bridge', 0.5, 1],
    ['LPE', 'La Pedrera', 1, 1],
    ['CAB', 'Cabo Polonio', 1, 2],
    ['VDO', 'Valizas', 1, 1],
    ['PDD', 'Punta del Diablo', 1, 2],
    ['SCF', 'Santa Teresa Fortress', 1, 1],
    ['ROC', 'Rocha lagoons', 1, 1],
    ['WHA', 'Whale watching', 0.5, 1],
    ['PBA', 'Punta Ballena', 0.5, 1],
    ['PAL', 'La Paloma', 0.5, 1],
    ['FSM', 'Fortaleza de San Miguel', 0.5, 2],
    ['LME', 'Laguna Merín', 0.5, 1],
    ['AGD', 'Aguas Dulces', 0.5, 2],
    ['RAL', 'Museo Ralli', 0.5, 1],
    ['FJI', 'José Ignacio lighthouse', 0.5, 2],
  ],
  food: [
    ['ASA', 'Asado', 0.5, 1, 'pm'],
    ['CHI', 'Chivito', 0.5, 1],
    ['MAT', 'Mate', 0.5, 1],
    ['DUL', 'Dulce de leche', 0.5, 1],
    ['MDM', 'Medio y medio', 0.5, 1],
    ['CHO', 'Choripán at a street fair', 0.5, 1],
    ['TOF', 'Torta frita', 0.5, 1],
    ['GRA', 'Grappamiel', 0.5, 1],
  ],
  transport: [
    ['$BUQ', 'Buquebus', 0.5, 1],
    ['$COT', 'Coach', 0.5, 1],
    ['$CAR', 'Rental car', 0.5, 1],
    ['$BIK', 'Bike', 0.5, 1],
    ['$COP', 'COPSA coast bus', 0.5, 2],
  ],
};

export const links = [
  // Montevideo
  ['MVD', 'POC'], ['POC', 'RAM'], ['RAM', 'CVJ'], ['CVJ', 'MDP'], ['MDP', 'AND'], ['CVJ', 'SOL'], ['SOL', 'SAL'],
  ['SAL', 'TRI'], ['TRI', 'CEN'], ['CEN', 'POC'], ['CAR', 'SOL'], ['CAN', 'CVJ'],
  // the west
  ['COL', 'CDS'], ['CDS', 'LIG'], ['COL', 'CAM'], ['CAM', 'NUE'], ['NUE', 'COL'], ['CAM', 'MER'], ['MER', 'FRA'],
  ['FRA', 'PAY'], ['PAY', 'SHS'], ['SHS', 'ARA'], ['NUE', 'CNL'],
  // Canelones and the interior
  ['CNL', 'TAN'], ['CNL', 'MVD'], ['EST', 'GAU'], ['GAU', 'TAC'], ['TAC', 'VAL'], ['CNL', 'EST'], ['MIN', 'VIL'],
  ['VIL', 'GRU'], ['MIN', 'PIR'], ['TAC', 'ARA'],
  // the east coast
  ['PIR', 'PDA'], ['PDA', 'HAN'], ['PDA', 'CPB'], ['PDA', 'LOB'], ['PDA', 'ISL'], ['PDA', 'JIG'], ['JIG', 'GAR'],
  ['GAR', 'LAG'], ['JIG', 'LPE'], ['LPE', 'CAB'], ['CAB', 'VDO'], ['VDO', 'PDD'], ['PDD', 'SCF'], ['SCF', 'ROC'],
  ['LPE', 'WHA'], ['MVD', 'PIR'],
  // food
  ['ASA', 'MDP'], ['CHI', 'POC'], ['MAT', 'RAM'], ['DUL', 'MDP'], ['MDM', 'MDP'],
  // transport
  ['$BUQ', 'CVJ'], ['$BUQ', 'COL'], ['$COT', 'CVJ'], ['$COT', 'COL'], ['$COT', 'PDA'], ['$COT', 'PIR'],
  ['$COT', 'PDD'], ['$COT', 'SHS'], ['$COT', 'PAY'], ['$CAR', 'EST'], ['$CAR', 'TAC'], ['$CAR', 'VAL'],
  ['$CAR', 'CAB'], ['$CAR', 'GAR'], ['$CAR', 'MIN'], ['$BIK', 'RAM'], ['$BIK', 'POC'], ['$BIK', 'COL'],
  ['$BIK', 'PDA'],
  // retune: transport lines and new links
  ['$COP', 'montevideo'], ['$COP', 'eastCoast'],
  // retune: transport lines and new links
  ['COB', 'MVD'], ['TOF', 'TRI'], ['GRA', 'CVJ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
