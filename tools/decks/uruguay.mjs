// Uruguay destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// Carrasco Airport (MVD) and Tres Cruces are the hubs; COT coaches run both coasts, Buquebus sails from Colonia, and a rental car does the interior.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UruguayDeck',
  title: 'Uruguay',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.74, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  montevideo: [
    ['MVD', 'Carrasco Airport', 0.5, 3],
    ['CVJ', 'Ciudad Vieja', 0.5, 3],
    ['MDP', 'Mercado del Puerto', 0.5, 3],
    ['SOL', 'Teatro Solís', 0.5, 3, 'pm'],
    ['SAL', 'Palacio Salvo', 0.5, 3],
    ['RAM', 'Rambla', 0.5, 3, 'pm'],
    ['AND', 'Andes 1972 Museum', 0.5, 3],
    ['CAR', 'Carnival', 0.5, 3, 'pm'],
    ['CAN', 'Candombe', 0.5, 3, 'pm'],
    ['TRI', 'Tristán Narvaja fair', 0.5, 3, 'am'],
    ['CEN', 'Centenario stadium', 0.5, 3],
    ['POC', 'Pocitos beach', 0.5, 3],
  ],
  west: [
    ['COL', 'Colonia del Sacramento', 1, 3],
    ['CDS', 'Calle de los Suspiros', 0.5, 3],
    ['LIG', 'Colonia lighthouse', 0.5, 3],
    ['CAM', 'Carmelo wineries', 1, 3],
    ['NUE', 'Nueva Helvecia', 1, 3],
    ['FRA', 'Fray Bentos meat factory', 1, 3],
    ['MER', 'Mercedes', 1, 3],
    ['PAY', 'Paysandú', 1, 3],
    ['SHS', 'Salto hot springs', 1, 3],
    ['ARA', 'Arapey hot springs', 1, 3],
  ],
  canelonesAndTheInterior: [
    ['CNL', 'Canelones wineries', 1, 3],
    ['TAN', 'Tannat tasting', 0.5, 3, 'pm'],
    ['EST', 'Estancia stay', 1, 3],
    ['GAU', 'Gaucho show', 0.5, 3],
    ['TAC', 'Tacuarembó gaucho festival', 1, 3],
    ['VAL', 'Valle del Lunarejo', 1, 3],
    ['MIN', 'Minas', 1, 3],
    ['VIL', 'Villa Serrana', 1, 3],
    ['GRU', 'Gruta de Salamanca', 1, 3],
  ],
  eastCoast: [
    ['PIR', 'Piriápolis', 1, 4],
    ['PDA', 'Punta del Este', 1, 4],
    ['HAN', 'La Mano', 0.5, 4],
    ['CPB', 'Casapueblo at sunset', 0.5, 3, 'pm'],
    ['LOB', 'Isla de Lobos sea lions', 1, 3],
    ['ISL', 'Isla Gorriti', 1, 4],
    ['JIG', 'José Ignacio', 1, 4],
    ['GAR', 'Garzón', 1, 4],
    ['LAG', 'Laguna Garzón bridge', 0.5, 3],
    ['LPE', 'La Pedrera', 1, 3],
    ['CAB', 'Cabo Polonio', 1, 4],
    ['VDO', 'Valizas', 1, 3],
    ['PDD', 'Punta del Diablo', 1, 4],
    ['SCF', 'Santa Teresa Fortress', 1, 3],
    ['ROC', 'Rocha lagoons', 1, 3],
    ['WHA', 'Whale watching', 0.5, 3],
  ],
  food: [
    ['ASA', 'Asado', 0.5, 3, 'pm'],
    ['CHI', 'Chivito', 0.5, 3],
    ['MAT', 'Mate', 0.5, 3],
    ['DUL', 'Dulce de leche', 0.5, 3],
    ['MDM', 'Medio y medio', 0.5, 3],
  ],
  transport: [
    ['$BUQ', 'Buquebus', 0.5, 3],
    ['$COT', 'Coach', 0.5, 3],
    ['$CAR', 'Rental car', 0.5, 3],
    ['$BIK', 'Bike', 0.5, 3],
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
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
