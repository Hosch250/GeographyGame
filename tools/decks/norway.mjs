// Norway destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Oslo (OSL) and Bergen (BGO) are the hubs; the Bergen Railway joins them, the Hurtigruten sails the coast north, and flights reach the Arctic.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NorwayDeck',
  title: 'Norway',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 5.4 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oslo: [
    ['OSL', 'Oslo Airport', 0.5, 2],
    ['OPE', 'Oslo Opera House roof', 0.5, 2],
    ['MUN', 'MUNCH museum', 0.5, 2],
    ['VIG', 'Vigeland Park', 0.5, 2],
    ['VIK', 'Viking Ship Museum', 0.5, 2],
    ['FRA', 'Fram Museum', 0.5, 2],
    ['KON', 'Kon-Tiki Museum', 0.5, 2],
    ['AKE', 'Akershus Fortress', 0.5, 2],
    ['HOL', 'Holmenkollen ski jump', 0.5, 2],
    ['SAU', 'Floating sauna in the fjord', 0.5, 2],
    ['AKB', 'Aker Brygge', 0.5, 2, 'pm'],
    ['NFM', 'Norwegian Folk Museum', 0.5, 2],
  ],
  southernNorway: [
    ['KRS', 'Kristiansand', 1, 2],
    ['LIN', 'Lindesnes Lighthouse', 1, 2],
    ['TEL', 'Telemark Canal', 1, 2],
    ['HED', 'Heddal Stave Church', 1, 2],
    ['RJU', 'Rjukan', 1, 2],
  ],
  bergen: [
    ['BGO', 'Bergen Airport', 0.5, 2],
    ['BRY', 'Bryggen', 0.5, 2],
    ['FLO', 'Fløyen funicular', 0.5, 2],
    ['FIS', 'Bergen fish market', 0.5, 2, 'am'],
    ['ULR', 'Ulriken', 0.5, 2],
    ['TRO', 'Troldhaugen, Grieg\'s home', 0.5, 2],
  ],
  fjords: [
    ['NAE', 'Nærøyfjord cruise', 1, 3],
    ['FLM', 'Flåm', 1, 3],
    ['STE', 'Stegastein viewpoint', 0.5, 3],
    ['GEI', 'Geirangerfjord', 1, 3],
    ['SEV', 'Seven Sisters waterfall', 0.5, 3],
    ['DAL', 'Dalsnibba', 0.5, 3],
    ['TRS', 'Trollstigen', 1, 3],
    ['ATL', 'Atlantic Ocean Road', 1, 3],
    ['ALE', 'Ålesund Art Nouveau', 1, 3],
    ['BRI', 'Briksdal Glacier', 1, 3],
    ['UND', 'Urnes Stave Church', 1, 3],
    ['HAR', 'Hardangerfjord orchards', 1, 3],
    ['VOS', 'Vøringsfossen', 1, 3],
    ['TRT', 'Trolltunga', 1, 3],
    ['PRE', 'Preikestolen', 1, 3],
    ['KJE', 'Kjeragbolten', 1, 3],
    ['LYS', 'Lysefjord cruise', 1, 3],
    ['STV', 'Stavanger', 1, 3],
  ],
  mountains: [
    ['JOT', 'Jotunheimen and Besseggen', 1, 2],
    ['ROD', 'Rondane', 1, 2],
    ['DOV', 'Dovrefjell musk oxen', 1, 2],
    ['LIL', 'Lillehammer', 1, 2],
    ['ROR', 'Røros', 1, 2],
  ],
  trondheim: [
    ['TRD', 'Trondheim\'s Nidaros Cathedral', 1, 2],
  ],
  arcticNorway: [
    ['LOF', 'Lofoten\'s Reine', 1, 3],
    ['HAM', 'Hamnøy fishing cabins', 1, 2],
    ['HEN', 'Henningsvær football pitch', 0.5, 2],
    ['KVA', 'Kvalvika Beach', 1, 2],
    ['TOS', 'Tromsø', 1, 3],
    ['AUR', 'Northern lights chase', 0.5, 2, 'pm'],
    ['DOG', 'Dog sledding', 0.5, 2],
    ['WHA', 'Whale watching in Skjervøy', 1, 2],
    ['SEN', 'Senja', 1, 2],
    ['NOR', 'North Cape', 1, 2],
    ['SVA', 'Svalbard polar bears', 1, 2],
    ['ICE', 'Kirkenes Snow Hotel', 1, 3],
    ['KRA', 'King crab safari', 0.5, 2],
    ['SAM', 'Sámi reindeer camp', 0.5, 2],
    ['MID', 'Midnight sun', 0.5, 2, 'pm'],
  ],
  transport: [
    ['$FLB', 'Flåm Railway', 0.5, 2],
    ['$HUR', 'Hurtigruten', 0.5, 2],
    ['$BER', 'Bergen Railway', 0.5, 2],
    ['$FER', 'Fjord ferry', 0.5, 2],
    ['$FLT', 'Domestic flight', 0.5, 2],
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
  ['$FER', 'NAE'], ['$FER', 'GEI'], ['$FER', 'LYS'], ['$FER', 'FLM'], ['$FER', 'LOF'], ['$FLT', 'OSL'],
  ['$FLT', 'BGO'], ['$FLT', 'TOS'], ['$FLT', 'TRD'], ['$FLT', 'SVA'], ['$FLT', 'ICE'], ['$FLT', 'LOF'],
  ['$FLT', 'STV'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
