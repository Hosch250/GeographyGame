// Uganda destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Entebbe (EBB) is the hub; safari vans run the western circuit, Aerolink flies to Kidepo, Murchison and Bwindi, and lake ferries reach the Ssese Islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UgandaDeck',
  title: 'Uganda',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.85, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  kampalaAndEntebbe: [
    ['EBB', 'Entebbe Airport', 0.5, 2],
    ['BOT', 'Entebbe Botanical Gardens', 0.5, 1],
    ['UWE', 'Wildlife Education Centre', 0.5, 1],
    ['NGA', 'Ngamba Island chimps', 1, 2],
    ['MAB', 'Mabamba swamp shoebill', 0.5, 1, 'am'],
    ['KAS', 'Kasubi Tombs', 0.5, 1],
    ['MEN', 'Mengo Palace', 0.5, 1],
    ['NAM', 'Namugongo Martyrs Shrine', 0.5, 2],
    ['OWI', 'Owino Market', 0.5, 2],
    ['GAD', 'Gaddafi Mosque minaret', 0.5, 1],
    ['UGM', 'Uganda Museum', 0.5, 1],
    ['ROL', 'Rolex street snack', 0.5, 1],
    ['KAB', 'Kabalagala nights', 0.5, 1, 'pm'],
    ['NDE', 'Ndere Centre dance', 0.5, 1, 'pm'],
    ['SSE', 'Ssese Islands', 1, 1],
    ['BAH', 'Bahá\'í Temple', 0.5, 2],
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
    ['SUN', 'Sunset cruise on the Nile at Jinja', 0.5, 1, 'pm'],
    ['NYE', 'Nyero rock paintings', 0.5, 1],
  ],
  north: [
    ['MUR', 'Murchison Falls', 1, 1],
    ['TOP', 'Top of the Falls', 0.5, 1],
    ['LAU', 'Nile launch to the falls', 0.5, 1],
    ['DEL', 'Murchison Delta shoebill', 0.5, 1],
    ['ZIW', 'Ziwa Rhino Sanctuary', 1, 1],
    ['BUD', 'Budongo chimps', 1, 1],
    ['KID', 'Kidepo Valley', 1, 1],
    ['KAR', 'Karamojong manyatta', 1, 1],
    ['GUL', 'Gulu', 1, 1],
    ['PAT', 'Fort Patiko', 0.5, 1],
  ],
  west: [
    ['KIB', 'Kibale chimps', 1, 1],
    ['HAB', 'Chimp habituation day', 1, 1],
    ['BIG', 'Bigodi wetland', 0.5, 1],
    ['FOR', 'Fort Portal', 1, 1],
    ['CRA', 'Crater lakes', 1, 1],
    ['AMA', 'Amabere caves', 0.5, 1],
    ['SEM', 'Semuliki', 1, 1],
    ['SEH', 'Sempaya hot springs', 0.5, 1],
    ['RWE', 'Rwenzori', 1, 2],
    ['MAR', 'Margherita Peak', 1, 2],
    ['QEP', 'Queen Elizabeth', 1, 1],
    ['KAZ', 'Kazinga Channel cruise', 0.5, 1],
    ['ISH', 'Ishasha tree-climbing lions', 1, 1],
    ['KYA', 'Kyambura Gorge', 1, 1],
    ['KAT', 'Katwe salt lake', 0.5, 1],
    ['TKP', 'Toro Kingdom palace', 0.5, 1],
    ['NKU', 'Lake Nkuruba', 0.5, 1],
  ],
  southwest: [
    ['BWI', 'Bwindi', 1, 1],
    ['GOR', 'Gorilla trek', 1, 1],
    ['GOI', 'Gorilla habituation', 1, 1],
    ['BAT', 'Batwa trail', 0.5, 1],
    ['BUN', 'Lake Bunyonyi', 1, 1],
    ['MGA', 'Mgahinga golden monkeys', 1, 1],
    ['MUH', 'Mount Muhabura', 1, 1],
    ['MBU', 'Lake Mburo', 1, 1],
    ['HOR', 'Horseback in Mburo', 0.5, 1],
    ['EQU', 'Equator line', 0.5, 1],
    ['MUT', 'Lake Mutanda canoe', 0.5, 1],
    ['IGO', 'Igongo cultural centre', 0.5, 1],
  ],
  transport: [
    ['$BOD', 'Boda-boda', 0.5, 1],
    ['$FER', 'Lake Victoria ferry', 1, 1],
    ['$MJI', 'Matatu to Jinja', 0.5, 2],
    ['$MFP', 'Matatu to Fort Portal', 0.5, 2],
    ['$MMB', 'Matatu to Mbarara', 0.5, 2],
    ['$FKI', 'Flight to Kidepo', 0.5, 1],
    ['$FWP', 'Flight to the western parks', 0.5, 1],
    ['$SVA', 'Safari van down the Albertine Rift', 1, 2],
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
  ['$BOD', 'KAB'], ['$BOD', 'OWI'], ['$BOD', 'JIN'], ['$BOD', 'FOR'], ['$BOD', 'EBB'], 
  
  ['$FER', 'EBB'], ['$FER', 'SSE'], ['$FER', 'NGA'],
  // retune: transport lines and new links
  ['$MJI', 'kampalaAndEntebbe'], ['$MJI', 'east'], ['$MFP', 'kampalaAndEntebbe'], ['$MFP', 'FOR'], ['$MFP', 'KIB'], ['$MFP', 'HAB'], ['$MFP', 'BIG'],
  ['$MFP', 'CRA'], ['$MFP', 'AMA'], ['$MFP', 'SEM'], ['$MFP', 'SEH'], ['$MFP', 'TKP'], ['$MFP', 'NKU'], ['$MMB', 'kampalaAndEntebbe'],
  ['$MMB', 'southwest'], ['$FKI', 'EBB'], ['$FKI', 'KID'], ['$FWP', 'EBB'], ['$FWP', 'QEP'], ['$FWP', 'BWI'], ['$SVA', 'west'],
  ['$SVA', 'southwest'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['QEP', 'FOR'], ['QEP', 'KIB'], ['QEP', 'HAB'], ['QEP', 'BIG'], ['QEP', 'CRA'], ['QEP', 'AMA'], ['QEP', 'SEM'], ['QEP', 'SEH'],
  ['QEP', 'TKP'], ['QEP', 'NKU'], ['KAZ', 'FOR'], ['KAZ', 'KIB'], ['KAZ', 'HAB'], ['KAZ', 'BIG'], ['KAZ', 'CRA'], ['KAZ', 'AMA'],
  ['KAZ', 'SEM'], ['KAZ', 'SEH'], ['KAZ', 'TKP'], ['KAZ', 'NKU'], ['ISH', 'FOR'], ['ISH', 'KIB'], ['ISH', 'HAB'], ['ISH', 'BIG'],
  ['ISH', 'CRA'], ['ISH', 'AMA'], ['ISH', 'SEM'], ['ISH', 'SEH'], ['ISH', 'TKP'], ['ISH', 'NKU'], ['KYA', 'FOR'], ['KYA', 'KIB'],
  ['KYA', 'HAB'], ['KYA', 'BIG'], ['KYA', 'CRA'], ['KYA', 'AMA'], ['KYA', 'SEM'], ['KYA', 'SEH'], ['KYA', 'TKP'], ['KYA', 'NKU'],
  ['KAT', 'FOR'], ['KAT', 'KIB'], ['KAT', 'HAB'], ['KAT', 'BIG'], ['KAT', 'CRA'], ['KAT', 'AMA'], ['KAT', 'SEM'], ['KAT', 'SEH'],
  ['KAT', 'TKP'], ['KAT', 'NKU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
