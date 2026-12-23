// Croatia destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Zagreb (ZAG), Split (SPU) and Dubrovnik (DBV) are the airports; catamarans and car ferries link the islands along the coast.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CroatiaDeck',
  title: 'Croatia',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.79, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  zagreb: [
    ['ZAG', 'Zagreb Airport', 0.5, 2],
    ['UPT', 'Zagreb Upper Town', 0.5, 2],
    ['STM', 'St Mark\'s Church', 0.5, 2],
    ['DOL', 'Dolac Market', 0.5, 2, 'am'],
    ['BRK', 'Museum of Broken Relationships', 0.5, 2],
    ['TKL', 'Tkalčićeva bars', 0.5, 2, 'pm'],
    ['ADV', 'Advent in Zagreb', 0.5, 2, 'pm'],
    ['MED', 'Medvednica', 0.5, 2],
  ],
  continental: [
    ['PLI', 'Plitvice Lakes', 1, 3],
    ['RAS', 'Rastoke', 0.5, 2],
    ['VAR', 'Varaždin', 1, 2],
    ['TRA', 'Trakošćan Castle', 1, 2],
    ['ZAO', 'Zagorje hills', 1, 2],
    ['SAM', 'Samobor', 0.5, 2],
    ['KOP', 'Kopački Rit', 1, 2],
    ['VUK', 'Vukovar', 1, 2],
  ],
  istria: [
    ['ROV', 'Rovinj', 1, 2],
    ['PUL', 'Pula arena', 1, 2],
    ['BRI', 'Brijuni National Park', 1, 2],
    ['MOT', 'Motovun and truffles', 1, 2],
    ['GRO', 'Grožnjan', 0.5, 2],
    ['POR', 'Poreč\'s Euphrasian Basilica', 1, 2],
    ['HUM', 'Hum, the smallest town', 0.5, 2],
    ['KAM', 'Kamenjak cape', 1, 2],
  ],
  kvarner: [
    ['RIJ', 'Rijeka', 1, 2],
    ['OPA', 'Opatija', 1, 2],
    ['KRK', 'Krk', 1, 2],
    ['CRS', 'Cres griffon vultures', 1, 2],
    ['LOS', 'Lošinj dolphins', 1, 2],
    ['RAB', 'Rab', 1, 2],
  ],
  northernDalmatia: [
    ['ZAD', 'Zadar\'s Sea Organ', 0.5, 2, 'pm'],
    ['SUN', 'Zadar sunset salute', 0.5, 2, 'pm'],
    ['PAG', 'Pag cheese and lace', 1, 2],
    ['KOR', 'Kornati Islands', 1, 2],
    ['SIB', 'Šibenik Cathedral', 1, 2],
    ['KRA', 'Krka waterfalls', 1, 2],
    ['PAK', 'Paklenica canyon', 1, 2],
    ['NIN', 'Nin', 0.5, 2],
  ],
  splitAndCentralDalmatia: [
    ['SPU', 'Split Airport', 0.5, 3],
    ['DIO', 'Diocletian\'s Palace', 0.5, 2],
    ['RIV', 'Split Riva', 0.5, 2, 'pm'],
    ['MAR', 'Marjan Hill', 0.5, 3],
    ['TRO', 'Trogir', 1, 3],
    ['KLI', 'Klis Fortress', 0.5, 3],
    ['OMI', 'Omiš and the Cetina rafting', 1, 3],
    ['MAK', 'Makarska Riviera', 1, 2],
    ['BIO', 'Biokovo Skywalk', 1, 3],
    ['HVA', 'Hvar town', 1, 3],
    ['PAL', 'Pakleni Islands', 1, 3],
    ['BOL', 'Bol\'s Zlatni Rat', 1, 3],
    ['VIS', 'Vis and the Blue Cave', 1, 3],
  ],
  southernDalmatia: [
    ['DBV', 'Dubrovnik Airport', 0.5, 2],
    ['DBW', 'Dubrovnik city walls', 0.5, 2, 'am'],
    ['STR', 'Stradun', 0.5, 2],
    ['LOK', 'Lokrum', 0.5, 3],
    ['CAB', 'Dubrovnik cable car', 0.5, 2, 'pm'],
    ['KCU', 'Korčula', 1, 2],
    ['MLJ', 'Mljet', 1, 2],
    ['STO', 'Ston walls and oysters', 1, 2],
    ['PEL', 'Pelješac wine', 1, 2],
    ['CAV', 'Cavtat', 0.5, 2],
  ],
  transport: [
    ['$CAT', 'Catamaran', 0.5, 2],
    ['$FER', 'Jadrolinija car ferry', 0.5, 3],
    ['$BUS', 'Coach', 0.5, 2],
    ['$CAR', 'Rental car', 0.5, 2],
    ['$YAC', 'Sailing yacht', 0.5, 2],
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
