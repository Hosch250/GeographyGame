// Uganda destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Entebbe (EBB) is the hub; safari vans run the western circuit, Aerolink flies to Kidepo, Murchison and Bwindi, and lake ferries reach the Ssese Islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UgandaDeck',
  title: 'Uganda',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 5.1 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  kampalaAndEntebbe: [
    ['EBB', 'Entebbe Airport', 0.5, 1],
    ['BOT', 'Entebbe Botanical Gardens', 0.5, 2],
    ['UWE', 'Wildlife Education Centre', 0.5, 1],
    ['NGA', 'Ngamba Island chimps', 1, 1],
    ['MAB', 'Mabamba swamp shoebill', 0.5, 1, 'am'],
    ['KAS', 'Kasubi Tombs', 0.5, 1],
    ['MEN', 'Mengo Palace', 0.5, 1],
    ['NAM', 'Namugongo Martyrs Shrine', 0.5, 1],
    ['OWI', 'Owino Market', 0.5, 1],
    ['GAD', 'Gaddafi Mosque minaret', 0.5, 2],
    ['UGM', 'Uganda Museum', 0.5, 1],
    ['ROL', 'Rolex street snack', 0.5, 1],
    ['KAB', 'Kabalagala nights', 0.5, 1, 'pm'],
    ['NDE', 'Ndere Centre dance', 0.5, 1, 'pm'],
    ['SSE', 'Ssese Islands', 1, 1],
  ],
  east: [
    ['JIN', 'Jinja', 1, 1],
    ['NIL', 'Source of the Nile', 0.5, 1],
    ['RAF', 'White Nile rafting', 1, 1],
    ['KAY', 'Kayaking the Nile', 1, 1],
    ['BUJ', 'Bujagali', 0.5, 1],
    ['MAI', 'Mabira Forest', 1, 1],
    ['SIP', 'Sipi Falls', 1, 1],
    ['COF', 'Sipi coffee tour', 0.5, 1],
    ['ELG', 'Mount Elgon', 1, 1],
    ['PIA', 'Pian Upe', 1, 1],
  ],
  north: [
    ['MUR', 'Murchison Falls', 1, 1],
    ['TOP', 'Top of the Falls', 0.5, 1],
    ['LAU', 'Nile launch to the falls', 0.5, 1],
    ['DEL', 'Murchison Delta shoebill', 0.5, 1],
    ['ZIW', 'Ziwa Rhino Sanctuary', 1, 1],
    ['BUD', 'Budongo chimps', 1, 2],
    ['KID', 'Kidepo Valley', 1, 1],
    ['KAR', 'Karamojong manyatta', 1, 1],
    ['GUL', 'Gulu', 1, 1],
  ],
  west: [
    ['KIB', 'Kibale chimps', 1, 1],
    ['HAB', 'Chimp habituation day', 1, 1],
    ['BIG', 'Bigodi wetland', 0.5, 2],
    ['FOR', 'Fort Portal', 1, 1],
    ['CRA', 'Crater lakes', 1, 1],
    ['AMA', 'Amabere caves', 0.5, 2],
    ['SEM', 'Semuliki', 1, 2],
    ['SEH', 'Sempaya hot springs', 0.5, 2],
    ['RWE', 'Rwenzori', 1, 2],
    ['MAR', 'Margherita Peak', 1, 2],
    ['QEP', 'Queen Elizabeth', 1, 2],
    ['KAZ', 'Kazinga Channel cruise', 0.5, 1],
    ['ISH', 'Ishasha tree-climbing lions', 1, 2],
    ['KYA', 'Kyambura Gorge', 1, 2],
    ['KAT', 'Katwe salt lake', 0.5, 2],
  ],
  southwest: [
    ['BWI', 'Bwindi', 1, 2],
    ['GOR', 'Gorilla trek', 1, 2],
    ['GOI', 'Gorilla habituation', 1, 2],
    ['BAT', 'Batwa trail', 0.5, 1],
    ['BUN', 'Lake Bunyonyi', 1, 2],
    ['MGA', 'Mgahinga golden monkeys', 1, 2],
    ['MUH', 'Mount Muhabura', 1, 2],
    ['MBU', 'Lake Mburo', 1, 2],
    ['HOR', 'Horseback in Mburo', 0.5, 2],
    ['EQU', 'Equator line', 0.5, 2],
  ],
  transport: [
    ['$BOD', 'Boda-boda', 0.5, 1],
    ['$MAT', 'Matatu', 0.5, 1],
    ['$AER', 'Aerolink flight', 0.5, 1],
    ['$SAF', 'Safari van', 1, 1],
    ['$FER', 'Lake Victoria ferry', 1, 1],
  ],
};

export const links = [
  // Kampala and Entebbe
  ['EBB', 'BOT'], ['BOT', 'UWE'], ['UWE', 'NGA'], ['EBB', 'MAB'], ['EBB', 'KAB'], ['KAB', 'OWI'], ['OWI', 'GAD'],
  ['GAD', 'MEN'], ['MEN', 'KAS'], ['KAS', 'UGM'], ['UGM', 'NDE'], ['NDE', 'NAM'], ['ROL', 'KAB'], ['MAB', 'SSE'],
  // the east
  ['NAM', 'MAI'], ['MAI', 'JIN'], ['JIN', 'NIL'], ['NIL', 'BUJ'], ['BUJ', 'RAF'], ['RAF', 'KAY'], ['JIN', 'SIP'],
  ['SIP', 'COF'], ['SIP', 'ELG'], ['ELG', 'PIA'],
  // the north
  ['NAM', 'ZIW'], ['ZIW', 'MUR'], ['MUR', 'TOP'], ['MUR', 'LAU'], ['LAU', 'DEL'], ['MUR', 'BUD'], ['MUR', 'GUL'],
  ['GUL', 'KID'], ['KID', 'KAR'], ['PIA', 'KAR'],
  // the west
  ['BUD', 'FOR'], ['FOR', 'KIB'], ['KIB', 'HAB'], ['KIB', 'BIG'], ['FOR', 'CRA'], ['CRA', 'AMA'], ['FOR', 'SEM'],
  ['SEM', 'SEH'], ['FOR', 'RWE'], ['RWE', 'MAR'], ['CRA', 'QEP'], ['QEP', 'KAZ'], ['QEP', 'KYA'], ['QEP', 'ISH'],
  ['QEP', 'KAT'],
  // the southwest
  ['ISH', 'BWI'], ['BWI', 'GOR'], ['GOR', 'GOI'], ['BWI', 'BAT'], ['BWI', 'BUN'], ['BUN', 'MGA'], ['MGA', 'MUH'],
  ['MBU', 'HOR'], ['MBU', 'EQU'], ['EQU', 'MAB'], ['MBU', 'BUN'],
  // transport
  ['$BOD', 'KAB'], ['$BOD', 'OWI'], ['$BOD', 'JIN'], ['$BOD', 'FOR'], ['$BOD', 'EBB'], ['$MAT', 'KAB'],
  ['$MAT', 'JIN'], ['$MAT', 'FOR'], ['$MAT', 'MBU'], ['$MAT', 'GUL'], ['$AER', 'EBB'], ['$AER', 'KID'],
  ['$AER', 'MUR'], ['$AER', 'BWI'], ['$AER', 'QEP'], ['$SAF', 'EBB'], ['$SAF', 'MUR'], ['$SAF', 'QEP'],
  ['$SAF', 'BWI'], ['$SAF', 'KIB'], ['$SAF', 'MBU'], ['$FER', 'EBB'], ['$FER', 'SSE'], ['$FER', 'NGA'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['EBB', 'NAM'], ['EBB', 'KAB'], ['FOR', 'QEP'], ['EBB', 'NGA'], ['FOR', 'KIB'], ['EBB', 'MAB'], ['NAM', 'OWI'], ['KAB', 'SSE'],
  ['FOR', 'ISH'], ['KIB', 'QEP'], ['EBB', 'UWE'], ['BOT', 'NGA'], ['MAB', 'MEN'], ['KAS', 'NAM'], ['OWI', 'UGM'], ['GAD', 'ROL'],
  ['KAB', 'NDE'], ['HAB', 'SEM'], ['BIG', 'FOR'], ['CRA', 'SEH'], ['AMA', 'RWE'], ['MAR', 'QEP'], ['KAZ', 'KYA'], ['ISH', 'KAT'],
  ['EBB', 'SSE'], ['BOT', 'UWE'], ['NGA', 'OWI'], ['MAB', 'NAM'], ['KAS', 'MEN'], ['GAD', 'UGM'], ['ROL', 'SSE'], ['KIB', 'SEM'],
  ['HAB', 'SEH'], ['BIG', 'CRA'], ['FOR', 'RWE'], ['AMA', 'MAR'], ['KAZ', 'QEP'], ['ISH', 'KYA'], ['EBB', 'NDE'], ['BOT', 'KAB'],
  ['HAB', 'KAT'], ['NGA', 'UWE'], ['MAB', 'OWI'], ['KAS', 'UGM'], ['MEN', 'NAM'], ['GAD', 'KAB'], ['NDE', 'ROL'], ['KIB', 'SEH'],
  ['BIG', 'SEM'], ['FOR', 'MAR'], ['CRA', 'RWE'], ['AMA', 'QEP'], ['ISH', 'KAZ'], ['KAT', 'KYA'], ['BOT', 'SSE'], ['BWI', 'MBU'],
  ['EBB', 'KAS'], ['NGA', 'UGM'], ['MAB', 'UWE'], ['MEN', 'OWI'], ['NAM', 'ROL'], ['GAD', 'NDE'], ['KIB', 'RWE'], ['HAB', 'MAR'],
  ['BIG', 'SEH'], ['FOR', 'SEM'], ['CRA', 'QEP'], ['AMA', 'KAZ'], ['BWI', 'ISH'], ['NGA', 'SSE'], ['KAB', 'UWE'], ['JIN', 'MAI'],
  ['KIB', 'KYA'], ['BIG', 'KAT'], ['EBB', 'MEN'], ['BOT', 'MAB'], ['KAS', 'OWI'], ['NAM', 'UGM'], ['GAD', 'SSE'], ['KAB', 'ROL'],
  ['JIN', 'PIA'], ['HAB', 'RWE'], ['FOR', 'SEH'], ['CRA', 'SEM'], ['AMA', 'ISH'], ['KAZ', 'MAR'], ['KYA', 'QEP'], ['BWI', 'EQU'],
  ['BOT', 'NDE'], ['MUR', 'ZIW'], ['FOR', 'KAT'], ['GOR', 'MBU'], ['EBB', 'OWI'], ['NGA', 'ROL'], ['MAB', 'UGM'], ['KAS', 'UWE'],
  ['MEN', 'NDE'], ['NAM', 'SSE'], ['JIN', 'NIL'], ['RAF', 'SIP'], ['KAY', 'MAI'], ['BUJ', 'COF'], ['ELG', 'PIA'], ['BUD', 'MUR'],
  ['KAR', 'KID'], ['KIB', 'MAR'], ['HAB', 'QEP'], ['BIG', 'RWE'], ['CRA', 'KAZ'], ['AMA', 'SEM'], ['ISH', 'SEH'], ['BWI', 'GOI'],
  ['BAT', 'BUN'], ['MGA', 'MUH'], ['HOR', 'MBU'], ['EBB', 'GAD'], ['KAB', 'NGA'], ['DEL', 'GUL'], ['HAB', 'KYA'], ['CRA', 'KAT'],
  ['BAT', 'EQU'], ['BOT', 'KAS'], ['MAB', 'ROL'], ['MEN', 'UWE'], ['NAM', 'NDE'], ['OWI', 'SSE'], ['KAB', 'UGM'], ['JIN', 'RAF'],
  ['NIL', 'SIP'], ['KAY', 'PIA'], ['BUJ', 'MAI'], ['COF', 'ELG'], ['MUR', 'TOP'], ['LAU', 'ZIW'], ['BUD', 'KID'], ['GUL', 'KAR'],
  ['BIG', 'KIB'], ['FOR', 'KAZ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
