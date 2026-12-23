// Quito destination deck (Grand Tour plan). City deck under Ecuador. Not balanced yet.
// Day trips leave from the Quitumbe and Carcelén bus terminals, Chimbacalle for Tren Ecuador, or Mariscal Sucre Airport (UIO).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'QuitoDeck',
  title: 'Quito',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.74, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldTown: [
    ['PGR', 'Plaza Grande', 0.5, 3],
    ['CAT', 'Quito Cathedral', 0.5, 3],
    ['CDC', 'La Compañía church', 0.5, 3],
    ['SFC', 'San Francisco church and plaza', 0.5, 3],
    ['BAS', 'Basílica del Voto Nacional towers', 0.5, 3],
    ['RON', 'La Ronda at night', 0.5, 3, 'pm'],
    ['PAN', 'El Panecillo virgin', 0.5, 3],
    ['PRE', 'Carondelet Palace', 0.5, 3],
    ['CDM', 'Casa del Alabado', 0.5, 3],
    ['MER', 'Mercado Central', 0.5, 3, 'am'],
    ['CHO', 'Chocolate tasting', 0.5, 3],
    ['CAN', 'Canelazo', 0.5, 3, 'pm'],
    ['SDO', 'Santo Domingo', 0.5, 3],
  ],
  newTown: [
    ['MAR', 'La Mariscal', 0.5, 3, 'pm'],
    ['CAG', 'Capilla del Hombre', 0.5, 3],
    ['GUA', 'Guayasamín house', 0.5, 3],
    ['PEJ', 'El Ejido art fair', 0.5, 3],
    ['CAR', 'Parque La Carolina', 0.5, 3],
    ['BOT', 'Botanical Garden', 0.5, 3],
    ['FLO', 'La Floresta cafés', 0.5, 3],
  ],
  hills: [
    ['TEL', 'TelefériQo', 0.5, 2, 'am'],
    ['RUC', 'Rucu Pichincha hike', 1, 2],
    ['GPC', 'Guápulo', 0.5, 2],
    ['ITC', 'Itchimbía Park', 0.5, 2],
  ],
  equator: [
    ['MDM', 'Mitad del Mundo', 0.5, 3],
    ['INT', 'Intiñan Museum', 0.5, 2],
    ['PUL', 'Pululahua crater', 0.5, 2],
    ['CTQ', 'Catequilla', 0.5, 2],
  ],
  dayTrips: [
    ['OTA', 'Otavalo market', 1, 3],
    ['PEG', 'Peguche waterfall', 0.5, 3],
    ['CUI', 'Cuicocha crater lake', 1, 3],
    ['COT', 'Cotopaxi', 1, 3],
    ['QUI', 'Quilotoa crater lake', 1, 3],
    ['MIN', 'Mindo cloud forest', 1, 3],
    ['MBT', 'Mindo butterflies and chocolate', 0.5, 3],
    ['PAP', 'Papallacta hot springs', 1, 3],
    ['ANT', 'Antisana condors', 1, 3],
    ['BAN', 'Baños', 1, 3],
    ['PDD', 'Pailón del Diablo', 0.5, 3],
    ['SWI', 'Swing at the End of the World', 0.5, 3],
    ['CHI', 'Chimborazo', 1, 3],
    ['NAR', 'Nariz del Diablo train', 1, 3],
    ['CUE', 'Cuenca', 1, 3],
    ['AMA', 'Amazon lodge from Tena', 1, 3],
    ['GAL', 'Galápagos flight', 1, 3],
    ['UIO', 'Mariscal Sucre Airport', 0.5, 3],
  ],
  food: [
    ['LOC', 'Locro de papa', 0.5, 2],
    ['HOR', 'Hornado', 0.5, 2],
    ['CUY', 'Cuy', 0.5, 2],
  ],
  transport: [
    ['$TRO', 'Trolebús', 0.5, 3],
    ['$MET', 'Quito Metro', 0.5, 2],
    ['$TRN', 'Tren Ecuador', 0.5, 2],
    ['$BUS', 'Intercity bus', 0.5, 3],
  ],
};

export const links = [
  // the old town
  ['PGR', 'CAT'], ['CAT', 'CDC'], ['PGR', 'PRE'], ['CDC', 'SFC'], ['SFC', 'CDM'], ['SFC', 'SDO'], ['SDO', 'RON'],
  ['RON', 'PAN'], ['PGR', 'BAS'], ['BAS', 'MER'], ['MER', 'PGR'], ['CHO', 'RON'], ['CAN', 'RON'],
  // the new town
  ['BAS', 'PEJ'], ['PEJ', 'MAR'], ['MAR', 'FLO'], ['FLO', 'GPC'], ['MAR', 'CAR'], ['CAR', 'BOT'], ['CAR', 'GUA'],
  ['GUA', 'CAG'],
  // the hills
  ['TEL', 'RUC'], ['TEL', 'MAR'], ['ITC', 'BAS'], ['ITC', 'GPC'],
  // the equator
  ['MDM', 'INT'], ['MDM', 'PUL'], ['PUL', 'CTQ'], ['CTQ', 'MDM'], ['CAR', 'MDM'],
  // day trips
  ['UIO', 'OTA'], ['OTA', 'PEG'], ['OTA', 'CUI'], ['MDM', 'MIN'], ['MIN', 'MBT'], ['UIO', 'PAP'], ['PAP', 'ANT'],
  ['PAP', 'AMA'], ['PAN', 'COT'], ['COT', 'QUI'], ['COT', 'BAN'], ['BAN', 'PDD'], ['BAN', 'SWI'], ['BAN', 'CHI'],
  ['CHI', 'NAR'], ['NAR', 'CUE'],
  // food
  ['LOC', 'MER'], ['HOR', 'MER'], ['CUY', 'OTA'],
  // transport
  ['$TRO', 'PGR'], ['$TRO', 'SFC'], ['$TRO', 'MAR'], ['$TRO', 'CAR'], ['$MET', 'SFC'], ['$MET', 'PEJ'],
  ['$MET', 'CAR'], ['$TRN', 'PAN'], ['$TRN', 'COT'], ['$TRN', 'NAR'], ['$BUS', 'PAN'], ['$BUS', 'OTA'],
  ['$BUS', 'BAN'], ['$BUS', 'MIN'], ['$BUS', 'CUE'], ['$BUS', 'AMA'], ['$BUS', 'UIO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
