// Angkor (1296) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The Khmer capital the year the Chinese envoy Zhou Daguan arrived and stayed a year: Angkor Thom and the Bayon's
// faces, Angkor Wat, the great barays, royal processions, markets run by women, and the Tonle Sap.
// Source: Zhou Daguan, A Record of Cambodia: The Land and Its People.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Angkor1296Deck',
  title: 'Angkor',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.20, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1296,
};

export const areas = {
  angkorThom: [
    ['BYN', 'The Bayon', 0.5, 4], ['FCE', 'The stone faces', 0.5, 4], ['SGT', 'The south gate', 0.5, 4],
    ['BPH', 'The Baphuon', 0.5, 4], ['MOA', 'The moat', 0.5, 4], ['GLD', 'The golden tower', 0.5, 4],
  ],
  palace: [
    ['PAL', 'The royal palace', 0.5, 4], ['PMK', 'The Phimeanakas', 0.5, 4], ['ELT', 'The Elephant Terrace', 0.5, 4],
    ['LEP', 'The Leper King Terrace', 0.5, 4], ['PRC', 'A royal procession', 0.5, 4, 'am'], ['AUD', 'The king\'s audience', 0.5, 4, 'am'],
  ],
  angkorWat: [
    ['AWT', 'Angkor Wat', 0.5, 4], ['SNR', 'Sunrise over the towers', 0.5, 4, 'am'], ['CHM', 'The Churning of the Ocean relief', 0.5, 4],
    ['APS', 'The apsaras', 0.5, 4], ['CWY', 'The causeway', 0.5, 4],
  ],
  market: [
    ['MKT', 'The women\'s market', 0.5, 4, 'am'], ['CHN', 'Chinese traders', 0.5, 4], ['RCE', 'Rice from three harvests', 0.5, 4],
    ['SLK', 'Silk and porcelain', 0.5, 4], ['IVR', 'Ivory and kingfisher feathers', 0.5, 4], ['HSE', 'Stilt houses', 0.5, 4],
  ],
  temples: [
    ['TPR', 'Ta Prohm', 0.5, 4], ['PRK', 'Preah Khan', 0.5, 4], ['BKG', 'Phnom Bakheng', 0.5, 4, 'pm'],
    ['BTS', 'Banteay Kdei', 0.5, 4], ['TKV', 'Ta Keo', 0.5, 4], ['NPN', 'Neak Pean', 0.5, 4],
  ],
  barays: [
    ['WBR', 'The West Baray', 0.5, 4], ['EBR', 'The East Baray', 0.5, 4], ['WMB', 'The West Mebon', 0.5, 4],
    ['BTH', 'Bathing in the baray', 0.5, 4, 'pm'], ['SRS', 'Srah Srang', 0.5, 4],
  ],
  dayTrips: [
    ['TSP', 'The Tonle Sap', 1, 4], ['BSR', 'Banteay Srei', 1, 4], ['KBS', 'Kbal Spean', 1, 4], ['KLN', 'Phnom Kulen', 1, 4],
    ['RLS', 'Roluos', 1, 4], ['BML', 'Beng Mealea', 1, 4], ['FSH', 'The fishing villages', 1, 4], ['PHN', 'Phnom Krom', 1, 4],
  ],
  transport: [
    ['$ELE', 'An elephant', 0.5, 4], ['$BOT', 'A boat', 0.5, 4], ['$PLQ', 'A palanquin', 0.5, 4],
  ],
};

export const links = [
  ['angkorThom', 'palace'], ['angkorThom', 'temples'], ['angkorThom', 'market'], ['angkorWat', 'temples'], ['angkorWat', 'market'],
  ['temples', 'barays'], ['palace', 'barays'],
  ['$ELE', 'palace'], ['$ELE', 'BML'], ['$ELE', 'KLN'], ['$ELE', 'KBS'], ['$ELE', 'BSR'], ['$BOT', 'barays'], ['$BOT', 'TSP'],
  ['$BOT', 'FSH'], ['$BOT', 'PHN'], ['$PLQ', 'angkorWat'], ['$PLQ', 'angkorThom'], ['$PLQ', 'RLS'], ['$PLQ', 'BSR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
