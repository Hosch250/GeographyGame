// Australia destination deck (Grand Tour plan). Country deck under Oceania. Not balanced yet.
// Sydney (SYD), Melbourne (MEL), Brisbane (BNE) and Cairns (CNS) are the hubs; domestic flights join the rest.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AustraliaDeck',
  title: 'Australia',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 5.0 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  sydney: [
    ['SYD', 'Sydney Airport', 0.5, 1],
    ['OPH', 'Sydney Opera House', 0.5, 1],
    ['HBC', 'Harbour Bridge climb', 0.5, 1],
    ['BON', 'Bondi to Coogee walk', 0.5, 1, 'am'],
    ['MAN', 'Manly ferry and beach', 0.5, 1],
    ['ROC', 'The Rocks', 0.5, 1],
    ['TAR', 'Taronga Zoo', 0.5, 1],
    ['BMT', 'Blue Mountains', 1, 1],
    ['HUN', 'Hunter Valley wine', 1, 1],
  ],
  newSouthWales: [
    ['BYR', 'Byron Bay', 1, 1],
    ['JER', 'Jervis Bay', 1, 1],
    ['CBR', 'Canberra', 1, 1],
    ['SNW', 'Snowy Mountains', 1, 1],
  ],
  melbourneAndVictoria: [
    ['MEL', 'Melbourne Airport', 0.5, 1],
    ['LAN', 'Melbourne laneways', 0.5, 1],
    ['MCG', 'Footy at the MCG', 0.5, 1, 'pm'],
    ['QVM', 'Queen Victoria Market', 0.5, 1, 'am'],
    ['GOR', 'Great Ocean Road', 1, 1],
    ['APO', 'Twelve Apostles', 1, 1],
    ['PHI', 'Phillip Island penguins', 1, 1],
    ['YAR', 'Yarra Valley', 1, 1],
    ['GRA', 'The Grampians', 1, 1],
    ['WIL', 'Wilsons Promontory', 1, 1],
  ],
  queensland: [
    ['BNE', 'Brisbane Airport', 0.5, 2],
    ['LPK', 'Lone Pine Koala Sanctuary', 0.5, 1],
    ['GCO', 'Gold Coast', 1, 2],
    ['AUZ', 'Australia Zoo', 1, 2],
    ['NOO', 'Noosa', 1, 2],
    ['KGA', 'K\'gari (Fraser Island)', 1, 2],
    ['WHT', 'Whitsundays and Whitehaven Beach', 1, 1],
    ['HEA', 'Heart Reef flight', 0.5, 1],
    ['CNS', 'Cairns Airport', 0.5, 2],
    ['GBR', 'Great Barrier Reef snorkel', 1, 2],
    ['DAI', 'Daintree Rainforest', 1, 2],
    ['CAP', 'Cape Tribulation', 1, 2],
    ['KUR', 'Kuranda Scenic Railway', 1, 1],
    ['LIZ', 'Lizard Island', 1, 1],
  ],
  redCentre: [
    ['ULU', 'Uluru at sunset', 0.5, 1, 'pm'],
    ['UFS', 'Uluru Field of Light', 0.5, 1, 'pm'],
    ['KAT', 'Kata Tjuta', 1, 1],
    ['KIN', 'Kings Canyon', 1, 1],
    ['ALI', 'Alice Springs', 1, 1],
  ],
  topEnd: [
    ['DRW', 'Darwin', 1, 1],
    ['KAK', 'Kakadu', 1, 1],
    ['LIT', 'Litchfield', 1, 1],
    ['KIM', 'The Kimberley', 1, 1],
    ['BRM', 'Broome\'s Cable Beach', 1, 1],
  ],
  southAndWest: [
    ['ADL', 'Adelaide', 1, 1],
    ['BAR', 'Barossa Valley', 1, 1],
    ['KAN', 'Kangaroo Island', 1, 1],
    ['PER', 'Perth', 1, 1],
    ['ROT', 'Rottnest Island quokkas', 1, 1],
    ['PIN', 'The Pinnacles', 1, 1],
    ['MAR', 'Margaret River', 1, 1],
    ['NIN', 'Ningaloo Reef whale sharks', 1, 1],
    ['MON', 'Monkey Mia', 1, 1],
  ],
  tasmania: [
    ['HBA', 'Hobart\'s MONA', 1, 1],
    ['CRA', 'Cradle Mountain', 1, 1],
    ['WIN', 'Wineglass Bay', 1, 1],
    ['PAR', 'Port Arthur', 1, 1],
  ],
  transport: [
    ['$FLT', 'Domestic flight', 0.5, 1],
    ['$GHN', 'The Ghan', 0.5, 1],
    ['$CMV', 'Campervan', 0.5, 1],
    ['$FER', 'Ferry', 0.5, 1],
    ['$SPT', 'Spirit of Tasmania', 0.5, 1],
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
