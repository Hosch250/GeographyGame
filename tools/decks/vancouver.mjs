// Vancouver destination deck (Grand Tour plan). City deck under Canada. Not balanced yet.
// Day trips leave from the Horseshoe Bay and Tsawwassen ferry terminals, the Coal Harbour seaplane terminal, or Vancouver Airport (YVR).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'VancouverDeck',
  title: 'Vancouver',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.74, 0.2% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  stanleyPark: [
    ['SEA', 'Seawall by bike', 0.5, 2],
    ['TOT', 'Totem poles at Brockton Point', 0.5, 2],
    ['AQU', 'Vancouver Aquarium', 0.5, 2],
    ['PRO', 'Prospect Point', 0.5, 2],
    ['LOS', 'Lost Lagoon', 0.5, 2],
    ['ENG', 'English Bay sunset', 0.5, 2, 'pm'],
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
    ['CAU', 'Canucks game', 0.5, 2, 'pm'],
    ['BCP', 'BC Place and the Lions game', 0.5, 2, 'pm'],
  ],
  gastownAndChinatown: [
    ['GAS', 'Gastown and the steam clock', 0.5, 2],
    ['GCO', 'Gastown cocktails', 0.5, 1, 'pm'],
    ['SUN', 'Dr Sun Yat-Sen Classical Chinese Garden', 0.5, 2],
    ['CHI', 'Chinatown', 0.5, 2],
    ['DIM', 'Dim sum in Richmond', 0.5, 2, 'am'],
  ],
  granvilleIsland: [
    ['GIM', 'Granville Island Public Market', 0.5, 2, 'am'],
    ['GIB', 'Granville Island brewery', 0.5, 2],
    ['GIT', 'Granville Island theatre', 0.5, 2, 'pm'],
    ['KIT', 'Kitsilano Beach', 0.5, 2],
    ['KIP', 'Kits Pool', 0.5, 2],
    ['MOV', 'Museum of Vancouver', 0.5, 2],
  ],
  mainStreetAndTheEast: [
    ['MAI', 'Main Street', 0.5, 2],
    ['COM', 'Commercial Drive', 0.5, 2],
    ['SCI', 'Science World', 0.5, 2],
    ['OLV', 'Olympic Village', 0.5, 2],
  ],
  westSide: [
    ['MOA', 'Museum of Anthropology', 0.5, 2],
    ['WRE', 'Wreck Beach', 0.5, 2],
    ['VDP', 'VanDusen Botanical Garden', 0.5, 2],
    ['QEP', 'Queen Elizabeth Park', 0.5, 2],
    ['NIT', 'Nitobe Memorial Garden', 0.5, 2],
    ['PAC', 'Pacific Spirit Park', 0.5, 2],
  ],
  northShore: [
    ['CAP', 'Capilano Suspension Bridge', 0.5, 2],
    ['GRS', 'Grouse Mountain', 0.5, 2],
    ['GRG', 'Grouse Grind', 0.5, 2, 'am'],
    ['LYN', 'Lynn Canyon', 0.5, 2],
    ['DEE', 'Deep Cove kayak', 0.5, 2],
    ['QUA', 'Quarry Rock hike', 0.5, 2],
    ['LON', 'Lonsdale Quay', 0.5, 2],
    ['CYP', 'Cypress Mountain', 1, 2],
  ],
  food: [
    ['SAL', 'Salmon and sushi', 0.5, 1, 'pm'],
    ['RNM', 'Richmond Night Market', 0.5, 1, 'pm'],
    ['JAP', 'JapaDog', 0.5, 2],
  ],
  dayTrips: [
    ['WHI', 'Whistler', 1, 2],
    ['PTP', 'Peak 2 Peak gondola', 0.5, 2],
    ['SSG', 'Sea to Sky Gondola', 0.5, 2],
    ['SHA', 'Shannon Falls', 0.5, 2],
    ['JOF', 'Joffre Lakes', 1, 2],
    ['VIC', 'Victoria', 1, 2],
    ['BUT', 'Butchart Gardens', 1, 2],
    ['WHW', 'Whale watching', 0.5, 2],
    ['BOW', 'Bowen Island', 1, 2],
    ['STE', 'Steveston fishing village', 0.5, 2],
    ['YVR', 'Vancouver Airport', 0.5, 2],
  ],
  transport: [
    ['$SKY', 'SkyTrain', 0.5, 2],
    ['$SBU', 'SeaBus', 0.5, 2],
    ['$AQB', 'Aquabus', 0.5, 2],
    ['$BCF', 'BC Ferries', 0.5, 2],
    ['$FLT', 'Floatplane', 0.5, 2],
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
  ['$SKY', 'CAN'], ['$SKY', 'GAS'], ['$SKY', 'SCI'], ['$SKY', 'OLV'], ['$SKY', 'MAI'], ['$SKY', 'YVR'],
  ['$SKY', 'DIM'], ['$SBU', 'CAN'], ['$SBU', 'LON'], ['$AQB', 'GIM'], ['$AQB', 'OLV'], ['$AQB', 'ENG'],
  ['$AQB', 'SCI'], ['$BCF', 'CYP'], ['$BCF', 'BOW'], ['$BCF', 'VIC'], ['$BCF', 'STE'], ['$FLT', 'SEP'],
  ['$FLT', 'VIC'], ['$FLT', 'WHI'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
