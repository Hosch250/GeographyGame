// Switzerland destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Zurich (ZRH) and Geneva (GVA) are the hubs; SBB trains reach every valley, the panorama trains cross the Alps, and lake steamers ply the big lakes.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SwitzerlandDeck',
  title: 'Switzerland',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 5.0 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  zurich: [
    ['ZRH', 'Zurich Airport', 0.5, 1],
    ['ZAL', 'Zurich Altstadt', 0.5, 1],
    ['BAH', 'Bahnhofstrasse', 0.5, 1],
    ['LAK', 'Lake Zurich swim', 0.5, 1],
    ['UET', 'Uetliberg', 0.5, 1],
    ['KHZ', 'Kunsthaus Zürich', 0.5, 1],
    ['LIN', 'Lindt Home of Chocolate', 0.5, 1],
    ['RHF', 'Rhine Falls', 1, 1],
    ['STE', 'Stein am Rhein', 1, 1],
  ],
  centralSwitzerland: [
    ['LUZ', 'Lucerne\'s Chapel Bridge', 0.5, 2],
    ['TRA', 'Swiss Museum of Transport', 0.5, 1],
    ['LIO', 'Lion Monument', 0.5, 1],
    ['PIL', 'Mount Pilatus', 1, 1],
    ['RIG', 'Mount Rigi', 1, 1],
    ['TIT', 'Mount Titlis', 1, 1],
    ['STO', 'Stoos ridge', 1, 1],
    ['ENG', 'Engelberg', 1, 1],
  ],
  berneseOberland: [
    ['INT', 'Interlaken', 0.5, 2],
    ['PAR', 'Paragliding over Interlaken', 0.5, 1],
    ['JUN', 'Jungfraujoch', 1, 2],
    ['GRI', 'Grindelwald First', 1, 2],
    ['LAU', 'Lauterbrunnen Valley', 1, 2],
    ['MUR', 'Mürren', 1, 1],
    ['SCH', 'Schilthorn', 1, 1],
    ['WEN', 'Wengen', 1, 2],
    ['OES', 'Oeschinensee', 1, 1],
    ['BRI', 'Brienz and Giessbach Falls', 1, 2],
    ['THU', 'Thun Castle', 0.5, 1],
    ['TRU', 'Trümmelbach Falls', 0.5, 2],
  ],
  bernAndThePlateau: [
    ['BER', 'Bern\'s old town', 1, 2],
    ['BEA', 'Bern bear park', 0.5, 1],
    ['AAR', 'Aare river float', 0.5, 1],
    ['EIN', 'Einstein House', 0.5, 1],
    ['GRU', 'Gruyères cheese and castle', 1, 1],
    ['EMM', 'Emmental cheese', 1, 1],
    ['MUT', 'Murten', 1, 1],
  ],
  lakeGeneva: [
    ['GVA', 'Geneva Airport', 0.5, 2],
    ['JET', 'Geneva\'s Jet d\'Eau', 0.5, 1],
    ['CER', 'CERN', 0.5, 1],
    ['UNP', 'Palais des Nations', 0.5, 1],
    ['LOM', 'Lausanne Olympic Museum', 0.5, 1],
    ['LAV', 'Lavaux vineyards', 1, 1],
    ['MON', 'Montreux', 1, 2],
    ['CHI', 'Château de Chillon', 0.5, 2],
    ['CAI', 'Caux and Rochers-de-Naye', 1, 1],
  ],
  valais: [
    ['ZER', 'Zermatt and the Matterhorn', 1, 1],
    ['GOR', 'Gornergrat', 1, 1],
    ['GLP', 'Matterhorn Glacier Paradise', 1, 1],
    ['SAA', 'Saas-Fee', 1, 1],
    ['ALE', 'Aletsch Glacier', 1, 1],
    ['VER', 'Verbier', 1, 1],
    ['LEU', 'Leukerbad thermal baths', 1, 1],
  ],
  graubundenAndTicino: [
    ['STM', 'St Moritz', 1, 2],
    ['DAV', 'Davos', 1, 2],
    ['BEM', 'Bernina Pass', 1, 2],
    ['LAN', 'Landwasser Viaduct', 0.5, 2],
    ['NAT', 'Swiss National Park', 1, 1],
    ['VAL', 'Vals thermal baths', 1, 1],
    ['LUG', 'Lugano', 1, 2],
    ['LOC', 'Locarno', 1, 1],
    ['VEZ', 'Verzasca Valley', 1, 1],
    ['BEL', 'Bellinzona castles', 1, 2],
  ],
  experiences: [
    ['FON', 'Fondue', 0.5, 1, 'pm'],
    ['SKI', 'Ski day', 1, 1],
  ],
  transport: [
    ['$GEX', 'Glacier Express', 0.5, 1],
    ['$BEX', 'Bernina Express', 0.5, 1],
    ['$GPX', 'GoldenPass Express', 0.5, 1],
    ['$SBB', 'SBB train', 0.5, 2],
    ['$BOA', 'Lake steamer', 0.5, 1],
  ],
};

export const links = [
  // Zurich
  ['ZRH', 'ZAL'], ['ZAL', 'BAH'], ['BAH', 'LAK'], ['LAK', 'LIN'], ['ZAL', 'KHZ'], ['BAH', 'UET'], ['ZRH', 'RHF'],
  ['RHF', 'STE'],
  // central Switzerland
  ['LUZ', 'LIO'], ['LUZ', 'TRA'], ['LUZ', 'PIL'], ['LUZ', 'RIG'], ['RIG', 'STO'], ['LUZ', 'ENG'], ['ENG', 'TIT'],
  ['ZAL', 'LUZ'],
  // the Bernese Oberland
  ['INT', 'PAR'], ['INT', 'BRI'], ['INT', 'THU'], ['INT', 'LAU'], ['LAU', 'TRU'], ['LAU', 'WEN'], ['WEN', 'JUN'],
  ['JUN', 'GRI'], ['LAU', 'MUR'], ['MUR', 'SCH'], ['THU', 'OES'], ['BRI', 'LUZ'],
  // Bern and the Plateau
  ['BER', 'BEA'], ['BER', 'AAR'], ['BER', 'EIN'], ['BER', 'EMM'], ['BER', 'MUT'], ['MUT', 'GRU'], ['THU', 'BER'],
  ['ZAL', 'BER'],
  // Lake Geneva
  ['GVA', 'JET'], ['JET', 'UNP'], ['UNP', 'CER'], ['JET', 'LOM'], ['LOM', 'LAV'], ['LAV', 'MON'], ['MON', 'CHI'],
  ['MON', 'CAI'], ['GRU', 'MON'],
  // the Valais
  ['ZER', 'GOR'], ['ZER', 'GLP'], ['SAA', 'ZER'], ['LEU', 'ALE'], ['ALE', 'ZER'], ['VER', 'MON'], ['VER', 'LEU'],
  ['OES', 'LEU'],
  // Graubünden and Ticino
  ['LUZ', 'BEL'], ['ZRH', 'DAV'], ['STM', 'BEM'], ['BEM', 'LAN'], ['LAN', 'DAV'], ['STM', 'NAT'], ['VAL', 'DAV'],
  ['LUG', 'BEL'], ['BEL', 'LOC'], ['LOC', 'VEZ'], ['BEL', 'BEM'],
  // experiences
  ['FON', 'GRU'], ['SKI', 'ZER'],
  // transport
  ['$GEX', 'ZER'], ['$GEX', 'ALE'], ['$GEX', 'STM'], ['$GEX', 'DAV'], ['$BEX', 'STM'], ['$BEX', 'BEM'],
  ['$BEX', 'LUG'], ['$GPX', 'MON'], ['$GPX', 'INT'], ['$GPX', 'LUZ'], ['$SBB', 'ZRH'], ['$SBB', 'ZAL'],
  ['$SBB', 'LUZ'], ['$SBB', 'BER'], ['$SBB', 'INT'], ['$SBB', 'GVA'], ['$SBB', 'LOM'], ['$SBB', 'LUG'],
  ['$SBB', 'ZER'], ['$BOA', 'LUZ'], ['$BOA', 'INT'], ['$BOA', 'BRI'], ['$BOA', 'THU'], ['$BOA', 'LOM'],
  ['$BOA', 'MON'], ['$BOA', 'CHI'], ['$BOA', 'LUG'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['INT', 'THU'], ['BRI', 'INT'], ['BRI', 'LUZ'], ['INT', 'OES'], ['LUZ', 'ZAL'], ['PAR', 'THU'], ['DAV', 'LUG'], ['INT', 'JUN'],
  ['GRI', 'LAU'], ['MUR', 'SCH'], ['OES', 'WEN'], ['BRI', 'THU'], ['LOM', 'MON'], ['LUG', 'STM'], ['INT', 'TRU'], ['BEL', 'LUZ'],
  ['ZAL', 'ZRH'], ['PAR', 'SCH'], ['JUN', 'LAU'], ['GRI', 'MUR'], ['OES', 'THU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
