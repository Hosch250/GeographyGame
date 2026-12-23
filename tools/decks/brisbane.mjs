// Brisbane destination deck (Grand Tour plan). City deck under Australia. Not balanced yet.
// Day trips leave from the airport (BNE) or Roma Street; ferries leave Manly and Cleveland for the bay islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BrisbaneDeck',
  title: 'Brisbane',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.76, 0.3% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  southBank: [
    ['SBP', 'South Bank Parklands', 0.5, 3],
    ['STR', 'Streets Beach', 0.5, 3],
    ['QAG', 'QAGOMA', 0.5, 3],
    ['QMU', 'Queensland Museum', 0.5, 3],
    ['WHE', 'Wheel of Brisbane', 0.5, 3],
    ['QPA', 'QPAC performance', 0.5, 2, 'pm'],
    ['MAR', 'Collective Markets', 0.5, 2, 'pm'],
  ],
  city: [
    ['CIT', 'City Hall and the Museum of Brisbane', 0.5, 3],
    ['CBG', 'City Botanic Gardens', 0.5, 3],
    ['QUE', 'Queen Street Mall', 0.5, 3],
    ['TRE', 'Treasury', 0.5, 3],
    ['ANZ', 'Anzac Square', 0.5, 3],
    ['ROO', 'Rooftop bar', 0.5, 2, 'pm'],
    ['HOW', 'Howard Smith Wharves', 0.5, 3, 'pm'],
  ],
  river: [
    ['STO', 'Story Bridge climb', 0.5, 2],
    ['KAN', 'Kangaroo Point Cliffs', 0.5, 2],
    ['ABS', 'Kangaroo Point abseiling', 0.5, 2],
    ['KAY', 'River kayak at night', 0.5, 2, 'pm'],
    ['RIV', 'Riverwalk', 0.5, 3],
  ],
  neighbourhoods: [
    ['FTV', 'Fortitude Valley nightlife', 0.5, 3, 'pm'],
    ['JAM', 'James Street', 0.5, 3],
    ['CHI', 'Chinatown', 0.5, 3],
    ['NEW', 'New Farm Park', 0.5, 3],
    ['POW', 'Brisbane Powerhouse', 0.5, 3],
    ['WES', 'West End', 0.5, 3],
    ['PAD', 'Paddington antiques', 0.5, 3],
    ['SUN', 'Suncorp Stadium rugby league', 0.5, 2, 'pm'],
    ['GAB', 'The Gabba cricket', 0.5, 2, 'pm'],
    ['EAT', 'Eat Street Northshore', 0.5, 3, 'pm'],
  ],
  hillsAndWildlife: [
    ['COO', 'Mount Coot-tha lookout', 0.5, 2, 'pm'],
    ['CBO', 'Coot-tha Botanic Gardens', 0.5, 2],
    ['LON', 'Lone Pine Koala Sanctuary', 0.5, 2],
    ['DAI', 'Daisy Hill koalas', 0.5, 2],
  ],
  islands: [
    ['MOR', 'Moreton Island wrecks', 1, 3],
    ['TAN', 'Tangalooma dolphins', 0.5, 2, 'pm'],
    ['NSI', 'North Stradbroke Island', 1, 3],
    ['GOR', 'Gorge walk and whales', 0.5, 2],
    ['COC', 'Coochiemudlo', 1, 3],
  ],
  dayTrips: [
    ['GOL', 'Gold Coast', 1, 3],
    ['SUR', 'Surfers Paradise', 0.5, 3],
    ['THE', 'Theme parks', 1, 3],
    ['SPR', 'Springbrook natural bridge glowworms', 1, 3],
    ['LAM', 'Lamington O\'Reilly\'s', 1, 3],
    ['TAM', 'Tamborine Mountain', 1, 3],
    ['GLA', 'Glass House Mountains', 1, 3],
    ['AUS', 'Australia Zoo', 1, 3],
    ['NOO', 'Noosa', 1, 3],
    ['EUM', 'Eumundi markets', 1, 3],
    ['BYR', 'Byron Bay', 1, 3],
    ['BNE', 'Brisbane Airport', 0.5, 3],
  ],
  transport: [
    ['$CYC', 'CityCat ferry', 0.5, 3],
    ['$TRN', 'Citytrain', 0.5, 3],
    ['$GLI', 'G:link tram', 0.5, 2],
    ['$FER', 'Ferry to the islands', 0.5, 2],
  ],
};

export const links = [
  // the city and South Bank
  ['SBP', 'STR'], ['SBP', 'QAG'], ['QAG', 'QMU'], ['WHE', 'SBP'], ['QPA', 'QAG'], ['MAR', 'SBP'], ['CIT', 'ANZ'],
  ['CIT', 'QUE'], ['QUE', 'TRE'], ['CBG', 'TRE'], ['ROO', 'QUE'], ['HOW', 'STO'], ['CBG', 'KAN'],
  // the river and the neighbourhoods
  ['STO', 'KAN'], ['KAN', 'ABS'], ['KAY', 'KAN'], ['RIV', 'CBG'], ['RIV', 'HOW'], ['FTV', 'CHI'], ['FTV', 'JAM'],
  ['JAM', 'NEW'], ['NEW', 'POW'], ['WES', 'SBP'], ['PAD', 'SUN'], ['SUN', 'CIT'], ['GAB', 'WES'], ['EAT', 'HOW'],
  ['CHI', 'ANZ'],
  // the hills and the islands
  ['COO', 'CBO'], ['COO', 'PAD'], ['LON', 'CBO'], ['DAI', 'GAB'], ['MOR', 'TAN'], ['NSI', 'GOR'], ['COC', 'NSI'],
  // day trips
  ['BNE', 'FTV'], ['BNE', 'CIT'], ['BNE', 'dayTrips'], ['GOL', 'SUR'], ['SUR', 'THE'], ['THE', 'TAM'], ['SPR', 'LAM'],
  ['TAM', 'LAM'], ['GLA', 'AUS'], ['AUS', 'NOO'], ['NOO', 'EUM'], ['BYR', 'GOL'], ['MOR', 'BNE'], ['NSI', 'DAI'],
  // transport
  ['$CYC', 'SBP'], ['$CYC', 'CBG'], ['$CYC', 'NEW'], ['$CYC', 'POW'], ['$CYC', 'HOW'], ['$CYC', 'EAT'],
  ['$TRN', 'CIT'], ['$TRN', 'BNE'], ['$TRN', 'GOL'], ['$TRN', 'GLA'], ['$TRN', 'FTV'], ['$GLI', 'SUR'],
  ['$GLI', 'GOL'], ['$FER', 'MOR'], ['$FER', 'NSI'], ['$FER', 'COC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
