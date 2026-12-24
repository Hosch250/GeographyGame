// Brisbane destination deck (Grand Tour plan). City deck under Australia. Not balanced yet.
// Day trips leave from the airport (BNE) or Roma Street; ferries leave Manly and Cleveland for the bay islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BrisbaneDeck',
  title: 'Brisbane',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 0.92, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  southBank: [
    ['SBP', 'South Bank Parklands', 0.5, 2],
    ['STR', 'Streets Beach', 0.5, 2],
    ['QAG', 'QAGOMA', 0.5, 2],
    ['QMU', 'Queensland Museum', 0.5, 2],
    ['WHE', 'Wheel of Brisbane', 0.5, 2],
    ['QPA', 'QPAC performance', 0.5, 1, 'pm'],
    ['MAR', 'Collective Markets', 0.5, 1, 'pm'],
    ['SLQ', 'State Library of Queensland', 0.5, 2],
    ['NEP', 'Nepal Peace Pagoda', 0.5, 2],
    ['GRE', 'Grey Street dining', 0.5, 2],
  ],
  city: [
    ['CIT', 'City Hall and the Museum of Brisbane', 0.5, 2],
    ['CBG', 'City Botanic Gardens', 0.5, 2],
    ['QUE', 'Queen Street Mall', 0.5, 2],
    ['TRE', 'Treasury', 0.5, 2],
    ['ANZ', 'Anzac Square', 0.5, 2],
    ['ROO', 'Rooftop bar', 0.5, 2, 'pm'],
    ['HOW', 'Howard Smith Wharves', 0.5, 2, 'pm'],
    ['OSS', 'Old Windmill', 0.5, 2],
    ['STJ', 'St John\'s Cathedral', 0.5, 2],
    ['PAR', 'Parliament House', 0.5, 2],
    ['GOV', 'Old Government House', 0.5, 2],
    ['CUS', 'Customs House', 0.5, 2],
    ['RSP', 'Roma Street Parkland', 0.5, 2],
    ['SHB', 'Spring Hill baths', 0.5, 2],
  ],
  river: [
    ['STO', 'Story Bridge climb', 0.5, 1],
    ['KAN', 'Kangaroo Point Cliffs', 0.5, 2],
    ['ABS', 'Kangaroo Point abseiling', 0.5, 1],
    ['KAY', 'River kayak at night', 0.5, 1, 'pm'],
    ['RIV', 'Riverwalk', 0.5, 2],
  ],
  neighbourhoods: [
    ['FTV', 'Fortitude Valley nightlife', 0.5, 2, 'pm'],
    ['JAM', 'James Street', 0.5, 2],
    ['CHI', 'Chinatown', 0.5, 2],
    ['NEW', 'New Farm Park', 0.5, 2],
    ['POW', 'Brisbane Powerhouse', 0.5, 2],
    ['WES', 'West End', 0.5, 2],
    ['PAD', 'Paddington antiques', 0.5, 2],
    ['SUN', 'Suncorp Stadium rugby league', 0.5, 2, 'pm'],
    ['GAB', 'The Gabba cricket', 0.5, 2, 'pm'],
    ['EAT', 'Eat Street Northshore', 0.5, 2, 'pm'],
    ['TEN', 'Teneriffe woolstores', 0.5, 2],
    ['BUL', 'Bulimba\'s Oxford Street', 0.5, 2],
    ['WEM', 'West End Saturday markets', 0.5, 2],
    ['BCH', 'Breakfast Creek Hotel', 0.5, 2],
    ['WAN', 'Woolloongabba antiques', 0.5, 2],
    ['FSH', 'Fish Lane', 0.5, 2],
  ],
  hillsAndWildlife: [
    ['COO', 'Mount Coot-tha lookout', 0.5, 1, 'pm'],
    ['CBO', 'Coot-tha Botanic Gardens', 0.5, 1],
    ['LON', 'Lone Pine Koala Sanctuary', 0.5, 1],
    ['DAI', 'Daisy Hill koalas', 0.5, 1],
    ['MTG', 'Mount Gravatt lookout', 0.5, 1],
    ['PLN', 'Planetarium', 0.5, 1],
    ['WAL', 'Walkabout Creek', 0.5, 1],
  ],
  islands: [
    ['MOR', 'Moreton Island wrecks', 1, 1],
    ['TAN', 'Tangalooma dolphins', 0.5, 1, 'pm'],
    ['NSI', 'North Stradbroke Island', 1, 1],
    ['GOR', 'Gorge walk and whales', 0.5, 1],
    ['COC', 'Coochiemudlo', 1, 1],
    ['MBH', 'Manly boat harbour', 0.5, 2],
    ['WYN', 'Wynnum mangrove boardwalk', 0.5, 1],
    ['SHO', 'Shorncliffe pier', 0.5, 1],
  ],
  dayTrips: [
    ['GOL', 'Gold Coast', 1, 2],
    ['SUR', 'Surfers Paradise', 0.5, 2],
    ['THE', 'Theme parks', 1, 2],
    ['SPR', 'Springbrook natural bridge glowworms', 1, 2],
    ['LAM', 'Lamington O\'Reilly\'s', 1, 2],
    ['TAM', 'Tamborine Mountain', 1, 2],
    ['GLA', 'Glass House Mountains', 1, 2],
    ['AUS', 'Australia Zoo', 1, 1],
    ['NOO', 'Noosa', 1, 1],
    ['EUM', 'Eumundi markets', 1, 1],
    ['BYR', 'Byron Bay', 1, 1],
    ['BNE', 'Brisbane Airport', 0.5, 2],
    ['MRY', 'Mooloolaba esplanade', 0.5, 2],
    ['BUR', 'Burleigh Heads', 0.5, 2],
  ],
  transport: [
    ['$CYC', 'CityCat ferry', 0.5, 1],
    ['$GLI', 'G:link tram', 0.5, 1],
    ['$KCF', 'Cross-river ferry', 0.5, 2],
    ['$BAY', 'Train to the bay', 0.5, 1],
    
    ['$FER', 'Redland Bay ferries', 0.5, 1],
    ['$MIC', 'Ferry to Tangalooma', 0.5, 1],
    ['$HIN', 'Hinterland bus', 0.5, 1],
    ['$SCB', 'Sunshine Coast bus', 0.5, 1],
    ['$GCL', 'Gold Coast line', 0.5, 2],
    ['$SCL', 'Sunshine Coast line', 0.5, 1],
    ['$BYR', 'Coach to Byron Bay', 0.5, 1],
    ['$AIR', 'Airtrain', 0.5, 1],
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
  ['BNE', 'FTV'], ['BNE', 'CIT'], ['GOL', 'SUR'], ['SUR', 'THE'], ['THE', 'TAM'], ['SPR', 'LAM'],
  ['TAM', 'LAM'], ['GLA', 'AUS'], ['AUS', 'NOO'], ['NOO', 'EUM'], ['BYR', 'GOL'], ['MOR', 'BNE'],
  // transport
  ['$CYC', 'SBP'], ['$CYC', 'CBG'], ['$CYC', 'NEW'], ['$CYC', 'POW'], ['$CYC', 'HOW'], ['$CYC', 'EAT'],
  ['$GLI', 'SUR'],
  ['$GLI', 'GOL'], 
  // retune: transport lines and new links
  ['$KCF', 'city'], ['$KCF', 'river'], ['$KCF', 'neighbourhoods'], ['$KCF', 'southBank'], ['$BAY', 'CIT'], ['$BAY', 'MBH'], ['$BAY', 'WYN'],
  ['$BAY', 'SHO'],
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['$FER', 'MBH'], ['$FER', 'NSI'], ['$FER', 'COC'], ['$MIC', 'BNE'], ['$MIC', 'TAN'], ['$MIC', 'MOR'], ['$HIN', 'SUR'],
  ['$HIN', 'TAM'], ['$HIN', 'SPR'], ['$HIN', 'LAM'],
  // retune: transport lines and new links
  ['MTG', 'GAB'], ['$SCB', 'MRY'], ['$SCB', 'AUS'], ['$SCB', 'EUM'],
  ['$SCB', 'NOO'],
  // retune: transport lines and new links
  ['$GCL', 'SBP'], ['$GCL', 'ANZ'], ['$GCL', 'RSP'], ['$GCL', 'FTV'], ['$GCL', 'GOL'], ['$GCL', 'SUR'], ['$GCL', 'THE'],
  ['$SCL', 'RSP'], ['$SCL', 'ANZ'], ['$SCL', 'FTV'], ['$SCL', 'GLA'], ['$SCL', 'MRY'], ['$BYR', 'RSP'], ['$BYR', 'GOL'],
  ['$BYR', 'BYR'], ['$AIR', 'BNE'], ['$AIR', 'ANZ'], ['$AIR', 'RSP'], ['$AIR', 'FTV'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['GOL', 'GLA'], ['GOL', 'AUS'], ['GOL', 'NOO'], ['GOL', 'EUM'], ['SUR', 'GLA'], ['SUR', 'AUS'], ['SUR', 'NOO'], ['SUR', 'EUM'],
  ['THE', 'GLA'], ['THE', 'AUS'], ['THE', 'NOO'], ['THE', 'EUM'], ['SPR', 'GLA'], ['SPR', 'AUS'], ['SPR', 'NOO'], ['SPR', 'EUM'],
  ['LAM', 'GLA'], ['LAM', 'AUS'], ['LAM', 'NOO'], ['LAM', 'EUM'], ['TAM', 'GLA'], ['TAM', 'AUS'], ['TAM', 'NOO'], ['TAM', 'EUM'],
  ['BYR', 'GLA'], ['BYR', 'AUS'], ['BYR', 'NOO'], ['BYR', 'EUM'], ['BNE', 'SPR'], ['BNE', 'LAM'], ['BNE', 'TAM'], ['BNE', 'BYR'],
  ['BNE', 'AUS'], ['BNE', 'NOO'], ['BNE', 'EUM'], ['BNE', 'THE'], ['BYR', 'SPR'], ['BYR', 'LAM'], ['BYR', 'TAM'], ['MOR', 'NSI'],
  ['MOR', 'GOR'], ['MOR', 'COC'], ['MOR', 'MBH'], ['MOR', 'WYN'], ['MOR', 'SHO'], ['TAN', 'NSI'], ['TAN', 'GOR'], ['TAN', 'COC'],
  ['TAN', 'MBH'], ['TAN', 'WYN'], ['TAN', 'SHO'], ['NSI', 'SHO'], ['GOR', 'SHO'], ['COC', 'SHO'], ['MBH', 'SHO'], ['WYN', 'SHO'],
  ['DAI', 'WAL'], ['MTG', 'WAL'], ['COO', 'DAI'], ['COO', 'MTG'], ['CBO', 'DAI'], ['CBO', 'MTG'], ['LON', 'DAI'], ['LON', 'MTG'],
  ['PLN', 'DAI'], ['PLN', 'MTG'], ['MRY', 'GOL'], ['MRY', 'SUR'], ['MRY', 'THE'], ['MRY', 'SPR'], ['MRY', 'LAM'], ['MRY', 'TAM'],
  ['MRY', 'BYR'], ['MRY', 'BUR'], ['BUR', 'GLA'], ['BUR', 'AUS'], ['BUR', 'NOO'], ['BUR', 'EUM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
