// Santiago destination deck (Grand Tour plan). City deck under Chile. Not balanced yet.
// Day trips leave from the Pajaritos and Alameda bus terminals for the coast, the Plaza Italia vans for the Cajón del Maipo, or Santiago Airport (SCL).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SantiagoDeck',
  title: 'Santiago',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.76, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  centro: [
    ['PDA', 'Plaza de Armas', 0.5, 4],
    ['CAT', 'Metropolitan Cathedral', 0.5, 4],
    ['PCM', 'Pre-Columbian Art Museum', 0.5, 4],
    ['MON', 'La Moneda Palace', 0.5, 4],
    ['GUA', 'La Moneda changing of the guard', 0.5, 3, 'am'],
    ['CEN', 'Mercado Central seafood', 0.5, 4],
    ['VEG', 'La Vega market', 0.5, 3, 'am'],
    ['CSL', 'Cerro Santa Lucía', 0.5, 4],
    ['MBA', 'Museo de Bellas Artes', 0.5, 4],
    ['LAS', 'Lastarria', 0.5, 4],
    ['MEM', 'Museum of Memory and Human Rights', 0.5, 4],
    ['PIS', 'Pisco sour', 0.5, 3, 'pm'],
    ['TER', 'Terremoto at La Piojera', 0.5, 3, 'pm'],
  ],
  bellavistaAndTheHills: [
    ['SCR', 'Cerro San Cristóbal', 0.5, 3],
    ['FUN', 'San Cristóbal funicular and cable car', 0.5, 3],
    ['CHA', 'La Chascona, Neruda\'s house', 0.5, 3],
    ['BEL', 'Bellavista nightlife', 0.5, 3, 'pm'],
    ['PAT', 'Patio Bellavista', 0.5, 3, 'pm'],
  ],
  providenciaAndLasCondes: [
    ['COS', 'Gran Torre Costanera Sky', 0.5, 3, 'pm'],
    ['PRO', 'Providencia cafés', 0.5, 3],
    ['PAR', 'Parque Bicentenario', 0.5, 3],
    ['PAF', 'Pueblito Los Dominicos crafts', 0.5, 3],
    ['BIT', 'Barrio Italia', 0.5, 3],
  ],
  wineValleys: [
    ['MAI', 'Maipo Valley winery', 1, 3],
    ['CON', 'Concha y Toro', 0.5, 3],
    ['SAN', 'Santa Rita winery', 0.5, 3],
    ['CAS', 'Casablanca Valley', 1, 4],
    ['COL', 'Colchagua Valley', 1, 3],
  ],
  andes: [
    ['CDM', 'Cajón del Maipo', 1, 4],
    ['EMB', 'El Yeso reservoir', 1, 4],
    ['BMH', 'Baños Morales hot springs', 1, 4],
    ['VAL', 'Valle Nevado skiing', 1, 3],
    ['FAR', 'Farellones', 1, 4],
    ['POR', 'Portillo', 1, 4],
    ['HOR', 'Horseback ride in the Andes', 0.5, 4],
    ['LCA', 'La Campana park', 1, 4],
  ],
  coast: [
    ['VAP', 'Valparaíso\'s ascensores', 1, 4],
    ['ART', 'Valparaíso street art', 0.5, 4],
    ['SEB', 'La Sebastiana, Neruda\'s house', 0.5, 3],
    ['VIN', 'Viña del Mar', 1, 4],
    ['ISN', 'Isla Negra', 1, 4],
    ['ZAP', 'Zapallar', 1, 3],
    ['POM', 'Pomaire pottery', 0.5, 4],
    ['SCL', 'Santiago Airport', 0.5, 4],
  ],
  football: [
    ['COO', 'Colo-Colo match', 0.5, 3, 'pm'],
  ],
  transport: [
    ['$MET', 'Santiago Metro', 0.5, 3],
    ['$BUS', 'Turbus to the coast', 0.5, 3],
    ['$TEL', 'Teleférico', 0.5, 3],
    ['$BIK', 'Bike', 0.5, 3],
  ],
};

export const links = [
  // the centre
  ['PDA', 'CAT'], ['CAT', 'PCM'], ['PDA', 'CEN'], ['CEN', 'VEG'], ['PDA', 'MON'], ['MON', 'GUA'], ['PDA', 'CSL'],
  ['CSL', 'LAS'], ['LAS', 'MBA'], ['MBA', 'CEN'], ['MON', 'MEM'], ['PIS', 'LAS'], ['TER', 'MEM'],
  // Bellavista and the hills
  ['VEG', 'BEL'], ['BEL', 'PAT'], ['BEL', 'CHA'], ['CHA', 'FUN'], ['FUN', 'SCR'], ['LAS', 'BEL'],
  // Providencia and Las Condes
  ['SCR', 'COS'], ['COS', 'PRO'], ['PRO', 'BIT'], ['BIT', 'LAS'], ['COS', 'PAR'], ['PAR', 'PAF'],
  // the wine valleys
  ['MAI', 'CON'], ['CON', 'SAN'], ['SAN', 'COL'], ['CAS', 'VAP'], ['MAI', 'CDM'],
  // the Andes
  ['PAF', 'FAR'], ['FAR', 'VAL'], ['CDM', 'EMB'], ['EMB', 'BMH'], ['CDM', 'HOR'], ['POR', 'LCA'], ['LCA', 'VIN'],
  // the coast
  ['VAP', 'ART'], ['ART', 'SEB'], ['VAP', 'VIN'], ['VIN', 'ZAP'], ['ISN', 'CAS'], ['POM', 'SCL'], ['SCL', 'MON'],
  ['POM', 'ISN'],
  // football
  ['COO', 'PDA'],
  // transport
  ['$MET', 'PDA'], ['$MET', 'MON'], ['$MET', 'CEN'], ['$MET', 'BEL'], ['$MET', 'PRO'], ['$MET', 'COS'],
  ['$MET', 'SCL'], ['$BUS', 'MON'], ['$BUS', 'VAP'], ['$BUS', 'VIN'], ['$BUS', 'ISN'], ['$BUS', 'CAS'],
  ['$BUS', 'POR'], ['$TEL', 'SCR'], ['$TEL', 'PRO'], ['$BIK', 'PAR'], ['$BIK', 'PRO'], ['$BIK', 'BIT'],
  ['$BIK', 'LAS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
