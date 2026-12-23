// Kaifeng (1120) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The Northern Song capital, Bianjing, seven years before the Jurchen took it: the city of the painted scroll Along
// the River During the Qingming Festival, with its canal bridges, night markets, pleasure quarters and the emperor
// Huizong's gardens and art academy.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Kaifeng1120Deck',
  title: 'Kaifeng',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.20, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1120,
};

export const areas = {
  palace: [
    ['PAL', 'The palace city', 0.5, 4], ['XHM', 'The Xuande gate', 0.5, 4], ['ACA', 'Huizong\'s painting academy', 0.5, 4],
    ['GEN', 'The Genyue garden', 0.5, 4], ['RCK', 'Taihu rocks for the emperor', 0.5, 4], ['AUD', 'A morning audience', 0.5, 2, 'am'],
  ],
  imperialWay: [
    ['IWY', 'The Imperial Way', 0.5, 4], ['XGS', 'Xiangguo temple market', 0.5, 4, 'am'], ['ZHU', 'The Zhou bridge', 0.5, 4],
    ['TXL', 'The Taixue academy', 0.5, 4], ['EXM', 'The exam halls', 0.5, 4, 'am'],
  ],
  bianRiver: [
    ['HRB', 'The Rainbow bridge', 0.5, 4], ['GRN', 'Grain barges on the Bian', 0.5, 4], ['QMF', 'The Qingming festival', 0.5, 4],
    ['TEA', 'A teahouse by the bridge', 0.5, 4], ['WIN', 'The wine shops', 0.5, 4, 'pm'], ['CRT', 'Camel trains at the gate', 0.5, 4],
  ],
  wazi: [
    ['WAZ', 'The Sangjia wazi', 0.5, 3, 'pm'], ['PUP', 'Puppet shows', 0.5, 3, 'pm'], ['STY', 'Storytellers', 0.5, 4],
    ['ACR', 'Acrobats', 0.5, 4], ['NGT', 'The night market', 0.5, 3, 'pm'], ['FAN', 'Fanlou restaurant', 0.5, 3, 'pm'],
  ],
  temples: [
    ['IRP', 'The Iron Pagoda', 0.5, 4], ['FTA', 'Fanta pagoda', 0.5, 4], ['YQG', 'Yanqing Daoist temple', 0.5, 4],
    ['SYN', 'The Kaifeng Jews\' quarter', 0.5, 4], ['DCS', 'Daxiangguo\'s thousand-armed Guanyin', 0.5, 4],
  ],
  trades: [
    ['PRT', 'Movable type printers', 0.5, 4], ['PPR', 'Paper money office', 0.5, 4], ['CER', 'Ru ware ceramics', 0.5, 4],
    ['SLK', 'The silk shops', 0.5, 4], ['MED', 'The imperial pharmacy', 0.5, 4], ['ICE', 'Ice drinks sellers', 0.5, 4],
  ],
  dayTrips: [
    ['JML', 'Jinming Pool regatta', 1, 4], ['YLR', 'The Yellow River dikes', 1, 3], ['GNG', 'Gongyi\'s Song tombs', 1, 4],
    ['SHL', 'Shaolin monastery', 1, 3], ['LYG', 'Luoyang\'s peonies', 1, 4], ['LMN', 'The Longmen grottoes', 1, 4],
    ['SGQ', 'Shangqiu', 1, 3], ['QML', 'The Qingming fields', 1, 3],
  ],
  transport: [
    ['$BRG', 'A canal barge', 0.5, 4], ['$SDN', 'A sedan chair', 0.5, 4], ['$DNK', 'A hired donkey', 0.5, 4],
  ],
};

export const links = [
  ['palace', 'imperialWay'], ['imperialWay', 'bianRiver'], ['imperialWay', 'wazi'], ['imperialWay', 'trades'],
  ['bianRiver', 'wazi'], ['temples', 'trades'], ['temples', 'imperialWay'], ['bianRiver', 'trades'],
  ['$BRG', 'bianRiver'], ['$BRG', 'YLR'], ['$BRG', 'SGQ'], ['$BRG', 'JML'], ['$SDN', 'palace'], ['$SDN', 'wazi'],
  ['$SDN', 'temples'], ['$SDN', 'JML'], ['$DNK', 'GNG'], ['$DNK', 'SHL'], ['$DNK', 'LYG'], ['$DNK', 'LMN'], ['$DNK', 'QML'],
  ['$DNK', 'trades'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
