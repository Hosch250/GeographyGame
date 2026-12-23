// Potosí (1600) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The silver city below the Cerro Rico at 4,000 metres, then one of the largest cities in the world: the mine, the
// mita forced labour that killed many thousands of Andean workers, the royal mint, and wealth and misery side by side.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Potosi1600Deck',
  title: 'Potosí',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.25, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1600,
};

export const areas = {
  cerroRico: [
    ['CRR', 'The Cerro Rico', 0.5, 3], ['MNE', 'The mine shafts', 0.5, 3], ['MTA', 'Mita workers', 0.5, 2, 'am'],
    ['TIO', 'El Tío, lord of the mine', 0.5, 3], ['COC', 'Coca leaves', 0.5, 3], ['LDR', 'Rawhide ladders', 0.5, 3],
  ],
  ingenios: [
    ['ING', 'The ingenios mills', 0.5, 4], ['MRC', 'Mercury amalgamation', 0.5, 3], ['RVR', 'The Ribera', 0.5, 3],
    ['LAG', 'The dammed lagoons', 0.5, 3], ['WHL', 'Water wheels', 0.5, 3],
  ],
  mint: [
    ['MNT', 'The royal mint', 0.5, 3], ['CBS', 'Silver cobs', 0.5, 2, 'am'], ['ROY', 'The royal fifth', 0.5, 3],
    ['TRS', 'The treasury', 0.5, 3], ['ASY', 'The assayers', 0.5, 3],
  ],
  plaza: [
    ['PLZ', 'The main plaza', 0.5, 3], ['CAB', 'The cabildo', 0.5, 3], ['CTH', 'The church', 0.5, 3],
    ['MKT', 'The Indian market', 0.5, 3, 'am'], ['FST', 'A silver-paved festival', 0.5, 3, 'pm'], ['BLL', 'Bullfights', 0.5, 3, 'pm'],
  ],
  parishes: [
    ['PRS', 'The Indian parishes', 0.5, 3], ['SFR', 'San Francisco church', 0.5, 3], ['SLR', 'San Lorenzo', 0.5, 3],
    ['TVN', 'Taverns and gambling', 0.5, 3, 'pm'], ['THR', 'The theatre', 0.5, 3, 'pm'], ['VIC', 'Vicuña and Vascongado feuds', 0.5, 3],
  ],
  market: [
    ['CTN', 'Cloth from Europe', 0.5, 3], ['SLK', 'Silk from China via Manila', 0.5, 3], ['LLM', 'Llama trains', 0.5, 3],
    ['SLT', 'Salt and wine', 0.5, 3], ['WOM', 'Women traders', 0.5, 3],
  ],
  dayTrips: [
    ['TRP', 'Tarapaya hot lake', 1, 2], ['CHQ', 'La Plata', 1, 2], ['PRC', 'Porco\'s old mines', 1, 2], ['UYN', 'The Uyuni salt flat', 1, 2],
    ['CTC', 'Cantumarca', 1, 2], ['KMR', 'The Kari Kari lakes', 1, 2], ['VLS', 'The valleys of wine', 1, 2], ['ALT', 'The altiplano', 1, 2],
  ],
  transport: [
    ['$LLM', 'A llama caravan', 0.5, 3], ['$MUL', 'A mule train', 0.5, 2], ['$HRS', 'A horse', 0.5, 2],
  ],
};

export const links = [
  ['cerroRico', 'ingenios'], ['ingenios', 'mint'], ['mint', 'plaza'], ['plaza', 'parishes'], ['plaza', 'market'],
  ['parishes', 'cerroRico'], ['market', 'parishes'], ['ingenios', 'parishes'],
  ['$LLM', 'market'], ['$LLM', 'UYN'], ['$LLM', 'ALT'], ['$LLM', 'PRC'], ['$MUL', 'CHQ'], ['$MUL', 'VLS'], ['$MUL', 'ingenios'],
  ['$MUL', 'KMR'], ['$HRS', 'TRP'], ['$HRS', 'plaza'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
