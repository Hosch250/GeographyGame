// Ushuaia destination deck (Grand Tour plan). City deck under Argentina. Not balanced yet.
// Day trips leave from the tourist pier for the Beagle Channel, the End of the World Train station for the national park, or Ushuaia Airport (USH).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UshuaiaDeck',
  title: 'Ushuaia',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 1.07, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  town: [
    ['PRI', 'End of the World prison museum', 0.5, 2],
    ['MAR', 'Maritime Museum', 0.5, 2],
    ['MFM', 'Museo del Fin del Mundo', 0.5, 2],
    ['SAN', 'San Martín street', 0.5, 2],
    ['SIG', 'End of the World sign', 0.5, 2],
    ['PIE', 'Pier and port', 0.5, 2],
    ['CRA', 'King crab dinner', 0.5, 1, 'pm'],
    ['LAM', 'Patagonian lamb', 0.5, 1, 'pm'],
    ['BEE', 'Beagle craft beer', 0.5, 1, 'pm'],
    ['CHO', 'Chocolate shop', 0.5, 2],
    ['MAL', 'Malvinas memorial', 0.5, 2],
    ['USH', 'Ushuaia Airport', 0.5, 2],
    ['PRE', 'Old prison museum', 0.5, 2],
    ['CAT', 'Ushuaia cathedral', 0.5, 2],
    ['YAM', 'Yámana museum', 0.5, 2],
    ['CAF', 'Ramos Generales café', 0.5, 2],
    ['ART', 'Craft fair on the waterfront', 0.5, 2],
    ['FUE', 'Fuegian centolla market', 0.5, 2],
  ],
  glaciersAndMountains: [
    ['MAT', 'Martial Glacier', 0.5, 1],
    ['VIN', 'Vinciguerra Glacier and Laguna de los Témpanos', 1, 1],
    ['OJO', 'Ojo del Albino glacier', 1, 1],
    ['ESM', 'Laguna Esmeralda', 1, 1],
    ['CHE', 'Cerro Castor skiing', 1, 2],
    ['DOG', 'Dog sledding', 0.5, 1],
    ['SNO', 'Snowshoeing', 0.5, 1],
    ['CRS', 'Cross-country skiing', 0.5, 1],
    ['ENC', 'Encerrada bay', 0.5, 1],
    ['VAL', 'Valle de Lobos', 0.5, 1],
    ['ACT', 'Martial chairlift', 0.5, 1],
    ['TRE', 'Tren del Fin del Mundo tea house', 0.5, 1],
  ],
  beagleChannel: [
    ['BEA', 'Beagle Channel cruise', 0.5, 1],
    ['LES', 'Les Éclaireurs Lighthouse', 0.5, 1],
    ['SEA', 'Sea lion island', 0.5, 1],
    ['BIR', 'Bird Island cormorants', 0.5, 1],
    ['PEN', 'Martillo Island penguin walk', 1, 1],
    ['HAR', 'Estancia Harberton', 1, 1],
    ['ACA', 'Acatushún marine museum', 0.5, 2],
    ['KAY', 'Kayak the channel', 0.5, 1],
    ['SAI', 'Sailing the channel', 1, 2],
    ['FAR', 'Faro San Juan de Salvamento', 0.5, 1],
    ['LOB', 'Isla de los Lobos', 0.5, 1],
    ['BRI', 'Bridges Islands walk', 0.5, 1],
  ],
  tierraDelFuegoNationalPark: [
    ['TDF', 'Tierra del Fuego National Park', 1, 2],
    ['LAP', 'Lapataia Bay', 0.5, 1],
    ['ROC', 'Laguna Negra and Lago Roca', 0.5, 1],
    ['END', 'End of Route 3', 0.5, 1],
    ['ZAR', 'Zaratiegui Bay post office', 0.5, 1],
    ['BEV', 'Beaver dams', 0.5, 1],
    ['CMA', 'Cerro Guanaco', 1, 1],
    ['SEN', 'Senda Costera coastal path', 1, 1],
    ['PAT', 'Pampa Alta lookout', 0.5, 1],
    ['ENS', 'Ensenada Zaratiegui', 0.5, 1],
    ['LVE', 'Laguna Verde', 0.5, 1],
    ['ACI', 'Alakush visitor centre', 0.5, 2],
  ],
  furtherOut: [
    ['ESC', 'Lago Escondido', 1, 1],
    ['FAG', 'Lago Fagnano', 1, 1],
    ['TOL', 'Tolhuin bakery', 0.5, 1],
    ['RGR', 'Río Grande fly fishing', 1, 1],
    ['CAB', 'Cabo San Pablo shipwreck', 1, 1],
    ['PWI', 'Puerto Williams, Chile', 1, 1],
    ['HOR', 'Cape Horn flight', 1, 1],
    ['ANT', 'Antarctica cruise departure', 1, 1],
    ['TIE', 'Tierra Mayor valley', 0.5, 2],
    ['GAR', 'Garibaldi pass', 0.5, 1],
    ['MON', 'Monte Olivia view', 0.5, 1],
  ],
  transport: [
    ['$WLK', 'On foot along the waterfront', 0.5, 2],
    ['$TAX', 'Remis up to Martial', 0.5, 1],
    ['$TRN', 'Tren del Fin del Mundo', 0.5, 1],
    ['$PKB', 'Park minibus', 0.5, 2],
    ['$CAT', 'Beagle Channel catamaran', 0.5, 2],
    ['$HAR', 'Bus to Harberton', 0.5, 1],
    ['$R3N', 'Route 3 shuttle north', 0.5, 1],
    ['$R3P', 'Route 3 over Garibaldi', 0.5, 1],
    ['$4WD', '4WD to the glaciers', 0.5, 1],
    ['$RGR', 'Bus to Río Grande', 0.5, 1],
    ['$PWF', 'Boat to Puerto Williams', 0.5, 1],
    ['$FLT', 'Flight to Cape Horn', 0.5, 1],
    ['$ANT', 'Antarctica expedition ship', 0.5, 1],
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
  
  // retune: transport lines and new links
  ['$WLK', 'town'], ['$TAX', 'SAN'], ['$TAX', 'ACT'], ['$TAX', 'MAT'], ['$TAX', 'ENC'], ['$TRN', 'SAN'], ['$TRN', 'TRE'],
  ['$TRN', 'TDF'], ['$TRN', 'PAT'], ['$PKB', 'SAN'], ['$PKB', 'tierraDelFuegoNationalPark'], ['$CAT', 'PIE'], ['$CAT', 'beagleChannel'], ['$HAR', 'PIE'],
  ['$HAR', 'HAR'], ['$HAR', 'PEN'], ['$HAR', 'ACA'], ['$HAR', 'SAI'], ['$R3N', 'SAN'], ['$R3N', 'VAL'], ['$R3N', 'TIE'],
  ['$R3N', 'ESM'], ['$R3N', 'MON'], ['$R3N', 'CHE'], ['$R3N', 'DOG'], ['$R3N', 'SNO'], ['$R3N', 'CRS'], ['$R3P', 'TIE'],
  ['$R3P', 'GAR'], ['$R3P', 'ESC'], ['$R3P', 'FAG'], ['$R3P', 'TOL'], ['$4WD', 'TIE'], ['$4WD', 'VIN'], ['$4WD', 'OJO'],
  ['$RGR', 'TOL'], ['$RGR', 'RGR'], ['$RGR', 'CAB'], ['$PWF', 'PIE'], ['$PWF', 'PWI'], ['$FLT', 'USH'], ['$FLT', 'HOR'],
  ['$ANT', 'PIE'], ['$ANT', 'ANT'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['PIE', 'SAN'], ['PIE', 'USH'], ['MAR', 'PIE'], ['SAN', 'USH'], ['MFM', 'PIE'], ['PRI', 'SAN'], ['PIE', 'SIG'], ['CRA', 'SAN'],
  ['LAM', 'PIE'], ['BEE', 'CHO'], ['MAL', 'USH'], ['PRI', 'SIG'], ['MAR', 'MFM'], ['CRA', 'PIE'], ['LAM', 'SAN'], ['BEE', 'MAL'],
  ['CHO', 'USH'], ['BEA', 'HAR'], ['PRI', 'USH'], ['MAR', 'SAN'], ['MFM', 'SIG'], ['PIE', 'SAI'], ['CRA', 'LAM'], ['CHO', 'MAL'],
  ['BEA', 'PEN'], ['HAR', 'KAY'], ['BEE', 'PRI'], ['MAT', 'SAN'], ['TDF', 'USH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
