// Botswana destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Gaborone (GBE) and Maun (MUB) are the hubs; bush planes fly into the Delta camps, and the Kazungula crossing joins Chobe to Victoria Falls.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BotswanaDeck',
  title: 'Botswana',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.75, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  gaborone: [
    ['GBE', 'Sir Seretse Khama Airport', 0.5, 2],
    ['THR', 'Three Dikgosi Monument', 0.5, 2],
    ['NMG', 'National Museum and Art Gallery', 0.5, 3],
    ['MOK', 'Mokolodi reserve', 1, 2],
    ['GAM', 'Gaborone Game Reserve', 0.5, 2],
    ['KGA', 'Kgale Hill', 0.5, 3],
    ['MAR', 'Main Mall market', 0.5, 3],
    ['SES', 'Seswaa dinner', 0.5, 2, 'pm'],
    ['KHA', 'Khama Rhino Sanctuary', 1, 3],
  ],
  okavangoDelta: [
    ['MUB', 'Maun', 1, 3],
    ['MOR', 'Mokoro trip', 1, 3],
    ['DEL', 'Delta island camp', 1, 3],
    ['SCE', 'Scenic flight over the Delta', 0.5, 2],
    ['MOE', 'Moremi', 1, 3],
    ['XAK', 'Xakanaxa', 1, 2],
    ['KHW', 'Khwai', 1, 3],
    ['CHI', 'Chief\'s Island', 1, 3],
    ['PAN', 'Okavango Panhandle', 1, 2],
    ['TSO', 'Tsodilo Hills', 1, 2],
    ['WIL', 'Wild dog tracking', 1, 2],
    ['WAL', 'Walking safari', 0.5, 2, 'am'],
    ['HOR', 'Horseback safari', 1, 3],
    ['NIG', 'Night drive', 0.5, 2, 'pm'],
    ['SIT', 'Sitatunga in the papyrus', 0.5, 3],
  ],
  chobe: [
    ['BBK', 'Kasane', 1, 3],
    ['CHB', 'Chobe River cruise', 0.5, 2, 'pm'],
    ['CHO', 'Chobe riverfront', 1, 3],
    ['SAV', 'Savuti', 1, 3],
    ['LIN', 'Linyanti', 1, 2],
    ['SEL', 'Selinda', 1, 2],
    ['KWA', 'Kwando', 1, 2],
    ['PHO', 'Photo boat', 0.5, 2],
  ],
  kalahariAndThePans: [
    ['CKG', 'Central Kalahari', 1, 3],
    ['DEC', 'Deception Valley', 1, 3],
    ['SAN', 'San bushwalk', 0.5, 3],
    ['MAK', 'Makgadikgadi Pans', 1, 3],
    ['MEE', 'Meerkats of the pans', 0.5, 2, 'am'],
    ['KUB', 'Kubu Island', 1, 3],
    ['SLE', 'Sleeping out on the salt', 0.5, 2, 'pm'],
    ['QUA', 'Quad biking the pans', 0.5, 3],
    ['NXA', 'Nxai Pan', 1, 3],
    ['BAI', 'Baines\' Baobabs', 0.5, 3],
    ['ZEB', 'Zebra migration', 1, 3],
    ['PLA', 'Planet Baobab', 0.5, 3],
    ['KGL', 'Kgalagadi Transfrontier', 1, 3],
  ],
  east: [
    ['TUL', 'Tuli Block', 1, 3],
    ['MAS', 'Mashatu', 1, 3],
    ['SOL', 'Solomon\'s Wall', 0.5, 3],
    ['BIK', 'Cycling safari', 1, 3],
    ['NAT', 'Nata bird sanctuary', 1, 3],
    ['FRA', 'Francistown', 1, 3],
    ['SER', 'Serowe', 1, 3],
    ['GOO', 'Goo-Moremi gorge', 1, 3],
  ],
  transport: [
    ['$BSH', 'Bush plane', 0.5, 3],
    ['$SEL', 'Self-drive 4x4', 1, 3],
    ['$MOK', 'Mokoro transfer', 0.5, 2],
    ['$BUS', 'Intercity bus', 1, 3],
    ['$KAZ', 'Kazungula ferry and bridge', 0.5, 2],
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
  ['$BSH', 'MUB'], ['$BSH', 'DEL'], ['$BSH', 'CHI'], ['$BSH', 'XAK'], ['$BSH', 'SAV'], ['$BSH', 'LIN'],
  ['$BSH', 'SEL'], ['$BSH', 'BBK'], ['$SEL', 'MUB'], ['$SEL', 'MOE'], ['$SEL', 'KHW'], ['$SEL', 'SAV'],
  ['$SEL', 'BBK'], ['$SEL', 'MAK'], ['$SEL', 'CKG'], ['$MOK', 'DEL'], ['$MOK', 'CHI'], ['$MOK', 'MOR'],
  ['$MOK', 'SIT'], ['$BUS', 'GBE'], ['$BUS', 'FRA'], ['$BUS', 'NAT'], ['$BUS', 'MUB'], ['$BUS', 'BBK'],
  ['$BUS', 'SER'], ['$KAZ', 'BBK'], ['$KAZ', 'CHB'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['DEL', 'MUB'], ['KHW', 'MUB'], ['CHI', 'MUB'], ['MAK', 'MUB'], ['MUB', 'XAK'], ['MOR', 'SIT'], ['DEL', 'MOE'], ['CHI', 'KHW'],
  ['CKG', 'MAK'], ['MUB', 'SCE'], ['MOR', 'XAK'], ['DEL', 'KHW'], ['MOE', 'PAN'], ['CHI', 'TSO'], ['WAL', 'WIL'], ['HOR', 'NIG'],
  ['MUB', 'SIT'], ['KGL', 'MAK'], ['MOR', 'SCE'], ['DEL', 'XAK'], ['MOE', 'TSO'], ['KHW', 'PAN'], ['CHI', 'WIL'], ['HOR', 'WAL'],
  ['NIG', 'SIT'], ['CKG', 'DEC'], ['MAK', 'SAN'], ['MUB', 'PAN'], ['MOR', 'TSO'], ['DEL', 'SCE'], ['MOE', 'XAK'], ['KHW', 'WIL'],
  ['CHI', 'WAL'], ['HOR', 'SIT'], ['CKG', 'MEE'], ['MAK', 'SLE'], ['KUB', 'QUA'], ['NXA', 'ZEB'], ['BAI', 'PLA'], ['GBE', 'KGL'],
  ['MUB', 'NIG'], ['MOR', 'PAN'], ['DEL', 'TSO'], ['SCE', 'XAK'], ['MOE', 'WIL'], ['KHW', 'WAL'], ['CHI', 'HOR'], ['BBK', 'SAV'],
  ['CKG', 'SAN'], ['DEC', 'MAK'], ['MEE', 'SLE'], ['KUB', 'NXA'], ['QUA', 'ZEB'], ['BAI', 'KGL'], ['MOR', 'NIG'], ['DEL', 'SIT'],
  ['BBK', 'NAT'], ['CKG', 'PLA'], ['GBE', 'KHA'], ['MUB', 'TSO'], ['SCE', 'WIL'], ['MOE', 'WAL'], ['KHW', 'XAK'], ['CHI', 'PAN'],
  ['DEC', 'SAN'], ['MAK', 'MEE'], ['KUB', 'SLE'], ['NXA', 'QUA'], ['BAI', 'ZEB'], ['KGL', 'PLA'], ['GBE', 'SER'], ['DEL', 'HOR'],
  ['SCE', 'SIT'], ['MOE', 'NIG'], ['KHA', 'SER'], ['MUB', 'WIL'], ['MOR', 'WAL'], ['KHW', 'TSO'], ['CHI', 'XAK'], ['PAN', 'SIT'],
  ['BBK', 'CHB'], ['CKG', 'KUB'], ['DEC', 'MEE'], ['SAN', 'SLE'], ['MAK', 'QUA'], ['NXA', 'PLA'], ['KGL', 'ZEB'], ['DEL', 'NIG'],
  ['KHW', 'SAV'], ['HOR', 'MUB'], ['BBK', 'LIN'], ['MAK', 'NAT'], ['BAI', 'CKG'], ['GBE', 'THR'], ['NMG', 'SES'], ['GAM', 'MOK'],
  ['KGA', 'MAR'], ['MOR', 'WIL'], ['SCE', 'TSO'], ['MOE', 'SIT'], ['CHI', 'NIG'], ['PAN', 'XAK'], ['BBK', 'SEL'], ['DEC', 'KUB'],
  ['SAN', 'ZEB'], ['MEE', 'QUA'], ['NXA', 'SLE'], ['NAT', 'SER'], ['$BSH', 'SAV'], ['GAM', 'KHA'], ['MUB', 'WAL'], ['HOR', 'MOR'],
  ['CKG', 'KGL'], ['DEC', 'PLA'], ['BAI', 'SAN'], ['BIK', 'FRA'], ['GBE', 'NMG'], ['MOK', 'THR'], ['KGA', 'SES'], ['KHA', 'MAR'],
  ['DEL', 'PAN'], ['SCE', 'WAL'], ['KHW', 'MOE'], ['CHI', 'SIT'], ['TSO', 'XAK'], ['HOR', 'WIL'], ['BBK', 'CHO'], ['CHB', 'SAV'],
  ['LIN', 'SEL'], ['KWA', 'PHO'], ['MAK', 'NXA'], ['MEE', 'ZEB'], ['KUB', 'PLA'], ['QUA', 'SLE'], ['MAS', 'TUL'], ['NAT', 'SOL'],
  ['FRA', 'SER'], ['KHW', 'NIG'], ['DEC', 'KGL'], ['BAI', 'MAK'], ['BIK', 'GOO'], ['$BSH', 'MUB'], ['$SEL', 'MOE'], ['GBE', 'MOK'],
  ['NMG', 'THR'], ['GAM', 'KGA'], ['MAR', 'SES'], ['DEL', 'MOR'], ['CHI', 'SCE'], ['PAN', 'TSO'], ['WIL', 'XAK'], ['NIG', 'WAL'],
  ['BBK', 'KWA'], ['CHB', 'CHO'], ['SAV', 'SEL'], ['LIN', 'PHO'], ['CKG', 'SLE'], ['MEE', 'SAN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
