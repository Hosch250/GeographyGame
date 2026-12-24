// Botswana destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Gaborone (GBE) and Maun (MUB) are the hubs; bush planes fly into the Delta camps, and the Kazungula crossing joins Chobe to Victoria Falls.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BotswanaDeck',
  title: 'Botswana',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.81, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  gaborone: [
    ['GBE', 'Sir Seretse Khama Airport', 0.5, 2],
    ['THR', 'Three Dikgosi Monument', 0.5, 1],
    ['NMG', 'National Museum and Art Gallery', 0.5, 1],
    ['MOK', 'Mokolodi reserve', 1, 1],
    ['GAM', 'Gaborone Game Reserve', 0.5, 1],
    ['KGA', 'Kgale Hill', 0.5, 1],
    ['MAR', 'Main Mall market', 0.5, 1],
    ['SES', 'Seswaa dinner', 0.5, 1, 'pm'],
    ['KHA', 'Khama Rhino Sanctuary', 1, 2],
    ['GDS', 'Gaborone Dam sunset', 0.5, 1, 'pm'],
    ['MNY', 'Manyana rock paintings', 0.5, 1],
    ['PHU', 'Phuthadikobo Museum, Mochudi', 0.5, 1],
  ],
  okavangoDelta: [
    ['MUB', 'Maun', 1, 2],
    ['MOR', 'Mokoro trip', 1, 1],
    ['DEL', 'Delta island camp', 1, 2],
    ['SCE', 'Scenic flight over the Delta', 0.5, 1],
    ['MOE', 'Moremi', 1, 2],
    ['XAK', 'Xakanaxa', 1, 1],
    ['KHW', 'Khwai', 1, 2],
    ['CHI', 'Chief\'s Island', 1, 2],
    ['PAN', 'Okavango Panhandle', 1, 1],
    ['TSO', 'Tsodilo Hills', 1, 1],
    ['WIL', 'Wild dog tracking', 1, 1],
    ['WAL', 'Walking safari', 0.5, 1, 'am'],
    ['HOR', 'Horseback safari', 1, 1],
    ['NIG', 'Night drive', 0.5, 1, 'pm'],
    ['SIT', 'Sitatunga in the papyrus', 0.5, 2],
    ['GCW', 'Gcwihaba caves', 1, 1],
    ['TIG', 'Panhandle tiger fishing', 0.5, 1],
    ['OBR', 'Maun\'s Old Bridge', 0.5, 1],
  ],
  chobe: [
    ['BBK', 'Kasane', 1, 1],
    ['CHB', 'Chobe River cruise', 0.5, 1, 'pm'],
    ['CHO', 'Chobe riverfront', 1, 1],
    ['SAV', 'Savuti', 1, 1],
    ['LIN', 'Linyanti', 1, 1],
    ['SEL', 'Selinda', 1, 1],
    ['KWA', 'Kwando', 1, 1],
    ['PHO', 'Photo boat', 0.5, 1],
    ['PRT', 'Kasane baobab prison tree', 0.5, 1],
  ],
  kalahariAndThePans: [
    ['CKG', 'Central Kalahari', 1, 1],
    ['DEC', 'Deception Valley', 1, 1],
    ['SAN', 'San bushwalk', 0.5, 2],
    ['MAK', 'Makgadikgadi Pans', 1, 2],
    ['MEE', 'Meerkats of the pans', 0.5, 1, 'am'],
    ['KUB', 'Kubu Island', 1, 1],
    ['SLE', 'Sleeping out on the salt', 0.5, 1, 'pm'],
    ['QUA', 'Quad biking the pans', 0.5, 1],
    ['NXA', 'Nxai Pan', 1, 1],
    ['BAI', 'Baines\' Baobabs', 0.5, 1],
    ['ZEB', 'Zebra migration', 1, 1],
    ['PLA', 'Planet Baobab', 0.5, 1],
    ['KGL', 'Kgalagadi Transfrontier', 1, 1],
    ['GHZ', 'Ghanzi San dance', 0.5, 1],
    ['JAC', 'Jack\'s Camp', 0.5, 1],
    ['KHU', 'Khutse Game Reserve', 1, 1],
    ['GWE', 'Gweta village', 0.5, 1],
  ],
  east: [
    ['TUL', 'Tuli Block', 1, 1],
    ['MAS', 'Mashatu', 1, 1],
    ['SOL', 'Solomon\'s Wall', 0.5, 1],
    ['BIK', 'Cycling safari', 1, 1],
    ['NAT', 'Nata bird sanctuary', 1, 1],
    ['FRA', 'Francistown', 1, 1],
    ['SER', 'Serowe', 1, 1],
    ['GOO', 'Goo-Moremi gorge', 1, 1],
    ['LEP', 'Lepokole hills rock art', 0.5, 1],
    ['OPA', 'Old Palapye ruins', 0.5, 1],
  ],
  transport: [
    ['$SEL', 'Self-drive 4x4', 1, 1],
    ['$MOK', 'Mokoro transfer', 0.5, 1],
    ['$KAZ', 'Kazungula ferry and bridge', 0.5, 1],
    ['$BPL', 'Bush plane', 0.5, 1],
    ['$A1B', 'A1 bus Gaborone–Francistown', 1, 2],
    ['$BNM', 'Bus Nata–Maun', 1, 1],
    ['$BNK', 'Bus Nata–Kasane', 1, 1],
  ],
};

export const links = [
  // Gaborone and the east
  ['GBE', 'THR'], ['GBE', 'MAR'], ['THR', 'NMG'], ['GAM', 'THR'], ['KGA', 'GBE'], ['MOK', 'GBE'], ['SES', 'MAR'],
  ['KHA', 'SER'], ['SER', 'GBE'], ['FRA', 'SER'], ['FRA', 'NAT'], ['TUL', 'MAS'], ['MAS', 'SOL'], ['MAS', 'BIK'],
  ['GOO', 'SER'], ['TUL', 'FRA'],
  // the Okavango Delta
  ['MUB', 'MOR'], ['MUB', 'SCE'], ['MOR', 'DEL'], ['DEL', 'CHI'], ['MUB', 'MOE'], ['MOE', 'XAK'], ['MOE', 'KHW'],
  ['XAK', 'WIL'], ['CHI', 'WAL'], ['DEL', 'SIT'], ['PAN', 'TSO'], ['PAN', 'SIT'], ['MUB', 'PAN'], ['HOR', 'MUB'],
  ['NIG', 'KHW'],
  // Chobe
  ['BBK', 'CHB'], ['BBK', 'CHO'], ['CHO', 'SAV'], ['SAV', 'LIN'], ['LIN', 'SEL'], ['SEL', 'KWA'], ['CHB', 'PHO'],
  ['KHW', 'SAV'],
  // the Kalahari and the pans
  ['MUB', 'CKG'], ['CKG', 'DEC'], ['DEC', 'SAN'], ['MUB', 'MAK'], ['MAK', 'MEE'], ['MAK', 'KUB'], ['KUB', 'SLE'],
  ['MAK', 'QUA'], ['MAK', 'NXA'], ['NXA', 'BAI'], ['NXA', 'ZEB'], ['MAK', 'PLA'], ['NAT', 'MAK'], ['NAT', 'BBK'],
  ['KGL', 'GBE'], ['KHA', 'MAK'],
  // transport
  ['$SEL', 'MUB'], ['$SEL', 'MOE'], ['$SEL', 'KHW'], ['$SEL', 'SAV'],
  ['$SEL', 'BBK'], ['$SEL', 'MAK'], ['$SEL', 'CKG'], ['$MOK', 'DEL'], ['$MOK', 'CHI'], ['$MOK', 'MOR'],
  ['$MOK', 'SIT'], 
  ['$KAZ', 'BBK'], ['$KAZ', 'CHB'],
  // retune: transport lines and new links
  ['$BPL', 'MUB'],
  ['$BPL', 'CKG'], ['$BPL', 'JAC'],
  // retune: transport lines and new links
  ['$A1B', 'gaborone'], ['$A1B', 'FRA'], ['$A1B', 'SER'], ['$A1B', 'GOO'], ['$A1B', 'LEP'], ['$A1B', 'OPA'], ['$BNM', 'NAT'],
  ['$BNM', 'GWE'], ['$BNM', 'PLA'], ['$BNM', 'MUB'], ['$BNM', 'OBR'], ['$BNK', 'NAT'], ['$BNK', 'BBK'], ['$BNK', 'CHB'],
  ['$BNK', 'CHO'], ['$BNK', 'PRT'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['KGL', 'MAK'], ['KGL', 'MEE'], ['KGL', 'KUB'], ['KGL', 'SLE'], ['KGL', 'QUA'], ['KGL', 'NXA'], ['KGL', 'BAI'], ['KGL', 'ZEB'],
  ['KGL', 'PLA'], ['KGL', 'JAC'], ['KGL', 'GWE'], ['GHZ', 'MAK'], ['GHZ', 'MEE'], ['GHZ', 'KUB'], ['GHZ', 'SLE'], ['GHZ', 'QUA'],
  ['GHZ', 'NXA'], ['GHZ', 'BAI'], ['GHZ', 'ZEB'], ['GHZ', 'PLA'], ['GHZ', 'JAC'], ['GHZ', 'GWE'], ['PAN', 'MUB'], ['PAN', 'OBR'],
  ['PAN', 'MOR'], ['PAN', 'DEL'], ['PAN', 'SCE'], ['PAN', 'MOE'], ['PAN', 'XAK'], ['PAN', 'KHW'], ['PAN', 'CHI'], ['PAN', 'WIL'],
  ['PAN', 'WAL'], ['PAN', 'HOR'], ['PAN', 'NIG'], ['TSO', 'MUB'], ['TSO', 'OBR'], ['TSO', 'MOR'], ['TSO', 'DEL'], ['TSO', 'SCE'],
  ['TSO', 'MOE'], ['TSO', 'XAK'], ['TSO', 'KHW'], ['TSO', 'CHI'], ['TSO', 'WIL'], ['TSO', 'WAL'], ['TSO', 'HOR'], ['TSO', 'NIG'],
  ['GCW', 'MUB'], ['GCW', 'OBR'], ['GCW', 'MOR'], ['GCW', 'DEL'], ['GCW', 'SCE'], ['GCW', 'MOE'], ['GCW', 'XAK'], ['GCW', 'KHW'],
  ['GCW', 'CHI'], ['GCW', 'WIL'], ['GCW', 'WAL'], ['GCW', 'HOR'], ['GCW', 'NIG'], ['TIG', 'MUB'], ['TIG', 'OBR'], ['TIG', 'MOR'],
  ['TIG', 'DEL'], ['TIG', 'SCE'], ['TIG', 'MOE'], ['TIG', 'XAK'], ['TIG', 'KHW'], ['TIG', 'CHI'], ['TIG', 'WIL'], ['TIG', 'WAL'],
  ['TIG', 'HOR'], ['TIG', 'NIG'], ['CKG', 'MAK'], ['CKG', 'MEE'], ['CKG', 'KUB'], ['CKG', 'SLE'], ['CKG', 'QUA'], ['CKG', 'NXA'],
  ['CKG', 'BAI'], ['CKG', 'ZEB'], ['CKG', 'PLA'], ['CKG', 'JAC'], ['CKG', 'GWE'], ['DEC', 'MAK'], ['DEC', 'MEE'], ['DEC', 'KUB'],
  ['DEC', 'SLE'], ['DEC', 'QUA'], ['DEC', 'NXA'], ['DEC', 'BAI'], ['DEC', 'ZEB'], ['DEC', 'PLA'], ['DEC', 'JAC'], ['DEC', 'GWE'],
  ['SAN', 'MAK'], ['SAN', 'MEE'], ['SAN', 'KUB'], ['SAN', 'SLE'], ['SAN', 'QUA'], ['SAN', 'NXA'], ['SAN', 'BAI'], ['SAN', 'ZEB'],
  ['SAN', 'PLA'], ['SAN', 'JAC'], ['SAN', 'GWE'], ['KHU', 'MAK'], ['KHU', 'MEE'], ['KHU', 'KUB'], ['KHU', 'SLE'], ['KHU', 'QUA'],
  ['KHU', 'NXA'], ['KHU', 'BAI'], ['KHU', 'ZEB'], ['KHU', 'PLA'], ['KHU', 'JAC'], ['KHU', 'GWE'], ['TUL', 'NAT'], ['TUL', 'FRA'],
  ['MAS', 'NAT'], ['MAS', 'FRA'], ['SOL', 'NAT'], ['SOL', 'FRA'], ['BIK', 'NAT'], ['BIK', 'FRA'], ['SER', 'NAT'], ['GOO', 'NAT'],
  ['OPA', 'NAT'], ['BBK', 'SAV'], ['BBK', 'LIN'], ['BBK', 'SEL'], ['BBK', 'KWA'], ['CHB', 'SAV'], ['CHB', 'LIN'], ['CHB', 'SEL'],
  ['CHB', 'KWA'], ['CHO', 'SAV'], ['CHO', 'LIN'], ['CHO', 'SEL'], ['CHO', 'KWA'], ['PHO', 'SAV'], ['PHO', 'LIN'], ['PHO', 'SEL'],
  ['PHO', 'KWA'], ['PRT', 'SAV'], ['PRT', 'LIN'], ['PRT', 'SEL'], ['PRT', 'KWA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
