// Chang'an (742) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The Tang capital, the largest city in the world, in the year of the census: a grid of 108 walled wards, the East and
// West Markets, the palaces, Buddhist and foreign temples, and Li Bai and Du Fu writing poems in its wine shops.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Changan742Deck',
  title: 'Chang\'an',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 3.8 (mean 1.47, 2.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 742,
};

export const areas = {
  palaces: [
    ['DMG', 'The Daming Palace', 0.5, 2], ['HYD', 'The Hanyuan Hall audience', 0.5, 1, 'am'], ['XQG', 'The Xingqing Palace', 0.5, 2],
    ['PEO', 'The Pear Garden musicians', 0.5, 1, 'pm'], ['YGF', 'Yang Guifei', 0.5, 2], ['TIC', 'The Taiji Palace', 0.5, 2],
    ['LDH', 'The Linde Hall banquets', 0.5, 2],
    ['TYP', 'The Taiye Pool', 0.5, 2],
  ],
  imperialCity: [
    ['IMP', 'The Imperial City ministries', 0.5, 2], ['ZQM', 'The Zhuque gate', 0.5, 2], ['ZQA', 'The Zhuque avenue', 0.5, 2],
    ['EXM', 'The civil service exams', 0.5, 1, 'am'], ['HLA', 'The Hanlin Academy', 0.5, 2],
  ],
  westMarket: [
    ['WMK', 'The West Market', 0.5, 1, 'am'], ['SGD', 'Sogdian merchants', 0.5, 1], ['PRS', 'The Persian temple', 0.5, 2],
    ['HUJ', 'A hu girl\'s wine shop', 0.5, 1, 'pm'], ['NST', 'The Nestorian church', 0.5, 2], ['CML', 'Camel caravans arriving', 0.5, 2],
  ],
  eastMarket: [
    ['EMK', 'The East Market', 0.5, 1, 'am'], ['PRT', 'Woodblock printers', 0.5, 2], ['PNG', 'Pingkang ward', 0.5, 1, 'pm'],
    ['LIB', 'Li Bai drinking', 0.5, 1, 'pm'], ['TEA', 'A teahouse', 0.5, 1], ['SLK', 'The silk shops', 0.5, 1],
  ],
  temples: [
    ['DCE', 'Da Ci\'en temple and its pagoda', 0.5, 2], ['JFS', 'Jianfu temple', 0.5, 2], ['XGS', 'Xingshan temple', 0.5, 2],
    ['XMS', 'Ximing temple', 0.5, 2], ['DAO', 'A Daoist abbey', 0.5, 2], ['QJS', 'Qinglong temple', 0.5, 2],
  ],
  southeast: [
    ['QJP', 'Qujiang Pool', 0.5, 1], ['FLY', 'The Lantern Festival', 0.5, 1, 'pm'], ['GRD', 'The Furong garden', 0.5, 2],
    ['XCM', 'Xingqing lake', 0.5, 2], ['POL', 'Polo on the palace field', 0.5, 2],
  ],
  dayTrips: [
    ['HQC', 'Huaqing hot springs', 1, 2], ['LSH', 'Mount Li', 1, 2], ['QIN', 'The First Emperor\'s mound', 1, 2],
    ['ZNS', 'The Zhongnan mountains', 1, 2], ['FMS', 'Famen temple', 1, 2], ['QLL', 'The Qianling tomb', 1, 2],
    ['LGT', 'Louguantai', 1, 2],
    ['HUA', 'Mount Hua', 1, 2],
    ['ZHL', 'Zhaoling, Taizong\'s tomb', 1, 2],
  ],
  gates: [
    ['KYM', 'The Kaiyuan gate', 0.5, 2],
    ['CMG', 'The Chunming gate', 0.5, 2],
    ['MDM', 'The Mingde gate', 0.5, 2],
  ],
  wards: [
    ['GZJ', 'The Imperial Academy', 0.5, 1],
    ['LYY', 'The Leyou plain', 0.5, 1],
  ],
  xianyang: [
    ['XYF', 'The Wei ferry at Xianyang', 0.5, 2],
  ],
  wei: [['WEI', 'The Wei river bridge', 0.5, 1]],
  baq: [['BAQ', 'Ba bridge farewells', 0.5, 1]],
  xjs: [['XJS', 'Xingjiao temple', 0.5, 1]],
  transport: [
    ['$HRS', 'A Ferghana horse', 0.5, 2], ['$CRT', 'An ox cart', 0.5, 2], ['$CNL', 'The Guangyun canal boat', 0.5, 1],
  ],
};

export const links = [
  ['HYD', 'HLA'], ['TIC', 'IMP'], ['IMP', 'NST'], ['ZQM', 'CML'], ['EXM', 'PNG'], ['ZQM', 'TEA'], ['ZQA', 'JFS'],
  ['ZQM', 'DAO'], ['PNG', 'FLY'], ['LIB', 'XCM'], ['DCE', 'GRD'], ['DAO', 'FLY'], ['NST', 'XMS'], ['HUJ', 'JFS'],
  ['XQG', 'LIB'], ['YGF', 'EMK'], ['$HRS', 'TIC'], ['$HRS', 'HQC'], ['$HRS', 'LSH'], ['$HRS', 'QLL'], ['$HRS', 'FMS'],
  ['$HRS', 'FLY'], ['$CRT', 'HUJ'], ['$CRT', 'PRT'], ['$CRT', 'ZNS'], ['$CRT', 'QIN'], ['$CRT', 'BAQ'], ['$CNL', 'WEI'],
  ['$CNL', 'PRT'], ['$CNL', 'BAQ'], ['MDM', 'ZQA'], ['CMG', 'HLA'], ['KYM', 'PRS'], ['MDM', 'HUJ'], ['LYY', 'QJS'],
  ['GZJ', 'DAO'], ['GZJ', 'FLY'], ['LYY', 'GRD'], ['KYM', '$HRS'], ['KYM', 'CML'], ['CMG', '$CRT'], ['CMG', 'HQC'],
  ['MDM', 'ZNS'], ['MDM', '$CRT'], ['LGT', '$HRS'], ['LGT', 'KYM'], ['HUA', 'CMG'], ['HUA', '$HRS'], ['ZHL', 'QLL'],
  ['ZHL', '$HRS'], ['XJS', 'MDM'], ['XJS', 'DCE'],
  // retune: transport lines and new links
  ['PEO', 'POL'], ['XQG', 'XCM'], ['DMG', 'POL'], ['ZQA', 'DAO'], ['YGF', 'XCM'], ['DMG', 'HLA'], ['HLA', 'POL'],
  ['PEO', 'HLA'],
  // retune: transport lines and new links
  ['XYF', 'WEI'], ['XYF', 'FMS'], ['XYF', 'QLL'], ['XYF', 'ZHL'], ['XYF', 'LGT'], ['XYF', '$HRS'], ['XYF', 'KYM'],
  ['LSH', 'CMG'], ['QIN', 'CMG'],
  // retune: transport lines and new links
  ['BAQ', 'CMG'],
  // retune: transport lines and new links
  ['HYD', 'POL'], ['TYP', 'POL'], ['ZQA', 'XGS'], ['ZQM', 'GZJ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
