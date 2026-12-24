// Khanbaliq (1290) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Kublai Khan's Dadu, the new capital Marco Polo described: square walls, wide avenues, the palace by the Taiye lake,
// the Bell and Drum towers, paper money and the Grand Canal being extended to the city.
// Sources: Marco Polo, The Description of the World; the Yuan History.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Khanbaliq1290Deck',
  title: 'Khanbaliq',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.9 (mean 1.02, 1.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1290,
};

export const areas = {
  palace: [
    ['PAL', 'The great palace', 0.5, 1], ['HLL', 'The great hall for 6,000 guests', 0.5, 1], ['KUB', 'Kublai\'s birthday feast', 0.5, 1, 'pm'],
    ['WHF', 'The White Feast at New Year', 0.5, 1, 'am'], ['LYN', 'The lion house', 0.5, 1], ['GRD', 'The Green Mound', 0.5, 2],
  ],
  taiye: [
    ['TYL', 'Taiye lake', 0.5, 1], ['QHD', 'Qionghua island', 0.5, 1], ['JAD', 'The great jade bowl', 0.5, 1],
    ['XYG', 'The Longfu palace', 0.5, 1], ['BOT', 'Boating on the lake', 0.5, 1, 'pm'],
  ],
  towers: [
    ['DRM', 'The Drum Tower', 0.5, 2], ['BLL', 'The Bell Tower', 0.5, 1], ['JST', 'Jishuitan, the canal\'s end', 0.5, 2],
    ['MKT', 'The Bell Tower market', 0.5, 1, 'am'], ['CRF', 'The curfew bell', 0.5, 1, 'pm'],
    ['WNB', 'The Wanning bridge', 0.5, 2],
  ],
  offices: [
    ['MNT', 'The paper money mint', 0.5, 1], ['OBS', 'Guo Shoujing\'s observatory', 0.5, 1], ['ACD', 'The Hanlin Academy', 0.5, 2],
    ['YAM', 'The yam relay office', 0.5, 2], ['PHG', 'The \'Phags-pa script office', 0.5, 2], ['TRB', 'The tribute office', 0.5, 1],
  ],
  temples: [
    ['WTP', 'The White Pagoda', 0.5, 2], ['CFT', 'The Confucius temple', 0.5, 2], ['NST', 'The Nestorian church', 0.5, 2],
    ['MSQ', 'The mosque of the Muslims', 0.5, 2], ['DYM', 'The Dongyue temple', 0.5, 2], ['CTH', 'Montecorvino\'s church site', 0.5, 2],
    ['TMI', 'The Imperial Ancestral Temple', 0.5, 2],
    ['DHR', 'The Western Temple', 0.5, 2],
    ['HGS', 'The Chongguo temple', 0.5, 2],
    ['QSP', 'The Qingshou twin pagodas', 0.5, 2],
  ],
  wards: [
    ['WRD', 'The 50 wards', 0.5, 2], ['ZJU', 'A zaju play', 0.5, 1, 'pm'], ['TEA', 'A teahouse', 0.5, 2],
    ['SLK', 'The silk market', 0.5, 2], ['FOR', 'Foreign merchants\' inns', 0.5, 1], ['CCL', 'Coal for the stoves', 0.5, 2],
  ],
  dayTrips: [
    ['SDU', 'Shangdu, the summer capital', 1, 2], ['JYG', 'Juyong Pass', 1, 2],
    ['TGZ', 'Tongzhou canal port', 1, 2], ['XSH', 'The Western Hills', 1, 2], ['HNT', 'The khan\'s hunt', 1, 2],
    ['ZHZ', 'Zhuozhou', 1, 2],
  ],
  cityGates: [
    ['JDM', 'The Jiande gate', 0.5, 1],
    ['LZM', 'The Lizheng gate', 0.5, 1],
    ['PZM', 'The Pingze gate', 0.5, 1],
    ['QHM', 'The Qihua gate', 0.5, 1],
  ],
  lgq: [['LGQ', 'The Lugou bridge', 0.5, 1]],
  yqs: [['YQS', 'Jade Spring', 0.5, 1]],
  transport: [
    ['$ELE', 'The khan\'s elephant litter', 0.5, 1], ['$HRS', 'A post horse', 0.5, 2], ['$CNL', 'A canal boat', 0.5, 1],
  ],
};

export const links = [
  ['LYN', 'JAD'], ['GRD', 'QHD'], ['GRD', 'MNT'], ['PAL', 'YAM'], ['QHD', 'DRM'], ['TYL', 'MKT'], ['MKT', 'SLK'],
  ['DRM', 'TEA'], ['ACD', 'CTH'], ['YAM', 'NST'], ['CTH', 'ZJU'], ['TMI', 'FOR'], ['PHG', 'WRD'], ['ACD', 'ZJU'],
  ['DRM', 'CTH'], ['JST', 'MSQ'], ['$ELE', 'GRD'], ['$ELE', 'HNT'], ['$ELE', 'SDU'], ['$HRS', 'JYG'], ['$HRS', 'LGQ'],
  ['$HRS', 'ZHZ'], ['$HRS', 'XSH'], ['$HRS', 'YQS'], ['$HRS', 'ACD'], ['$CNL', 'JST'], ['$CNL', 'TGZ'], ['$CNL', 'TEA'],
  ['QHM', 'FOR'], ['LZM', 'CCL'], ['JDM', 'JYG'], ['JDM', 'SDU'], ['JDM', '$HRS'], ['LZM', 'LGQ'], ['LZM', 'ZHZ'],
  ['PZM', 'XSH'], ['PZM', 'YQS'], ['QHM', 'TGZ'], ['QHM', '$CNL'], ['QHM', 'HNT'],
  // retune: transport lines and new links
  ['BLL', 'SLK'], ['CRF', 'SLK'], ['MKT', 'TEA'], ['DRM', 'SLK'], ['DYM', 'QHM'], ['DRM', 'ZJU'], ['BLL', 'TEA'],
  ['CRF', 'TEA'], ['CRF', 'ZJU'], ['MKT', 'ZJU'], ['BLL', 'ZJU'], ['ACD', 'WRD'],
  // retune: transport lines and new links
  ['MKT', 'CTH'], ['MSQ', 'CCL'], ['MNT', 'WRD'], ['GRD', 'JAD'], ['DRM', 'ACD'], ['PAL', 'JAD'], ['DHR', 'PZM'],
  ['KUB', 'JAD'], ['GRD', 'YAM'], ['LYN', 'TYL'],
  // retune: transport lines and new links
  ['HLL', 'JAD'], ['WHF', 'JAD'], ['LYN', 'QHD'], ['LYN', 'BOT'], ['MKT', 'ACD'], ['GRD', 'TYL'],
  // retune: transport lines and new links
  ['WNB', 'ZJU'], ['WNB', 'SLK'], ['WNB', 'TEA'], ['WNB', 'ACD'], ['WNB', 'WRD'], ['JST', 'HGS'], ['WNB', 'PHG'],
  ['XYG', 'MSQ'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['JDM', 'LZM'], ['JDM', 'PZM'], ['JDM', 'QHM'], ['LZM', 'PZM'], ['LZM', 'QHM'], ['PZM', 'QHM'], ['MKT', 'CTH'], ['MSQ', 'CCL'],
  ['MNT', 'WRD'], ['GRD', 'JAD'], ['DRM', 'ACD'], ['PAL', 'JAD'], ['DHR', 'PZM'], ['KUB', 'JAD'], ['GRD', 'YAM'], ['LYN', 'TYL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
