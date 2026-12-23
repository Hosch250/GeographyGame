// Australia destination deck (Grand Tour plan). Country deck under Oceania. Not balanced yet.
// Sydney (SYD), Melbourne (MEL), Brisbane (BNE) and Cairns (CNS) are the hubs; domestic flights join the rest.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AustraliaDeck',
  title: 'Australia',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.74, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  sydney: [
    ['SYD', 'Sydney Airport', 0.5, 2],
    ['OPH', 'Sydney Opera House', 0.5, 2],
    ['HBC', 'Harbour Bridge climb', 0.5, 2],
    ['BON', 'Bondi to Coogee walk', 0.5, 2, 'am'],
    ['MAN', 'Manly ferry and beach', 0.5, 2],
    ['ROC', 'The Rocks', 0.5, 2],
    ['TAR', 'Taronga Zoo', 0.5, 2],
    ['BMT', 'Blue Mountains', 1, 2],
    ['HUN', 'Hunter Valley wine', 1, 2],
  ],
  newSouthWales: [
    ['BYR', 'Byron Bay', 1, 2],
    ['JER', 'Jervis Bay', 1, 2],
    ['CBR', 'Canberra', 1, 2],
    ['SNW', 'Snowy Mountains', 1, 2],
  ],
  melbourneAndVictoria: [
    ['MEL', 'Melbourne Airport', 0.5, 2],
    ['LAN', 'Melbourne laneways', 0.5, 2],
    ['MCG', 'Footy at the MCG', 0.5, 2, 'pm'],
    ['QVM', 'Queen Victoria Market', 0.5, 2, 'am'],
    ['GOR', 'Great Ocean Road', 1, 2],
    ['APO', 'Twelve Apostles', 1, 2],
    ['PHI', 'Phillip Island penguins', 1, 2],
    ['YAR', 'Yarra Valley', 1, 2],
    ['GRA', 'The Grampians', 1, 2],
    ['WIL', 'Wilsons Promontory', 1, 2],
  ],
  queensland: [
    ['BNE', 'Brisbane Airport', 0.5, 3],
    ['LPK', 'Lone Pine Koala Sanctuary', 0.5, 3],
    ['GCO', 'Gold Coast', 1, 3],
    ['AUZ', 'Australia Zoo', 1, 3],
    ['NOO', 'Noosa', 1, 3],
    ['KGA', 'K\'gari (Fraser Island)', 1, 3],
    ['WHT', 'Whitsundays and Whitehaven Beach', 1, 3],
    ['HEA', 'Heart Reef flight', 0.5, 3],
    ['CNS', 'Cairns Airport', 0.5, 3],
    ['GBR', 'Great Barrier Reef snorkel', 1, 3],
    ['DAI', 'Daintree Rainforest', 1, 3],
    ['CAP', 'Cape Tribulation', 1, 3],
    ['KUR', 'Kuranda Scenic Railway', 1, 3],
    ['LIZ', 'Lizard Island', 1, 3],
  ],
  redCentre: [
    ['ULU', 'Uluru at sunset', 0.5, 2, 'pm'],
    ['UFS', 'Uluru Field of Light', 0.5, 2, 'pm'],
    ['KAT', 'Kata Tjuta', 1, 2],
    ['KIN', 'Kings Canyon', 1, 2],
    ['ALI', 'Alice Springs', 1, 2],
  ],
  topEnd: [
    ['DRW', 'Darwin', 1, 2],
    ['KAK', 'Kakadu', 1, 2],
    ['LIT', 'Litchfield', 1, 2],
    ['KIM', 'The Kimberley', 1, 2],
    ['BRM', 'Broome\'s Cable Beach', 1, 2],
  ],
  southAndWest: [
    ['ADL', 'Adelaide', 1, 3],
    ['BAR', 'Barossa Valley', 1, 2],
    ['KAN', 'Kangaroo Island', 1, 2],
    ['PER', 'Perth', 1, 2],
    ['ROT', 'Rottnest Island quokkas', 1, 2],
    ['PIN', 'The Pinnacles', 1, 2],
    ['MAR', 'Margaret River', 1, 2],
    ['NIN', 'Ningaloo Reef whale sharks', 1, 2],
    ['MON', 'Monkey Mia', 1, 2],
  ],
  tasmania: [
    ['HBA', 'Hobart\'s MONA', 1, 2],
    ['CRA', 'Cradle Mountain', 1, 2],
    ['WIN', 'Wineglass Bay', 1, 2],
    ['PAR', 'Port Arthur', 1, 2],
  ],
  transport: [
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$GHN', 'The Ghan', 0.5, 2],
    ['$CMV', 'Campervan', 0.5, 2],
    ['$FER', 'Ferry', 0.5, 2],
    ['$SPT', 'Spirit of Tasmania', 0.5, 2],
  ],
};

export const links = [
  // Sydney and New South Wales
  ['SYD', 'OPH'], ['SYD', 'BON'], ['OPH', 'ROC'], ['OPH', 'HBC'], ['MAN', 'OPH'], ['TAR', 'OPH'], ['BMT', 'SYD'],
  ['HUN', 'SYD'], ['BYR', 'GCO'], ['JER', 'SYD'], ['CBR', 'SYD'], ['CBR', 'SNW'],
  // Victoria
  ['MEL', 'LAN'], ['MEL', 'QVM'], ['LAN', 'MCG'], ['LAN', 'QVM'], ['GOR', 'APO'], ['MEL', 'GOR'], ['MEL', 'PHI'],
  ['MEL', 'YAR'], ['GRA', 'APO'], ['WIL', 'PHI'], ['SNW', 'MEL'],
  // Queensland
  ['BNE', 'LPK'], ['BNE', 'GCO'], ['BNE', 'AUZ'], ['AUZ', 'NOO'], ['NOO', 'KGA'], ['KGA', 'WHT'], ['WHT', 'HEA'],
  ['CNS', 'GBR'], ['CNS', 'KUR'], ['CNS', 'DAI'], ['DAI', 'CAP'], ['CNS', 'LIZ'], ['HEA', 'GBR'],
  // the Red Centre and the Top End
  ['ALI', 'ADL'], ['ALI', 'DRW'], ['ULU', 'UFS'], ['ULU', 'KAT'], ['KAT', 'KIN'], ['KIN', 'ALI'], ['DRW', 'KAK'],
  ['DRW', 'LIT'], ['KIM', 'BRM'], ['KIM', 'DRW'],
  // the south and west
  ['ADL', 'BAR'], ['ADL', 'KAN'], ['ADL', 'GRA'], ['PER', 'ROT'], ['PER', 'PIN'], ['PER', 'MAR'], ['PIN', 'MON'],
  ['MON', 'NIN'], ['NIN', 'BRM'],
  // Tasmania
  ['HBA', 'MEL'], ['HBA', 'CRA'], ['HBA', 'PAR'], ['HBA', 'WIN'], ['CRA', 'WIN'],
  // transport
  ['$FLT', 'SYD'], ['$FLT', 'MEL'], ['$FLT', 'BNE'], ['$FLT', 'CNS'], ['$FLT', 'ULU'], ['$FLT', 'DRW'],
  ['$FLT', 'ADL'], ['$FLT', 'PER'], ['$FLT', 'HBA'], ['$FLT', 'BRM'], ['$FLT', 'ALI'], ['$GHN', 'ADL'],
  ['$GHN', 'ALI'], ['$GHN', 'DRW'], ['$CMV', 'GOR'], ['$CMV', 'BYR'], ['$CMV', 'NOO'], ['$CMV', 'KIM'],
  ['$CMV', 'MAR'], ['$CMV', 'ALI'], ['$FER', 'MAN'], ['$FER', 'TAR'], ['$FER', 'ROT'], ['$FER', 'KGA'],
  ['$FER', 'KAN'], ['$SPT', 'MEL'], ['$SPT', 'CRA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
