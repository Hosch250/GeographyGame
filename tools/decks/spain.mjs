// Spain destination deck (design/destinations-plan.md, expanded). Multi-day places (Picos de Europa, Mallorca, Ibiza)
// are cut to one full day. Granada's Albaicín is the base for the Alhambra.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SpainDeck',
  title: 'Spain',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.75, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  madridCentre: [
    ['MAD', 'Madrid–Barajas Airport', 0.5, 3],
    ['PMS', 'Plaza Mayor & Puerta del Sol', 0.5, 3],
    ['SMI', 'Mercado de San Miguel', 0.5, 3],
    ['RAS', 'El Rastro flea market', 0.5, 3, 'am'],
  ],
  madridPalace: [
    ['RPL', 'Royal Palace', 0.5, 3],
    ['DEB', 'Temple of Debod', 0.5, 3],
  ],
  madridArt: [
    ['PRA', 'Prado Museum', 0.5, 3],
    ['RSO', 'Reina Sofía (Guernica)', 0.5, 3],
    ['THY', 'Thyssen-Bornemisza Museum', 0.5, 3],
    ['RET', 'Retiro Park', 0.5, 3],
  ],
  bernabeu: [['BER', 'Santiago Bernabéu', 0.5, 3]],
  toledo: [['TOL', 'Toledo', 1, 2]],
  segovia: [['SEG', 'Segovia aqueduct & Alcázar', 1, 3]],
  escorial: [['ESC', 'El Escorial & Valley of Cuelgamuros', 1, 3]],
  avila: [['AVI', 'Ávila walls', 0.5, 3]],
  salamanca: [['SAL', 'Salamanca', 1, 2]],
  cuenca: [['CUE', 'Cuenca hanging houses', 1, 3]],
  merida: [['MER', 'Mérida Roman theatre', 1, 3]],
  zaragoza: [['ZAR', 'Zaragoza Basílica del Pilar & Aljafería', 1, 2]],
  barcelonaOld: [
    ['BCN', 'Barcelona El Prat Airport', 0.5, 3],
    ['GOT', 'Gothic Quarter', 0.5, 3],
    ['BOQ', 'La Boqueria & Las Ramblas', 0.5, 3],
    ['PIC', 'Picasso Museum', 0.5, 3],
    ['PAL', 'Palau de la Música Catalana', 0.5, 3],
  ],
  barceloneta: [['BTA', 'Barceloneta beach', 0.5, 3]],
  gaudi: [
    ['SAG', 'Sagrada Família', 0.5, 3],
    ['GUE', 'Park Güell', 0.5, 3],
    ['CBP', 'Casa Batlló & La Pedrera', 0.5, 3],
  ],
  montjuic: [
    ['MTJ', 'Montjuïc', 0.5, 3],
    ['CNO', 'Camp Nou', 0.5, 3],
  ],
  tibidabo: [['TIB', 'Tibidabo', 0.5, 2]],
  montserrat: [['MSE', 'Montserrat', 1, 2]],
  sitges: [['SIT', 'Sitges', 0.5, 3]],
  portAventura: [['PAV', 'PortAventura World', 1, 2]],
  costaBrava: [['CBR', 'Costa Brava (Tossa de Mar)', 1, 3]],
  girona: [
    ['GIR', 'Girona', 0.5, 3],
    ['DAL', 'Dalí Theatre-Museum (Figueres)', 0.5, 3],
  ],
  valencia: [
    ['VAC', 'Valencia City of Arts & Sciences', 0.5, 3],
    ['VAO', 'Valencia old town', 0.5, 3],
    ['VCM', 'Valencia Central Market', 0.5, 2, 'am'],
  ],
  albufera: [['ALB', 'Albufera lagoon & paella', 0.5, 3]],
  seville: [
    ['ALC', 'Seville Real Alcázar', 0.5, 3],
    ['CAT', 'Seville Cathedral & Giralda', 0.5, 3],
    ['PES', 'Plaza de España', 0.5, 3],
  ],
  sevilleTriana: [
    ['TRI', 'Triana & a flamenco show', 0.5, 3, 'pm'],
    ['SET', 'Setas de Sevilla (Metropol Parasol)', 0.5, 3],
  ],
  cadiz: [['CAD', 'Cádiz & Jerez sherry bodegas', 1, 2]],
  cordoba: [['MEZ', 'Córdoba Mezquita', 1, 3]],
  granada: [
    ['GRA', 'Granada Albaicín', 0.5, 3],
    ['SCR', 'Sacromonte cave flamenco', 0.5, 2, 'pm'],
    ['ALH', 'Alhambra (Granada)', 1, 3],
  ],
  sierraNevada: [['SNV', 'Sierra Nevada', 1, 2]],
  malaga: [
    ['MAL', 'Málaga', 0.5, 3],
    ['ACZ', 'Alcazaba of Málaga', 0.5, 3],
  ],
  ronda: [
    ['RON', 'Ronda', 1, 3],
    ['CDR', 'Caminito del Rey', 1, 3],
  ],
  basque: [
    ['GUG', 'Guggenheim Bilbao', 0.5, 3],
    ['BCV', 'Bilbao Casco Viejo', 0.5, 3],
  ],
  sanSebastian: [['SSE', 'San Sebastián & pintxos', 1, 3]],
  rioja: [['RIO', 'La Rioja wine tour', 1, 2]],
  cantabria: [
    ['ALT', 'Altamira caves (Neocave)', 0.5, 3],
    ['PIK', 'Picos de Europa', 1, 2],
  ],
  galicia: [['SCO', 'Santiago de Compostela', 1, 3]],
  balearics: [
    ['MLL', 'Mallorca', 1, 3],
    ['IBZ', 'Ibiza', 1, 3],
  ],
  canaries: [
    ['TEI', 'Teide National Park (Tenerife)', 1, 3],
    ['TIM', 'Timanfaya (Lanzarote)', 1, 3],
    ['MAS', 'Maspalomas dunes (Gran Canaria)', 1, 3],
  ],
  transport: [['$AV', 'AVE high-speed rail', 0.5, 3]],
};

export const links = [
  // Madrid
  ['PMS', 'RPL'], ['PMS', 'PRA'], ['RPL', 'RET'], ['PMS', 'BER'],
  // day trips from Madrid: trains from Atocha (by the Prado), buses from the centre and Moncloa (by Debod)
  ['TOL', 'PRA'], ['CUE', 'PRA'], ['SEG', 'DEB'], ['ESC', 'DEB'], ['AVI', 'PMS'], ['AVI', 'SEG'], ['SAL', 'AVI'],
  // flights
  ['MAD', 'BCN'], ['MAD', 'MAL'], ['MAD', 'SCO'], ['MAD', 'GUG'], ['MAD', 'canaries'], ['MAD', 'MLL'],
  ['BCN', 'balearics'], ['BCN', 'GUG'], ['BCN', 'SCO'], ['BCN', 'ALC'],
  // Barcelona
  ['GOT', 'CBP'], ['BOQ', 'CBP'], ['BOQ', 'MTJ'], ['BTA', 'GOT'], ['BTA', 'PIC'], ['TIB', 'GUE'],
  ['MSE', 'MTJ'], ['SIT', 'MTJ'], ['PAV', 'SIT'], ['GIR', 'GOT'], ['CBR', 'GIR'],
  // Valencia
  ['ALB', 'VAO'], ['VAO', 'IBZ'], // ferry
  // Andalusia
  ['sevilleTriana', 'CAT'], ['CAT', 'MEZ'], ['PES', 'RON'], ['CAD', 'TRI'], ['MAL', 'ronda'], ['MAL', 'GRA'],
  ['SNV', 'GRA'],
  // the north
  ['GUG', 'ALT'], ['BCV', 'SSE'], ['SSE', 'ALT'], ['RIO', 'BCV'], ['PIK', 'ALT'],
  // the AVE: Atocha, Córdoba, Seville, Málaga, Valencia, Zaragoza, Sants, Mérida (Alvia), Cádiz
  ['$AV', 'PRA'], ['$AV', 'MEZ'], ['$AV', 'CAT'], ['$AV', 'MAL'], ['$AV', 'VAO'], ['$AV', 'BOQ'], ['$AV', 'ZAR'],
  ['$AV', 'MER'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
