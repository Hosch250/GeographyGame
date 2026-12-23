// Montevideo destination deck (Grand Tour plan). City deck under Uruguay. Not balanced yet.
// Carrasco Airport (MVD) and the Tres Cruces bus terminal are the hubs; Buquebus leaves the port for Buenos Aires and Colonia.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MontevideoDeck',
  title: 'Montevideo',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.58, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  ciudadVieja: [
    ['PIN', 'Plaza Independencia', 0.5, 4],
    ['ART', 'Artigas Mausoleum', 0.5, 4],
    ['SAL', 'Palacio Salvo', 0.5, 4],
    ['PUE', 'Gate of the Citadel', 0.5, 4],
    ['SAR', 'Peatonal Sarandí', 0.5, 4],
    ['MAT', 'Plaza Matriz and the cathedral', 0.5, 4],
    ['TSO', 'Teatro Solís', 0.5, 3, 'pm'],
    ['MDP', 'Mercado del Puerto asado', 0.5, 4],
    ['MPC', 'Museo del Carnaval', 0.5, 4],
    ['AND', 'Andes 1972 Museum', 0.5, 4],
    ['TOR', 'Torres García Museum', 0.5, 4],
    ['PRE', 'Pre-Columbian and Indigenous Art Museum', 0.5, 4],
    ['MED', 'Medio y medio at the market', 0.5, 4],
  ],
  centro: [
    ['AVE', 'Avenida 18 de Julio', 0.5, 3],
    ['PAL', 'Palacio Legislativo', 0.5, 3],
    ['GAU', 'Gaucho Museum', 0.5, 3],
    ['CAF', 'Café Brasilero', 0.5, 3],
    ['TAN', 'Tango at a bodegón', 0.5, 3, 'pm'],
    ['CAN', 'Candombe drum parade', 0.5, 3, 'pm'],
    ['CHI', 'Chivito sandwich', 0.5, 3],
  ],
  theRambla: [
    ['RAM', 'Rambla at sunset', 0.5, 3, 'pm'],
    ['POC', 'Pocitos beach', 0.5, 2],
    ['RAI', 'Ramirez beach', 0.5, 3],
    ['CAR', 'Carrasco', 0.5, 4],
    ['MON', 'Montevideo sign', 0.5, 3],
    ['PUN', 'Punta Carretas lighthouse', 0.5, 3],
    ['MOT', 'Mate on the Rambla', 0.5, 3],
    ['FUT', 'Centenario stadium and the football museum', 0.5, 3],
    ['PON', 'Peñarol or Nacional match', 0.5, 2, 'pm'],
  ],
  parksAndMarkets: [
    ['PRA', 'Parque Rodó', 0.5, 3],
    ['PAR', 'Prado rose garden', 0.5, 3],
    ['TRI', 'Tristán Narvaja Sunday fair', 0.5, 3, 'am'],
    ['AGR', 'Mercado Agrícola', 0.5, 2],
    ['CER', 'Cerro de Montevideo fort', 0.5, 3],
    ['BOD', 'Bodega Bouza winery', 0.5, 3],
    ['CAI', 'Carnival', 0.5, 3, 'pm'],
  ],
  colonia: [
    ['COL', 'Colonia del Sacramento', 1, 4],
  ],
  canelones: [
    ['CAE', 'Canelones wineries', 1, 4],
  ],
  piriapolis: [
    ['PIR', 'Piriápolis', 1, 3],
  ],
  puntaDelEste: [
    ['PDE', 'Punta del Este', 1, 3],
    ['HAN', 'La Mano at Punta del Este', 0.5, 3],
    ['CAS', 'Casapueblo', 0.5, 2, 'pm'],
  ],
  joseIgnacio: [
    ['JIG', 'José Ignacio', 1, 4],
  ],
  caboPolonio: [
    ['CPO', 'Cabo Polonio', 1, 4],
  ],
  puntaDelDiablo: [
    ['PDD', 'Punta del Diablo', 1, 4],
  ],
  carrascoAirport: [
    ['MVD', 'Carrasco Airport', 0.5, 4],
  ],
  transport: [
    ['$BUQ', 'Buquebus to Buenos Aires', 0.5, 3],
    ['$COT', 'COT coach', 0.5, 3],
    ['$BUS', 'City bus', 0.5, 3],
    ['$CAR', 'Rental car', 0.5, 3],
  ],
};

export const links = [
  // the Ciudad Vieja
  ['PIN', 'ART'], ['PIN', 'SAL'], ['PIN', 'PUE'], ['PUE', 'SAR'], ['SAR', 'MAT'], ['MAT', 'TOR'], ['MAT', 'PRE'],
  ['SAR', 'MDP'], ['MDP', 'MPC'], ['MPC', 'AND'], ['PIN', 'TSO'], ['MED', 'MDP'],
  // the Centro
  ['PIN', 'AVE'], ['AVE', 'CAF'], ['AVE', 'PAL'], ['PAL', 'GAU'], ['AVE', 'TAN'], ['CAN', 'AVE'], ['CHI', 'AVE'],
  // the Rambla
  ['MDP', 'RAM'], ['RAM', 'PUN'], ['PUN', 'POC'], ['POC', 'RAI'], ['RAI', 'PRA'], ['POC', 'MON'], ['MON', 'CAR'],
  ['CAR', 'MVD'], ['MOT', 'POC'], ['FUT', 'PAR'], ['PON', 'FUT'],
  // parks and markets
  ['PRA', 'TRI'], ['TRI', 'AVE'], ['AGR', 'PAL'], ['PAR', 'AGR'], ['CER', 'PUE'], ['BOD', 'CAR'], ['CAI', 'AVE'],
  // day trips
  ['COL', 'CAE'], ['CAE', 'MVD'], ['MVD', 'PIR'], ['PIR', 'PDE'], ['PDE', 'HAN'], ['PDE', 'CAS'], ['PDE', 'JIG'],
  ['JIG', 'CPO'], ['CPO', 'PDD'],
  // transport
  ['$BUQ', 'MDP'], ['$BUQ', 'COL'], ['$COT', 'AVE'], ['$COT', 'COL'], ['$COT', 'PDE'], ['$COT', 'PIR'],
  ['$COT', 'JIG'], ['$COT', 'PDD'], ['$BUS', 'PIN'], ['$BUS', 'AVE'], ['$BUS', 'POC'], ['$BUS', 'CAR'],
  ['$BUS', 'PAR'], ['$BUS', 'CER'], ['$CAR', 'CAE'], ['$CAR', 'BOD'], ['$CAR', 'JIG'], ['$CAR', 'CPO'],
  ['$CAR', 'CAS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
