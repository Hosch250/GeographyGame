// Uganda destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Entebbe (EBB) is the hub; safari vans run the western circuit, Aerolink flies to Kidepo, Murchison and Bwindi, and lake ferries reach the Ssese Islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UgandaDeck',
  title: 'Uganda',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.75, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  kampalaAndEntebbe: [
    ['EBB', 'Entebbe Airport', 0.5, 3],
    ['BOT', 'Entebbe Botanical Gardens', 0.5, 3],
    ['UWE', 'Wildlife Education Centre', 0.5, 2],
    ['NGA', 'Ngamba Island chimps', 1, 2],
    ['MAB', 'Mabamba swamp shoebill', 0.5, 2, 'am'],
    ['KAS', 'Kasubi Tombs', 0.5, 2],
    ['MEN', 'Mengo Palace', 0.5, 2],
    ['NAM', 'Namugongo Martyrs Shrine', 0.5, 2],
    ['OWI', 'Owino Market', 0.5, 2],
    ['GAD', 'Gaddafi Mosque minaret', 0.5, 3],
    ['UGM', 'Uganda Museum', 0.5, 2],
    ['ROL', 'Rolex street snack', 0.5, 2],
    ['KAB', 'Kabalagala nights', 0.5, 2, 'pm'],
    ['NDE', 'Ndere Centre dance', 0.5, 2, 'pm'],
    ['SSE', 'Ssese Islands', 1, 2],
  ],
  east: [
    ['JIN', 'Jinja', 1, 3],
    ['NIL', 'Source of the Nile', 0.5, 3],
    ['RAF', 'White Nile rafting', 1, 3],
    ['KAY', 'Kayaking the Nile', 1, 3],
    ['BUJ', 'Bujagali', 0.5, 3],
    ['MAI', 'Mabira Forest', 1, 3],
    ['SIP', 'Sipi Falls', 1, 2],
    ['COF', 'Sipi coffee tour', 0.5, 3],
    ['ELG', 'Mount Elgon', 1, 3],
    ['PIA', 'Pian Upe', 1, 3],
  ],
  north: [
    ['MUR', 'Murchison Falls', 1, 3],
    ['TOP', 'Top of the Falls', 0.5, 2],
    ['LAU', 'Nile launch to the falls', 0.5, 3],
    ['DEL', 'Murchison Delta shoebill', 0.5, 3],
    ['ZIW', 'Ziwa Rhino Sanctuary', 1, 2],
    ['BUD', 'Budongo chimps', 1, 3],
    ['KID', 'Kidepo Valley', 1, 3],
    ['KAR', 'Karamojong manyatta', 1, 3],
    ['GUL', 'Gulu', 1, 3],
  ],
  west: [
    ['KIB', 'Kibale chimps', 1, 3],
    ['HAB', 'Chimp habituation day', 1, 3],
    ['BIG', 'Bigodi wetland', 0.5, 3],
    ['FOR', 'Fort Portal', 1, 3],
    ['CRA', 'Crater lakes', 1, 3],
    ['AMA', 'Amabere caves', 0.5, 3],
    ['SEM', 'Semuliki', 1, 3],
    ['SEH', 'Sempaya hot springs', 0.5, 3],
    ['RWE', 'Rwenzori', 1, 3],
    ['MAR', 'Margherita Peak', 1, 3],
    ['QEP', 'Queen Elizabeth', 1, 3],
    ['KAZ', 'Kazinga Channel cruise', 0.5, 3],
    ['ISH', 'Ishasha tree-climbing lions', 1, 3],
    ['KYA', 'Kyambura Gorge', 1, 3],
    ['KAT', 'Katwe salt lake', 0.5, 3],
  ],
  southwest: [
    ['BWI', 'Bwindi', 1, 3],
    ['GOR', 'Gorilla trek', 1, 3],
    ['GOI', 'Gorilla habituation', 1, 3],
    ['BAT', 'Batwa trail', 0.5, 3],
    ['BUN', 'Lake Bunyonyi', 1, 3],
    ['MGA', 'Mgahinga golden monkeys', 1, 3],
    ['MUH', 'Mount Muhabura', 1, 3],
    ['MBU', 'Lake Mburo', 1, 3],
    ['HOR', 'Horseback in Mburo', 0.5, 3],
    ['EQU', 'Equator line', 0.5, 3],
  ],
  transport: [
    ['$BOD', 'Boda-boda', 0.5, 2],
    ['$MAT', 'Matatu', 0.5, 2],
    ['$AER', 'Aerolink flight', 0.5, 2],
    ['$SAF', 'Safari van', 1, 2],
    ['$FER', 'Lake Victoria ferry', 1, 2],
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
