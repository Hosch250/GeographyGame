// Chan Chan (1450) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The adobe capital of the Chimú kingdom on Peru's north coast, some twenty years before the Incas conquered it: the
// walled royal compounds (ciudadelas) with friezes of fish and birds, sunken gardens, and the sea and desert around it.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ChanChan1450Deck',
  title: 'Chan Chan',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 3.7 (mean 1.23, 2.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1450,
};

export const areas = {
  tschudi: [
    ['TSC', 'The Nik An compound', 0.5, 2], ['FRZ', 'Fish and bird friezes', 0.5, 2], ['AUD', 'The audience courts', 0.5, 1, 'am'],
    ['WCH', 'The wachaque sunken pond', 0.5, 2], ['BRL', 'The royal burial platform', 0.5, 2],
    ['GCH', 'The Gran Chimú compound', 0.5, 2],
    ['LAB', 'The Laberinto compound', 0.5, 2],
  ],
  rivero: [
    ['RVR', 'The Rivero compound', 0.5, 2], ['STR', 'Storerooms', 0.5, 2], ['WAL', 'Nine-metre adobe walls', 0.5, 2],
    ['KNG', 'The Chimú king Minchancaman', 0.5, 2], ['OFR', 'Spondylus shell offerings', 0.5, 2],
    ['UHL', 'The Uhle compound', 0.5, 2],
    ['CHY', 'The Chayhuac compound', 0.5, 2],
    ['VEL', 'The Velarde compound', 0.5, 2],
  ],
  barrios: [
    ['BRR', 'Artisans\' barrios', 0.5, 2], ['MTL', 'Metalworkers', 0.5, 2], ['GLD', 'Gold and silver beakers', 0.5, 2],
    ['TXT', 'Cotton weavers', 0.5, 1], ['FTH', 'Featherwork', 0.5, 2], ['PTT', 'Black pottery', 0.5, 1, 'am'],
  ],
  huacas: [
    ['DRG', 'Huaca del Dragón', 0.5, 1], ['ESM', 'Huaca Esmeralda', 0.5, 1], ['RNB', 'The rainbow frieze', 0.5, 1],
    ['MON', 'Moon worship', 0.5, 1, 'pm'], ['TKY', 'Huaca Takaynamo', 0.5, 2],
  ],
  coast: [
    ['BCH', 'The beach', 0.5, 2], ['CBL', 'Caballitos de totora reed boats', 0.5, 1, 'am'], ['FSH', 'Fishermen\'s catch', 0.5, 2],
    ['GUA', 'Guano islands', 0.5, 2], ['SNS', 'Sunset over the Pacific', 0.5, 1, 'pm'], ['TOT', 'Totora reed beds', 0.5, 1],
    ['HCH', 'Huanchaco', 0.5, 2],
  ],
  fields: [
    ['CNL', 'The irrigation canals', 0.5, 1], ['FLD', 'Maize and cotton fields', 0.5, 2], ['WCQ', 'Sunken gardens', 0.5, 1],
    ['CHC', 'Chicha brewing', 0.5, 1, 'pm'], ['MKT', 'The market', 0.5, 1, 'am'],
  ],
  dayTrips: [
    ['CAO', 'El Brujo', 1, 2], ['LMB', 'Lambayeque\'s pyramids', 1, 2],
    ['CNT', 'The Intervalley Canal', 1, 2], ['FRT', 'The Paramonga fortress', 1, 2], ['SRR', 'The Moche valley', 1, 2],
    ['DST', 'The desert road', 1, 2],
  ],
  sol: [['SOL', 'Huaca del Sol', 1, 1]],
  lun: [['LUN', 'Huaca de la Luna', 1, 1]],
  transport: [
    ['$BLS', 'A balsa raft', 0.5, 2], ['$LLM', 'A llama caravan', 0.5, 2], ['$LTR', 'A litter', 0.5, 1],
  ],
};

export const links = [
  ['AUD', 'WAL'], ['BRL', 'STR'], ['AUD', 'PTT'], ['BRL', 'MTL'], ['WAL', 'FTH'], ['STR', 'BRR'], ['FTH', 'TKY'],
  ['GLD', 'ESM'], ['PTT', 'CHC'], ['FTH', 'MKT'], ['FSH', 'CHC'], ['BCH', 'MKT'], ['TKY', 'WCQ'], ['MON', 'CNL'],
  ['WCH', 'FSH'], ['TSC', 'BCH'], ['$BLS', 'GUA'], ['$BLS', 'CAO'], ['$LLM', 'FLD'], ['$LLM', 'SOL'], ['$LLM', 'LUN'],
  ['$LLM', 'FRT'], ['$LLM', 'LMB'], ['$LLM', 'DST'], ['$LTR', 'FRZ'], ['$LTR', 'OFR'], ['$LTR', 'CNT'], ['$LTR', 'SRR'],
  // retune: transport lines and new links
  ['MTL', 'CHC'], ['GLD', 'CHC'], ['TXT', 'CHC'], ['BRR', 'CHC'], ['BRR', 'MKT'], ['TXT', 'MKT'], ['GLD', 'MKT'],
  ['MTL', 'MKT'], ['FTH', 'CHC'], ['PTT', 'MKT'], ['STR', 'FTH'], ['OFR', 'FTH'],
  // retune: transport lines and new links
  ['SOL', 'FLD'], ['LUN', 'FLD'], ['CAO', 'CBL'], ['LMB', 'CBL'], ['CNT', 'CBL'], ['FRT', 'CBL'], ['SRR', 'FLD'],
  ['DST', 'FLD'],
  // retune: transport lines and new links
  ['SOL', 'LUN'], ['SOL', 'SRR'], ['LUN', 'SRR'],
  // retune: transport lines and new links
  ['CAO', 'HCH'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['FTH', 'CHC'], ['PTT', 'MKT'], ['STR', 'FTH'], ['OFR', 'FTH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
