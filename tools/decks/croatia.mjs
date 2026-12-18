// Croatia destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Zagreb (ZAG), Split (SPU) and Dubrovnik (DBV) are the airports; catamarans and car ferries link the islands along the coast.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CroatiaDeck',
  title: 'Croatia',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 5.0 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  zagreb: [
    ['ZAG', 'Zagreb Airport', 0.5, 1],
    ['UPT', 'Zagreb Upper Town', 0.5, 1],
    ['STM', 'St Mark\'s Church', 0.5, 1],
    ['DOL', 'Dolac Market', 0.5, 1, 'am'],
    ['BRK', 'Museum of Broken Relationships', 0.5, 1],
    ['TKL', 'Tkalčićeva bars', 0.5, 1, 'pm'],
    ['ADV', 'Advent in Zagreb', 0.5, 1, 'pm'],
    ['MED', 'Medvednica', 0.5, 1],
  ],
  continental: [
    ['PLI', 'Plitvice Lakes', 1, 2],
    ['RAS', 'Rastoke', 0.5, 1],
    ['VAR', 'Varaždin', 1, 1],
    ['TRA', 'Trakošćan Castle', 1, 1],
    ['ZAO', 'Zagorje hills', 1, 1],
    ['SAM', 'Samobor', 0.5, 1],
    ['KOP', 'Kopački Rit', 1, 1],
    ['VUK', 'Vukovar', 1, 1],
  ],
  istria: [
    ['ROV', 'Rovinj', 1, 1],
    ['PUL', 'Pula arena', 1, 1],
    ['BRI', 'Brijuni National Park', 1, 1],
    ['MOT', 'Motovun and truffles', 1, 1],
    ['GRO', 'Grožnjan', 0.5, 1],
    ['POR', 'Poreč\'s Euphrasian Basilica', 1, 1],
    ['HUM', 'Hum, the smallest town', 0.5, 1],
    ['KAM', 'Kamenjak cape', 1, 1],
  ],
  kvarner: [
    ['RIJ', 'Rijeka', 1, 1],
    ['OPA', 'Opatija', 1, 1],
    ['KRK', 'Krk', 1, 1],
    ['CRS', 'Cres griffon vultures', 1, 1],
    ['LOS', 'Lošinj dolphins', 1, 1],
    ['RAB', 'Rab', 1, 1],
  ],
  northernDalmatia: [
    ['ZAD', 'Zadar\'s Sea Organ', 0.5, 1, 'pm'],
    ['SUN', 'Zadar sunset salute', 0.5, 1, 'pm'],
    ['PAG', 'Pag cheese and lace', 1, 1],
    ['KOR', 'Kornati Islands', 1, 1],
    ['SIB', 'Šibenik Cathedral', 1, 1],
    ['KRA', 'Krka waterfalls', 1, 1],
    ['PAK', 'Paklenica canyon', 1, 1],
    ['NIN', 'Nin', 0.5, 1],
  ],
  splitAndCentralDalmatia: [
    ['SPU', 'Split Airport', 0.5, 2],
    ['DIO', 'Diocletian\'s Palace', 0.5, 1],
    ['RIV', 'Split Riva', 0.5, 1, 'pm'],
    ['MAR', 'Marjan Hill', 0.5, 2],
    ['TRO', 'Trogir', 1, 2],
    ['KLI', 'Klis Fortress', 0.5, 2],
    ['OMI', 'Omiš and the Cetina rafting', 1, 2],
    ['MAK', 'Makarska Riviera', 1, 1],
    ['BIO', 'Biokovo Skywalk', 1, 2],
    ['HVA', 'Hvar town', 1, 2],
    ['PAL', 'Pakleni Islands', 1, 2],
    ['BOL', 'Bol\'s Zlatni Rat', 1, 2],
    ['VIS', 'Vis and the Blue Cave', 1, 1],
  ],
  southernDalmatia: [
    ['DBV', 'Dubrovnik Airport', 0.5, 1],
    ['DBW', 'Dubrovnik city walls', 0.5, 1, 'am'],
    ['STR', 'Stradun', 0.5, 1],
    ['LOK', 'Lokrum', 0.5, 2],
    ['CAB', 'Dubrovnik cable car', 0.5, 1, 'pm'],
    ['KCU', 'Korčula', 1, 1],
    ['MLJ', 'Mljet', 1, 1],
    ['STO', 'Ston walls and oysters', 1, 1],
    ['PEL', 'Pelješac wine', 1, 1],
    ['CAV', 'Cavtat', 0.5, 1],
  ],
  transport: [
    ['$CAT', 'Catamaran', 0.5, 1],
    ['$FER', 'Jadrolinija car ferry', 0.5, 2],
    ['$BUS', 'Coach', 0.5, 1],
    ['$CAR', 'Rental car', 0.5, 1],
    ['$YAC', 'Sailing yacht', 0.5, 1],
  ],
};

export const links = [
  // Zagreb and the continent
  ['ZAG', 'UPT'], ['UPT', 'STM'], ['UPT', 'BRK'], ['UPT', 'TKL'], ['STM', 'DOL'], ['ADV', 'DOL'], ['MED', 'ZAG'],
  ['SAM', 'ZAG'], ['VAR', 'TRA'], ['TRA', 'ZAO'], ['ZAO', 'ZAG'], ['PLI', 'RAS'], ['RAS', 'ZAG'], ['KOP', 'VUK'],
  ['VUK', 'ZAG'],
  // Istria and Kvarner
  ['ROV', 'PUL'], ['PUL', 'BRI'], ['PUL', 'KAM'], ['ROV', 'POR'], ['POR', 'MOT'], ['MOT', 'GRO'], ['MOT', 'HUM'],
  ['HUM', 'RIJ'], ['RIJ', 'OPA'], ['RIJ', 'KRK'], ['KRK', 'CRS'], ['CRS', 'LOS'], ['RAB', 'KRK'], ['RIJ', 'ZAG'],
  // northern and central Dalmatia
  ['ZAD', 'SUN'], ['ZAD', 'NIN'], ['ZAD', 'PAG'], ['ZAD', 'KOR'], ['KOR', 'SIB'], ['SIB', 'KRA'], ['ZAD', 'PAK'],
  ['PAK', 'PLI'], ['SIB', 'TRO'], ['TRO', 'SPU'], ['SPU', 'DIO'], ['DIO', 'RIV'], ['RIV', 'MAR'], ['KLI', 'SPU'],
  ['OMI', 'SPU'], ['OMI', 'MAK'], ['MAK', 'BIO'], ['HVA', 'PAL'], ['BOL', 'HVA'], ['VIS', 'HVA'],
  // southern Dalmatia
  ['DBV', 'CAV'], ['DBW', 'STR'], ['STR', 'CAB'], ['STR', 'LOK'], ['DBW', 'DBV'], ['STO', 'PEL'], ['PEL', 'KCU'],
  ['KCU', 'MLJ'], ['STO', 'DBV'], ['MAK', 'PEL'],
  // transport
  ['$CAT', 'SPU'], ['$CAT', 'HVA'], ['$CAT', 'BOL'], ['$CAT', 'VIS'], ['$CAT', 'KCU'], ['$CAT', 'MLJ'],
  ['$CAT', 'DBW'], ['$FER', 'SPU'], ['$FER', 'HVA'], ['$FER', 'BOL'], ['$FER', 'KCU'], ['$FER', 'KRK'],
  ['$FER', 'CRS'], ['$FER', 'RAB'], ['$FER', 'ZAD'], ['$FER', 'LOK'], ['$BUS', 'ZAG'], ['$BUS', 'SPU'],
  ['$BUS', 'DBV'], ['$BUS', 'ZAD'], ['$BUS', 'PLI'], ['$BUS', 'RIJ'], ['$BUS', 'PUL'], ['$CAR', 'ZAG'],
  ['$CAR', 'PLI'], ['$CAR', 'ROV'], ['$CAR', 'MOT'], ['$CAR', 'PEL'], ['$CAR', 'KRA'], ['$YAC', 'SPU'],
  ['$YAC', 'HVA'], ['$YAC', 'VIS'], ['$YAC', 'KOR'], ['$YAC', 'PAL'], ['$YAC', 'KCU'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['HVA', 'SPU'], ['SPU', 'VIS'], ['BOL', 'SPU'], ['HVA', 'TRO'], ['MAK', 'SPU'], ['HVA', 'PAL'], ['BOL', 'VIS'], ['SPU', 'TRO'],
  ['DIO', 'RIV'], ['MAR', 'OMI'], ['KLI', 'MAK'], ['BIO', 'HVA'], ['PAL', 'VIS'], ['BIO', 'BOL'], ['KCU', 'PEL'], ['ZAG', 'ZAO'],
  ['DIO', 'SPU'], ['RIV', 'TRO'], ['MAR', 'PAL'], ['KLI', 'OMI'], ['MAK', 'VIS'], ['BOL', 'HVA'], ['RAS', 'ZAG'], ['DBV', 'KCU'],
  ['SAM', 'ZAG'], ['DIO', 'MAR'], ['RIV', 'SPU'], ['TRO', 'VIS'], ['KLI', 'PAL'], ['MAK', 'OMI'], ['DBW', 'LOK'], ['KCU', 'MLJ'],
  ['VUK', 'ZAG'], ['DIO', 'HVA'], ['MAK', 'PEL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
