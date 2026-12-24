// Norway destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Oslo (OSL) and Bergen (BGO) are the hubs; the Bergen Railway joins them, the Hurtigruten sails the coast north, and flights reach the Arctic.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NorwayDeck',
  title: 'Norway',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.68, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oslo: [
    ['OSL', 'Oslo Airport', 0.5, 2],
    ['OPE', 'Oslo Opera House roof', 0.5, 1],
    ['MUN', 'MUNCH museum', 0.5, 1],
    ['VIG', 'Vigeland Park', 0.5, 1],
    ['VIK', 'Viking Ship Museum', 0.5, 1],
    ['FRA', 'Fram Museum', 0.5, 1],
    ['KON', 'Kon-Tiki Museum', 0.5, 1],
    ['AKE', 'Akershus Fortress', 0.5, 1],
    ['HOL', 'Holmenkollen ski jump', 0.5, 1],
    ['SAU', 'Floating sauna in the fjord', 0.5, 1],
    ['AKB', 'Aker Brygge', 0.5, 1, 'pm'],
    ['NFM', 'Norwegian Folk Museum', 0.5, 1],
    ['EKE', 'Ekeberg sculpture park', 0.5, 1],
  ],
  southernNorway: [
    ['KRS', 'Kristiansand', 1, 1],
    ['LIN', 'Lindesnes Lighthouse', 1, 1],
    ['TEL', 'Telemark Canal', 1, 1],
    ['HED', 'Heddal Stave Church', 1, 1],
    ['RJU', 'Rjukan', 1, 1],
    ['LYN', 'Lyngør island village', 0.5, 1],
  ],
  bergen: [
    ['BGO', 'Bergen Airport', 0.5, 1],
    ['BRY', 'Bryggen', 0.5, 1],
    ['FLO', 'Fløyen funicular', 0.5, 1],
    ['FIS', 'Bergen fish market', 0.5, 1, 'am'],
    ['ULR', 'Ulriken', 0.5, 1],
    ['TRO', 'Troldhaugen, Grieg\'s home', 0.5, 1],
    ['KOD', 'KODE art museums', 0.5, 1],
  ],
  fjords: [
    ['NAE', 'Nærøyfjord cruise', 1, 2],
    ['FLM', 'Flåm', 1, 2],
    ['STE', 'Stegastein viewpoint', 0.5, 2],
    ['GEI', 'Geirangerfjord', 1, 2],
    ['SEV', 'Seven Sisters waterfall', 0.5, 2],
    ['DAL', 'Dalsnibba', 0.5, 2],
    ['TRS', 'Trollstigen', 1, 2],
    ['ATL', 'Atlantic Ocean Road', 1, 2],
    ['ALE', 'Ålesund Art Nouveau', 1, 2],
    ['BRI', 'Briksdal Glacier', 1, 2],
    ['UND', 'Urnes Stave Church', 1, 2],
    ['HAR', 'Hardangerfjord orchards', 1, 2],
    ['VOS', 'Vøringsfossen', 1, 2],
    ['TRT', 'Trolltunga', 1, 2],
    ['PRE', 'Preikestolen', 1, 2],
    ['KJE', 'Kjeragbolten', 1, 2],
    ['LYS', 'Lysefjord cruise', 1, 2],
    ['STV', 'Stavanger', 1, 2],
    ['LOE', 'Loen Skylift', 0.5, 2],
    ['HJO', 'Hjørundfjord', 1, 2],
  ],
  mountains: [
    ['JOT', 'Jotunheimen and Besseggen', 1, 1],
    ['ROD', 'Rondane', 1, 1],
    ['DOV', 'Dovrefjell musk oxen', 1, 1],
    ['LIL', 'Lillehammer', 1, 1],
    ['ROR', 'Røros', 1, 1],
  ],
  trondheim: [
    ['TRD', 'Trondheim\'s Nidaros Cathedral', 1, 1],
    ['MUK', 'Munkholmen', 0.5, 1],
  ],
  arcticNorway: [
    ['LOF', 'Lofoten\'s Reine', 1, 1],
    ['HAM', 'Hamnøy fishing cabins', 1, 1],
    ['HEN', 'Henningsvær football pitch', 0.5, 1],
    ['KVA', 'Kvalvika Beach', 1, 1],
    ['TOS', 'Tromsø', 1, 2],
    ['AUR', 'Northern lights chase', 0.5, 1, 'pm'],
    ['DOG', 'Dog sledding', 0.5, 2],
    ['WHA', 'Whale watching in Skjervøy', 1, 2],
    ['SEN', 'Senja', 1, 2],
    ['NOR', 'North Cape', 1, 1],
    ['SVA', 'Svalbard polar bears', 1, 1],
    ['ICE', 'Kirkenes Snow Hotel', 1, 1],
    ['KRA', 'King crab safari', 0.5, 1],
    ['SAM', 'Sámi reindeer camp', 0.5, 2],
    ['MID', 'Midnight sun', 0.5, 1, 'pm'],
    ['NUS', 'Nusfjord fishing village', 0.5, 1],
    ['ALT', 'Alta rock carvings', 0.5, 1],
  ],
  transport: [
    ['$FLB', 'Flåm Railway', 0.5, 1],
    ['$HUR', 'Hurtigruten', 0.5, 1],
    ['$BER', 'Bergen Railway', 0.5, 1],
    ['$FER', 'Fjord ferry', 0.5, 1],
    ['$FOT', 'Flight Oslo–Trondheim–Tromsø', 0.5, 1],
    ['$FOS', 'Flight Oslo–Stavanger', 0.5, 1],
    ['$WID', 'Widerøe hop', 0.5, 1],
    ['$FSV', 'Flight to Svalbard', 0.5, 1],
  ],
};

export const links = [
  // Oslo
  ['OSL', 'OPE'], ['OPE', 'MUN'], ['OPE', 'AKE'], ['AKE', 'AKB'], ['AKB', 'SAU'], ['VIK', 'FRA'], ['FRA', 'KON'],
  ['VIK', 'NFM'], ['AKB', 'VIK'], ['VIG', 'HOL'], ['VIG', 'AKE'],
  // southern Norway
  ['OSL', 'TEL'], ['TEL', 'HED'], ['HED', 'RJU'], ['KRS', 'LIN'], ['TEL', 'KRS'],
  // Bergen
  ['BGO', 'BRY'], ['BRY', 'FIS'], ['BRY', 'FLO'], ['FIS', 'ULR'], ['BGO', 'TRO'],
  // the fjords
  ['BGO', 'HAR'], ['HAR', 'VOS'], ['HAR', 'TRT'], ['VOS', 'FLM'], ['FLM', 'NAE'], ['FLM', 'STE'], ['NAE', 'UND'],
  ['UND', 'BRI'], ['BRI', 'GEI'], ['GEI', 'SEV'], ['GEI', 'DAL'], ['GEI', 'TRS'], ['TRS', 'ATL'], ['ATL', 'ALE'],
  ['ALE', 'GEI'], ['BGO', 'STV'], ['STV', 'PRE'], ['PRE', 'LYS'], ['LYS', 'KJE'], ['KRS', 'STV'], ['RJU', 'TRT'],
  // the mountains and Trondheim
  ['OSL', 'LIL'], ['LIL', 'ROD'], ['ROD', 'DOV'], ['DOV', 'TRD'], ['TRD', 'ROR'], ['ROR', 'ROD'], ['LIL', 'JOT'],
  ['JOT', 'UND'], ['TRS', 'DOV'], ['ATL', 'TRD'],
  // Arctic Norway
  ['TRD', 'LOF'], ['LOF', 'TOS'], ['TOS', 'NOR'], ['LOF', 'HAM'], ['HAM', 'KVA'], ['LOF', 'HEN'], ['TOS', 'AUR'],
  ['TOS', 'DOG'], ['TOS', 'WHA'], ['TOS', 'SEN'], ['NOR', 'KRA'], ['NOR', 'SAM'], ['ICE', 'KRA'], ['MID', 'NOR'],
  ['SVA', 'TOS'],
  // transport
  ['$FLB', 'FLM'], ['$FLB', 'VOS'], ['$HUR', 'BGO'], ['$HUR', 'ALE'], ['$HUR', 'TRD'], ['$HUR', 'LOF'],
  ['$HUR', 'TOS'], ['$HUR', 'NOR'], ['$HUR', 'ICE'], ['$BER', 'OSL'], ['$BER', 'VOS'], ['$BER', 'BGO'],
  ['$FER', 'NAE'], ['$FER', 'GEI'], ['$FER', 'LYS'], ['$FER', 'FLM'], ['$FER', 'LOF'], 
  
  // retune: transport lines and new links
  ['$FOT', 'OSL'], ['$FOT', 'TRD'], ['$FOT', 'TOS'], ['$FOS', 'OSL'], ['$FOS', 'STV'], ['$WID', 'TOS'], ['$WID', 'LOF'],
  ['$WID', 'NOR'], ['$WID', 'ICE'], ['$FSV', 'TOS'], ['$FSV', 'SVA'],
];

// Links that do not hold: the far sides of spread-out areas.
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['LOF', 'SVA'], ['HAM', 'SVA'], ['HEN', 'SVA'], ['KVA', 'SVA'], ['NUS', 'SVA'], ['LOF', 'NOR'], ['LOF', 'ICE'], ['LOF', 'KRA'],
  ['LOF', 'ALT'], ['HAM', 'NOR'], ['HAM', 'ICE'], ['HAM', 'KRA'], ['HAM', 'ALT'], ['HEN', 'NOR'], ['HEN', 'ICE'], ['HEN', 'KRA'],
  ['HEN', 'ALT'], ['KVA', 'NOR'], ['KVA', 'ICE'], ['KVA', 'KRA'], ['KVA', 'ALT'], ['NUS', 'NOR'], ['NUS', 'ICE'], ['NUS', 'KRA'],
  ['NUS', 'ALT'], ['SVA', 'NOR'], ['SVA', 'ICE'], ['SVA', 'KRA'], ['SVA', 'ALT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
