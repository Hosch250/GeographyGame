// Ushuaia destination deck (Grand Tour plan). City deck under Argentina. Not balanced yet.
// Day trips leave from the tourist pier for the Beagle Channel, the End of the World Train station for the national park, or Ushuaia Airport (USH).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UshuaiaDeck',
  title: 'Ushuaia',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.74, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  town: [
    ['PRI', 'End of the World prison museum', 0.5, 2],
    ['MAR', 'Maritime Museum', 0.5, 2],
    ['MFM', 'Museo del Fin del Mundo', 0.5, 2],
    ['SAN', 'San Martín street', 0.5, 2],
    ['SIG', 'End of the World sign', 0.5, 2],
    ['PIE', 'Pier and port', 0.5, 2],
    ['CRA', 'King crab dinner', 0.5, 2, 'pm'],
    ['LAM', 'Patagonian lamb', 0.5, 2, 'pm'],
    ['BEE', 'Beagle craft beer', 0.5, 2, 'pm'],
    ['CHO', 'Chocolate shop', 0.5, 2],
    ['MAL', 'Malvinas memorial', 0.5, 2],
    ['USH', 'Ushuaia Airport', 0.5, 2],
  ],
  glaciersAndMountains: [
    ['MAT', 'Martial Glacier', 0.5, 3],
    ['VIN', 'Vinciguerra Glacier and Laguna de los Témpanos', 1, 2],
    ['OJO', 'Ojo del Albino glacier', 1, 2],
    ['ESM', 'Laguna Esmeralda', 1, 2],
    ['CHE', 'Cerro Castor skiing', 1, 3],
    ['DOG', 'Dog sledding', 0.5, 2],
    ['SNO', 'Snowshoeing', 0.5, 2],
    ['CRS', 'Cross-country skiing', 0.5, 2],
  ],
  beagleChannel: [
    ['BEA', 'Beagle Channel cruise', 0.5, 3],
    ['LES', 'Les Éclaireurs Lighthouse', 0.5, 3],
    ['SEA', 'Sea lion island', 0.5, 2],
    ['BIR', 'Bird Island cormorants', 0.5, 3],
    ['PEN', 'Martillo Island penguin walk', 1, 3],
    ['HAR', 'Estancia Harberton', 1, 3],
    ['ACA', 'Acatushún marine museum', 0.5, 3],
    ['KAY', 'Kayak the channel', 0.5, 3],
    ['SAI', 'Sailing the channel', 1, 3],
  ],
  tierraDelFuegoNationalPark: [
    ['TDF', 'Tierra del Fuego National Park', 1, 2],
    ['LAP', 'Lapataia Bay', 0.5, 2],
    ['ROC', 'Laguna Negra and Lago Roca', 0.5, 2],
    ['END', 'End of Route 3', 0.5, 2],
    ['ZAR', 'Zaratiegui Bay post office', 0.5, 2],
    ['BEV', 'Beaver dams', 0.5, 2],
    ['CMA', 'Cerro Guanaco', 1, 2],
    ['SEN', 'Senda Costera coastal path', 1, 2],
  ],
  furtherOut: [
    ['ESC', 'Lago Escondido', 1, 3],
    ['FAG', 'Lago Fagnano', 1, 2],
    ['TOL', 'Tolhuin bakery', 0.5, 2],
    ['RGR', 'Río Grande fly fishing', 1, 2],
    ['CAB', 'Cabo San Pablo shipwreck', 1, 3],
    ['PWI', 'Puerto Williams, Chile', 1, 3],
    ['HOR', 'Cape Horn flight', 1, 3],
    ['ANT', 'Antarctica cruise departure', 1, 3],
  ],
  transport: [
    ['$TRN', 'End of the World Train', 0.5, 2],
    ['$CAT', 'Catamaran', 0.5, 2],
    ['$CAB', 'Chairlift to Martial Glacier', 0.5, 2],
    ['$FLT', 'Flight to El Calafate', 0.5, 2],
  ],
};

export const links = [
  // the town
  ['SAN', 'PRI'], ['PRI', 'MAR'], ['SAN', 'MFM'], ['MFM', 'PIE'], ['PIE', 'SIG'], ['SIG', 'MAL'], ['MAL', 'SAN'],
  ['CRA', 'SAN'], ['LAM', 'SAN'], ['BEE', 'SAN'], ['CHO', 'SAN'], ['USH', 'SIG'],
  // the glaciers and mountains
  ['MAT', 'SAN'], ['MAT', 'VIN'], ['VIN', 'OJO'], ['ESM', 'OJO'], ['ESM', 'DOG'], ['DOG', 'SNO'], ['SNO', 'CRS'],
  ['CHE', 'ESM'],
  // the Beagle Channel
  ['PIE', 'BEA'], ['BEA', 'LES'], ['LES', 'SEA'], ['SEA', 'BIR'], ['BEA', 'PEN'], ['PEN', 'HAR'], ['HAR', 'ACA'],
  ['KAY', 'PIE'], ['SAI', 'PIE'],
  // Tierra del Fuego National Park
  ['TDF', 'LAP'], ['LAP', 'END'], ['TDF', 'ROC'], ['ROC', 'BEV'], ['TDF', 'ZAR'], ['TDF', 'CMA'], ['TDF', 'SEN'],
  ['SEN', 'LAP'], ['USH', 'TDF'],
  // further out
  ['CHE', 'ESC'], ['ESC', 'FAG'], ['FAG', 'TOL'], ['TOL', 'RGR'], ['RGR', 'CAB'], ['HAR', 'CAB'], ['PWI', 'HOR'],
  ['ANT', 'PIE'],
  // transport
  ['$TRN', 'SAN'], ['$TRN', 'TDF'], ['$CAT', 'PIE'], ['$CAT', 'BEA'], ['$CAT', 'PEN'], ['$CAT', 'HAR'],
  ['$CAT', 'PWI'], ['$CAB', 'MAT'], ['$CAB', 'SAN'], ['$FLT', 'USH'], ['$FLT', 'HOR'], ['$FLT', 'PWI'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['PIE', 'SAN'], ['PIE', 'USH'], ['MAR', 'PIE'], ['SAN', 'USH'], ['MFM', 'PIE'], ['PRI', 'SAN'], ['PIE', 'SIG'], ['CRA', 'SAN'],
  ['LAM', 'PIE'], ['BEE', 'CHO'], ['MAL', 'USH'], ['PRI', 'SIG'], ['MAR', 'MFM'], ['CRA', 'PIE'], ['LAM', 'SAN'], ['BEE', 'MAL'],
  ['CHO', 'USH'], ['BEA', 'HAR'], ['PRI', 'USH'], ['MAR', 'SAN'], ['MFM', 'SIG'], ['PIE', 'SAI'], ['CRA', 'LAM'], ['CHO', 'MAL'],
  ['BEA', 'PEN'], ['HAR', 'KAY'], ['BEE', 'PRI'], ['MAT', 'SAN'], ['TDF', 'USH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
