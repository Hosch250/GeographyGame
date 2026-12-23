// Chang'an (742) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The Tang capital, the largest city in the world, in the year of the census: a grid of 108 walled wards, the East and
// West Markets, the palaces, Buddhist and foreign temples, and Li Bai and Du Fu writing poems in its wine shops.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Changan742Deck',
  title: 'Chang\'an',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.25, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 742,
};

export const areas = {
  palaces: [
    ['DMG', 'The Daming Palace', 0.5, 4], ['HYD', 'The Hanyuan Hall audience', 0.5, 4, 'am'], ['XQG', 'The Xingqing Palace', 0.5, 4],
    ['PEO', 'The Pear Garden musicians', 0.5, 4, 'pm'], ['YGF', 'Yang Guifei', 0.5, 4], ['TIC', 'The Taiji Palace', 0.5, 4],
  ],
  imperialCity: [
    ['IMP', 'The Imperial City ministries', 0.5, 4], ['ZQM', 'The Zhuque gate', 0.5, 4], ['ZQA', 'The Zhuque avenue', 0.5, 4],
    ['EXM', 'The civil service exams', 0.5, 4, 'am'], ['HLA', 'The Hanlin Academy', 0.5, 4],
  ],
  westMarket: [
    ['WMK', 'The West Market', 0.5, 4, 'am'], ['SGD', 'Sogdian merchants', 0.5, 4], ['PRS', 'The Persian temple', 0.5, 4],
    ['HUJ', 'A hu girl\'s wine shop', 0.5, 4, 'pm'], ['NST', 'The Nestorian church', 0.5, 4], ['CML', 'Camel caravans arriving', 0.5, 4],
  ],
  eastMarket: [
    ['EMK', 'The East Market', 0.5, 4, 'am'], ['PRT', 'Woodblock printers', 0.5, 4], ['PNG', 'Pingkang ward', 0.5, 4, 'pm'],
    ['LIB', 'Li Bai drinking', 0.5, 4, 'pm'], ['TEA', 'A teahouse', 0.5, 4], ['SLK', 'The silk shops', 0.5, 4],
  ],
  temples: [
    ['DCE', 'Da Ci\'en temple and its pagoda', 0.5, 4], ['JFS', 'Jianfu temple', 0.5, 4], ['XGS', 'Xingshan temple', 0.5, 4],
    ['XMS', 'Ximing temple', 0.5, 4], ['DAO', 'A Daoist abbey', 0.5, 4], ['QJS', 'Qinglong temple', 0.5, 4],
  ],
  southeast: [
    ['QJP', 'Qujiang Pool', 0.5, 4], ['FLY', 'The Lantern Festival', 0.5, 4, 'pm'], ['GRD', 'The Furong garden', 0.5, 3],
    ['XCM', 'Xingqing lake', 0.5, 4], ['POL', 'Polo on the palace field', 0.5, 4],
  ],
  dayTrips: [
    ['HQC', 'Huaqing hot springs', 1, 4], ['LSH', 'Mount Li', 1, 4], ['QIN', 'The First Emperor\'s mound', 1, 4],
    ['ZNS', 'The Zhongnan mountains', 1, 4], ['FMS', 'Famen temple', 1, 4], ['QLL', 'The Qianling tomb', 1, 4],
    ['WEI', 'The Wei river bridge', 1, 4], ['BAQ', 'Ba bridge farewells', 1, 3],
  ],
  transport: [
    ['$HRS', 'A Ferghana horse', 0.5, 4], ['$CRT', 'An ox cart', 0.5, 4], ['$CNL', 'The Guangyun canal boat', 0.5, 4],
  ],
};

export const links = [
  ['palaces', 'imperialCity'], ['imperialCity', 'westMarket'], ['imperialCity', 'eastMarket'], ['imperialCity', 'temples'],
  ['eastMarket', 'southeast'], ['temples', 'southeast'], ['westMarket', 'temples'], ['palaces', 'eastMarket'],
  ['$HRS', 'palaces'], ['$HRS', 'HQC'], ['$HRS', 'LSH'], ['$HRS', 'QLL'], ['$HRS', 'FMS'], ['$HRS', 'southeast'],
  ['$CRT', 'westMarket'], ['$CRT', 'eastMarket'], ['$CRT', 'ZNS'], ['$CRT', 'QIN'], ['$CRT', 'BAQ'], ['$CNL', 'WEI'],
  ['$CNL', 'eastMarket'], ['$CNL', 'BAQ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
