// Uruguay destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// Carrasco Airport (MVD) and Tres Cruces are the hubs; COT coaches run both coasts, Buquebus sails from Colonia, and a rental car does the interior.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UruguayDeck',
  title: 'Uruguay',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  montevideo: [
    ['MVD', 'Carrasco Airport', 0.5, 2],
    ['CVJ', 'Ciudad Vieja', 0.5, 2],
    ['MDP', 'Mercado del Puerto', 0.5, 2],
    ['SOL', 'Teatro Solís', 0.5, 2, 'pm'],
    ['SAL', 'Palacio Salvo', 0.5, 2],
    ['RAM', 'Rambla', 0.5, 2, 'pm'],
    ['AND', 'Andes 1972 Museum', 0.5, 2],
    ['CAR', 'Carnival', 0.5, 2, 'pm'],
    ['CAN', 'Candombe', 0.5, 2, 'pm'],
    ['TRI', 'Tristán Narvaja fair', 0.5, 2, 'am'],
    ['CEN', 'Centenario stadium', 0.5, 2],
    ['POC', 'Pocitos beach', 0.5, 2],
  ],
  west: [
    ['COL', 'Colonia del Sacramento', 1, 2],
    ['CDS', 'Calle de los Suspiros', 0.5, 2],
    ['LIG', 'Colonia lighthouse', 0.5, 2],
    ['CAM', 'Carmelo wineries', 1, 2],
    ['NUE', 'Nueva Helvecia', 1, 2],
    ['FRA', 'Fray Bentos meat factory', 1, 2],
    ['MER', 'Mercedes', 1, 2],
    ['PAY', 'Paysandú', 1, 2],
    ['SHS', 'Salto hot springs', 1, 2],
    ['ARA', 'Arapey hot springs', 1, 2],
  ],
  canelonesAndTheInterior: [
    ['CNL', 'Canelones wineries', 1, 2],
    ['TAN', 'Tannat tasting', 0.5, 2, 'pm'],
    ['EST', 'Estancia stay', 1, 2],
    ['GAU', 'Gaucho show', 0.5, 2],
    ['TAC', 'Tacuarembó gaucho festival', 1, 2],
    ['VAL', 'Valle del Lunarejo', 1, 2],
    ['MIN', 'Minas', 1, 2],
    ['VIL', 'Villa Serrana', 1, 2],
    ['GRU', 'Gruta de Salamanca', 1, 2],
  ],
  eastCoast: [
    ['PIR', 'Piriápolis', 1, 2],
    ['PDA', 'Punta del Este', 1, 2],
    ['HAN', 'La Mano', 0.5, 2],
    ['CPB', 'Casapueblo at sunset', 0.5, 2, 'pm'],
    ['LOB', 'Isla de Lobos sea lions', 1, 2],
    ['ISL', 'Isla Gorriti', 1, 2],
    ['JIG', 'José Ignacio', 1, 2],
    ['GAR', 'Garzón', 1, 2],
    ['LAG', 'Laguna Garzón bridge', 0.5, 2],
    ['LPE', 'La Pedrera', 1, 2],
    ['CAB', 'Cabo Polonio', 1, 2],
    ['VDO', 'Valizas', 1, 2],
    ['PDD', 'Punta del Diablo', 1, 2],
    ['SCF', 'Santa Teresa Fortress', 1, 2],
    ['ROC', 'Rocha lagoons', 1, 2],
    ['WHA', 'Whale watching', 0.5, 2],
  ],
  food: [
    ['ASA', 'Asado', 0.5, 2, 'pm'],
    ['CHI', 'Chivito', 0.5, 2],
    ['MAT', 'Mate', 0.5, 2],
    ['DUL', 'Dulce de leche', 0.5, 2],
    ['MDM', 'Medio y medio', 0.5, 2],
  ],
  transport: [
    ['$BUQ', 'Buquebus', 0.5, 2],
    ['$COT', 'Coach', 0.5, 2],
    ['$CAR', 'Rental car', 0.5, 2],
    ['$BIK', 'Bike', 0.5, 2],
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
