// Iran destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Tehran (IKA) is the hub. Kashan, Isfahan, Yazd and Shiraz run south along the classic route by road; night trains,
// VIP buses and domestic flights join the cities, and Tabriz, the Caspian and the Gulf islands sit off the main line.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'IranDeck',
  title: 'Iran',
  tripDays: 8,
  templateFullDays: 2,
  highlights: ['NAQ', 'PSP', 'NAS', 'FIR', 'FIN', 'GOL'],
  summary: 'mean + 1 SD of reshuffles before a win is 5.1 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  tehran: [
    ['IKA', 'Imam Khomeini Airport', 0.5, 2],
    ['GOL', 'Golestan Palace', 0.5, 1],
    ['BAZ', 'Tehran Grand Bazaar', 0.5, 1],
    ['JEW', 'National Jewels Museum', 0.5, 1, 'pm'],
    ['NAM', 'National Museum of Iran', 0.5, 2],
    ['AZD', 'Azadi Tower', 0.5, 1],
    ['MIL', 'Milad Tower', 0.5, 1],
    ['TAB', 'Tabiat Bridge', 0.5, 1, 'pm'],
    ['DAR', 'Darband teahouses', 0.5, 1],
    ['SAD', 'Sa\'dabad Palace', 0.5, 1],
    ['TOC', 'Tochal cable car', 1, 1],
    ['DAM', 'Mount Damavand', 1, 2],
  ],
  kashan: [
    ['FIN', 'Fin Garden', 0.5, 2],
    ['TBT', 'Tabatabaei House', 0.5, 2],
    ['BOR', 'Borujerdi House', 0.5, 2],
    ['AGB', 'Agha Bozorg Mosque', 0.5, 2],
    ['ABY', 'Abyaneh village', 1, 2],
    ['MRN', 'Maranjab desert', 1, 2],
  ],
  isfahan: [
    ['IFN', 'Isfahan Airport', 0.5, 2],
    ['NAQ', 'Naqsh-e Jahan Square', 0.5, 1],
    ['SHL', 'Sheikh Lotfollah Mosque', 0.5, 1],
    ['IMM', 'Shah Mosque', 0.5, 1],
    ['ALI', 'Ali Qapu Palace', 0.5, 1],
    ['CHE', 'Chehel Sotoun', 0.5, 2],
    ['QBZ', 'Qeysarieh Bazaar', 0.5, 2],
    ['JAM', 'Jameh Mosque of Isfahan', 0.5, 2],
    ['VNK', 'Vank Cathedral', 0.5, 1],
    ['SIO', 'Si-o-se-pol by night', 0.5, 1, 'pm'],
    ['KHJ', 'Khaju Bridge', 0.5, 1, 'pm'],
  ],
  yazd: [
    ['YZD', 'Yazd Airport', 0.5, 2],
    ['JMY', 'Jameh Mosque of Yazd', 0.5, 2],
    ['AMC', 'Amir Chakhmaq Complex', 0.5, 2],
    ['FIR', 'Fire Temple', 0.5, 2],
    ['TOW', 'Towers of Silence', 0.5, 1],
    ['DOL', 'Dowlat Abad Garden', 0.5, 2],
    ['ROF', 'Old town rooftops at sunset', 0.5, 1, 'pm'],
    ['ZUR', 'Zurkhaneh', 0.5, 1, 'pm'],
    ['CHK', 'Chak Chak', 1, 2],
    ['KHR', 'Kharanaq and Meybod', 1, 2],
  ],
  shiraz: [
    ['SYZ', 'Shiraz Airport', 0.5, 2],
    ['NAS', 'Nasir al-Mulk Mosque', 0.5, 1, 'am'],
    ['ERA', 'Eram Garden', 0.5, 2],
    ['HAF', 'Tomb of Hafez', 0.5, 1, 'pm'],
    ['SAA', 'Tomb of Saadi', 0.5, 2],
    ['KAR', 'Karim Khan Citadel', 0.5, 2],
    ['VAK', 'Vakil Bazaar', 0.5, 2],
    ['SHC', 'Shah Cheragh', 0.5, 1, 'pm'],
    ['NAR', 'Naqsh-e Rostam', 0.5, 1],
    ['PSP', 'Persepolis', 1, 2],
    ['PAS', 'Pasargadae', 1, 2],
  ],
  tabriz: [
    ['TBZ', 'Tabriz Airport', 0.5, 2],
    ['TBB', 'Tabriz Bazaar', 0.5, 1],
    ['BLM', 'Blue Mosque of Tabriz', 0.5, 1],
    ['ELG', 'El Goli', 0.5, 1, 'pm'],
    ['KAN', 'Kandovan cliff village', 1, 2],
    ['STT', 'Saint Thaddeus Monastery', 1, 1],
  ],
  caspian: [
    ['RAS', 'Rasht market', 0.5, 2],
    ['MAS', 'Masuleh', 1, 1],
    ['CAS', 'Caspian coast at Ramsar', 1, 1],
  ],
  gulfIslands: [
    ['BND', 'Bandar Abbas Airport', 0.5, 2],
    ['BBF', 'Bandar Abbas fish market', 0.5, 1, 'am'],
    ['HRM', 'Hormuz Island', 1, 1],
    ['QSH', 'Qeshm and the Valley of the Stars', 1, 1],
    ['HEN', 'Hengam Island dolphins', 1, 1],
  ],
  transport: [
    ['$TRN', 'Night train', 1, 2],
    ['$BUS', 'VIP bus', 1, 2],
    ['$SAV', 'Savari shared taxi', 1, 2],
    ['$DOM', 'Domestic flight', 0.5, 2],
  ],
};

export const links = [
  // the road south: Tehran, Kashan, Isfahan, Yazd, Shiraz
  ['IKA', 'FIN'], ['IKA', 'MRN'], ['ABY', 'NAQ'], ['FIN', 'IFN'], ['JAM', 'KHR'], ['IFN', 'KHR'], ['PAS', 'YZD'],
  ['PAS', 'DOL'], ['IFN', 'PAS'],
  // off the main line
  ['IKA', 'RAS'], ['DAM', 'CAS'], ['TBZ', 'MAS'], ['SYZ', 'BND'],
  // transport
  ['$TRN', 'IKA'], ['$TRN', 'FIN'], ['$TRN', 'IFN'], ['$TRN', 'YZD'], ['$TRN', 'SYZ'], ['$TRN', 'TBZ'], ['$TRN', 'BND'],
  ['$BUS', 'IKA'], ['$BUS', 'FIN'], ['$BUS', 'IFN'], ['$BUS', 'YZD'], ['$BUS', 'SYZ'], ['$BUS', 'TBZ'], ['$BUS', 'RAS'],
  ['$BUS', 'BND'],
  ['$SAV', 'FIN'], ['$SAV', 'ABY'], ['$SAV', 'IFN'], ['$SAV', 'KHR'], ['$SAV', 'CHK'], ['$SAV', 'MAS'], ['$SAV', 'KAN'],
  ['$DOM', 'IKA'], ['$DOM', 'IFN'], ['$DOM', 'YZD'], ['$DOM', 'SYZ'], ['$DOM', 'TBZ'], ['$DOM', 'RAS'], ['$DOM', 'BND'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['IFN', 'PAS'], ['DAM', 'IKA'], ['IFN', 'KHR'], ['IKA', 'JEW'], ['IKA', 'NAM'], ['IFN', 'NAQ'], ['PAS', 'SYZ'], ['IKA', 'MIL'],
  ['IFN', 'JAM'], ['IKA', 'TAB'], ['KHR', 'YZD'], ['IKA', 'SAD'], ['FIN', 'IFN'], ['SYZ', 'VAK'], ['PAS', 'YZD'], ['IKA', 'TOC'],
  ['BAZ', 'GOL'], ['AZD', 'DAR'], ['IFN', 'SHL'], ['NAS', 'SYZ'], ['BAZ', 'DAM'], ['IFN', 'IMM'], ['DOL', 'YZD'], ['ERA', 'SYZ'],
  ['GOL', 'IKA'], ['JEW', 'NAM'], ['AZD', 'MIL'], ['TAB', 'TOC'], ['DAR', 'SAD'], ['IFN', 'QBZ'], ['NAQ', 'VNK'], ['ALI', 'CHE'],
  ['JAM', 'SIO'], ['CHK', 'YZD'], ['HAF', 'SYZ'], ['SAA', 'SHC'], ['KAR', 'NAR'], ['PAS', 'PSP'], ['AZD', 'DAM'], ['IFN', 'KHJ'],
  ['JAM', 'KHR'], ['GOL', 'JEW'], ['BAZ', 'IKA'], ['NAM', 'TAB'], ['MIL', 'SAD'], ['DAR', 'TOC'], ['NAQ', 'SHL'], ['IMM', 'QBZ'],
  ['ALI', 'VNK'], ['CHE', 'SIO'], ['YZD', 'ZUR'], ['JMY', 'TOW'], ['AMC', 'FIR'], ['DOL', 'ROF'], ['CHK', 'KHR'], ['NAS', 'SAA'],
  ['ERA', 'HAF'], ['KAR', 'SYZ'], ['SHC', 'VAK'], ['NAR', 'PSP'], ['DAM', 'GOL'], ['FIN', 'IKA'], ['IMM', 'KHJ'], ['DOL', 'PAS'],
  ['$BUS', 'TBZ'], ['BAZ', 'JEW'], ['NAM', 'SAD'], ['AZD', 'TAB'], ['MIL', 'TOC'], ['DAM', 'DAR'], ['IFN', 'VNK'], ['NAQ', 'QBZ'],
  ['SHL', 'SIO'], ['ALI', 'JAM'], ['CHE', 'KHJ'], ['JMY', 'YZD'], ['AMC', 'TOW'], ['FIR', 'ROF'], ['CHK', 'ZUR'], ['NAS', 'VAK'],
  ['ERA', 'SAA'], ['HAF', 'KAR'], ['SHC', 'SYZ'], ['NAR', 'PAS'], ['ABY', 'FIN'], ['JMY', 'KHR'], ['NAS', 'PSP'], ['BND', 'SYZ'],
  ['$TRN', 'TBZ'], ['GOL', 'NAM'], ['BAZ', 'MIL'], ['JEW', 'TAB'], ['AZD', 'IKA'], ['SAD', 'TOC'], ['IFN', 'SIO'], ['SHL', 'VNK'],
  ['IMM', 'NAQ'], ['ALI', 'QBZ'], ['CHE', 'JAM'], ['AMC', 'YZD'], ['FIR', 'TOW'], ['DOL', 'ZUR'], ['CHK', 'ROF'], ['ERA', 'KAR'],
  ['HAF', 'SAA'], ['NAR', 'VAK'], ['PSP', 'SHC'], ['$BUS', 'FIN'], ['$SAV', 'KHR'], ['$DOM', 'TBZ'], ['BAZ', 'DAR'], ['DAM', 'JEW'],
  ['ALI', 'KHJ'], ['NAS', 'PAS'], ['$TRN', 'BND'], ['IKA', 'MRN'], ['GOL', 'MIL'], ['NAM', 'TOC'], ['AZD', 'SAD'], ['DAR', 'TAB'],
  ['ABY', 'NAQ'], ['IMM', 'SHL'], ['CHE', 'IFN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
