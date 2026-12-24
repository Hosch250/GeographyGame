// Machu Picchu (1500) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The royal estate of the emperor Pachacuti, a mountain retreat in use for a few generations: the Temple of the Sun,
// the Intihuatana stone, terraces and fountains, and the trails over the passes from Cusco.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MachuPicchu1500Deck',
  title: 'Machu Picchu',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.7 (mean 1.00, 1.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1500,
};

export const areas = {
  sacred: [
    ['TSN', 'The Temple of the Sun', 0.5, 2], ['SOL', 'The June solstice window', 0.5, 2, 'am'], ['INT', 'The Intihuatana', 0.5, 2],
    ['TRW', 'The Temple of the Three Windows', 0.5, 2], ['MTP', 'The Main Temple', 0.5, 2], ['CDR', 'The Temple of the Condor', 0.5, 2],
    ['SAC', 'The Sacristy', 0.5, 2],
    ['RTB', 'The Royal Tomb', 0.5, 2],
  ],
  royal: [
    ['RYL', 'The royal residence', 0.5, 2], ['PCH', 'Pachacuti\'s court', 0.5, 2], ['BTH', 'The royal bath', 0.5, 2],
    ['FNT', 'The sixteen fountains', 0.5, 2], ['FST', 'A royal feast', 0.5, 2, 'pm'],
    ['TRP', 'The Three Doorways', 0.5, 2],
    ['IMC', 'Intimachay', 0.5, 2],
  ],
  terraces: [
    ['AGR', 'The agricultural terraces', 0.5, 2], ['MAZ', 'Maize and potatoes', 0.5, 2], ['STR', 'Storehouses', 0.5, 1],
    ['GRD', 'The guardhouse', 0.5, 1, 'am'], ['FNR', 'The funerary rock', 0.5, 1],
  ],
  plaza: [
    ['PLZ', 'The main plaza', 0.5, 2], ['LLM', 'Llamas grazing', 0.5, 2], ['SCR', 'The Sacred Rock', 0.5, 1],
    ['QYC', 'Quechua music', 0.5, 1, 'pm'], ['CHC', 'Chicha', 0.5, 1, 'pm'],
  ],
  workers: [
    ['WKS', 'The workers\' quarter', 0.5, 1], ['QRY', 'The quarry', 0.5, 2], ['MSN', 'Inca stonemasons', 0.5, 2],
    ['WEV', 'Weavers of the aclla', 0.5, 1], ['MRT', 'Mortars in the stone', 0.5, 1],
  ],
  peaks: [
    ['HNP', 'Huayna Picchu', 0.5, 1, 'am'], ['MOT', 'The Temple of the Moon cave', 0.5, 2], ['MPM', 'Machu Picchu mountain', 0.5, 2],
    ['INB', 'The Inca bridge', 0.5, 2], ['SNG', 'The Sun Gate', 0.5, 2], ['CLD', 'Clouds over the peaks', 0.5, 1, 'pm'],
    ['HCP', 'Huchuy Picchu', 0.5, 2],
    ['PTC', 'Putucusi', 0.5, 2],
  ],
  dayTrips: [
    ['LLC', 'Llactapata', 1, 2], ['OLL', 'Ollantaytambo', 1, 2],
    ['VTC', 'Vitcos', 1, 2], ['PTL', 'Patallacta', 1, 1], ['CHQ', 'Choquequirao', 1, 2], ['SLK', 'Salkantay\'s glaciers', 1, 2],
  ],
  urb: [['URB', 'The Urubamba river', 1, 1]],
  win: [['WIN', 'Wiñay Wayna', 1, 1]],
  incaTrail: [
    ['RNK', 'Runkurakay', 0.5, 1],
    ['SYM', 'Sayacmarca', 0.5, 1],
    ['PHY', 'Phuyupatamarca', 0.5, 1],
  ],
  transport: [
    ['$TRL', 'The Inca trail', 0.5, 2], ['$CHQ', 'A chasqui runner', 0.5, 1], ['$LTR', 'The royal litter', 0.5, 1],
  ],
};

export const links = [
  ['SOL', 'RYL'], ['TSN', 'FST'], ['TSN', 'QYC'], ['TRW', 'PLZ'], ['FNT', 'MAZ'], ['BTH', 'AGR'], ['QYC', 'MSN'],
  ['PLZ', 'QRY'], ['MAZ', 'QRY'], ['AGR', 'MSN'], ['SCR', 'CLD'], ['LLM', 'INB'], ['STR', 'INB'], ['MAZ', 'CLD'],
  ['FST', 'QYC'], ['RYL', 'PLZ'], ['$TRL', 'SNG'], ['$TRL', 'WIN'], ['$TRL', 'PTL'], ['$TRL', 'LLC'], ['$TRL', 'SLK'],
  ['$CHQ', 'AGR'], ['$CHQ', 'OLL'], ['$CHQ', 'VTC'], ['$CHQ', 'CHQ'], ['$LTR', 'PCH'], ['$LTR', 'URB'], ['$LTR', 'OLL'],
  // retune: transport lines and new links
  ['TRW', 'QRY'], ['SOL', 'PCH'], ['SOL', 'BTH'], ['TSN', 'RYL'], ['TSN', 'BTH'], ['TSN', 'PCH'], ['SOL', 'FST'],
  ['MTP', 'QRY'], ['TRW', 'MSN'], ['PLZ', 'MSN'], ['LLM', 'MSN'], ['FST', 'QRY'],
  // retune: transport lines and new links
  ['URB', 'INB'], ['WIN', 'SNG'], ['LLC', 'INB'], ['VTC', 'INB'], ['PTL', 'SNG'], ['CHQ', 'INB'], ['SLK', 'SNG'],
  // retune: transport lines and new links
  ['URB', 'PTC'], ['URB', 'HNP'],
  // retune: transport lines and new links
  ['WIN', 'URB'],
  // retune: transport lines and new links
  ['RNK', 'PTL'], ['PHY', 'WIN'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
