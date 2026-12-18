// Montevideo destination deck (Grand Tour plan). City deck under Uruguay. Not balanced yet.
// Carrasco Airport (MVD) and the Tres Cruces bus terminal are the hubs; Buquebus leaves the port for Buenos Aires and Colonia.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MontevideoDeck',
  title: 'Montevideo',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  ciudadVieja: [
    ['PIN', 'Plaza Independencia', 0.5, 2],
    ['ART', 'Artigas Mausoleum', 0.5, 2],
    ['SAL', 'Palacio Salvo', 0.5, 2],
    ['PUE', 'Gate of the Citadel', 0.5, 2],
    ['SAR', 'Peatonal Sarandí', 0.5, 2],
    ['MAT', 'Plaza Matriz and the cathedral', 0.5, 2],
    ['TSO', 'Teatro Solís', 0.5, 2, 'pm'],
    ['MDP', 'Mercado del Puerto asado', 0.5, 2],
    ['MPC', 'Museo del Carnaval', 0.5, 2],
    ['AND', 'Andes 1972 Museum', 0.5, 2],
    ['TOR', 'Torres García Museum', 0.5, 2],
    ['PRE', 'Pre-Columbian and Indigenous Art Museum', 0.5, 2],
    ['MED', 'Medio y medio at the market', 0.5, 2],
  ],
  centro: [
    ['AVE', 'Avenida 18 de Julio', 0.5, 2],
    ['PAL', 'Palacio Legislativo', 0.5, 2],
    ['GAU', 'Gaucho Museum', 0.5, 2],
    ['CAF', 'Café Brasilero', 0.5, 2],
    ['TAN', 'Tango at a bodegón', 0.5, 2, 'pm'],
    ['CAN', 'Candombe drum parade', 0.5, 2, 'pm'],
    ['CHI', 'Chivito sandwich', 0.5, 2],
  ],
  theRambla: [
    ['RAM', 'Rambla at sunset', 0.5, 2, 'pm'],
    ['POC', 'Pocitos beach', 0.5, 2],
    ['RAI', 'Ramirez beach', 0.5, 2],
    ['CAR', 'Carrasco', 0.5, 2],
    ['MON', 'Montevideo sign', 0.5, 2],
    ['PUN', 'Punta Carretas lighthouse', 0.5, 2],
    ['MOT', 'Mate on the Rambla', 0.5, 2],
    ['FUT', 'Centenario stadium and the football museum', 0.5, 2],
    ['PON', 'Peñarol or Nacional match', 0.5, 2, 'pm'],
  ],
  parksAndMarkets: [
    ['PRA', 'Parque Rodó', 0.5, 2],
    ['PAR', 'Prado rose garden', 0.5, 2],
    ['TRI', 'Tristán Narvaja Sunday fair', 0.5, 2, 'am'],
    ['AGR', 'Mercado Agrícola', 0.5, 2],
    ['CER', 'Cerro de Montevideo fort', 0.5, 2],
    ['BOD', 'Bodega Bouza winery', 0.5, 2],
    ['CAI', 'Carnival', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['COL', 'Colonia del Sacramento', 1, 2],
    ['PDE', 'Punta del Este', 1, 2],
    ['HAN', 'La Mano at Punta del Este', 0.5, 2],
    ['CAS', 'Casapueblo', 0.5, 2, 'pm'],
    ['JIG', 'José Ignacio', 1, 2],
    ['CPO', 'Cabo Polonio', 1, 2],
    ['PDD', 'Punta del Diablo', 1, 2],
    ['PIR', 'Piriápolis', 1, 2],
    ['CAE', 'Canelones wineries', 1, 2],
    ['MVD', 'Carrasco Airport', 0.5, 2],
  ],
  transport: [
    ['$BUQ', 'Buquebus to Buenos Aires', 0.5, 2],
    ['$COT', 'COT coach', 0.5, 2],
    ['$BUS', 'City bus', 0.5, 2],
    ['$CAR', 'Rental car', 0.5, 2],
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
