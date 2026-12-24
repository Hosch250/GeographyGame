// Iran destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Tehran (IKA) is the hub. Kashan, Isfahan, Yazd and Shiraz run south along the classic route by road; night trains,
// VIP buses and domestic flights join the cities, and Tabriz, the Caspian and the Gulf islands sit off the main line.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'IranDeck',
  title: 'Iran',
  tripDays: 8,
  templateFullDays: 3,
  highlights: ['NAQ', 'PSP', 'NAS', 'FIR', 'FIN', 'GOL'],
  summary: 'mean + 1 SD of reshuffles before a win is 1.2 (mean 0.62, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  tehran: [
    ['IKA', 'Imam Khomeini Airport', 0.5, 2],
    ['GOL', 'Golestan Palace', 0.5, 1],
    ['BAZ', 'Tehran Grand Bazaar', 0.5, 1],
    ['JEW', 'National Jewels Museum', 0.5, 1, 'pm'],
    ['NAM', 'National Museum of Iran', 0.5, 1],
    ['AZD', 'Azadi Tower', 0.5, 1],
    ['MIL', 'Milad Tower', 0.5, 1],
    ['TAB', 'Tabiat Bridge', 0.5, 1, 'pm'],
    ['DAR', 'Darband teahouses', 0.5, 1],
    ['SAD', 'Sa\'dabad Palace', 0.5, 1],
    ['TOC', 'Tochal cable car', 1, 1],
    ['DAM', 'Mount Damavand', 1, 1],
    ['MCA', 'Museum of Contemporary Art', 0.5, 1],
  ],
  kashan: [
    ['FIN', 'Fin Garden', 0.5, 1],
    ['TBT', 'Tabatabaei House', 0.5, 1],
    ['BOR', 'Borujerdi House', 0.5, 1],
    ['AGB', 'Agha Bozorg Mosque', 0.5, 1],
    ['ABY', 'Abyaneh village', 1, 1],
    ['MRN', 'Maranjab desert', 1, 1],
    ['SAB', 'Sultan Amir Ahmad bathhouse', 0.5, 1],
  ],
  isfahan: [
    ['IFN', 'Isfahan Airport', 0.5, 2],
    ['NAQ', 'Naqsh-e Jahan Square', 0.5, 1],
    ['SHL', 'Sheikh Lotfollah Mosque', 0.5, 1],
    ['IMM', 'Shah Mosque', 0.5, 1],
    ['ALI', 'Ali Qapu Palace', 0.5, 1],
    ['CHE', 'Chehel Sotoun', 0.5, 1],
    ['QBZ', 'Qeysarieh Bazaar', 0.5, 1],
    ['JAM', 'Jameh Mosque of Isfahan', 0.5, 1],
    ['VNK', 'Vank Cathedral', 0.5, 1],
    ['SIO', 'Si-o-se-pol by night', 0.5, 1, 'pm'],
    ['KHJ', 'Khaju Bridge', 0.5, 1, 'pm'],
    ['HAB', 'Hasht Behesht palace', 0.5, 1],
  ],
  yazd: [
    ['YZD', 'Yazd Airport', 0.5, 1],
    ['JMY', 'Jameh Mosque of Yazd', 0.5, 1],
    ['AMC', 'Amir Chakhmaq Complex', 0.5, 1],
    ['FIR', 'Fire Temple', 0.5, 1],
    ['TOW', 'Towers of Silence', 0.5, 1],
    ['DOL', 'Dowlat Abad Garden', 0.5, 1],
    ['ROF', 'Old town rooftops at sunset', 0.5, 1, 'pm'],
    ['ZUR', 'Zurkhaneh', 0.5, 1, 'pm'],
    ['CHK', 'Chak Chak', 1, 1],
    ['KHR', 'Kharanaq and Meybod', 1, 1],
    ['WMQ', 'Water Museum and qanats', 0.5, 1],
  ],
  shiraz: [
    ['SYZ', 'Shiraz Airport', 0.5, 1],
    ['NAS', 'Nasir al-Mulk Mosque', 0.5, 1, 'am'],
    ['ERA', 'Eram Garden', 0.5, 1],
    ['HAF', 'Tomb of Hafez', 0.5, 1, 'pm'],
    ['SAA', 'Tomb of Saadi', 0.5, 1],
    ['KAR', 'Karim Khan Citadel', 0.5, 1],
    ['VAK', 'Vakil Bazaar', 0.5, 1],
    ['SHC', 'Shah Cheragh', 0.5, 1, 'pm'],
    ['NAR', 'Naqsh-e Rostam', 0.5, 1],
    ['PSP', 'Persepolis', 1, 1],
    ['PAS', 'Pasargadae', 1, 1],
    ['QAV', 'Qavam House', 0.5, 1],
  ],
  tabriz: [
    ['TBZ', 'Tabriz Airport', 0.5, 1],
    ['TBB', 'Tabriz Bazaar', 0.5, 1],
    ['BLM', 'Blue Mosque of Tabriz', 0.5, 1],
    ['ELG', 'El Goli', 0.5, 1, 'pm'],
    ['KAN', 'Kandovan cliff village', 1, 1],
    ['STT', 'Saint Thaddeus Monastery', 1, 1],
    ['ARG', 'Arg of Tabriz', 0.5, 1],
  ],
  caspian: [
    ['RAS', 'Rasht market', 0.5, 1],
    ['MAS', 'Masuleh', 1, 1],
    ['CAS', 'Caspian coast at Ramsar', 1, 1],
    ['LAH', 'Lahijan tea hills', 0.5, 1],
  ],
  gulfIslands: [
    ['BND', 'Bandar Abbas Airport', 0.5, 1],
    ['BBF', 'Bandar Abbas fish market', 0.5, 1, 'am'],
    ['HRM', 'Hormuz Island', 1, 1],
    ['QSH', 'Qeshm and the Valley of the Stars', 1, 1],
    ['HEN', 'Hengam Island dolphins', 1, 1],
    ['KIS', 'Kish Island', 1, 1],
  ],
  transport: [
    ['$NTT', 'Night train Tehran–Tabriz', 1, 2],
    ['$VCA', 'VIP bus to the Caspian', 1, 1],
    ['$SKI', 'Savari Kashan–Natanz–Isfahan', 1, 2],
    ['$FSB', 'Flight Shiraz–Bandar Abbas', 0.5, 1],
    ['$TKY', 'Train Tehran–Kashan–Yazd–Bandar Abbas', 1, 2],
    ['$TIS', 'Train Tehran–Isfahan–Shiraz', 1, 2],
    ['$VIY', 'VIP bus Isfahan–Yazd', 1, 2],
    ['$FTK', 'Flight Tehran–Kish', 0.5, 1],
  ],
};

export const links = [
  // the road south: Tehran, Kashan, Isfahan, Yazd, Shiraz
  ['IKA', 'FIN'], ['IKA', 'MRN'], ['ABY', 'NAQ'], ['FIN', 'IFN'], ['JAM', 'KHR'], ['IFN', 'KHR'], ['PAS', 'YZD'],
  ['PAS', 'DOL'], ['IFN', 'PAS'],
  // off the main line
  ['IKA', 'RAS'], ['DAM', 'CAS'], ['TBZ', 'MAS'], ['SYZ', 'BND'],
  // transport
  // retune: transport lines and new links
  ['$NTT', 'tehran'], ['$NTT', 'tabriz'], 
  ['$VCA', 'tehran'], ['$VCA', 'caspian'], ['$SKI', 'kashan'],
  ['$SKI', 'isfahan'], ['$FSB', 'SYZ'], ['$FSB', 'BND'],
  // retune: transport lines and new links
  ['$TKY', 'tehran'], ['$TKY', 'kashan'], ['$TKY', 'YZD'], ['$TKY', 'JMY'], ['$TKY', 'AMC'], ['$TKY', 'FIR'], ['$TKY', 'TOW'],
  ['$TKY', 'DOL'], ['$TKY', 'ROF'], ['$TKY', 'ZUR'], ['$TKY', 'WMQ'], ['$TKY', 'BND'], ['$TKY', 'BBF'], ['$TIS', 'tehran'],
  ['$TIS', 'isfahan'], ['$TIS', 'SYZ'], ['$TIS', 'NAS'], ['$TIS', 'ERA'], ['$TIS', 'HAF'], ['$TIS', 'SAA'], ['$TIS', 'KAR'],
  ['$TIS', 'VAK'], ['$TIS', 'SHC'], ['$TIS', 'QAV'], ['$VIY', 'isfahan'], ['$VIY', 'KHR'], ['$VIY', 'YZD'], ['$VIY', 'JMY'],
  ['$VIY', 'AMC'], ['$VIY', 'FIR'], ['$VIY', 'TOW'], ['$VIY', 'DOL'], ['$VIY', 'ROF'], ['$VIY', 'ZUR'], ['$VIY', 'WMQ'],
  ['$FTK', 'IKA'], ['$FTK', 'KIS'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['ABY', 'MRN'], ['CHK', 'KHR'], ['PAS', 'NAS'], ['PAS', 'ERA'], ['PAS', 'HAF'], ['PAS', 'SAA'], ['PAS', 'KAR'], ['PAS', 'VAK'],
  ['PAS', 'SHC'], ['PAS', 'QAV'], ['PAS', 'SYZ'], ['STT', 'TBB'], ['STT', 'BLM'], ['STT', 'ELG'], ['STT', 'ARG'], ['STT', 'KAN'],
  ['STT', 'TBZ'], ['CAS', 'MAS'], ['KIS', 'HRM'], ['KIS', 'HEN'], ['KIS', 'BBF'], ['KIS', 'QSH'], ['KIS', 'BND'], ['DAM', 'IKA'],
  ['DAM', 'GOL'], ['DAM', 'BAZ'], ['DAM', 'JEW'], ['DAM', 'NAM'], ['DAM', 'AZD'], ['DAM', 'MIL'], ['DAM', 'TAB'], ['DAM', 'SAD'],
  ['DAM', 'MCA'], ['ABY', 'FIN'], ['ABY', 'TBT'], ['ABY', 'BOR'], ['ABY', 'AGB'], ['ABY', 'SAB'], ['MRN', 'FIN'], ['MRN', 'TBT'],
  ['MRN', 'BOR'], ['MRN', 'AGB'], ['MRN', 'SAB'], ['KHR', 'YZD'], ['KHR', 'JMY'], ['KHR', 'AMC'], ['KHR', 'FIR'], ['KHR', 'TOW'],
  ['KHR', 'DOL'], ['KHR', 'ROF'], ['KHR', 'ZUR'], ['KHR', 'WMQ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
