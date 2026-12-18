// Switzerland destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Zurich (ZRH) and Geneva (GVA) are the hubs; SBB trains reach every valley, the panorama trains cross the Alps, and lake steamers ply the big lakes.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SwitzerlandDeck',
  title: 'Switzerland',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  zurich: [
    ['ZRH', 'Zurich Airport', 0.5, 2],
    ['ZAL', 'Zurich Altstadt', 0.5, 2],
    ['BAH', 'Bahnhofstrasse', 0.5, 2],
    ['LAK', 'Lake Zurich swim', 0.5, 2],
    ['UET', 'Uetliberg', 0.5, 2],
    ['KHZ', 'Kunsthaus Zürich', 0.5, 2],
    ['LIN', 'Lindt Home of Chocolate', 0.5, 2],
    ['RHF', 'Rhine Falls', 1, 2],
    ['STE', 'Stein am Rhein', 1, 2],
  ],
  centralSwitzerland: [
    ['LUZ', 'Lucerne\'s Chapel Bridge', 0.5, 2],
    ['TRA', 'Swiss Museum of Transport', 0.5, 2],
    ['LIO', 'Lion Monument', 0.5, 2],
    ['PIL', 'Mount Pilatus', 1, 2],
    ['RIG', 'Mount Rigi', 1, 2],
    ['TIT', 'Mount Titlis', 1, 2],
    ['STO', 'Stoos ridge', 1, 2],
    ['ENG', 'Engelberg', 1, 2],
  ],
  berneseOberland: [
    ['INT', 'Interlaken', 0.5, 2],
    ['PAR', 'Paragliding over Interlaken', 0.5, 2],
    ['JUN', 'Jungfraujoch', 1, 2],
    ['GRI', 'Grindelwald First', 1, 2],
    ['LAU', 'Lauterbrunnen Valley', 1, 2],
    ['MUR', 'Mürren', 1, 2],
    ['SCH', 'Schilthorn', 1, 2],
    ['WEN', 'Wengen', 1, 2],
    ['OES', 'Oeschinensee', 1, 2],
    ['BRI', 'Brienz and Giessbach Falls', 1, 2],
    ['THU', 'Thun Castle', 0.5, 2],
    ['TRU', 'Trümmelbach Falls', 0.5, 2],
  ],
  bernAndThePlateau: [
    ['BER', 'Bern\'s old town', 1, 2],
    ['BEA', 'Bern bear park', 0.5, 2],
    ['AAR', 'Aare river float', 0.5, 2],
    ['EIN', 'Einstein House', 0.5, 2],
    ['GRU', 'Gruyères cheese and castle', 1, 2],
    ['EMM', 'Emmental cheese', 1, 2],
    ['MUT', 'Murten', 1, 2],
  ],
  lakeGeneva: [
    ['GVA', 'Geneva Airport', 0.5, 2],
    ['JET', 'Geneva\'s Jet d\'Eau', 0.5, 2],
    ['CER', 'CERN', 0.5, 2],
    ['UNP', 'Palais des Nations', 0.5, 2],
    ['LOM', 'Lausanne Olympic Museum', 0.5, 2],
    ['LAV', 'Lavaux vineyards', 1, 2],
    ['MON', 'Montreux', 1, 2],
    ['CHI', 'Château de Chillon', 0.5, 2],
    ['CAI', 'Caux and Rochers-de-Naye', 1, 2],
  ],
  valais: [
    ['ZER', 'Zermatt and the Matterhorn', 1, 2],
    ['GOR', 'Gornergrat', 1, 2],
    ['GLP', 'Matterhorn Glacier Paradise', 1, 2],
    ['SAA', 'Saas-Fee', 1, 2],
    ['ALE', 'Aletsch Glacier', 1, 2],
    ['VER', 'Verbier', 1, 2],
    ['LEU', 'Leukerbad thermal baths', 1, 2],
  ],
  graubundenAndTicino: [
    ['STM', 'St Moritz', 1, 2],
    ['DAV', 'Davos', 1, 2],
    ['BEM', 'Bernina Pass', 1, 2],
    ['LAN', 'Landwasser Viaduct', 0.5, 2],
    ['NAT', 'Swiss National Park', 1, 2],
    ['VAL', 'Vals thermal baths', 1, 2],
    ['LUG', 'Lugano', 1, 2],
    ['LOC', 'Locarno', 1, 2],
    ['VEZ', 'Verzasca Valley', 1, 2],
    ['BEL', 'Bellinzona castles', 1, 2],
  ],
  experiences: [
    ['FON', 'Fondue', 0.5, 2, 'pm'],
    ['SKI', 'Ski day', 1, 2],
  ],
  transport: [
    ['$GEX', 'Glacier Express', 0.5, 2],
    ['$BEX', 'Bernina Express', 0.5, 2],
    ['$GPX', 'GoldenPass Express', 0.5, 2],
    ['$SBB', 'SBB train', 0.5, 2],
    ['$BOA', 'Lake steamer', 0.5, 2],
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

export const buildDeck = (counts) => makeDeck(areas, links, counts);
