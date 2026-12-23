// Chan Chan (1450) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The adobe capital of the Chimú kingdom on Peru's north coast, some twenty years before the Incas conquered it: the
// walled royal compounds (ciudadelas) with friezes of fish and birds, sunken gardens, and the sea and desert around it.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ChanChan1450Deck',
  title: 'Chan Chan',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.27, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1450,
};

export const areas = {
  tschudi: [
    ['TSC', 'The Nik An compound', 0.5, 4], ['FRZ', 'Fish and bird friezes', 0.5, 4], ['AUD', 'The audience courts', 0.5, 4, 'am'],
    ['WCH', 'The wachaque sunken pond', 0.5, 4], ['BRL', 'The royal burial platform', 0.5, 2],
  ],
  rivero: [
    ['RVR', 'The Rivero compound', 0.5, 4], ['STR', 'Storerooms', 0.5, 4], ['WAL', 'Nine-metre adobe walls', 0.5, 4],
    ['KNG', 'The Chimú king Minchancaman', 0.5, 4], ['OFR', 'Spondylus shell offerings', 0.5, 4],
  ],
  barrios: [
    ['BRR', 'Artisans\' barrios', 0.5, 4], ['MTL', 'Metalworkers', 0.5, 4], ['GLD', 'Gold and silver beakers', 0.5, 3],
    ['TXT', 'Cotton weavers', 0.5, 4], ['FTH', 'Featherwork', 0.5, 4], ['PTT', 'Black pottery', 0.5, 4, 'am'],
  ],
  huacas: [
    ['DRG', 'Huaca del Dragón', 0.5, 4], ['ESM', 'Huaca Esmeralda', 0.5, 4], ['RNB', 'The rainbow frieze', 0.5, 4],
    ['MON', 'Moon worship', 0.5, 4, 'pm'], ['TKY', 'Huaca Takaynamo', 0.5, 4],
  ],
  coast: [
    ['BCH', 'The beach', 0.5, 4], ['CBL', 'Caballitos de totora reed boats', 0.5, 4, 'am'], ['FSH', 'Fishermen\'s catch', 0.5, 4],
    ['GUA', 'Guano islands', 0.5, 4], ['SNS', 'Sunset over the Pacific', 0.5, 4, 'pm'], ['TOT', 'Totora reed beds', 0.5, 4],
  ],
  fields: [
    ['CNL', 'The irrigation canals', 0.5, 4], ['FLD', 'Maize and cotton fields', 0.5, 4], ['WCQ', 'Sunken gardens', 0.5, 4],
    ['CHC', 'Chicha brewing', 0.5, 4, 'pm'], ['MKT', 'The market', 0.5, 4, 'am'],
  ],
  dayTrips: [
    ['SOL', 'Huaca del Sol', 1, 4], ['LUN', 'Huaca de la Luna', 1, 4], ['CAO', 'El Brujo', 1, 4], ['LMB', 'Lambayeque\'s pyramids', 1, 4],
    ['CNT', 'The Intervalley Canal', 1, 4], ['FRT', 'The Paramonga fortress', 1, 4], ['SRR', 'The Moche valley', 1, 4],
    ['DST', 'The desert road', 1, 4],
  ],
  transport: [
    ['$BLS', 'A balsa raft', 0.5, 4], ['$LLM', 'A llama caravan', 0.5, 4], ['$LTR', 'A litter', 0.5, 4],
  ],
};

export const links = [
  ['tschudi', 'rivero'], ['tschudi', 'barrios'], ['rivero', 'barrios'], ['barrios', 'huacas'], ['barrios', 'fields'],
  ['coast', 'fields'], ['huacas', 'fields'], ['tschudi', 'coast'],
  ['$BLS', 'coast'], ['$BLS', 'GUA'], ['$BLS', 'CAO'], ['$LLM', 'fields'], ['$LLM', 'SOL'], ['$LLM', 'LUN'], ['$LLM', 'FRT'],
  ['$LLM', 'LMB'], ['$LLM', 'DST'], ['$LTR', 'tschudi'], ['$LTR', 'rivero'], ['$LTR', 'CNT'], ['$LTR', 'SRR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
