// Angkor (1296) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The Khmer capital the year the Chinese envoy Zhou Daguan arrived and stayed a year: Angkor Thom and the Bayon's
// faces, Angkor Wat, the great barays, royal processions, markets run by women, and the Tonle Sap.
// Source: Zhou Daguan, A Record of Cambodia: The Land and Its People.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Angkor1296Deck',
  title: 'Angkor',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.6 (mean 0.85, 1.0% of games stalled; 200 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1296,
};

export const areas = {
  angkorThom: [
    ['BYN', 'The Bayon', 0.5, 2], ['FCE', 'The stone faces', 0.5, 2], ['SGT', 'The south gate', 0.5, 2],
    ['BPH', 'The Baphuon', 0.5, 2], ['MOA', 'The moat', 0.5, 2], ['GLD', 'The golden tower', 0.5, 2],
    ['PPL', 'Preah Palilay', 0.5, 2],
    ['TPN', 'Tep Pranam', 0.5, 2],
    ['VGT', 'The Victory gate', 0.5, 2],
  ],
  palace: [
    ['PAL', 'The royal palace', 0.5, 2], ['PMK', 'The Phimeanakas', 0.5, 1], ['ELT', 'The Elephant Terrace', 0.5, 2],
    ['LEP', 'The Leper King Terrace', 0.5, 1], ['PRC', 'A royal procession', 0.5, 1, 'am'], ['AUD', 'The king\'s audience', 0.5, 1, 'am'],
  ],
  angkorWat: [
    ['AWT', 'Angkor Wat', 0.5, 1], ['SNR', 'Sunrise over the towers', 0.5, 1, 'am'], ['CHM', 'The Churning of the Ocean relief', 0.5, 2],
    ['APS', 'The apsaras', 0.5, 1], ['CWY', 'The causeway', 0.5, 1],
  ],
  market: [
    ['MKT', 'The women\'s market', 0.5, 1, 'am'], ['CHN', 'Chinese traders', 0.5, 1], ['RCE', 'Rice from three harvests', 0.5, 1],
    ['SLK', 'Silk and porcelain', 0.5, 1], ['IVR', 'Ivory and kingfisher feathers', 0.5, 1], ['HSE', 'Stilt houses', 0.5, 1],
  ],
  temples: [
    ['TPR', 'Ta Prohm', 0.5, 1], ['PRK', 'Preah Khan', 0.5, 1], ['BKG', 'Phnom Bakheng', 0.5, 1, 'pm'],
    ['BTS', 'Banteay Kdei', 0.5, 2], ['TKV', 'Ta Keo', 0.5, 1], ['NPN', 'Neak Pean', 0.5, 1],
  ],
  barays: [
    ['WBR', 'The West Baray', 0.5, 1], ['EBR', 'The East Baray', 0.5, 2], ['WMB', 'The West Mebon', 0.5, 1],
    ['BTH', 'Bathing in the baray', 0.5, 1, 'pm'], ['SRS', 'Srah Srang', 0.5, 1],
  ],
  dayTrips: [
    ['TSP', 'The Tonle Sap', 1, 2], ['BSR', 'Banteay Srei', 1, 2], ['KBS', 'Kbal Spean', 1, 2], ['KLN', 'Phnom Kulen', 1, 2],
    ['RLS', 'Roluos', 1, 2], ['BML', 'Beng Mealea', 1, 2], ['FSH', 'The fishing villages', 1, 2], ['PHN', 'Phnom Krom', 1, 2],
  ],
  eastTemples: [
    ['THM', 'Thommanon and Chau Say Tevoda', 0.5, 2],
    ['TSM', 'Ta Som', 0.5, 2],
    ['PRP', 'Pre Rup', 0.5, 2],
    ['EMB', 'The East Mebon', 0.5, 1],
    ['PKV', 'Prasat Kravan', 0.5, 2],
    ['BSM', 'Banteay Samré', 0.5, 2],
  ],
  transport: [
    ['$ELE', 'An elephant', 0.5, 2], ['$BOT', 'A boat', 0.5, 1], ['$PLQ', 'A palanquin', 0.5, 1],
  ],
};

export const links = [
  ['PPL', 'LEP'], ['TPN', 'PRC'], ['SGT', 'BKG'], ['VGT', 'TKV'], ['VGT', 'CHN'], ['FCE', 'MKT'], ['CWY', 'BKG'],
  ['CHM', 'TPR'], ['CHM', 'RCE'], ['APS', 'HSE'], ['BTS', 'SRS'], ['NPN', 'EBR'], ['PRC', 'SRS'], ['ELT', 'EBR'],
  ['$ELE', 'PRC'], ['$ELE', 'BML'], ['$ELE', 'KLN'], ['$ELE', 'KBS'], ['$ELE', 'BSR'], ['$BOT', 'BTH'], ['$BOT', 'TSP'],
  ['$BOT', 'FSH'], ['$BOT', 'PHN'], ['$PLQ', 'CHM'], ['$PLQ', 'VGT'], ['$PLQ', 'RLS'], ['$PLQ', 'BSR'], ['EMB', 'EBR'],
  ['PRP', 'SRS'], ['THM', 'TKV'], ['PKV', 'BTS'], ['VGT', 'THM'], ['VGT', '$ELE'], ['BSM', 'BML'], ['BSM', '$ELE'],
  ['PRP', '$PLQ'],
  // retune: transport lines and new links
  ['TPN', 'LEP'], ['PPL', 'PMK'], ['TPN', 'AUD'], ['PPL', 'PAL'], ['BPH', 'PAL'], ['BPH', 'ELT'], ['FCE', 'ELT'],
  ['BYN', 'ELT'], ['BPH', 'AUD'], ['GLD', 'ELT'], ['FCE', 'AUD'], ['BYN', 'AUD'],
  // retune: transport lines and new links
  ['TSP', 'CWY'], ['PHN', 'CWY'], ['KBS', 'TSM'], ['KLN', 'TSM'], ['RLS', 'BSM'], ['FSH', 'PKV'],
  // retune: transport lines and new links
  ['GLD', 'AUD'], ['BYN', 'PRC'], ['GLD', 'PRC'], ['ELT', 'MKT'],
  // retune: transport lines and new links
  ['PAL', 'MKT'],
  // retune: transport lines and new links
  ['BPH', 'PMK'], ['TPN', 'PAL'], ['PPL', 'ELT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
