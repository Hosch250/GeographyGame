// Vancouver destination deck (Grand Tour plan). City deck under Canada. Not balanced yet.
// Day trips leave from the Horseshoe Bay and Tsawwassen ferry terminals, the Coal Harbour seaplane terminal, or Vancouver Airport (YVR).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'VancouverDeck',
  title: 'Vancouver',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.98, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  stanleyPark: [
    ['SEA', 'Seawall by bike', 0.5, 2],
    ['TOT', 'Totem poles at Brockton Point', 0.5, 1],
    ['AQU', 'Vancouver Aquarium', 0.5, 1],
    ['PRO', 'Prospect Point', 0.5, 2],
    ['LOS', 'Lost Lagoon', 0.5, 1],
    ['ENG', 'English Bay sunset', 0.5, 1, 'pm'],
    ['SBE', 'Second and Third Beach', 0.5, 2],
  ],
  downtown: [
    ['CAN', 'Canada Place', 0.5, 2],
    ['FLY', 'FlyOver Canada', 0.5, 2],
    ['LOO', 'Vancouver Lookout', 0.5, 2],
    ['VAG', 'Vancouver Art Gallery', 0.5, 2],
    ['ROB', 'Robson Street', 0.5, 2],
    ['SEP', 'Seaplane terminal', 0.5, 2],
    ['COA', 'Coal Harbour', 0.5, 2],
    ['CAU', 'Canucks game', 0.5, 1, 'pm'],
    ['BCP', 'BC Place and the Lions game', 0.5, 1, 'pm'],
  ],
  gastownAndChinatown: [
    ['GAS', 'Gastown and the steam clock', 0.5, 1],
    ['GCO', 'Gastown cocktails', 0.5, 1, 'pm'],
    ['SUN', 'Dr Sun Yat-Sen Classical Chinese Garden', 0.5, 1],
    ['CHI', 'Chinatown', 0.5, 1],
    ['DIM', 'Dim sum in Richmond', 0.5, 1, 'am'],
  ],
  granvilleIsland: [
    ['GIM', 'Granville Island Public Market', 0.5, 1, 'am'],
    ['GIB', 'Granville Island brewery', 0.5, 1],
    ['GIT', 'Granville Island theatre', 0.5, 1, 'pm'],
    ['KIT', 'Kitsilano Beach', 0.5, 2],
    ['KIP', 'Kits Pool', 0.5, 1],
    ['MOV', 'Museum of Vancouver', 0.5, 1],
  ],
  mainStreetAndTheEast: [
    ['MAI', 'Main Street', 0.5, 1],
    ['COM', 'Commercial Drive', 0.5, 1],
    ['SCI', 'Science World', 0.5, 1],
    ['OLV', 'Olympic Village', 0.5, 1],
  ],
  westSide: [
    ['MOA', 'Museum of Anthropology', 0.5, 2],
    ['WRE', 'Wreck Beach', 0.5, 1],
    ['VDP', 'VanDusen Botanical Garden', 0.5, 1],
    ['QEP', 'Queen Elizabeth Park', 0.5, 2],
    ['NIT', 'Nitobe Memorial Garden', 0.5, 1],
    ['PAC', 'Pacific Spirit Park', 0.5, 1],
  ],
  northShore: [
    ['CAP', 'Capilano Suspension Bridge', 0.5, 2],
    ['GRS', 'Grouse Mountain', 0.5, 2],
    ['GRG', 'Grouse Grind', 0.5, 1, 'am'],
    ['LYN', 'Lynn Canyon', 0.5, 2],
    ['DEE', 'Deep Cove kayak', 0.5, 2],
    ['QUA', 'Quarry Rock hike', 0.5, 2],
    ['LON', 'Lonsdale Quay', 0.5, 2],
    ['CYP', 'Cypress Mountain', 1, 2],
  ],
  food: [
    ['SAL', 'Salmon and sushi', 0.5, 1, 'pm'],
    ['RNM', 'Richmond Night Market', 0.5, 1, 'pm'],
    ['JAP', 'JapaDog', 0.5, 1],
  ],
  dayTrips: [
    ['WHI', 'Whistler', 1, 2],
    ['PTP', 'Peak 2 Peak gondola', 0.5, 2],
    ['SSG', 'Sea to Sky Gondola', 0.5, 2],
    ['SHA', 'Shannon Falls', 0.5, 2],
    ['JOF', 'Joffre Lakes', 1, 2],
    ['VIC', 'Victoria', 1, 1],
    ['BUT', 'Butchart Gardens', 1, 1],
    ['WHW', 'Whale watching', 0.5, 2],
    ['BOW', 'Bowen Island', 1, 2],
    ['STE', 'Steveston fishing village', 0.5, 2],
    ['YVR', 'Vancouver Airport', 0.5, 2],
    ['SQU', 'Squamish climbing and the Chief', 1, 2],
    ['GAR', 'Garibaldi Lake', 1, 2],
    ['SSC', 'Sunshine Coast', 1, 1],
    ['HAR', 'Harrison Hot Springs', 1, 1],
    ['SAL2', 'Salt Spring Island', 1, 1],
    ['FRA', 'Fraser Valley wineries and farms', 1, 1],
  ],
  transport: [
    ['$EXP', 'SkyTrain Expo Line', 0.5, 2],
    ['$CAN', 'Canada Line', 0.5, 1],
    ['$SBU', 'SeaBus', 0.5, 1],
    ['$NSB', 'North Shore buses', 0.5, 2],
    ['$AQB', 'False Creek ferries', 0.5, 2],
    ['$B99', '99 B-Line to UBC', 0.5, 2],
    ['$MOB', 'Mobi bike on the seawall', 0.5, 2],
    ['$SEA', 'Sea to Sky bus', 0.5, 2],
    ['$HSB', 'Horseshoe Bay ferries', 0.5, 1],
    ['$TSW', 'Tsawwassen ferry', 0.5, 1],
    ['$FLT', 'Harbour seaplane', 0.5, 1],
    ['$WCE', 'West Coast Express', 0.5, 1],
  ],
};

export const links = [
  // Stanley Park
  ['SEA', 'TOT'], ['TOT', 'AQU'], ['AQU', 'LOS'], ['SEA', 'PRO'], ['PRO', 'SBE'], ['SBE', 'ENG'], ['LOS', 'ENG'],
  // downtown
  ['CAN', 'FLY'], ['CAN', 'SEP'], ['SEP', 'COA'], ['COA', 'SEA'], ['CAN', 'LOO'], ['LOO', 'GAS'], ['VAG', 'ROB'],
  ['ROB', 'ENG'], ['CAU', 'BCP'], ['BCP', 'SCI'], ['VAG', 'CAN'],
  // Gastown and Chinatown
  ['GAS', 'GCO'], ['GAS', 'CHI'], ['CHI', 'SUN'], ['SUN', 'CAU'],
  // Granville Island
  ['GIM', 'GIB'], ['GIM', 'GIT'], ['GIM', 'KIT'], ['KIT', 'KIP'], ['KIT', 'MOV'],
  // Main Street and the east
  ['SCI', 'OLV'], ['OLV', 'MAI'], ['MAI', 'COM'], ['COM', 'CHI'],
  // the West Side
  ['KIT', 'MOA'], ['MOA', 'WRE'], ['MOA', 'NIT'], ['NIT', 'PAC'], ['VDP', 'QEP'], ['QEP', 'MAI'], ['PAC', 'VDP'],
  // the North Shore
  ['LON', 'CAP'], ['CAP', 'GRS'], ['GRS', 'GRG'], ['LON', 'LYN'], ['LYN', 'DEE'], ['DEE', 'QUA'], ['CYP', 'LON'],
  ['PRO', 'CAP'],
  // food
  ['SAL', 'GIM'], ['RNM', 'STE'], ['JAP', 'ROB'], ['DIM', 'RNM'],
  // day trips
  ['CYP', 'SSG'], ['SSG', 'SHA'], ['SHA', 'WHI'], ['WHI', 'PTP'], ['WHI', 'JOF'], ['CYP', 'BOW'], ['YVR', 'STE'],
  ['STE', 'WHW'], ['VIC', 'BUT'], ['DIM', 'YVR'],
  // transport
  
  
  // retune: transport lines and new links
  ['$EXP', 'downtown'], ['$EXP', 'GAS'], ['$EXP', 'CHI'], ['$EXP', 'SCI'], ['$EXP', 'MAI'], ['$CAN', 'CAN'], ['$CAN', 'OLV'],
  ['$CAN', 'QEP'], ['$CAN', 'YVR'], ['$CAN', 'DIM'], ['$CAN', 'RNM'], ['$CAN', 'STE'], ['$SBU', 'CAN'], ['$SBU', 'LON'],
  ['$NSB', 'LON'], ['$NSB', 'northShore'], ['$AQB', 'granvilleIsland'], ['$AQB', 'OLV'], ['$AQB', 'ENG'], ['$AQB', 'SCI'], ['$AQB', 'SBE'],
  ['$B99', 'mainStreetAndTheEast'], ['$B99', 'westSide'], ['$B99', 'KIT'], ['$MOB', 'stanleyPark'], ['$MOB', 'COA'], ['$MOB', 'ENG'], ['$SEA', 'CAN'],
  ['$SEA', 'SHA'], ['$SEA', 'SSG'], ['$SEA', 'SQU'], ['$SEA', 'GAR'], ['$SEA', 'WHI'], ['$SEA', 'PTP'], ['$SEA', 'JOF'],
  ['$HSB', 'LON'], ['$HSB', 'BOW'], ['$HSB', 'SSC'], ['$TSW', 'STE'], ['$TSW', 'VIC'], ['$TSW', 'BUT'], ['$TSW', 'SAL2'],
  ['$TSW', 'WHW'], ['$FLT', 'SEP'], ['$FLT', 'VIC'], ['$FLT', 'WHI'], ['$WCE', 'GAS'], ['$WCE', 'FRA'], ['$WCE', 'HAR'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['HAR', 'WHI'], ['HAR', 'PTP'], ['HAR', 'JOF'], ['HAR', 'SQU'], ['HAR', 'GAR'], ['HAR', 'SSG'], ['HAR', 'SHA'], ['HAR', 'SSC'],
  ['HAR', 'VIC'], ['HAR', 'BUT'], ['HAR', 'SAL2'], ['HAR', 'BOW'], ['FRA', 'WHI'], ['FRA', 'PTP'], ['FRA', 'JOF'], ['FRA', 'SQU'],
  ['FRA', 'GAR'], ['FRA', 'SSG'], ['FRA', 'SHA'], ['FRA', 'SSC'], ['FRA', 'VIC'], ['FRA', 'BUT'], ['FRA', 'SAL2'], ['FRA', 'BOW'],
  ['VIC', 'WHI'], ['VIC', 'PTP'], ['VIC', 'JOF'], ['VIC', 'SQU'], ['VIC', 'GAR'], ['VIC', 'SSG'], ['VIC', 'SHA'], ['VIC', 'SSC'],
  ['VIC', 'BOW'], ['BUT', 'WHI'], ['BUT', 'PTP'], ['BUT', 'JOF'], ['BUT', 'SQU'], ['BUT', 'GAR'], ['BUT', 'SSG'], ['BUT', 'SHA'],
  ['BUT', 'SSC'], ['BUT', 'BOW'], ['SAL2', 'WHI'], ['SAL2', 'PTP'], ['SAL2', 'JOF'], ['SAL2', 'SQU'], ['SAL2', 'GAR'], ['SAL2', 'SSG'],
  ['SAL2', 'SHA'], ['SAL2', 'SSC'], ['SAL2', 'BOW'], ['WHW', 'WHI'], ['WHW', 'PTP'], ['WHW', 'JOF'], ['WHW', 'SQU'], ['WHW', 'GAR'],
  ['WHW', 'SSG'], ['WHW', 'SHA'], ['WHW', 'SSC'], ['WHW', 'BOW'], ['WHI', 'SSC'], ['WHI', 'STE'], ['WHI', 'BOW'], ['PTP', 'SSC'],
  ['PTP', 'STE'], ['PTP', 'BOW'], ['JOF', 'SSC'], ['JOF', 'STE'], ['JOF', 'BOW'], ['GAR', 'SSC'], ['GAR', 'STE'], ['GAR', 'BOW'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
