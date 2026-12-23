// Chamonix destination deck (Grand Tour plan). City deck under France. Not balanced yet.
// Day trips leave from Chamonix-Mont-Blanc station or the bus station; Geneva Airport (GVA) is an hour away and the Mont Blanc Tunnel leads to Italy.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ChamonixDeck',
  title: 'Chamonix',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.75, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  town: [
    ['CTR', 'Chamonix town centre', 0.5, 2],
    ['ALP', 'Musée Alpin', 0.5, 2],
    ['CRY', 'Crystal Museum', 0.5, 2],
    ['CHU', 'Church of Saint-Michel', 0.5, 2],
    ['STA', 'Statue of Balmat and de Saussure', 0.5, 2],
    ['FON', 'Fondue and raclette', 0.5, 1, 'pm'],
    ['APR', 'Après-ski', 0.5, 1, 'pm'],
    ['SPA', 'QC Terme spa', 0.5, 2],
    ['GOL', 'Golf de Chamonix', 0.5, 2],
    ['LAC', 'Lac des Gaillands climbing', 0.5, 2],
  ],
  aiguilleDuMidi: [
    ['AIG', 'Aiguille du Midi', 0.5, 1, 'am'],
    ['VID', 'Step into the Void', 0.5, 1],
    ['PHE', 'Panoramic Mont-Blanc gondola to Helbronner', 0.5, 1],
    ['VBL', 'Vallée Blanche off-piste', 1, 1],
    ['MID', 'Plan de l\'Aiguille to Montenvers walk', 0.5, 1],
  ],
  merDeGlace: [
    ['MER', 'Mer de Glace', 0.5, 2],
    ['ICE', 'Ice grotto', 0.5, 1],
    ['GLA', 'Glaciorium', 0.5, 1],
    ['SIG', 'Signal Forbes', 0.5, 1],
  ],
  breventAndFlegere: [
    ['BRE', 'Le Brévent', 0.5, 2],
    ['PAR', 'Paragliding from Planpraz', 0.5, 1],
    ['LBL', 'Lac Blanc', 1, 1],
    ['LCH', 'Lacs des Chéserys', 0.5, 1],
    ['FLE', 'La Flégère', 0.5, 2],
  ],
  argentiereAndLeTour: [
    ['GRM', 'Grands Montets', 1, 2],
    ['ARG', 'Argentière glacier', 0.5, 2],
    ['TOU', 'Le Tour and Balme', 0.5, 2],
    ['ALB', 'Albert 1er hut', 1, 2],
    ['VAL', 'Vallorcine', 0.5, 2],
  ],
  lesHouches: [
    ['HOU', 'Les Houches', 0.5, 2],
    ['MAP', 'Merlet animal park', 0.5, 1],
    ['CHR', 'Christ-Roi statue', 0.5, 1],
    ['PRA', 'Prarion', 0.5, 2],
    ['NID', 'Nid d\'Aigle on the Mont Blanc Tramway', 0.5, 2],
  ],
  mountainSports: [
    ['SKI', 'Skiing', 1, 2],
    ['SKT', 'Ski touring', 1, 2],
    ['ALI', 'Alpine climbing course', 1, 2],
    ['VIA', 'Via ferrata', 0.5, 2],
    ['CAN', 'Canyoning', 0.5, 2],
    ['RAF', 'Rafting on the Arve', 0.5, 2],
    ['ICL', 'Ice climbing', 0.5, 2],
    ['MTB', 'Mountain biking', 0.5, 2],
    ['MBS', 'Mont Blanc summit', 1, 2],
    ['HUT', 'Night in a refuge', 0.5, 2, 'pm'],
    ['LUG', 'Alpine Coaster luge', 0.5, 2],
  ],
  dayTrips: [
    ['COU', 'Courmayeur, Italy', 1, 2],
    ['AOS', 'Aosta', 1, 2],
    ['MAR', 'Martigny, Switzerland', 1, 2],
    ['ZER', 'Zermatt and the Matterhorn', 1, 2],
    ['ANN', 'Annecy', 1, 2],
    ['MEG', 'Megève', 1, 2],
    ['SGE', 'Saint-Gervais thermal baths', 0.5, 2],
    ['GVA', 'Geneva Airport', 0.5, 2],
  ],
  transport: [
    ['$MBE', 'Mont Blanc Express', 0.5, 2],
    ['$MOT', 'Montenvers rack railway', 0.5, 1],
    ['$TMB', 'Mont Blanc Tramway', 0.5, 1],
    ['$BUS', 'Chamonix bus', 0.5, 2],
    ['$TUN', 'Mont Blanc Tunnel', 0.5, 1],
  ],
};

export const links = [
  // the town
  ['CTR', 'ALP'], ['CTR', 'CHU'], ['CHU', 'STA'], ['CRY', 'CTR'], ['FON', 'CTR'], ['APR', 'CTR'], ['SPA', 'CTR'],
  ['GOL', 'ARG'], ['LAC', 'HOU'],
  // the lifts above town
  ['AIG', 'CTR'], ['AIG', 'VID'], ['AIG', 'PHE'], ['PHE', 'VBL'], ['VBL', 'MER'], ['AIG', 'MID'], ['MID', 'SIG'],
  ['SIG', 'MER'], ['MER', 'ICE'], ['MER', 'GLA'], ['CTR', 'MER'], ['BRE', 'CTR'], ['BRE', 'PAR'], ['BRE', 'FLE'],
  ['FLE', 'LCH'], ['LCH', 'LBL'],
  // Argentière and Les Houches
  ['GRM', 'ARG'], ['ARG', 'TOU'], ['TOU', 'ALB'], ['TOU', 'VAL'], ['ARG', 'FLE'], ['HOU', 'MAP'], ['HOU', 'PRA'],
  ['HOU', 'CHR'], ['PRA', 'NID'], ['HOU', 'CTR'],
  // mountain sports
  ['SKI', 'BRE'], ['SKT', 'GRM'], ['ALI', 'AIG'], ['VIA', 'FLE'], ['CAN', 'HOU'], ['RAF', 'CTR'], ['ICL', 'MER'],
  ['MTB', 'PRA'], ['MBS', 'NID'], ['HUT', 'ALB'], ['LUG', 'CTR'],
  // day trips
  ['GVA', 'CTR'], ['GVA', 'ANN'], ['MEG', 'SGE'], ['SGE', 'HOU'], ['COU', 'AIG'], ['COU', 'AOS'], ['MAR', 'VAL'],
  ['ZER', 'MAR'],
  // transport
  ['$MBE', 'CTR'], ['$MBE', 'ARG'], ['$MBE', 'VAL'], ['$MBE', 'MAR'], ['$MBE', 'SGE'], ['$MBE', 'HOU'],
  ['$MOT', 'CTR'], ['$MOT', 'MER'], ['$TMB', 'SGE'], ['$TMB', 'NID'], ['$TMB', 'PRA'], ['$BUS', 'CTR'],
  ['$BUS', 'HOU'], ['$BUS', 'ARG'], ['$BUS', 'TOU'], ['$BUS', 'GRM'], ['$TUN', 'CTR'], ['$TUN', 'COU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
