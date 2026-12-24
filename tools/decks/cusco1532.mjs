// Cusco (1532) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The navel of Tawantinsuyu in the last year of Inca rule, after Atahualpa's armies had taken it in the civil war: the
// Coricancha's gold-covered walls, the great plaza, the palaces of past emperors with their mummies, and Saqsaywaman.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Cusco1532Deck',
  title: 'Cusco',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.9 (mean 1.14, 1.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1532,
};

export const areas = {
  coricancha: [
    ['CRC', 'The Coricancha', 0.5, 2], ['GLD', 'Gold-covered walls', 0.5, 1], ['GGD', 'The golden garden', 0.5, 1],
    ['MOO', 'The Moon chapel', 0.5, 2], ['PRS', 'The high priest', 0.5, 1, 'am'],
  ],
  plaza: [
    ['HKP', 'Huacaypata', 0.5, 2], ['CSP', 'Cusipata', 0.5, 2], ['USN', 'The ushnu', 0.5, 2],
    ['INR', 'Inti Raymi', 0.5, 1, 'am'], ['MMY', 'Royal mummies on parade', 0.5, 2], ['CHC', 'Chicha for the ancestors', 0.5, 1, 'pm'],
  ],
  palaces: [
    ['CSN', 'Casana, Huayna Capac\'s palace', 0.5, 2], ['AMR', 'Amarucancha', 0.5, 1], ['HTR', 'Hatunrumiyoc\'s twelve-angled stone', 0.5, 1],
    ['ACW', 'The Acllawasi', 0.5, 1], ['QPC', 'The quipu keepers', 0.5, 2],
  ],
  saqsaywaman: [
    ['SXY', 'Saqsaywaman', 0.5, 1], ['ZZG', 'The zigzag walls', 0.5, 2], ['MYC', 'Muyuqmarka tower', 0.5, 1],
    ['THR', 'The Inca throne', 0.5, 1], ['VEW', 'The view over Cusco', 0.5, 1, 'pm'],
  ],
  neighbourhoods: [
    ['HRN', 'Hanan Cusco', 0.5, 2], ['HUR', 'Hurin Cusco', 0.5, 2], ['STR', 'Stone streets and water channels', 0.5, 2],
    ['MKT', 'The market', 0.5, 1, 'am'], ['ATH', 'Atahualpa\'s generals', 0.5, 2], ['HSC', 'Huáscar\'s supporters', 0.5, 2],
  ],
  shrines: [
    ['QNK', 'Q\'enqo', 0.5, 1], ['TMB', 'Tambomachay', 0.5, 1], ['PKP', 'Puka Pukara', 0.5, 2],
    ['CQS', 'The ceque lines', 0.5, 2], ['HCA', 'A huaca offering', 0.5, 2],
  ],
  dayTrips: [
    ['PSC', 'Písac', 1, 2], ['OLL', 'Ollantaytambo', 1, 2], ['MRY', 'Moray', 1, 2], ['MRS', 'The Maras salt pans', 1, 2],
    ['TPN', 'Tipón', 1, 2], ['PKL', 'Pikillacta', 1, 2], ['CHN', 'Chinchero', 1, 2], ['QSW', 'Q\'eswachaka bridge', 1, 2],
  ],
  roads: [
    ['CRM', 'Carmenca', 0.5, 2],
    ['RMP', 'Rimacpampa', 0.5, 2],
    ['HNC', 'Huanacauri', 0.5, 1],
  ],
  transport: [
    ['$QNN', 'The Qhapaq Ñan', 0.5, 2], ['$CHQ', 'A chasqui runner', 0.5, 2], ['$LTR', 'A litter', 0.5, 2],
  ],
};

export const links = [
  ['MOO', 'MMY'], ['CRC', 'USN'], ['CHC', 'QPC'], ['USN', 'CSN'], ['CHC', 'HSC'], ['CSP', 'ATH'], ['CSN', 'ZZG'],
  ['QPC', 'SXY'], ['ZZG', 'HCA'], ['THR', 'QNK'], ['HUR', 'MOO'], ['STR', 'CRC'], ['QPC', 'ATH'], ['CSN', 'HSC'],
  ['$QNN', 'HRN'], ['$QNN', 'PKL'], ['$QNN', 'TPN'], ['$QNN', 'QSW'], ['$QNN', 'CHN'], ['$CHQ', 'PKP'], ['$CHQ', 'PSC'],
  ['$CHQ', 'OLL'], ['$CHQ', 'MRY'], ['$CHQ', 'MRS'], ['$LTR', 'INR'], ['$LTR', 'HTR'], ['$LTR', 'PSC'], ['PRS', 'CQS'],
  ['CRC', 'CQS'], ['GGD', 'CQS'], ['USN', 'QPC'], ['HKP', 'QPC'], ['CSN', 'ATH'], ['USN', 'HSC'], ['INR', 'QPC'],
  ['QPC', 'HSC'], ['GLD', 'CQS'], ['MOO', 'CQS'], ['CHC', 'CSN'], ['ATH', 'CRM'], ['HUR', 'RMP'], ['CRM', 'OLL'],
  ['CRM', 'MRY'], ['CRM', 'MRS'], ['CRM', 'CHN'], ['CRM', '$QNN'], ['RMP', 'TPN'], ['RMP', 'PKL'], ['RMP', 'QSW'],
  ['RMP', '$QNN'], ['HNC', 'TPN'], ['HNC', 'RMP'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['CRM', 'RMP'], ['CRM', 'HNC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
