// Cusco (1532) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The navel of Tawantinsuyu in the last year of Inca rule, after Atahualpa's armies had taken it in the civil war: the
// Coricancha's gold-covered walls, the great plaza, the palaces of past emperors with their mummies, and Saqsaywaman.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Cusco1532Deck',
  title: 'Cusco',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.21, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1532,
};

export const areas = {
  coricancha: [
    ['CRC', 'The Coricancha', 0.5, 4], ['GLD', 'Gold-covered walls', 0.5, 4], ['GGD', 'The golden garden', 0.5, 4],
    ['MOO', 'The Moon chapel', 0.5, 3], ['PRS', 'The high priest', 0.5, 3, 'am'],
  ],
  plaza: [
    ['HKP', 'Huacaypata', 0.5, 4], ['CSP', 'Cusipata', 0.5, 4], ['USN', 'The ushnu', 0.5, 4],
    ['INR', 'Inti Raymi', 0.5, 4, 'am'], ['MMY', 'Royal mummies on parade', 0.5, 4], ['CHC', 'Chicha for the ancestors', 0.5, 4, 'pm'],
  ],
  palaces: [
    ['CSN', 'Casana, Huayna Capac\'s palace', 0.5, 4], ['AMR', 'Amarucancha', 0.5, 4], ['HTR', 'Hatunrumiyoc\'s twelve-angled stone', 0.5, 4],
    ['ACW', 'The Acllawasi', 0.5, 4], ['QPC', 'The quipu keepers', 0.5, 4],
  ],
  saqsaywaman: [
    ['SXY', 'Saqsaywaman', 0.5, 4], ['ZZG', 'The zigzag walls', 0.5, 4], ['MYC', 'Muyuqmarka tower', 0.5, 4],
    ['THR', 'The Inca throne', 0.5, 4], ['VEW', 'The view over Cusco', 0.5, 3, 'pm'],
  ],
  neighbourhoods: [
    ['HRN', 'Hanan Cusco', 0.5, 4], ['HUR', 'Hurin Cusco', 0.5, 4], ['STR', 'Stone streets and water channels', 0.5, 4],
    ['MKT', 'The market', 0.5, 4, 'am'], ['ATH', 'Atahualpa\'s generals', 0.5, 4], ['HSC', 'Huáscar\'s supporters', 0.5, 4],
  ],
  shrines: [
    ['QNK', 'Q\'enqo', 0.5, 4], ['TMB', 'Tambomachay', 0.5, 4], ['PKP', 'Puka Pukara', 0.5, 4],
    ['CQS', 'The ceque lines', 0.5, 4], ['HCA', 'A huaca offering', 0.5, 4],
  ],
  dayTrips: [
    ['PSC', 'Písac', 1, 4], ['OLL', 'Ollantaytambo', 1, 4], ['MRY', 'Moray', 1, 4], ['MRS', 'The Maras salt pans', 1, 4],
    ['TPN', 'Tipón', 1, 3], ['PKL', 'Pikillacta', 1, 2], ['CHN', 'Chinchero', 1, 4], ['QSW', 'Q\'eswachaka bridge', 1, 3],
  ],
  transport: [
    ['$QNN', 'The Qhapaq Ñan', 0.5, 4], ['$CHQ', 'A chasqui runner', 0.5, 4], ['$LTR', 'A litter', 0.5, 4],
  ],
};

export const links = [
  ['coricancha', 'plaza'], ['plaza', 'palaces'], ['plaza', 'neighbourhoods'], ['palaces', 'saqsaywaman'], ['saqsaywaman', 'shrines'],
  ['neighbourhoods', 'coricancha'], ['palaces', 'neighbourhoods'],
  ['$QNN', 'neighbourhoods'], ['$QNN', 'PKL'], ['$QNN', 'TPN'], ['$QNN', 'QSW'], ['$QNN', 'CHN'], ['$CHQ', 'shrines'], ['$CHQ', 'PSC'],
  ['$CHQ', 'OLL'], ['$CHQ', 'MRY'], ['$CHQ', 'MRS'], ['$LTR', 'plaza'], ['$LTR', 'palaces'], ['$LTR', 'PSC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
