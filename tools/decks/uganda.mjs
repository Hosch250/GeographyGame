// Uganda destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Entebbe (EBB) is the hub; safari vans run the western circuit, Aerolink flies to Kidepo, Murchison and Bwindi, and lake ferries reach the Ssese Islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UgandaDeck',
  title: 'Uganda',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  kampalaAndEntebbe: [
    ['EBB', 'Entebbe Airport', 0.5, 2],
    ['BOT', 'Entebbe Botanical Gardens', 0.5, 2],
    ['UWE', 'Wildlife Education Centre', 0.5, 2],
    ['NGA', 'Ngamba Island chimps', 1, 2],
    ['MAB', 'Mabamba swamp shoebill', 0.5, 2, 'am'],
    ['KAS', 'Kasubi Tombs', 0.5, 2],
    ['MEN', 'Mengo Palace', 0.5, 2],
    ['NAM', 'Namugongo Martyrs Shrine', 0.5, 2],
    ['OWI', 'Owino Market', 0.5, 2],
    ['GAD', 'Gaddafi Mosque minaret', 0.5, 2],
    ['UGM', 'Uganda Museum', 0.5, 2],
    ['ROL', 'Rolex street snack', 0.5, 2],
    ['KAB', 'Kabalagala nights', 0.5, 2, 'pm'],
    ['NDE', 'Ndere Centre dance', 0.5, 2, 'pm'],
    ['SSE', 'Ssese Islands', 1, 2],
  ],
  east: [
    ['JIN', 'Jinja', 1, 2],
    ['NIL', 'Source of the Nile', 0.5, 2],
    ['RAF', 'White Nile rafting', 1, 2],
    ['KAY', 'Kayaking the Nile', 1, 2],
    ['BUJ', 'Bujagali', 0.5, 2],
    ['MAI', 'Mabira Forest', 1, 2],
    ['SIP', 'Sipi Falls', 1, 2],
    ['COF', 'Sipi coffee tour', 0.5, 2],
    ['ELG', 'Mount Elgon', 1, 2],
    ['PIA', 'Pian Upe', 1, 2],
  ],
  north: [
    ['MUR', 'Murchison Falls', 1, 2],
    ['TOP', 'Top of the Falls', 0.5, 2],
    ['LAU', 'Nile launch to the falls', 0.5, 2],
    ['DEL', 'Murchison Delta shoebill', 0.5, 2],
    ['ZIW', 'Ziwa Rhino Sanctuary', 1, 2],
    ['BUD', 'Budongo chimps', 1, 2],
    ['KID', 'Kidepo Valley', 1, 2],
    ['KAR', 'Karamojong manyatta', 1, 2],
    ['GUL', 'Gulu', 1, 2],
  ],
  west: [
    ['KIB', 'Kibale chimps', 1, 2],
    ['HAB', 'Chimp habituation day', 1, 2],
    ['BIG', 'Bigodi wetland', 0.5, 2],
    ['FOR', 'Fort Portal', 1, 2],
    ['CRA', 'Crater lakes', 1, 2],
    ['AMA', 'Amabere caves', 0.5, 2],
    ['SEM', 'Semuliki', 1, 2],
    ['SEH', 'Sempaya hot springs', 0.5, 2],
    ['RWE', 'Rwenzori', 1, 2],
    ['MAR', 'Margherita Peak', 1, 2],
    ['QEP', 'Queen Elizabeth', 1, 2],
    ['KAZ', 'Kazinga Channel cruise', 0.5, 2],
    ['ISH', 'Ishasha tree-climbing lions', 1, 2],
    ['KYA', 'Kyambura Gorge', 1, 2],
    ['KAT', 'Katwe salt lake', 0.5, 2],
  ],
  southwest: [
    ['BWI', 'Bwindi', 1, 2],
    ['GOR', 'Gorilla trek', 1, 2],
    ['GOI', 'Gorilla habituation', 1, 2],
    ['BAT', 'Batwa trail', 0.5, 2],
    ['BUN', 'Lake Bunyonyi', 1, 2],
    ['MGA', 'Mgahinga golden monkeys', 1, 2],
    ['MUH', 'Mount Muhabura', 1, 2],
    ['MBU', 'Lake Mburo', 1, 2],
    ['HOR', 'Horseback in Mburo', 0.5, 2],
    ['EQU', 'Equator line', 0.5, 2],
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

export const buildDeck = (counts) => makeDeck(areas, links, counts);
