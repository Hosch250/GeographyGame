// Switzerland destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Zurich (ZRH) and Geneva (GVA) are the hubs; SBB trains reach every valley, the panorama trains cross the Alps, and lake steamers ply the big lakes.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SwitzerlandDeck',
  title: 'Switzerland',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.62, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['FRA', 'Fraumünster\'s Chagall windows', 0.5, 1],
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
    ['BUR', 'Bürgenstock', 0.5, 1],
  ],
  berneseOberland: [
    ['INT', 'Interlaken', 0.5, 2],
    ['PAR', 'Paragliding over Interlaken', 0.5, 1],
    ['JUN', 'Jungfraujoch', 1, 2],
    ['GRI', 'Grindelwald First', 1, 2],
    ['LAU', 'Lauterbrunnen Valley', 1, 1],
    ['MUR', 'Mürren', 1, 1],
    ['SCH', 'Schilthorn', 1, 1],
    ['WEN', 'Wengen', 1, 1],
    ['OES', 'Oeschinensee', 1, 2],
    ['BRI', 'Brienz and Giessbach Falls', 1, 2],
    ['THU', 'Thun Castle', 0.5, 2],
    ['TRU', 'Trümmelbach Falls', 0.5, 1],
    ['HAK', 'Harder Kulm', 0.5, 2],
    ['BAL', 'Ballenberg open-air museum', 0.5, 2],
  ],
  bernAndThePlateau: [
    ['BER', 'Bern\'s old town', 1, 1],
    ['BEA', 'Bern bear park', 0.5, 1],
    ['AAR', 'Aare river float', 0.5, 1],
    ['EIN', 'Einstein House', 0.5, 1],
    ['GRU', 'Gruyères cheese and castle', 1, 1],
    ['EMM', 'Emmental cheese', 1, 1],
    ['MUT', 'Murten', 1, 1],
    ['ZPK', 'Zentrum Paul Klee', 0.5, 1],
  ],
  lakeGeneva: [
    ['GVA', 'Geneva Airport', 0.5, 1],
    ['JET', 'Geneva\'s Jet d\'Eau', 0.5, 1],
    ['CER', 'CERN', 0.5, 1],
    ['UNP', 'Palais des Nations', 0.5, 1],
    ['LOM', 'Lausanne Olympic Museum', 0.5, 1],
    ['LAV', 'Lavaux vineyards', 1, 1],
    ['MON', 'Montreux', 1, 1],
    ['CHI', 'Château de Chillon', 0.5, 1],
    ['CAI', 'Caux and Rochers-de-Naye', 1, 1],
    ['CWV', 'Chaplin\'s World, Vevey', 0.5, 1],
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
    ['STM', 'St Moritz', 1, 1],
    ['DAV', 'Davos', 1, 1],
    ['BEM', 'Bernina Pass', 1, 1],
    ['LAN', 'Landwasser Viaduct', 0.5, 1],
    ['NAT', 'Swiss National Park', 1, 1],
    ['VAL', 'Vals thermal baths', 1, 1],
    ['LUG', 'Lugano', 1, 1],
    ['LOC', 'Locarno', 1, 1],
    ['VEZ', 'Verzasca Valley', 1, 1],
    ['BEL', 'Bellinzona castles', 1, 1],
    ['SOG', 'Soglio', 0.5, 1],
    ['MTG', 'Morteratsch glacier', 0.5, 1],
  ],
  experiences: [
    ['FON', 'Fondue', 0.5, 1, 'pm'],
    ['SKI', 'Ski day', 1, 1],
  ],
  transport: [
    ['$GEX', 'Glacier Express', 0.5, 1],
    ['$GPX', 'GoldenPass Express', 0.5, 1],
    ['$BOA', 'Lake steamer', 0.5, 1],
    ['$IC1', 'IC1 Geneva–Bern–Zurich', 0.5, 2],
    ['$GOT', 'Gotthard line', 0.5, 2],
    ['$LOE', 'Lötschberg line', 0.5, 2],
    ['$BEX', 'Bernina Express', 0.5, 1],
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
  ['$GEX', 'ZER'], ['$GEX', 'ALE'], ['$GEX', 'STM'], ['$GEX', 'DAV'], 
  ['$GPX', 'MON'], ['$GPX', 'INT'], ['$GPX', 'LUZ'], 
  ['$BOA', 'LUZ'], ['$BOA', 'INT'], ['$BOA', 'BRI'], ['$BOA', 'THU'], ['$BOA', 'LOM'],
  ['$BOA', 'MON'], ['$BOA', 'CHI'], ['$BOA', 'LUG'],
  // retune: transport lines and new links
  ['$IC1', 'lakeGeneva'], ['$IC1', 'bernAndThePlateau'], ['$IC1', 'zurich'], ['$GOT', 'zurich'], ['$GOT', 'centralSwitzerland'], ['$GOT', 'LUG'], ['$GOT', 'LOC'],
  ['$GOT', 'VEZ'], ['$GOT', 'BEL'], ['$LOE', 'bernAndThePlateau'], ['$LOE', 'berneseOberland'], ['$LOE', 'valais'], ['$BEX', 'STM'], ['$BEX', 'BEM'],
  ['$BEX', 'LUG'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['LUG', 'STM'], ['LUG', 'DAV'], ['LUG', 'BEM'], ['LUG', 'LAN'], ['LUG', 'NAT'], ['LUG', 'VAL'], ['LUG', 'SOG'], ['LUG', 'MTG'],
  ['LOC', 'STM'], ['LOC', 'DAV'], ['LOC', 'BEM'], ['LOC', 'LAN'], ['LOC', 'NAT'], ['LOC', 'VAL'], ['LOC', 'SOG'], ['LOC', 'MTG'],
  ['VEZ', 'STM'], ['VEZ', 'DAV'], ['VEZ', 'BEM'], ['VEZ', 'LAN'], ['VEZ', 'NAT'], ['VEZ', 'VAL'], ['VEZ', 'SOG'], ['VEZ', 'MTG'],
  ['BEL', 'STM'], ['BEL', 'DAV'], ['BEL', 'BEM'], ['BEL', 'LAN'], ['BEL', 'NAT'], ['BEL', 'VAL'], ['BEL', 'SOG'], ['BEL', 'MTG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
