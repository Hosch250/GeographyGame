// Quito destination deck (Grand Tour plan). City deck under Ecuador. Not balanced yet.
// Day trips leave from the Quitumbe and Carcelén bus terminals, Chimbacalle for Tren Ecuador, or Mariscal Sucre Airport (UIO).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'QuitoDeck',
  title: 'Quito',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.90, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldTown: [
    ['PGR', 'Plaza Grande', 0.5, 2],
    ['CAT', 'Quito Cathedral', 0.5, 2],
    ['CDC', 'La Compañía church', 0.5, 2],
    ['SFC', 'San Francisco church and plaza', 0.5, 2],
    ['BAS', 'Basílica del Voto Nacional towers', 0.5, 2],
    ['RON', 'La Ronda at night', 0.5, 1, 'pm'],
    ['PAN', 'El Panecillo virgin', 0.5, 2],
    ['PRE', 'Carondelet Palace', 0.5, 2],
    ['CDM', 'Casa del Alabado', 0.5, 2],
    ['MER', 'Mercado Central', 0.5, 1, 'am'],
    ['CHO', 'Chocolate tasting', 0.5, 2],
    ['CAN', 'Canelazo', 0.5, 1, 'pm'],
    ['SDO', 'Santo Domingo', 0.5, 2],
    ['MCI', 'Museo de la Ciudad', 0.5, 2],
    ['SAG', 'San Agustín monastery', 0.5, 2],
    ['HPA', 'Helado de paila', 0.5, 2],
  ],
  newTown: [
    ['MAR', 'La Mariscal', 0.5, 1, 'pm'],
    ['CAG', 'Capilla del Hombre', 0.5, 2],
    ['GUA', 'Guayasamín house', 0.5, 2],
    ['PEJ', 'El Ejido art fair', 0.5, 2],
    ['CAR', 'Parque La Carolina', 0.5, 2],
    ['BOT', 'Botanical Garden', 0.5, 2],
    ['FLO', 'La Floresta cafés', 0.5, 2],
    ['SCL', 'Santa Clara market', 0.5, 1],
    ['MUN', 'National Museum', 0.5, 1],
    ['FOC', 'Plaza Foch at night', 0.5, 2],
  ],
  hills: [
    ['TEL', 'TelefériQo', 0.5, 1, 'am'],
    ['RUC', 'Rucu Pichincha hike', 1, 1],
    ['GPC', 'Guápulo', 0.5, 1],
    ['ITC', 'Itchimbía Park', 0.5, 1],
  ],
  equator: [
    ['MDM', 'Mitad del Mundo', 0.5, 1],
    ['INT', 'Intiñan Museum', 0.5, 1],
    ['PUL', 'Pululahua crater', 0.5, 1],
    ['CTQ', 'Catequilla', 0.5, 1],
  ],
  dayTrips: [
    ['OTA', 'Otavalo market', 1, 1],
    ['PEG', 'Peguche waterfall', 0.5, 1],
    ['CUI', 'Cuicocha crater lake', 1, 1],
    ['COT', 'Cotopaxi', 1, 1],
    ['QUI', 'Quilotoa crater lake', 1, 2],
    ['MIN', 'Mindo cloud forest', 1, 1],
    ['MBT', 'Mindo butterflies and chocolate', 0.5, 1],
    ['PAP', 'Papallacta hot springs', 1, 1],
    ['ANT', 'Antisana condors', 1, 1],
    ['BAN', 'Baños', 1, 1],
    ['PDD', 'Pailón del Diablo', 0.5, 1],
    ['SWI', 'Swing at the End of the World', 0.5, 1],
    ['CHI', 'Chimborazo', 1, 1],
    ['NAR', 'Nariz del Diablo train', 1, 1],
    ['CUE', 'Cuenca', 1, 1],
    ['AMA', 'Amazon lodge from Tena', 1, 1],
    ['GAL', 'Galápagos flight', 1, 1],
    ['UIO', 'Mariscal Sucre Airport', 0.5, 1],
    ['CTC', 'Cotacachi leather town', 0.5, 1],
    ['BTH', 'Baños hot baths', 0.5, 1],
    ['RCB', 'Waterfall road by bike', 0.5, 1],
    ['MCH', 'Mindo chocolate tour', 0.5, 1],
  ],
  food: [
    ['LOC', 'Locro de papa', 0.5, 1],
    ['HOR', 'Hornado', 0.5, 1],
    ['CUY', 'Cuy', 0.5, 1],
    ['FAN', 'Fanesca', 0.5, 1],
    ['ENC', 'Encebollado', 0.5, 1],
  ],
  transport: [
    ['$TRO', 'Trolebús', 0.5, 2],
    ['$MET', 'Quito Metro', 0.5, 2],
    ['$MDM', 'Bus to Mitad del Mundo', 0.5, 1],
    ['$AIR', 'Airport bus', 0.5, 1],
    ['$BNO', 'Bus to Otavalo', 0.5, 1],
    ['$BMI', 'Bus to Mindo', 0.5, 1],
    ['$BLA', 'Bus to Latacunga', 0.5, 2],
    ['$BBA', 'Bus to Baños', 0.5, 2],
    ['$BRI', 'Bus to Riobamba', 0.5, 2],
    ['$BTE', 'Bus east to Tena', 0.5, 1],
    ['$FCU', 'Flight to Cuenca', 0.5, 1],
    ['$FGA', 'Flight to the Galápagos', 0.5, 1],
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
  // retune: transport lines and new links
  ['ANT', 'PAP'], ['BAN', 'AMA'],
  // retune: transport lines and new links
  ['$TRO', 'oldTown'], ['$TRO', 'newTown'], ['$MET', 'oldTown'], ['$MET', 'newTown'], ['$MDM', 'newTown'], ['$MDM', 'equator'], ['$AIR', 'UIO'],
  ['$AIR', 'newTown'], ['$BNO', 'newTown'], ['$BNO', 'OTA'], ['$BNO', 'PEG'], ['$BNO', 'CTC'], ['$BMI', 'newTown'], ['$BMI', 'MIN'],
  ['$BMI', 'MBT'], ['$BLA', 'oldTown'], ['$BLA', 'COT'], ['$BLA', 'QUI'], ['$BBA', 'oldTown'], ['$BBA', 'BAN'], ['$BRI', 'oldTown'],
  ['$BRI', 'CHI'], ['$BRI', 'NAR'], ['$BTE', 'newTown'], ['$BTE', 'PAP'], ['$BTE', 'AMA'], ['$FCU', 'UIO'], ['$FCU', 'CUE'],
  ['$FGA', 'UIO'], ['$FGA', 'GAL'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['OTA', 'MIN'], ['OTA', 'MBT'], ['OTA', 'MCH'], ['OTA', 'COT'], ['OTA', 'QUI'], ['OTA', 'BAN'], ['OTA', 'PDD'], ['OTA', 'SWI'],
  ['OTA', 'BTH'], ['OTA', 'RCB'], ['OTA', 'CHI'], ['OTA', 'NAR'], ['OTA', 'CUE'], ['OTA', 'PAP'], ['OTA', 'ANT'], ['OTA', 'AMA'],
  ['OTA', 'GAL'], ['PEG', 'MIN'], ['PEG', 'MBT'], ['PEG', 'MCH'], ['PEG', 'COT'], ['PEG', 'QUI'], ['PEG', 'BAN'], ['PEG', 'PDD'],
  ['PEG', 'SWI'], ['PEG', 'BTH'], ['PEG', 'RCB'], ['PEG', 'CHI'], ['PEG', 'NAR'], ['PEG', 'CUE'], ['PEG', 'PAP'], ['PEG', 'ANT'],
  ['PEG', 'AMA'], ['PEG', 'GAL'], ['CUI', 'MIN'], ['CUI', 'MBT'], ['CUI', 'MCH'], ['CUI', 'COT'], ['CUI', 'QUI'], ['CUI', 'BAN'],
  ['CUI', 'PDD'], ['CUI', 'SWI'], ['CUI', 'BTH'], ['CUI', 'RCB'], ['CUI', 'CHI'], ['CUI', 'NAR'], ['CUI', 'CUE'], ['CUI', 'PAP'],
  ['CUI', 'ANT'], ['CUI', 'AMA'], ['CUI', 'GAL'], ['CTC', 'MIN'], ['CTC', 'MBT'], ['CTC', 'MCH'], ['CTC', 'COT'], ['CTC', 'QUI'],
  ['CTC', 'BAN'], ['CTC', 'PDD'], ['CTC', 'SWI'], ['CTC', 'BTH'], ['CTC', 'RCB'], ['CTC', 'CHI'], ['CTC', 'NAR'], ['CTC', 'CUE'],
  ['CTC', 'PAP'], ['CTC', 'ANT'], ['CTC', 'AMA'], ['CTC', 'GAL'], ['MIN', 'COT'], ['MIN', 'QUI'], ['MIN', 'BAN'], ['MIN', 'PDD'],
  ['MIN', 'SWI'], ['MIN', 'BTH'], ['MIN', 'RCB'], ['MIN', 'CHI'], ['MIN', 'NAR'], ['MIN', 'CUE'], ['MIN', 'PAP'], ['MIN', 'ANT'],
  ['MIN', 'AMA'], ['MIN', 'GAL'], ['MIN', 'UIO'], ['MBT', 'COT'], ['MBT', 'QUI'], ['MBT', 'BAN'], ['MBT', 'PDD'], ['MBT', 'SWI'],
  ['MBT', 'BTH'], ['MBT', 'RCB'], ['MBT', 'CHI'], ['MBT', 'NAR'], ['MBT', 'CUE'], ['MBT', 'PAP'], ['MBT', 'ANT'], ['MBT', 'AMA'],
  ['MBT', 'GAL'], ['MBT', 'UIO'], ['MCH', 'COT'], ['MCH', 'QUI'], ['MCH', 'BAN'], ['MCH', 'PDD'], ['MCH', 'SWI'], ['MCH', 'BTH'],
  ['MCH', 'RCB'], ['MCH', 'CHI'], ['MCH', 'NAR'], ['MCH', 'CUE'], ['MCH', 'PAP'], ['MCH', 'ANT'], ['MCH', 'AMA'], ['MCH', 'GAL'],
  ['MCH', 'UIO'], ['COT', 'CHI'], ['COT', 'NAR'], ['COT', 'CUE'], ['COT', 'PAP'], ['COT', 'AMA'], ['COT', 'GAL'], ['COT', 'UIO'],
  ['QUI', 'CHI'], ['QUI', 'NAR'], ['QUI', 'CUE'], ['QUI', 'PAP'], ['QUI', 'AMA'], ['QUI', 'GAL'], ['QUI', 'UIO'], ['BAN', 'PAP'],
  ['BAN', 'ANT'], ['BAN', 'GAL'], ['BAN', 'UIO'], ['BAN', 'CUE'], ['PDD', 'PAP'], ['PDD', 'ANT'], ['PDD', 'GAL'], ['PDD', 'UIO'],
  ['PDD', 'CUE'], ['SWI', 'PAP'], ['SWI', 'ANT'], ['SWI', 'GAL'], ['SWI', 'UIO'], ['SWI', 'CUE'], ['BTH', 'PAP'], ['BTH', 'ANT'],
  ['BTH', 'GAL'], ['BTH', 'UIO'], ['BTH', 'CUE'], ['RCB', 'PAP'], ['RCB', 'ANT'], ['RCB', 'GAL'], ['RCB', 'UIO'], ['RCB', 'CUE'],
  ['CHI', 'PAP'], ['CHI', 'ANT'], ['CHI', 'AMA'], ['CHI', 'GAL'], ['CHI', 'UIO'], ['NAR', 'PAP'], ['NAR', 'ANT'], ['NAR', 'AMA'],
  ['NAR', 'GAL'], ['NAR', 'UIO'], ['CUE', 'PAP'], ['CUE', 'ANT'], ['CUE', 'AMA'], ['CUE', 'GAL'], ['CUE', 'UIO'], ['GAL', 'PAP'],
  ['GAL', 'ANT'], ['GAL', 'AMA'], ['PDD', 'COT'], ['PDD', 'QUI'], ['PDD', 'CHI'], ['PDD', 'NAR'], ['SWI', 'COT'], ['SWI', 'QUI'],
  ['SWI', 'CHI'], ['SWI', 'NAR'], ['BTH', 'COT'], ['BTH', 'QUI'], ['BTH', 'CHI'], ['BTH', 'NAR'], ['RCB', 'COT'], ['RCB', 'QUI'],
  ['RCB', 'CHI'], ['RCB', 'NAR'], ['UIO', 'OTA'], ['UIO', 'CUI'], ['UIO', 'PAP'], ['UIO', 'AMA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
