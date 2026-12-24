// Kaifeng (1120) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The Northern Song capital, Bianjing, seven years before the Jurchen took it: the city of the painted scroll Along
// the River During the Qingming Festival, with its canal bridges, night markets, pleasure quarters and the emperor
// Huizong's gardens and art academy.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Kaifeng1120Deck',
  title: 'Kaifeng',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.6 (mean 0.98, 0.9% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1120,
};

export const areas = {
  palace: [
    ['PAL', 'The palace city', 0.5, 2], ['XHM', 'The Xuande gate', 0.5, 2], ['ACA', 'Huizong\'s painting academy', 0.5, 2],
    ['GEN', 'The Genyue garden', 0.5, 2], ['RCK', 'Taihu rocks for the emperor', 0.5, 1], ['AUD', 'A morning audience', 0.5, 1, 'am'],
  ],
  imperialWay: [
    ['IWY', 'The Imperial Way', 0.5, 2], ['XGS', 'Xiangguo temple market', 0.5, 1, 'am'], ['ZHU', 'The Zhou bridge', 0.5, 2],
    ['TXL', 'The Taixue academy', 0.5, 2], ['EXM', 'The exam halls', 0.5, 1, 'am'],
    ['KFF', 'The Kaifeng prefecture court', 0.5, 2],
    ['SSC', 'Su Song\'s clock tower', 0.5, 2],
  ],
  bianRiver: [
    ['HRB', 'The Rainbow bridge', 0.5, 2], ['GRN', 'Grain barges on the Bian', 0.5, 2], ['QMF', 'The Qingming festival', 0.5, 2],
    ['TEA', 'A teahouse by the bridge', 0.5, 2], ['WIN', 'The wine shops', 0.5, 1, 'pm'], ['CRT', 'Camel trains at the gate', 0.5, 2],
  ],
  wazi: [
    ['WAZ', 'The Sangjia wazi', 0.5, 1, 'pm'], ['PUP', 'Puppet shows', 0.5, 1, 'pm'], ['STY', 'Storytellers', 0.5, 1],
    ['ACR', 'Acrobats', 0.5, 1], ['NGT', 'The night market', 0.5, 2, 'pm'], ['FAN', 'Fanlou restaurant', 0.5, 2, 'pm'],
  ],
  temples: [
    ['IRP', 'The Iron Pagoda', 0.5, 1], ['FTA', 'Fanta pagoda', 0.5, 1], ['YQG', 'Yanqing Daoist temple', 0.5, 2],
    ['SYN', 'The Kaifeng Jews\' quarter', 0.5, 2], ['DCS', 'Daxiangguo\'s thousand-armed Guanyin', 0.5, 2],
  ],
  trades: [
    ['PRT', 'Movable type printers', 0.5, 2], ['PPR', 'Paper money office', 0.5, 2], ['CER', 'Ru ware ceramics', 0.5, 2],
    ['SLK', 'The silk shops', 0.5, 2], ['MED', 'The imperial pharmacy', 0.5, 2], ['ICE', 'Ice drinks sellers', 0.5, 2],
  ],
  dayTrips: [
    ['YLR', 'The Yellow River dikes', 1, 2], ['GNG', 'Gongyi\'s Song tombs', 1, 2],
    ['SHL', 'Shaolin monastery', 1, 2], ['LYG', 'Luoyang\'s peonies', 1, 2], ['LMN', 'The Longmen grottoes', 1, 2],
    ['SGQ', 'Shangqiu', 1, 2], 
    ['SYA', 'Mount Song', 1, 2],
    ['JUN', 'The Jun ware kilns', 1, 2],
  ],
  west: [
    ['QLY', 'The Qionglin park', 0.5, 1],
  ],
  outerGates: [
    ['XZM', 'The Xinzheng gate', 0.5, 2],
    ['FQM', 'The Fengqiu gate', 0.5, 1],
    ['NXM', 'The Nanxun gate', 0.5, 1],
    ['XSM', 'The Xinsong gate', 0.5, 1],
  ],
  jml: [['JML', 'Jinming Pool regatta', 0.5, 1]],
  qml: [['QML', 'The Qingming fields', 0.5, 1]],
  transport: [
    ['$BRG', 'A canal barge', 0.5, 2], ['$SDN', 'A sedan chair', 0.5, 1], ['$DNK', 'A hired donkey', 0.5, 2],
  ],
};

export const links = [
  ['XHM', 'SSC'], ['XGS', 'GRN'], ['SSC', 'WIN'], ['ZHU', 'NGT'], ['SSC', 'FAN'], ['ZHU', 'ICE'],
  ['SSC', 'PPR'], ['GRN', 'ACR'], ['WIN', 'PUP'], ['SYN', 'CER'], ['DCS', 'SLK'], ['DCS', 'XGS'], ['SYN', 'SSC'],
  ['GRN', 'CER'], ['WIN', 'SLK'], ['$BRG', 'GRN'], ['$BRG', 'YLR'], ['$BRG', 'SGQ'], ['$BRG', 'JML'], 
  ['$SDN', 'NGT'], ['$SDN', 'YQG'], ['$SDN', 'JML'], ['$DNK', 'GNG'], ['$DNK', 'SHL'], ['$DNK', 'LYG'], ['$DNK', 'LMN'],
  ['$DNK', 'QML'], ['$DNK', 'CER'], ['$DNK', 'QLY'], ['QLY', 'JML'], ['SYA', 'SHL'], ['SYA', '$DNK'], ['JUN', '$DNK'],
  ['JUN', 'GNG'], ['NGT', 'ICE'], ['FAN', 'SYN'], ['NGT', 'PRT'], ['FAN', 'CER'], ['ZHU', 'PRT'], ['XHM', 'PPR'],
  ['IWY', 'NGT'], ['ZHU', 'MED'], ['IWY', 'PRT'], ['IWY', 'ICE'], ['FAN', 'SLK'], ['XZM', 'QLY'],
  ['XZM', 'JML'], ['XZM', 'LYG'], ['XZM', 'LMN'], ['XZM', 'GNG'], ['XZM', '$DNK'], ['FQM', 'YLR'], ['FQM', 'QML'],
  ['ACA', 'FQM'], ['NXM', 'JUN'], ['NXM', 'SYA'], ['NXM', 'SHL'], ['PRT', 'NXM'], ['XSM', 'SGQ'], ['XSM', '$BRG'],
  ['TEA', 'XSM'],
  // retune: transport lines and new links
  ['HRB', 'XSM'], ['XHM', 'MED'], ['WIN', 'XSM'], ['FAN', 'PRT'], ['SYN', 'SLK'], ['IWY', 'SLK'],
  ['GEN', 'IRP'], ['SYN', 'PPR'], ['QMF', 'XSM'],
  // retune: transport lines and new links
  ['SSC', 'ICE'], ['NGT', 'SLK'], ['ZHU', 'PPR'], ['NGT', 'MED'], ['ZHU', 'SLK'], ['FAN', 'ICE'], ['FAN', 'PPR'],
  ['XHM', 'SYN'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['XZM', 'FQM'], ['XZM', 'NXM'], ['XZM', 'XSM'], ['FQM', 'NXM'], ['FQM', 'XSM'], ['NXM', 'XSM'], ['HRB', 'XSM'], ['XHM', 'MED'],
  ['WIN', 'XSM'], ['FAN', 'PRT'], ['SYN', 'SLK'], ['IWY', 'SLK'], ['GEN', 'IRP'], ['SYN', 'PPR'], ['QMF', 'XSM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
