// Norway destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Oslo (OSL) and Bergen (BGO) are the hubs; the Bergen Railway joins them, the Hurtigruten sails the coast north, and flights reach the Arctic.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NorwayDeck',
  title: 'Norway',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.76, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oslo: [
    ['OSL', 'Oslo Airport', 0.5, 3],
    ['OPE', 'Oslo Opera House roof', 0.5, 3],
    ['MUN', 'MUNCH museum', 0.5, 3],
    ['VIG', 'Vigeland Park', 0.5, 3],
    ['VIK', 'Viking Ship Museum', 0.5, 3],
    ['FRA', 'Fram Museum', 0.5, 3],
    ['KON', 'Kon-Tiki Museum', 0.5, 3],
    ['AKE', 'Akershus Fortress', 0.5, 3],
    ['HOL', 'Holmenkollen ski jump', 0.5, 3],
    ['SAU', 'Floating sauna in the fjord', 0.5, 3],
    ['AKB', 'Aker Brygge', 0.5, 3, 'pm'],
    ['NFM', 'Norwegian Folk Museum', 0.5, 3],
  ],
  southernNorway: [
    ['KRS', 'Kristiansand', 1, 3],
    ['LIN', 'Lindesnes Lighthouse', 1, 3],
    ['TEL', 'Telemark Canal', 1, 3],
    ['HED', 'Heddal Stave Church', 1, 3],
    ['RJU', 'Rjukan', 1, 3],
  ],
  bergen: [
    ['BGO', 'Bergen Airport', 0.5, 3],
    ['BRY', 'Bryggen', 0.5, 3],
    ['FLO', 'Fløyen funicular', 0.5, 3],
    ['FIS', 'Bergen fish market', 0.5, 3, 'am'],
    ['ULR', 'Ulriken', 0.5, 3],
    ['TRO', 'Troldhaugen, Grieg\'s home', 0.5, 3],
  ],
  fjords: [
    ['NAE', 'Nærøyfjord cruise', 1, 4],
    ['FLM', 'Flåm', 1, 4],
    ['STE', 'Stegastein viewpoint', 0.5, 4],
    ['GEI', 'Geirangerfjord', 1, 4],
    ['SEV', 'Seven Sisters waterfall', 0.5, 4],
    ['DAL', 'Dalsnibba', 0.5, 4],
    ['TRS', 'Trollstigen', 1, 4],
    ['ATL', 'Atlantic Ocean Road', 1, 4],
    ['ALE', 'Ålesund Art Nouveau', 1, 4],
    ['BRI', 'Briksdal Glacier', 1, 4],
    ['UND', 'Urnes Stave Church', 1, 4],
    ['HAR', 'Hardangerfjord orchards', 1, 4],
    ['VOS', 'Vøringsfossen', 1, 4],
    ['TRT', 'Trolltunga', 1, 4],
    ['PRE', 'Preikestolen', 1, 4],
    ['KJE', 'Kjeragbolten', 1, 4],
    ['LYS', 'Lysefjord cruise', 1, 4],
    ['STV', 'Stavanger', 1, 4],
  ],
  mountains: [
    ['JOT', 'Jotunheimen and Besseggen', 1, 3],
    ['ROD', 'Rondane', 1, 3],
    ['DOV', 'Dovrefjell musk oxen', 1, 3],
    ['LIL', 'Lillehammer', 1, 2],
    ['ROR', 'Røros', 1, 3],
  ],
  trondheim: [
    ['TRD', 'Trondheim\'s Nidaros Cathedral', 1, 3],
  ],
  arcticNorway: [
    ['LOF', 'Lofoten\'s Reine', 1, 4],
    ['HAM', 'Hamnøy fishing cabins', 1, 3],
    ['HEN', 'Henningsvær football pitch', 0.5, 3],
    ['KVA', 'Kvalvika Beach', 1, 3],
    ['TOS', 'Tromsø', 1, 3],
    ['AUR', 'Northern lights chase', 0.5, 3, 'pm'],
    ['DOG', 'Dog sledding', 0.5, 3],
    ['WHA', 'Whale watching in Skjervøy', 1, 3],
    ['SEN', 'Senja', 1, 3],
    ['NOR', 'North Cape', 1, 3],
    ['SVA', 'Svalbard polar bears', 1, 3],
    ['ICE', 'Kirkenes Snow Hotel', 1, 3],
    ['KRA', 'King crab safari', 0.5, 3],
    ['SAM', 'Sámi reindeer camp', 0.5, 3],
    ['MID', 'Midnight sun', 0.5, 1, 'pm'],
  ],
  transport: [
    ['$FLB', 'Flåm Railway', 0.5, 2],
    ['$HUR', 'Hurtigruten', 0.5, 3],
    ['$BER', 'Bergen Railway', 0.5, 3],
    ['$FER', 'Fjord ferry', 0.5, 3],
    ['$FLT', 'Domestic flight', 0.5, 3],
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
