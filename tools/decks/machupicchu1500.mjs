// Machu Picchu (1500) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The royal estate of the emperor Pachacuti, a mountain retreat in use for a few generations: the Temple of the Sun,
// the Intihuatana stone, terraces and fountains, and the trails over the passes from Cusco.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MachuPicchu1500Deck',
  title: 'Machu Picchu',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.2 (mean 0.18, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1500,
};

export const areas = {
  sacred: [
    ['TSN', 'The Temple of the Sun', 0.5, 3], ['SOL', 'The June solstice window', 0.5, 2, 'am'], ['INT', 'The Intihuatana', 0.5, 3],
    ['TRW', 'The Temple of the Three Windows', 0.5, 3], ['MTP', 'The Main Temple', 0.5, 3], ['CDR', 'The Temple of the Condor', 0.5, 3],
  ],
  royal: [
    ['RYL', 'The royal residence', 0.5, 3], ['PCH', 'Pachacuti\'s court', 0.5, 3], ['BTH', 'The royal bath', 0.5, 3],
    ['FNT', 'The sixteen fountains', 0.5, 3], ['FST', 'A royal feast', 0.5, 3, 'pm'],
  ],
  terraces: [
    ['AGR', 'The agricultural terraces', 0.5, 3], ['MAZ', 'Maize and potatoes', 0.5, 3], ['STR', 'Storehouses', 0.5, 3],
    ['GRD', 'The guardhouse', 0.5, 3, 'am'], ['FNR', 'The funerary rock', 0.5, 3],
  ],
  plaza: [
    ['PLZ', 'The main plaza', 0.5, 3], ['LLM', 'Llamas grazing', 0.5, 3], ['SCR', 'The Sacred Rock', 0.5, 3],
    ['QYC', 'Quechua music', 0.5, 3, 'pm'], ['CHC', 'Chicha', 0.5, 3, 'pm'],
  ],
  workers: [
    ['WKS', 'The workers\' quarter', 0.5, 3], ['QRY', 'The quarry', 0.5, 3], ['MSN', 'Inca stonemasons', 0.5, 3],
    ['WEV', 'Weavers of the aclla', 0.5, 3], ['MRT', 'Mortars in the stone', 0.5, 3],
  ],
  peaks: [
    ['HNP', 'Huayna Picchu', 0.5, 2, 'am'], ['MOT', 'The Temple of the Moon cave', 0.5, 3], ['MPM', 'Machu Picchu mountain', 0.5, 3],
    ['INB', 'The Inca bridge', 0.5, 3], ['SNG', 'The Sun Gate', 0.5, 3], ['CLD', 'Clouds over the peaks', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['URB', 'The Urubamba river', 1, 3], ['WIN', 'Wiñay Wayna', 1, 3], ['LLC', 'Llactapata', 1, 3], ['OLL', 'Ollantaytambo', 1, 3],
    ['VTC', 'Vitcos', 1, 3], ['PTL', 'Patallacta', 1, 3], ['CHQ', 'Choquequirao', 1, 3], ['SLK', 'Salkantay\'s glaciers', 1, 3],
  ],
  transport: [
    ['$TRL', 'The Inca trail', 0.5, 3], ['$CHQ', 'A chasqui runner', 0.5, 3], ['$LTR', 'The royal litter', 0.5, 1],
  ],
};

export const links = [
  ['sacred', 'royal'], ['sacred', 'plaza'], ['royal', 'terraces'], ['plaza', 'workers'], ['terraces', 'workers'], ['plaza', 'peaks'],
  ['terraces', 'peaks'], ['royal', 'plaza'],
  ['$TRL', 'peaks'], ['$TRL', 'WIN'], ['$TRL', 'PTL'], ['$TRL', 'LLC'], ['$TRL', 'SLK'], ['$CHQ', 'terraces'], ['$CHQ', 'OLL'],
  ['$CHQ', 'VTC'], ['$CHQ', 'CHQ'], ['$LTR', 'royal'], ['$LTR', 'URB'], ['$LTR', 'OLL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
