// Khanbaliq (1290) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Kublai Khan's Dadu, the new capital Marco Polo described: square walls, wide avenues, the palace by the Taiye lake,
// the Bell and Drum towers, paper money and the Grand Canal being extended to the city.
// Sources: Marco Polo, The Description of the World; the Yuan History.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Khanbaliq1290Deck',
  title: 'Khanbaliq',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 4.8 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1290,
};

export const areas = {
  palace: [
    ['PAL', 'The great palace', 0.5, 4], ['HLL', 'The great hall for 6,000 guests', 0.5, 4], ['KUB', 'Kublai\'s birthday feast', 0.5, 3, 'pm'],
    ['WHF', 'The White Feast at New Year', 0.5, 3, 'am'], ['LYN', 'The lion house', 0.5, 4], ['GRD', 'The Green Mound', 0.5, 4],
  ],
  taiye: [
    ['TYL', 'Taiye lake', 0.5, 4], ['QHD', 'Qionghua island', 0.5, 4], ['JAD', 'The great jade bowl', 0.5, 4],
    ['XYG', 'The Longfu palace', 0.5, 4], ['BOT', 'Boating on the lake', 0.5, 3, 'pm'],
  ],
  towers: [
    ['DRM', 'The Drum Tower', 0.5, 4], ['BLL', 'The Bell Tower', 0.5, 4], ['JST', 'Jishuitan, the canal\'s end', 0.5, 4],
    ['MKT', 'The Bell Tower market', 0.5, 3, 'am'], ['CRF', 'The curfew bell', 0.5, 4, 'pm'],
  ],
  offices: [
    ['MNT', 'The paper money mint', 0.5, 4], ['OBS', 'Guo Shoujing\'s observatory', 0.5, 4], ['ACD', 'The Hanlin Academy', 0.5, 4],
    ['YAM', 'The yam relay office', 0.5, 4], ['PHG', 'The \'Phags-pa script office', 0.5, 4], ['TRB', 'The tribute office', 0.5, 4],
  ],
  temples: [
    ['WTP', 'The White Pagoda', 0.5, 4], ['CFT', 'The Confucius temple', 0.5, 4], ['NST', 'The Nestorian church', 0.5, 4],
    ['MSQ', 'The mosque of the Muslims', 0.5, 4], ['DYM', 'The Dongyue temple', 0.5, 4], ['CTH', 'Montecorvino\'s church site', 0.5, 4],
  ],
  wards: [
    ['WRD', 'The 50 wards', 0.5, 4], ['ZJU', 'A zaju play', 0.5, 4, 'pm'], ['TEA', 'A teahouse', 0.5, 4],
    ['SLK', 'The silk market', 0.5, 4], ['FOR', 'Foreign merchants\' inns', 0.5, 4], ['CCL', 'Coal for the stoves', 0.5, 4],
  ],
  dayTrips: [
    ['SDU', 'Shangdu, the summer capital', 1, 3], ['LGQ', 'The Lugou bridge', 1, 3], ['JYG', 'Juyong Pass', 1, 3],
    ['TGZ', 'Tongzhou canal port', 1, 3], ['XSH', 'The Western Hills', 1, 3], ['HNT', 'The khan\'s hunt', 1, 3],
    ['YQS', 'Jade Spring', 1, 3], ['ZHZ', 'Zhuozhou', 1, 3],
  ],
  transport: [
    ['$ELE', 'The khan\'s elephant litter', 0.5, 3], ['$HRS', 'A post horse', 0.5, 4], ['$CNL', 'A canal boat', 0.5, 3],
  ],
};

export const links = [
  ['palace', 'taiye'], ['palace', 'offices'], ['taiye', 'towers'], ['towers', 'wards'], ['offices', 'temples'],
  ['temples', 'wards'], ['offices', 'wards'], ['towers', 'temples'],
  ['$ELE', 'palace'], ['$ELE', 'HNT'], ['$ELE', 'SDU'], ['$HRS', 'JYG'], ['$HRS', 'LGQ'], ['$HRS', 'ZHZ'], ['$HRS', 'XSH'],
  ['$HRS', 'YQS'], ['$HRS', 'offices'], ['$CNL', 'JST'], ['$CNL', 'TGZ'], ['$CNL', 'wards'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
