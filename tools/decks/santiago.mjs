// Santiago destination deck (Grand Tour plan). City deck under Chile. Not balanced yet.
// Day trips leave from the Pajaritos and Alameda bus terminals for the coast, the Plaza Italia vans for the Cajón del Maipo, or Santiago Airport (SCL).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SantiagoDeck',
  title: 'Santiago',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.87, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  centro: [
    ['PDA', 'Plaza de Armas', 0.5, 2],
    ['CAT', 'Metropolitan Cathedral', 0.5, 2],
    ['PCM', 'Pre-Columbian Art Museum', 0.5, 2],
    ['MON', 'La Moneda Palace', 0.5, 2],
    ['GUA', 'La Moneda changing of the guard', 0.5, 2, 'am'],
    ['CEN', 'Mercado Central seafood', 0.5, 2],
    ['VEG', 'La Vega market', 0.5, 2, 'am'],
    ['CSL', 'Cerro Santa Lucía', 0.5, 2],
    ['MBA', 'Museo de Bellas Artes', 0.5, 2],
    ['LAS', 'Lastarria', 0.5, 2],
    ['MEM', 'Museum of Memory and Human Rights', 0.5, 2],
    ['PIS', 'Pisco sour', 0.5, 2, 'pm'],
    ['TER', 'Terremoto at La Piojera', 0.5, 2, 'pm'],
    ['BAR', 'Barrio Yungay', 0.5, 2],
    ['BNL', 'Biblioteca Nacional', 0.5, 2],
    ['GAM', 'GAM cultural centre', 0.5, 2],
    ['COM', 'Completo', 0.5, 2],
    ['TAL', 'Terminal Alameda', 0.5, 2],
  ],
  bellavistaAndTheHills: [
    ['SCR', 'Cerro San Cristóbal', 0.5, 2],
    ['FUN', 'San Cristóbal funicular and cable car', 0.5, 2],
    ['CHA', 'La Chascona, Neruda\'s house', 0.5, 2],
    ['BEL', 'Bellavista nightlife', 0.5, 1, 'pm'],
    ['PAT', 'Patio Bellavista', 0.5, 1, 'pm'],
    ['ZOO', 'Santiago Zoo', 0.5, 2],
  ],
  providenciaAndLasCondes: [
    ['COS', 'Gran Torre Costanera Sky', 0.5, 1, 'pm'],
    ['PRO', 'Providencia cafés', 0.5, 2],
    ['PAR', 'Parque Bicentenario', 0.5, 2],
    ['PAF', 'Pueblito Los Dominicos crafts', 0.5, 2],
    ['BIT', 'Barrio Italia', 0.5, 2],
    ['SKY', 'Sky Costanera at sunset', 0.5, 2],
    ['PRS', 'Parque de las Esculturas', 0.5, 2],
  ],
  wineValleys: [
    ['MAI', 'Maipo Valley winery', 1, 2],
    ['CON', 'Concha y Toro', 0.5, 1],
    ['SAN', 'Santa Rita winery', 0.5, 1],
    ['CAS', 'Casablanca Valley', 1, 1],
    ['COL', 'Colchagua Valley', 1, 1],
  ],
  andes: [
    ['CDM', 'Cajón del Maipo', 1, 2],
    ['EMB', 'El Yeso reservoir', 1, 1],
    ['BMH', 'Baños Morales hot springs', 1, 2],
    ['VAL', 'Valle Nevado skiing', 1, 1],
    ['FAR', 'Farellones', 1, 2],
    ['POR', 'Portillo', 1, 1],
    ['HOR', 'Horseback ride in the Andes', 0.5, 1],
    ['LCA', 'La Campana park', 1, 1],
  ],
  coast: [
    ['VAP', 'Valparaíso\'s ascensores', 1, 2],
    ['ART', 'Valparaíso street art', 0.5, 2],
    ['SEB', 'La Sebastiana, Neruda\'s house', 0.5, 1],
    ['VIN', 'Viña del Mar', 1, 2],
    ['ISN', 'Isla Negra', 1, 1],
    ['ZAP', 'Zapallar', 1, 1],
    ['POM', 'Pomaire pottery', 0.5, 1],
    ['SCL', 'Santiago Airport', 0.5, 2],
    ['ALG', 'Algarrobo beaches', 0.5, 1],
  ],
  football: [
    ['COO', 'Colo-Colo match', 0.5, 1, 'pm'],
  ],
  transport: [
    ['$TEL', 'Teleférico', 0.5, 1],
    
    ['$L1', 'Metro line 1', 0.5, 2],
    ['$L5', 'Metro line 5', 0.5, 2],
    ['$BIK', 'Bike along the Mapocho', 0.5, 2],
    ['$AIR', 'Airport bus', 0.5, 2],
    
    ['$MAI', 'Metro to the Maipo wineries', 0.5, 2],
    ['$CDM', 'Bus up the Cajón del Maipo', 0.5, 2],
    ['$SKI', 'Ski bus to the Andes', 0.5, 2],
    ['$ISN', 'Bus to Isla Negra', 0.5, 1],
    ['$CAS', 'Bus to Casablanca', 0.5, 1],
    ['$COL', 'Bus to Santa Cruz', 0.5, 1],
    ['$POR', 'Bus to Portillo', 0.5, 1],
    ['$VAP', 'Bus to Valparaíso', 0.5, 1],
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
  ['$TEL', 'SCR'], ['$TEL', 'PRO'], 
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['$L1', 'centro'], ['$L1', 'providenciaAndLasCondes'], ['$L5', 'centro'], ['$L5', 'bellavistaAndTheHills'], ['$BIK', 'providenciaAndLasCondes'], ['$BIK', 'bellavistaAndTheHills'], ['$BIK', 'LAS'],
  ['$AIR', 'SCL'], ['$AIR', 'centro'], 
  ['$MAI', 'centro'],
  ['$MAI', 'CON'], ['$MAI', 'SAN'], ['$MAI', 'MAI'], ['$CDM', 'MAI'], ['$CDM', 'CDM'], ['$CDM', 'EMB'], ['$CDM', 'BMH'],
  ['$CDM', 'HOR'], ['$SKI', 'providenciaAndLasCondes'], ['$SKI', 'FAR'], ['$SKI', 'VAL'], 
  // retune: transport lines and new links
  ['$ISN', 'TAL'], ['$ISN', 'POM'], ['$ISN', 'ISN'], ['$ISN', 'ALG'],
  ['$CAS', 'TAL'], ['$CAS', 'CAS'], ['$COL', 'TAL'], ['$COL', 'COL'], 
  // retune: transport lines and new links
  ['$POR', 'TAL'], ['$POR', 'POR'], ['$VAP', 'TAL'], ['$VAP', 'LCA'], ['$VAP', 'VAP'], ['$VAP', 'VIN'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['VAP', 'ISN'], ['VAP', 'ALG'], ['VAP', 'POM'], ['ART', 'ISN'], ['ART', 'ALG'], ['ART', 'POM'], ['SEB', 'ISN'], ['SEB', 'ALG'],
  ['SEB', 'POM'], ['VIN', 'ISN'], ['VIN', 'ALG'], ['VIN', 'POM'], ['ZAP', 'ISN'], ['ZAP', 'ALG'], ['ZAP', 'POM'], ['POR', 'CDM'],
  ['POR', 'EMB'], ['POR', 'BMH'], ['POR', 'VAL'], ['POR', 'FAR'], ['POR', 'HOR'], ['POR', 'LCA'], ['LCA', 'CDM'], ['LCA', 'EMB'],
  ['LCA', 'BMH'], ['LCA', 'VAL'], ['LCA', 'FAR'], ['COL', 'MAI'], ['COL', 'CON'], ['COL', 'SAN'], ['COL', 'CAS'], ['HOR', 'EMB'],
  ['HOR', 'BMH'], ['HOR', 'VAL'], ['HOR', 'FAR'], ['HOR', 'LCA'], ['SCL', 'VAP'], ['SCL', 'VIN'], ['SCL', 'ISN'], ['SCL', 'ZAP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
