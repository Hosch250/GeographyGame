// Montevideo destination deck (Grand Tour plan). City deck under Uruguay. Not balanced yet.
// Carrasco Airport (MVD) and the Tres Cruces bus terminal are the hubs; Buquebus leaves the port for Buenos Aires and Colonia.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MontevideoDeck',
  title: 'Montevideo',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.86, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['ZAB', 'Plaza Zabala', 0.5, 2],
    ['CAB', 'Cabildo', 0.5, 2],
    ['GUR', 'Gurvich Museum', 0.5, 2],
  ],
  centro: [
    ['AVE', 'Avenida 18 de Julio', 0.5, 2],
    ['PAL', 'Palacio Legislativo', 0.5, 2],
    ['GAU', 'Gaucho Museum', 0.5, 2],
    ['CAF', 'Café Brasilero', 0.5, 2],
    ['TAN', 'Tango at a bodegón', 0.5, 1, 'pm'],
    ['CAN', 'Candombe drum parade', 0.5, 1, 'pm'],
    ['CHI', 'Chivito sandwich', 0.5, 2],
    ['IMM', 'Palacio Municipal lookout', 0.5, 2],
    ['FER', 'Mercado Ferrando', 0.5, 2],
    ['ABU', 'Mercado de la Abundancia', 0.5, 2],
  ],
  theRambla: [
    ['RAM', 'Rambla at sunset', 0.5, 1, 'pm'],
    ['POC', 'Pocitos beach', 0.5, 2],
    ['RAI', 'Ramirez beach', 0.5, 2],
    ['CAR', 'Carrasco', 0.5, 2],
    ['MON', 'Montevideo sign', 0.5, 2],
    ['PUN', 'Punta Carretas lighthouse', 0.5, 1],
    ['MOT', 'Mate on the Rambla', 0.5, 2],
    ['FUT', 'Centenario stadium and the football museum', 0.5, 2],
    ['PON', 'Peñarol or Nacional match', 0.5, 1, 'pm'],
    ['PGO', 'Punta Gorda', 0.5, 2],
  ],
  parksAndMarkets: [
    ['PRA', 'Parque Rodó', 0.5, 1],
    ['PAR', 'Prado rose garden', 0.5, 1],
    ['TRI', 'Tristán Narvaja Sunday fair', 0.5, 1, 'am'],
    ['AGR', 'Mercado Agrícola', 0.5, 2],
    ['CER', 'Cerro de Montevideo fort', 0.5, 1],
    ['BOD', 'Bodega Bouza winery', 0.5, 1],
    ['CAI', 'Carnival', 0.5, 1, 'pm'],
    ['MNA', 'National Museum of Visual Arts', 0.5, 1],
    ['BLA', 'Museo Blanes', 0.5, 1],
    ['JJA', 'Japanese Garden', 0.5, 2],
    ['JBO', 'Botanical Garden', 0.5, 1],
  ],
  colonia: [
    ['COL', 'Colonia del Sacramento', 1, 2],
  ],
  canelones: [
    ['CAE', 'Canelones wineries', 1, 1],
  ],
  piriapolis: [
    ['PIR', 'Piriápolis', 1, 1],
  ],
  puntaDelEste: [
    ['PDE', 'Punta del Este', 1, 1],
    ['HAN', 'La Mano at Punta del Este', 0.5, 1],
    ['CAS', 'Casapueblo', 0.5, 1, 'pm'],
  ],
  joseIgnacio: [
    ['JIG', 'José Ignacio', 1, 1],
  ],
  caboPolonio: [
    ['CPO', 'Cabo Polonio', 1, 1],
  ],
  puntaDelDiablo: [
    ['PDD', 'Punta del Diablo', 1, 1],
  ],
  carrascoAirport: [
    ['MVD', 'Carrasco Airport', 0.5, 1],
  ],
  transport: [
    ['$RAM', 'Bus along the Rambla', 0.5, 2],
    ['$B18', 'Bus down 18 de Julio', 0.5, 2],
    ['$BPR', 'Bus to the Prado', 0.5, 2],
    ['$BCE', 'Bus to the Cerro', 0.5, 2],
    ['$BRO', 'Bus to Parque Rodó', 0.5, 2],
    ['$AIR', 'Airport bus', 0.5, 2],
    ['$COL', 'Bus to Colonia', 0.5, 2],
    ['$PDE', 'Bus to Punta del Este', 0.5, 2],
    ['$ROC', 'Bus to the Rocha coast', 0.5, 2],
    ['$CAE', 'Bus to Canelones', 0.5, 2],
    ['$JIB', 'Bus to José Ignacio', 0.5, 1],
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
  // retune: transport lines and new links
  ['PDE', 'JIG'], ['BOD', 'CAE'], ['MVD', 'CAR'],
  // retune: transport lines and new links
  ['$RAM', 'ciudadVieja'], ['$RAM', 'theRambla'], ['$B18', 'ciudadVieja'], ['$B18', 'centro'], ['$B18', 'TRI'], ['$B18', 'AGR'], ['$BPR', 'centro'],
  ['$BPR', 'PAR'], ['$BPR', 'BLA'], ['$BPR', 'JJA'], ['$BPR', 'JBO'], ['$BCE', 'ciudadVieja'], ['$BCE', 'CER'], ['$BRO', 'centro'],
  ['$BRO', 'PRA'], ['$BRO', 'MNA'], ['$AIR', 'MVD'], ['$AIR', 'centro'], ['$COL', 'centro'], ['$COL', 'COL'], ['$PDE', 'centro'],
  ['$PDE', 'MVD'], ['$PDE', 'PIR'], ['$PDE', 'PDE'], ['$ROC', 'centro'], ['$ROC', 'CPO'], ['$ROC', 'PDD'], ['$CAE', 'centro'],
  ['$CAE', 'CAE'],
  // retune: transport lines and new links
  ['$JIB', 'HAN'], ['$JIB', 'JIG'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['CER', 'PRA'], ['CER', 'PAR'], ['CER', 'TRI'], ['CER', 'AGR'], ['CER', 'BOD'], ['CER', 'MNA'], ['CER', 'BLA'], ['CER', 'JJA'],
  ['CER', 'JBO'], ['BOD', 'PRA'], ['BOD', 'PAR'], ['BOD', 'TRI'], ['BOD', 'AGR'], ['BOD', 'MNA'], ['BOD', 'BLA'], ['BOD', 'JJA'],
  ['BOD', 'JBO'], ['PAR', 'PRA'], ['PAR', 'MNA'], ['BLA', 'PRA'], ['BLA', 'MNA'], ['JJA', 'PRA'], ['JJA', 'MNA'], ['JBO', 'PRA'],
  ['JBO', 'MNA'], ['CAR', 'RAI'], ['CAR', 'PUN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
