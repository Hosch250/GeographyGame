// Potosí (1600) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The silver city below the Cerro Rico at 4,000 metres, then one of the largest cities in the world: the mine, the
// mita forced labour that killed many thousands of Andean workers, the royal mint, and wealth and misery side by side.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Potosi1600Deck',
  title: 'Potosí',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.94, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1600,
};

export const areas = {
  cerroRico: [
    ['CRR', 'The Cerro Rico', 0.5, 2], ['MNE', 'The mine shafts', 0.5, 2], ['MTA', 'Mita workers', 0.5, 1, 'am'],
    ['TIO', 'El Tío, lord of the mine', 0.5, 2], ['COC', 'Coca leaves', 0.5, 2], ['LDR', 'Rawhide ladders', 0.5, 2],
  ],
  ingenios: [
    ['ING', 'The ingenios mills', 0.5, 2], ['MRC', 'Mercury amalgamation', 0.5, 2], ['RVR', 'The Ribera', 0.5, 2],
    ['LAG', 'The dammed lagoons', 0.5, 2], ['WHL', 'Water wheels', 0.5, 1],
  ],
  mint: [
    ['MNT', 'The royal mint', 0.5, 1], ['CBS', 'Silver cobs', 0.5, 1, 'am'], ['ROY', 'The royal fifth', 0.5, 2],
    ['TRS', 'The treasury', 0.5, 2], ['ASY', 'The assayers', 0.5, 1],
  ],
  plaza: [
    ['PLZ', 'The main plaza', 0.5, 1], ['CAB', 'The cabildo', 0.5, 2], ['CTH', 'The church', 0.5, 2],
    ['MKT', 'The Indian market', 0.5, 2, 'am'], ['FST', 'A silver-paved festival', 0.5, 1, 'pm'], ['BLL', 'Bullfights', 0.5, 1, 'pm'],
  ],
  parishes: [
    ['PRS', 'The Indian parishes', 0.5, 2], ['SFR', 'San Francisco church', 0.5, 2], ['SLR', 'San Lorenzo', 0.5, 1],
    ['TVN', 'Taverns and gambling', 0.5, 1, 'pm'], ['THR', 'The theatre', 0.5, 2, 'pm'], ['VIC', 'Vicuña and Vascongado feuds', 0.5, 2],
  ],
  market: [
    ['CTN', 'Cloth from Europe', 0.5, 1], ['SLK', 'Silk from China via Manila', 0.5, 2], ['LLM', 'Llama trains', 0.5, 2],
    ['SLT', 'Salt and wine', 0.5, 2], ['WOM', 'Women traders', 0.5, 2],
  ],
  dayTrips: [
    ['TRP', 'Tarapaya hot lake', 1, 2], ['CHQ', 'La Plata', 1, 2], ['PRC', 'Porco\'s old mines', 1, 2], ['UYN', 'The Uyuni salt flat', 1, 2],
    ['VLS', 'The valleys of wine', 1, 2], ['ALT', 'The altiplano', 1, 2],
  ],
  ctc: [['CTC', 'Cantumarca', 0.5, 1]],
  kmr: [['KMR', 'The Kari Kari lakes', 0.5, 1]],
  transport: [
    ['$LLM', 'A llama caravan', 0.5, 1], ['$MUL', 'A mule train', 0.5, 1], ['$HRS', 'A horse', 0.5, 1],
  ],
};

export const links = [
  ['COC', 'RVR'], ['MTA', 'WHL'], ['MRC', 'TRS'], ['ING', 'ROY'], ['TRS', 'FST'], ['ROY', 'CAB'], ['FST', 'VIC'],
  ['CAB', 'THR'], ['MKT', 'WOM'], ['BLL', 'CTN'], ['SFR', 'COC'], ['VIC', 'MTA'], ['WOM', 'VIC'], ['LLM', 'SFR'],
  ['MRC', 'SFR'], ['ING', 'VIC'], ['$LLM', 'SLT'], ['$LLM', 'UYN'], ['$LLM', 'ALT'], ['$LLM', 'PRC'], ['$MUL', 'CHQ'],
  ['$MUL', 'VLS'], ['$MUL', 'LAG'], ['$MUL', 'KMR'], ['$HRS', 'TRP'], ['$HRS', 'CTH'],
  // retune: transport lines and new links
  ['MKT', 'CTN'], ['MKT', 'SLK'], ['TRS', 'THR'], ['FST', 'THR'], ['BLL', 'VIC'], ['CAB', 'VIC'], ['PLZ', 'THR'],
  ['MKT', 'SLT'], ['ROY', 'THR'], ['MKT', 'LLM'], ['MNT', 'THR'], ['CTH', 'WOM'],
  // retune: transport lines and new links
  ['TRP', 'PRS'], ['CHQ', 'SFR'], ['PRC', 'CRR'], ['UYN', 'CRR'], ['CTC', 'COC'], ['CTC', 'MTA'], ['KMR', 'LAG'],
  ['VLS', 'LAG'], ['ALT', 'PRS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
