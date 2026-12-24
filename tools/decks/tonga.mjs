// Tonga destination deck (Grand Tour plan). Country deck under Oceania. Not balanced yet.
// Fua'amotu Airport (TBU) is on Tongatapu; Lulutai flies to Ha'apai, Vava'u and 'Eua, the inter-island ferry runs the chain, and boats from the waterfront reach the little islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TongaDeck',
  title: 'Tonga',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.61, 0.5% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  nukuAlofa: [
    ['TBU', 'Fua\'amotu Airport', 0.5, 2],
    ['ROY', 'Royal Palace', 0.5, 2],
    ['TOM', 'Royal Tombs', 0.5, 2],
    ['TAL', 'Talamahu Market', 0.5, 2],
    ['FIS', 'Tu\'imatamoana fish market', 0.5, 1, 'am'],
    ['CEN', 'Centenary Church choir', 0.5, 1, 'am'],
    ['BAS', 'Basilica of St. Anthony', 0.5, 2],
    ['WAT', 'Waterfront', 0.5, 2, 'pm'],
    ['ARC', 'Langafonua handicrafts', 0.5, 2],
    ['LUP', 'Lu pulu', 0.5, 2],
    ['OTA', 'Ota ika', 0.5, 2],
    ['UMU', 'Umu Sunday feast', 0.5, 2],
    ['FAK', 'Faikava evening', 0.5, 1, 'pm'],
    ['DAN', 'Lakalaka dance', 0.5, 1, 'pm'],
    ['HEI', 'Heilala Festival', 1, 2],
  ],
  tongatapu: [
    ['HAA', 'Ha\'amonga \'a Maui trilithon', 1, 2],
    ['BLO', 'Mapu\'a \'a Vaea blowholes', 0.5, 2],
    ['ANA', '\'Anahulu Cave', 0.5, 2],
    ['FLY', 'Flying foxes of Kolovai', 0.5, 1],
    ['KEO', 'Keleti Beach', 0.5, 1],
    ['HUF', 'Hufangalupe arch', 0.5, 2],
    ['LAN', 'Langi tombs, Lapaha', 1, 1],
    ['COO', 'Captain Cook landing site', 0.5, 2],
    ['ABE', 'Abel Tasman landing', 0.5, 2],
    ['PAN', 'Pangaimotu', 1, 1],
    ['FAF', 'Fafa Island', 1, 1],
    ['ATA', '\'Atata Island', 1, 1],
    ['TAP', 'Tapa making', 0.5, 2],
  ],
  haApai: [
    ['HAP', 'Ha\'apai', 1, 1],
    ['LIF', 'Lifuka', 1, 1],
    ['UOL', '\'Uoleva', 1, 1],
    ['FOA', 'Foa', 1, 1],
    ['TOF', 'Tofua volcano', 1, 1],
    ['KAO', 'Kao', 1, 1],
    ['HUN', 'Hunga Tonga–Hunga Ha\'apai', 1, 1],
    ['NOM', 'Nomuka', 1, 1],
    ['HAI', 'Ha\'apai kayaking', 1, 1],
  ],
  vavaU: [
    ['VAV', 'Vava\'u', 1, 2],
    ['NEI', 'Neiafu', 1, 2],
    ['HWS', 'Humpback whale swim', 1, 1],
    ['SWA', 'Swallows\' Cave', 0.5, 2],
    ['MAR', 'Mariner\'s Cave', 0.5, 2],
    ['SAI', 'Sailing the Vava\'u group', 1, 2],
    ['KAY', 'Sea kayaking', 1, 2],
    ['MTT', 'Mount Talau', 0.5, 2],
    ['ANG', 'Ano Beach', 0.5, 2],
    ['KAP', 'Kapa Island', 1, 2],
    ['FEA', 'Feast at Lisa Beach', 0.5, 1, 'pm'],
    ['REG', 'Vava\'u Regatta', 1, 2],
  ],
  outerIslands: [
    ['EUA', '\'Eua', 1, 1],
    ['ECA', '\'Eua cliffs and caves', 1, 1],
    ['NIU', 'Niuatoputapu', 1, 1],
    ['NFO', 'Niuafo\'ou "Tin Can Island"', 1, 1],
  ],
  transport: [
    ['$YAC', 'Charter yacht', 1, 1],
    ['$TAX', 'Taxi', 0.5, 1],
    ['$FHV', 'Ferry Nuku\'alofa–Ha\'apai–Vava\'u', 1, 2],
    ['$FEU', 'Ferry to \'Eua', 1, 2],
    ['$FTV', 'Flight Tongatapu–Vava\'u', 0.5, 1],
    ['$FNI', 'Flight to the Niuas', 0.5, 1],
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
  ['$YAC', 'NEI'],
  ['$YAC', 'SAI'], ['$YAC', 'HAP'], ['$YAC', 'TOF'], ['$YAC', 'HUN'], ['$TAX', 'TBU'], ['$TAX', 'WAT'],
  ['$TAX', 'HAA'], ['$TAX', 'BLO'],
  // retune: transport lines and new links
  ['$FHV', 'nukuAlofa'], ['$FHV', 'HAP'], ['$FHV', 'LIF'], ['$FHV', 'UOL'], ['$FHV', 'FOA'], ['$FHV', 'NEI'], ['$FHV', 'VAV'],
  ['$FEU', 'nukuAlofa'], ['$FEU', 'EUA'], ['$FEU', 'ECA'], ['$FTV', 'TBU'], ['$FTV', 'VAV'], ['$FNI', 'VAV'], ['$FNI', 'NIU'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['EUA', 'NIU'], ['EUA', 'NFO'], ['ECA', 'NIU'], ['ECA', 'NFO'], ['HAP', 'TOF'], ['HAP', 'KAO'], ['HAP', 'HUN'], ['HAP', 'NOM'],
  ['LIF', 'TOF'], ['LIF', 'KAO'], ['LIF', 'HUN'], ['LIF', 'NOM'], ['UOL', 'TOF'], ['UOL', 'KAO'], ['UOL', 'HUN'], ['UOL', 'NOM'],
  ['FOA', 'TOF'], ['FOA', 'KAO'], ['FOA', 'HUN'], ['FOA', 'NOM'], ['HAI', 'TOF'], ['HAI', 'KAO'], ['HAI', 'HUN'], ['HAI', 'NOM'],
  ['HUN', 'TOF'], ['HUN', 'KAO'], ['NOM', 'TOF'], ['NOM', 'KAO'], ['PAN', 'HAA'], ['PAN', 'BLO'], ['PAN', 'ANA'], ['PAN', 'FLY'],
  ['PAN', 'KEO'], ['PAN', 'HUF'], ['PAN', 'LAN'], ['PAN', 'COO'], ['PAN', 'ABE'], ['FAF', 'HAA'], ['FAF', 'BLO'], ['FAF', 'ANA'],
  ['FAF', 'FLY'], ['FAF', 'KEO'], ['FAF', 'HUF'], ['FAF', 'LAN'], ['FAF', 'COO'], ['FAF', 'ABE'], ['ATA', 'HAA'], ['ATA', 'BLO'],
  ['ATA', 'ANA'], ['ATA', 'FLY'], ['ATA', 'KEO'], ['ATA', 'HUF'], ['ATA', 'LAN'], ['ATA', 'COO'], ['ATA', 'ABE'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
