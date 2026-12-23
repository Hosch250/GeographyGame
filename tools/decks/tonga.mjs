// Tonga destination deck (Grand Tour plan). Country deck under Oceania. Not balanced yet.
// Fua'amotu Airport (TBU) is on Tongatapu; Lulutai flies to Ha'apai, Vava'u and 'Eua, the inter-island ferry runs the chain, and boats from the waterfront reach the little islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TongaDeck',
  title: 'Tonga',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.68, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  nukuAlofa: [
    ['TBU', 'Fua\'amotu Airport', 0.5, 2],
    ['ROY', 'Royal Palace', 0.5, 2],
    ['TOM', 'Royal Tombs', 0.5, 1],
    ['TAL', 'Talamahu Market', 0.5, 2],
    ['FIS', 'Tu\'imatamoana fish market', 0.5, 1, 'am'],
    ['CEN', 'Centenary Church choir', 0.5, 1, 'am'],
    ['BAS', 'Basilica of St. Anthony', 0.5, 2],
    ['WAT', 'Waterfront', 0.5, 1, 'pm'],
    ['ARC', 'Langafonua handicrafts', 0.5, 2],
    ['LUP', 'Lu pulu', 0.5, 2],
    ['OTA', 'Ota ika', 0.5, 2],
    ['UMU', 'Umu Sunday feast', 0.5, 1],
    ['FAK', 'Faikava evening', 0.5, 1, 'pm'],
    ['DAN', 'Lakalaka dance', 0.5, 1, 'pm'],
    ['HEI', 'Heilala Festival', 1, 2],
  ],
  tongatapu: [
    ['HAA', 'Ha\'amonga \'a Maui trilithon', 1, 2],
    ['BLO', 'Mapu\'a \'a Vaea blowholes', 0.5, 2],
    ['ANA', '\'Anahulu Cave', 0.5, 2],
    ['FLY', 'Flying foxes of Kolovai', 0.5, 2],
    ['KEO', 'Keleti Beach', 0.5, 2],
    ['HUF', 'Hufangalupe arch', 0.5, 2],
    ['LAN', 'Langi tombs, Lapaha', 1, 2],
    ['COO', 'Captain Cook landing site', 0.5, 2],
    ['ABE', 'Abel Tasman landing', 0.5, 2],
    ['PAN', 'Pangaimotu', 1, 2],
    ['FAF', 'Fafa Island', 1, 2],
    ['ATA', '\'Atata Island', 1, 2],
    ['TAP', 'Tapa making', 0.5, 2],
  ],
  haApai: [
    ['HAP', 'Ha\'apai', 1, 1],
    ['LIF', 'Lifuka', 1, 2],
    ['UOL', '\'Uoleva', 1, 2],
    ['FOA', 'Foa', 1, 2],
    ['TOF', 'Tofua volcano', 1, 2],
    ['KAO', 'Kao', 1, 1],
    ['HUN', 'Hunga Tonga–Hunga Ha\'apai', 1, 2],
    ['NOM', 'Nomuka', 1, 2],
    ['HAI', 'Ha\'apai kayaking', 1, 2],
  ],
  vavaU: [
    ['VAV', 'Vava\'u', 1, 2],
    ['NEI', 'Neiafu', 1, 2],
    ['HWS', 'Humpback whale swim', 1, 2],
    ['SWA', 'Swallows\' Cave', 0.5, 2],
    ['MAR', 'Mariner\'s Cave', 0.5, 2],
    ['SAI', 'Sailing the Vava\'u group', 1, 2],
    ['KAY', 'Sea kayaking', 1, 2],
    ['MTT', 'Mount Talau', 0.5, 2],
    ['ANG', 'Ano Beach', 0.5, 2],
    ['KAP', 'Kapa Island', 1, 2],
    ['FEA', 'Feast at Lisa Beach', 0.5, 1, 'pm'],
    ['REG', 'Vava\'u Regatta', 1, 1],
  ],
  outerIslands: [
    ['EUA', '\'Eua', 1, 1],
    ['ECA', '\'Eua cliffs and caves', 1, 1],
    ['NIU', 'Niuatoputapu', 1, 1],
    ['NFO', 'Niuafo\'ou "Tin Can Island"', 1, 1],
  ],
  transport: [
    ['$FER', 'Inter-island ferry', 1, 1],
    ['$DOM', 'Lulutai flight', 0.5, 1],
    ['$YAC', 'Charter yacht', 1, 1],
    ['$TAX', 'Taxi', 0.5, 1],
  ],
};

export const links = [
  // Nuku'alofa
  ['WAT', 'ROY'], ['ROY', 'TOM'], ['TOM', 'CEN'], ['CEN', 'BAS'], ['BAS', 'TAL'], ['TAL', 'FIS'], ['FIS', 'WAT'],
  ['TAL', 'ARC'], ['LUP', 'TAL'], ['OTA', 'FIS'], ['UMU', 'CEN'], ['FAK', 'WAT'], ['DAN', 'ROY'], ['HEI', 'ROY'],
  // Tongatapu
  ['TBU', 'HAA'], ['HAA', 'LAN'], ['LAN', 'ANA'], ['ANA', 'COO'], ['COO', 'ABE'], ['TBU', 'HUF'], ['HUF', 'KEO'],
  ['KEO', 'BLO'], ['BLO', 'FLY'], ['FLY', 'TAP'], ['TAP', 'WAT'], ['WAT', 'PAN'], ['PAN', 'FAF'], ['FAF', 'ATA'],
  ['TBU', 'WAT'],
  // Ha'apai
  ['WAT', 'LIF'], ['LIF', 'NEI'], ['WAT', 'EUA'], ['HAP', 'LIF'], ['LIF', 'UOL'], ['UOL', 'FOA'], ['LIF', 'HAI'],
  ['TOF', 'KAO'], ['NOM', 'HUN'], ['HAP', 'TOF'],
  // Vava'u
  ['VAV', 'NEI'], ['NEI', 'MTT'], ['NEI', 'SAI'], ['SAI', 'SWA'], ['SWA', 'MAR'], ['SAI', 'KAP'], ['KAP', 'KAY'],
  ['NEI', 'ANG'], ['ANG', 'FEA'], ['NEI', 'REG'], ['NEI', 'HWS'],
  // the outer islands
  ['EUA', 'ECA'], ['NIU', 'NFO'],
  // transport
  ['$FER', 'WAT'], ['$FER', 'HAP'], ['$FER', 'LIF'], ['$FER', 'NEI'], ['$FER', 'EUA'], ['$DOM', 'TBU'],
  ['$DOM', 'LIF'], ['$DOM', 'VAV'], ['$DOM', 'EUA'], ['$DOM', 'NIU'], ['$DOM', 'NFO'], ['$YAC', 'NEI'],
  ['$YAC', 'SAI'], ['$YAC', 'HAP'], ['$YAC', 'TOF'], ['$YAC', 'HUN'], ['$TAX', 'TBU'], ['$TAX', 'WAT'],
  ['$TAX', 'HAA'], ['$TAX', 'BLO'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['TBU', 'WAT'], ['ROY', 'WAT'], ['TOM', 'WAT'], ['TBU', 'UMU'], ['TAL', 'WAT'], ['FIS', 'TBU'], ['CEN', 'WAT'], ['BAS', 'TBU'],
  ['ARC', 'WAT'], ['LUP', 'TBU'], ['OTA', 'WAT'], ['FAK', 'HEI'], ['CEN', 'DAN'], ['HAA', 'HUF'], ['TBU', 'TOM'], ['ROY', 'TAL'],
  ['FIS', 'WAT'], ['BAS', 'LUP'], ['ARC', 'OTA'], ['FAK', 'UMU'], ['DAN', 'HEI'], ['HAA', 'PAN'], ['BLO', 'TAP'], ['LIF', 'NEI'],
  ['NEI', 'VAV'], ['ROY', 'TBU'], ['TOM', 'UMU'], ['FIS', 'TAL'], ['CEN', 'LUP'], ['BAS', 'WAT'], ['ARC', 'FAK'], ['DAN', 'OTA'],
  ['HAA', 'KEO'], ['BLO', 'FLY'], ['ANA', 'HUF'], ['LAN', 'PAN'], ['COO', 'FAF'], ['ABE', 'ATA'], ['NEI', 'SAI'], ['FIS', 'HEI'],
  ['HAA', 'TAP'], ['ROY', 'TOM'], ['TAL', 'TBU'], ['CEN', 'OTA'], ['BAS', 'UMU'], ['ARC', 'LUP'], ['FAK', 'WAT'], ['BLO', 'KEO'],
  ['ANA', 'FLY'], ['HUF', 'LAN'], ['COO', 'PAN'], ['ABE', 'FAF'], ['ATA', 'TAP'], ['NEI', 'SWA'], ['HWS', 'VAV'], ['MAR', 'SAI'],
  ['KAY', 'MTT'], ['ANG', 'KAP'], ['FEA', 'REG'], ['CEN', 'HEI'], ['BAS', 'DAN'], ['HAP', 'LIF'], ['ROY', 'UMU'], ['TAL', 'TOM'],
  ['FIS', 'LUP'], ['ARC', 'TBU'], ['FAK', 'OTA'], ['DAN', 'WAT'], ['HAA', 'LAN'], ['BLO', 'HUF'], ['ANA', 'KEO'], ['FLY', 'PAN'],
  ['COO', 'TAP'], ['ATA', 'FAF'], ['NEI', 'REG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
