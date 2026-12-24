// Auckland destination deck (Grand Tour plan). City deck under New Zealand. Not balanced yet.
// Day trips leave from the airport (AKL) or Britomart; ferries leave the downtown terminal for Devonport, Waiheke and the gulf.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AucklandDeck',
  title: 'Auckland',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.99, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  centralCity: [
    ['SKY', 'Sky Tower', 0.5, 2],
    ['SKW', 'SkyWalk round the tower', 0.5, 2],
    ['SKJ', 'SkyJump', 0.5, 2],
    ['VIA', 'Viaduct Harbour', 0.5, 2, 'pm'],
    ['WYN', 'Wynyard Quarter', 0.5, 2],
    ['FIS', 'Auckland Fish Market', 0.5, 2],
    ['MAR', 'NZ Maritime Museum', 0.5, 2],
    ['ART', 'Auckland Art Gallery', 0.5, 2],
    ['ALB', 'Albert Park', 0.5, 2],
    ['BRI', 'Britomart', 0.5, 2, 'pm'],
    ['KAR', 'Karangahape Road', 0.5, 1, 'pm'],
    ['PON', 'Ponsonby', 0.5, 2],
    ['AOT', 'Aotea Square and the Civic', 0.5, 2],
  ],
  domainAndTheEast: [
    ['MUS', 'Auckland War Memorial Museum', 0.5, 2],
    ['HAK', 'Haka performance at the museum', 0.5, 1],
    ['WIN', 'Wintergardens', 0.5, 1],
    ['PAR', 'Parnell Rose Gardens', 0.5, 2],
    ['MIS', 'Mission Bay', 0.5, 1],
    ['KEL', 'Kelly Tarlton\'s Sea Life', 0.5, 1],
    ['TAM', 'Tamaki Drive by bike', 0.5, 1],
    ['ORK', 'Orakei Basin', 0.5, 1],
  ],
  volcanoes: [
    ['EDE', 'Maungawhau / Mount Eden', 0.5, 1, 'am'],
    ['ONE', 'One Tree Hill', 0.5, 1],
    ['COR', 'Cornwall Park', 0.5, 1],
    ['MTV', 'Mount Victoria, Devonport', 0.5, 1],
    ['NHD', 'North Head tunnels', 0.5, 1],
    ['RAN', 'Rangitoto summit', 1, 1],
    ['MTA', 'Maungakiekie stonefields', 0.5, 1],
  ],
  harbour: [
    ['BRC', 'Harbour Bridge climb', 0.5, 2],
    ['BRB', 'Harbour Bridge bungy', 0.5, 2],
    ['SAI', 'America\'s Cup sailing', 0.5, 1],
    ['DEV', 'Devonport', 0.5, 2],
    ['TAK', 'Takapuna Beach', 0.5, 2],
    ['ZOO', 'Auckland Zoo', 0.5, 2],
    ['MOT', 'MOTAT', 0.5, 1],
    ['CHE', 'Cheltenham Beach', 0.5, 2],
  ],
  waihekeIsland: [
    ['WAI', 'Waiheke wineries', 1, 1],
    ['ONT', 'Oneroa beach', 0.5, 1],
    ['ZPW', 'Waiheke zip line', 0.5, 1],
    ['STO', 'Stony Batter tunnels', 0.5, 1],
  ],
  gulfIslands: [
    ['TIR', 'Tiritiri Mātangi birds', 1, 1],
    ['GBI', 'Great Barrier Island', 1, 1],
    ['MOU', 'Motuihe Island', 1, 1],
  ],
  westCoast: [
    ['PIH', 'Piha\'s black sand', 0.5, 1],
    ['LIO', 'Lion Rock', 0.5, 1],
    ['KAE', 'Karekare Beach', 0.5, 1],
    ['MUR', 'Muriwai gannets', 0.5, 1],
    ['WAT', 'Waitākere Ranges', 1, 1],
    ['KIT', 'Kitekite Falls', 0.5, 1],
    ['BET', 'Bethells Beach', 0.5, 1],
  ],
  dayTrips: [
    ['HOB', 'Hobbiton', 1, 2],
    ['WTM', 'Waitomo glowworm caves', 1, 2],
    ['ROT', 'Rotorua', 1, 2],
    ['CAC', 'Coromandel and Cathedral Cove', 1, 2],
    ['HWB', 'Hot Water Beach', 1, 2],
    ['GOA', 'Goat Island marine reserve', 1, 2],
    ['MAT', 'Matakana farmers\' market', 0.5, 1, 'am'],
    ['TAW', 'Tāwharanui', 1, 2],
    ['AKL', 'Auckland Airport', 0.5, 2],
    ['WEN', 'Wenderholm park', 0.5, 2],
    ['PUH', 'Puhoi pub and cheese', 0.5, 2],
  ],
  transport: [
    ['$LNK', 'Inner Link bus', 0.5, 2],
    ['$TMD', 'Bus along Tamaki Drive', 0.5, 2],
    ['$TRN', 'Southern line train', 0.5, 1],
    ['$WST', 'Western line train', 0.5, 1],
    ['$DEV', 'Devonport ferry', 0.5, 1],
    ['$NEX', 'Northern Express', 0.5, 1],
    ['$WAI', 'Waiheke ferry', 0.5, 1],
    ['$GUL', 'Gulf island ferries', 0.5, 1],
    ['$WCB', 'Road to the west coast', 0.5, 1],
    ['$NTH', 'Road north', 0.5, 1],
    ['$SBU', 'SkyBus', 0.5, 1],
    ['$SOU', 'Coach south', 0.5, 1],
    ['$COR', 'Coach to the Coromandel', 0.5, 1],
  ],
};

export const links = [
  // the central city
  ['SKY', 'SKW'], ['SKY', 'SKJ'], ['SKY', 'ALB'], ['VIA', 'WYN'], ['VIA', 'BRI'], ['WYN', 'FIS'], ['VIA', 'MAR'],
  ['ART', 'ALB'], ['KAR', 'PON'], ['KAR', 'SKY'], ['BRI', 'PAR'],
  // the Domain and Tamaki Drive
  ['MUS', 'HAK'], ['MUS', 'WIN'], ['MUS', 'PAR'], ['PAR', 'TAM'], ['TAM', 'MIS'], ['MIS', 'KEL'], ['EDE', 'MUS'],
  // the volcanoes and the harbour
  ['EDE', 'ONE'], ['ONE', 'COR'], ['DEV', 'MTV'], ['MTV', 'NHD'], ['BRC', 'PON'], ['BRB', 'BRC'], ['SAI', 'VIA'],
  ['TAK', 'DEV'], ['ZOO', 'MOT'], ['ZOO', 'PON'], ['RAN', 'DEV'],
  // the islands
  ['WAI', 'VIA'], ['TIR', 'VIA'], ['MOU', 'VIA'], ['GBI', 'AKL'], ['WAI', 'ONT'], ['ZPW', 'WAI'], ['STO', 'WAI'],
  ['TIR', 'GBI'], ['MOU', 'WAI'],
  // the west coast
  ['PIH', 'LIO'], ['KAE', 'PIH'], ['MUR', 'WAT'], ['WAT', 'KIT'], ['KIT', 'PIH'], ['WAT', 'ZOO'],
  // day trips
  ['AKL', 'ONE'], ['AKL', 'SKY'], ['AKL', 'dayTrips'], ['HOB', 'ROT'], ['WTM', 'HOB'], ['CAC', 'HWB'], ['MAT', 'GOA'],
  ['TAW', 'MAT'], ['MAT', 'TAK'],
  // transport
  
  
  // retune: transport lines and new links
  ['$LNK', 'centralCity'], ['$LNK', 'PAR'], ['$LNK', 'MUS'], ['$TMD', 'BRI'], ['$TMD', 'domainAndTheEast'], ['$TRN', 'BRI'], ['$TRN', 'PAR'],
  ['$TRN', 'EDE'], ['$TRN', 'ONE'], ['$TRN', 'COR'], ['$TRN', 'MTA'], ['$WST', 'BRI'], ['$WST', 'KAR'], ['$WST', 'ZOO'],
  ['$WST', 'MOT'], ['$DEV', 'BRI'], ['$DEV', 'DEV'], ['$DEV', 'NHD'], ['$DEV', 'CHE'], ['$DEV', 'MTV'], ['$NEX', 'BRI'],
  ['$NEX', 'BRC'], ['$NEX', 'BRB'], ['$NEX', 'TAK'], ['$WAI', 'BRI'], ['$WAI', 'waihekeIsland'], ['$GUL', 'VIA'], ['$GUL', 'RAN'],
  ['$GUL', 'TIR'], ['$GUL', 'MOU'], ['$GUL', 'GBI'], ['$WCB', 'KAR'], ['$WCB', 'westCoast'], ['$NTH', 'TAK'], ['$NTH', 'WEN'],
  ['$NTH', 'PUH'], ['$NTH', 'MAT'], ['$NTH', 'GOA'], ['$NTH', 'TAW'], ['$SBU', 'AKL'], ['$SBU', 'SKY'], ['$SBU', 'BRI'],
  ['$SOU', 'SKY'], ['$SOU', 'HOB'], ['$SOU', 'WTM'], ['$SOU', 'ROT'], ['$COR', 'SKY'], ['$COR', 'CAC'], ['$COR', 'HWB'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
