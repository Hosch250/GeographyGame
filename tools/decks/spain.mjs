// Spain destination deck (design/destinations-plan.md, expanded). Multi-day places (Picos de Europa, Mallorca, Ibiza)
// are cut to one full day. Granada's Albaicín is the base for the Alhambra.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SpainDeck',
  title: 'Spain',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.80, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  madridCentre: [
    ['MAD', 'Madrid–Barajas Airport', 0.5, 2],
    ['PMS', 'Plaza Mayor & Puerta del Sol', 0.5, 2],
    ['SMI', 'Mercado de San Miguel', 0.5, 2],
    ['RAS', 'El Rastro flea market', 0.5, 1, 'am'],
    ['SGI', 'Chocolatería San Ginés', 0.5, 2],
    ['GVI', 'Gran Vía', 0.5, 2],
    ['CAV', 'Cava Baja tapas', 0.5, 2],
    ['MLS', 'Malasaña bars', 0.5, 2],
  ],
  madridPalace: [
    ['RPL', 'Royal Palace', 0.5, 1],
    ['DEB', 'Temple of Debod', 0.5, 1],
    ['ALM', 'Almudena Cathedral', 0.5, 1],
  ],
  madridArt: [
    ['PRA', 'Prado Museum', 0.5, 2],
    ['RSO', 'Reina Sofía (Guernica)', 0.5, 1],
    ['THY', 'Thyssen-Bornemisza Museum', 0.5, 1],
    ['RET', 'Retiro Park', 0.5, 1],
    ['SOR', 'Sorolla Museum', 0.5, 1],
    ['CAX', 'CaixaForum Madrid', 0.5, 1],
  ],
  bernabeu: [['BER', 'Santiago Bernabéu', 0.5, 1]],
  toledo: [
    ['TOL', 'Toledo', 1, 1],
    ['MZP', 'Toledo marzipan', 0.5, 1],
  ],
  segovia: [['SEG', 'Segovia aqueduct & Alcázar', 1, 1]],
  escorial: [['ESC', 'El Escorial & Valley of Cuelgamuros', 1, 1]],
  avila: [['AVI', 'Ávila walls', 0.5, 1]],
  salamanca: [['SAL', 'Salamanca', 1, 1]],
  cuenca: [['CUE', 'Cuenca hanging houses', 1, 1]],
  merida: [['MER', 'Mérida Roman theatre', 1, 1]],
  zaragoza: [['ZAR', 'Zaragoza Basílica del Pilar & Aljafería', 1, 1]],
  barcelonaOld: [
    ['BCN', 'Barcelona El Prat Airport', 0.5, 2],
    ['GOT', 'Gothic Quarter', 0.5, 2],
    ['BOQ', 'La Boqueria & Las Ramblas', 0.5, 2],
    ['PIC', 'Picasso Museum', 0.5, 2],
    ['PAL', 'Palau de la Música Catalana', 0.5, 2],
    ['BOR', 'El Born and Santa Maria del Mar', 0.5, 2],
    ['BCT', 'Barcelona Cathedral', 0.5, 2],
    ['CIU', 'Parc de la Ciutadella', 0.5, 2],
    ['RAV', 'El Raval & MACBA', 0.5, 2],
  ],
  barceloneta: [['BTA', 'Barceloneta beach', 0.5, 1]],
  gaudi: [
    ['SAG', 'Sagrada Família', 0.5, 1],
    ['GUE', 'Park Güell', 0.5, 1],
    ['CBP', 'Casa Batlló & La Pedrera', 0.5, 1],
    ['CVI', 'Casa Vicens', 0.5, 1],
    ['HSP', 'Hospital de Sant Pau', 0.5, 1],
  ],
  montjuic: [
    ['MTJ', 'Montjuïc', 0.5, 1],
    ['CNO', 'Camp Nou', 0.5, 1],
    ['MNC', 'MNAC', 0.5, 1],
    ['POB', 'Poble Espanyol', 0.5, 1],
    ['FMG', 'Magic Fountain', 0.5, 1],
  ],
  tibidabo: [['TIB', 'Tibidabo', 0.5, 1]],
  montserrat: [['MSE', 'Montserrat', 1, 1]],
  sitges: [['SIT', 'Sitges', 0.5, 1]],
  portAventura: [['PAV', 'PortAventura World', 1, 1]],
  costaBrava: [['CBR', 'Costa Brava (Tossa de Mar)', 1, 1]],
  girona: [
    ['GIR', 'Girona', 0.5, 1],
    ['DAL', 'Dalí Theatre-Museum (Figueres)', 0.5, 1],
  ],
  valencia: [
    ['VAC', 'Valencia City of Arts & Sciences', 0.5, 1],
    ['VAO', 'Valencia old town', 0.5, 1],
    ['VCM', 'Valencia Central Market', 0.5, 1, 'am'],
    ['FAL', 'Las Fallas', 0.5, 1],
    ['TUR', 'Turia gardens', 0.5, 1],
    ['MVR', 'Malvarrosa beach', 0.5, 1],
    ['LON', 'La Lonja de la Seda', 0.5, 1],
  ],
  albufera: [['ALB', 'Albufera lagoon & paella', 0.5, 1]],
  seville: [
    ['ALC', 'Seville Real Alcázar', 0.5, 1],
    ['CAT', 'Seville Cathedral & Giralda', 0.5, 1],
    ['PES', 'Plaza de España', 0.5, 1],
    ['CPI', 'Casa de Pilatos', 0.5, 1],
    ['ARE', 'Real Maestranza bullring', 0.5, 1],
    ['TDO', 'Torre del Oro', 0.5, 1],
  ],
  sevilleTriana: [
    ['TRI', 'Triana & a flamenco show', 0.5, 1, 'pm'],
    ['SET', 'Setas de Sevilla (Metropol Parasol)', 0.5, 1],
  ],
  cadiz: [['CAD', 'Cádiz & Jerez sherry bodegas', 1, 1]],
  cordoba: [
    ['MEZ', 'Córdoba Mezquita', 1, 1],
    ['PAT', 'Patios of Córdoba', 0.5, 1],
    ['ALZ', 'Alcázar of the Christian Monarchs', 0.5, 1],
  ],
  granada: [
    ['GRA', 'Granada Albaicín', 0.5, 1],
    ['SCR', 'Sacromonte cave flamenco', 0.5, 1, 'pm'],
    ['ALH', 'Alhambra (Granada)', 1, 1],
    ['GTC', 'Granada tapas crawl', 0.5, 1, 'pm'],
    ['MIR', 'Mirador de San Nicolás', 0.5, 1],
    ['CAP', 'Royal Chapel', 0.5, 1],
  ],
  sierraNevada: [['SNV', 'Sierra Nevada', 1, 1]],
  malaga: [
    ['MAL', 'Málaga', 0.5, 2],
    ['ACZ', 'Alcazaba of Málaga', 0.5, 1],
    ['PMM', 'Picasso Museum Málaga', 0.5, 1],
    ['MAG', 'Gibralfaro castle', 0.5, 1],
    ['MLG', 'Atarazanas market', 0.5, 1],
  ],
  ronda: [
    ['RON', 'Ronda', 1, 1],
    ['CDR', 'Caminito del Rey', 1, 1],
  ],
  basque: [
    ['GUG', 'Guggenheim Bilbao', 0.5, 1],
    ['BCV', 'Bilbao Casco Viejo', 0.5, 1],
    ['VIZ', 'Vizcaya Bridge', 0.5, 1],
  ],
  sanSebastian: [
    ['SSE', 'San Sebastián & pintxos', 1, 1],
    ['CON', 'La Concha beach', 0.5, 1],
    ['MIG', 'Monte Igueldo', 0.5, 1],
  ],
  rioja: [['RIO', 'La Rioja wine tour', 1, 1]],
  cantabria: [
    ['ALT', 'Altamira caves (Neocave)', 0.5, 1],
    ['PIK', 'Picos de Europa', 1, 1],
  ],
  galicia: [
    ['SCO', 'Santiago de Compostela', 1, 1],
    ['MDA', 'Mercado de Abastos', 0.5, 1],
    ['FIN', 'Finisterre', 0.5, 1],
  ],
  balearics: [
    ['MLL', 'Mallorca', 1, 1],
    ['IBZ', 'Ibiza', 1, 1],
    ['PLM', 'Palma Cathedral', 0.5, 1],
    ['MEN', 'Menorca', 0.5, 1],
  ],
  canaries: [
    ['TEI', 'Teide National Park (Tenerife)', 1, 1],
    ['TIM', 'Timanfaya (Lanzarote)', 1, 1],
    ['MAS', 'Maspalomas dunes (Gran Canaria)', 1, 1],
    ['LPS', 'La Palma stargazing', 1, 1],
    ['ANA', 'Anaga forest', 0.5, 1],
  ],
  transport: [
    ['$RME', 'Regional train Madrid–El Escorial–Ávila', 0.5, 2],
    ['$ROD', 'Rodalies to Sitges', 0.5, 2],
    ['$FBP', 'Ferry Barcelona–Palma', 0.5, 2],
    ['$FMT', 'Flight Madrid–Tenerife', 0.5, 1],
    ['$BWT', 'Bus through the white towns', 0.5, 1],
    ['$AVS', 'AVE Madrid–Córdoba–Seville–Málaga', 0.5, 2],
    ['$AVB', 'AVE Madrid–Zaragoza–Barcelona', 0.5, 2],
    ['$AVV', 'AVE Madrid–Cuenca–Valencia', 0.5, 2],
    ['$AVT', 'Avant to Toledo and Segovia', 0.5, 2],
    ['$TMM', 'Train Madrid–Mérida', 0.5, 1],
  ],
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
  // retune: transport lines and new links
  ['$RME', 'madridCentre'], ['$RME', 'escorial'], ['$RME', 'avila'], ['$ROD', 'barcelonaOld'], ['$ROD', 'sitges'], ['$FBP', 'barcelonaOld'], ['$FBP', 'barceloneta'],
  ['$FBP', 'balearics'], ['$FMT', 'MAD'], ['$FMT', 'TEI'], ['$BWT', 'malaga'], ['$BWT', 'ronda'], ['$BWT', 'cadiz'],
  // retune: transport lines and new links
  ['$AVS', 'madridCentre'], ['$AVS', 'madridPalace'], ['$AVS', 'madridArt'], ['$AVS', 'cordoba'], ['$AVS', 'seville'], ['$AVS', 'sevilleTriana'], ['$AVS', 'malaga'],
  ['$AVB', 'madridCentre'], ['$AVB', 'madridPalace'], ['$AVB', 'madridArt'], ['$AVB', 'zaragoza'], ['$AVB', 'barcelonaOld'], ['$AVV', 'madridCentre'], ['$AVV', 'madridPalace'],
  ['$AVV', 'madridArt'], ['$AVV', 'cuenca'], ['$AVV', 'valencia'], ['$AVT', 'madridCentre'], ['$AVT', 'toledo'], ['$AVT', 'segovia'],
  // retune: transport lines and new links
  ['$TMM', 'madridCentre'], ['$TMM', 'merida'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
