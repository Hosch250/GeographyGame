// Auckland destination deck (Grand Tour plan). City deck under New Zealand. Not balanced yet.
// Day trips leave from the airport (AKL) or Britomart; ferries leave the downtown terminal for Devonport, Waiheke and the gulf.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AucklandDeck',
  title: 'Auckland',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.73, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  centralCity: [
    ['SKY', 'Sky Tower', 0.5, 3],
    ['SKW', 'SkyWalk round the tower', 0.5, 3],
    ['SKJ', 'SkyJump', 0.5, 3],
    ['VIA', 'Viaduct Harbour', 0.5, 2, 'pm'],
    ['WYN', 'Wynyard Quarter', 0.5, 3],
    ['FIS', 'Auckland Fish Market', 0.5, 3],
    ['MAR', 'NZ Maritime Museum', 0.5, 3],
    ['ART', 'Auckland Art Gallery', 0.5, 3],
    ['ALB', 'Albert Park', 0.5, 3],
    ['BRI', 'Britomart', 0.5, 2, 'pm'],
    ['KAR', 'Karangahape Road', 0.5, 2, 'pm'],
    ['PON', 'Ponsonby', 0.5, 3],
  ],
  domainAndTheEast: [
    ['MUS', 'Auckland War Memorial Museum', 0.5, 2],
    ['HAK', 'Haka performance at the museum', 0.5, 2],
    ['WIN', 'Wintergardens', 0.5, 2],
    ['PAR', 'Parnell Rose Gardens', 0.5, 3],
    ['MIS', 'Mission Bay', 0.5, 2],
    ['KEL', 'Kelly Tarlton\'s Sea Life', 0.5, 2],
    ['TAM', 'Tamaki Drive by bike', 0.5, 2],
  ],
  volcanoes: [
    ['EDE', 'Maungawhau / Mount Eden', 0.5, 2, 'am'],
    ['ONE', 'One Tree Hill', 0.5, 2],
    ['COR', 'Cornwall Park', 0.5, 2],
    ['MTV', 'Mount Victoria, Devonport', 0.5, 2],
    ['NHD', 'North Head tunnels', 0.5, 2],
    ['RAN', 'Rangitoto summit', 1, 2],
  ],
  harbour: [
    ['BRC', 'Harbour Bridge climb', 0.5, 2],
    ['BRB', 'Harbour Bridge bungy', 0.5, 2],
    ['SAI', 'America\'s Cup sailing', 0.5, 2],
    ['DEV', 'Devonport', 0.5, 3],
    ['TAK', 'Takapuna Beach', 0.5, 2],
    ['ZOO', 'Auckland Zoo', 0.5, 3],
    ['MOT', 'MOTAT', 0.5, 2],
  ],
  waihekeIsland: [
    ['WAI', 'Waiheke wineries', 1, 2],
    ['ONT', 'Oneroa beach', 0.5, 2],
    ['ZPW', 'Waiheke zip line', 0.5, 2],
    ['STO', 'Stony Batter tunnels', 0.5, 2],
  ],
  gulfIslands: [
    ['TIR', 'Tiritiri Mātangi birds', 1, 2],
    ['GBI', 'Great Barrier Island', 1, 2],
    ['MOU', 'Motuihe Island', 1, 2],
  ],
  westCoast: [
    ['PIH', 'Piha\'s black sand', 0.5, 2],
    ['LIO', 'Lion Rock', 0.5, 2],
    ['KAE', 'Karekare Beach', 0.5, 2],
    ['MUR', 'Muriwai gannets', 0.5, 2],
    ['WAT', 'Waitākere Ranges', 1, 2],
    ['KIT', 'Kitekite Falls', 0.5, 2],
  ],
  dayTrips: [
    ['HOB', 'Hobbiton', 1, 2],
    ['WTM', 'Waitomo glowworm caves', 1, 2],
    ['ROT', 'Rotorua', 1, 2],
    ['CAC', 'Coromandel and Cathedral Cove', 1, 2],
    ['HWB', 'Hot Water Beach', 1, 2],
    ['GOA', 'Goat Island marine reserve', 1, 2],
    ['MAT', 'Matakana farmers\' market', 0.5, 2, 'am'],
    ['TAW', 'Tāwharanui', 1, 2],
    ['AKL', 'Auckland Airport', 0.5, 3],
  ],
  transport: [
    ['$FER', 'Fullers ferry', 0.5, 2],
    ['$LNK', 'Link bus', 0.5, 2],
    ['$TRN', 'Auckland train', 0.5, 2],
    ['$SBU', 'SkyBus', 0.5, 2],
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
  ['$FER', 'VIA'], ['$FER', 'BRI'], ['$FER', 'DEV'], ['$FER', 'WAI'], ['$FER', 'RAN'], ['$FER', 'TIR'],
  ['$FER', 'GBI'], ['$FER', 'MOU'], ['$LNK', 'BRI'], ['$LNK', 'PAR'], ['$LNK', 'PON'], ['$LNK', 'KAR'],
  ['$LNK', 'MUS'], ['$LNK', 'SKY'], ['$TRN', 'BRI'], ['$TRN', 'PAR'], ['$TRN', 'EDE'], ['$SBU', 'AKL'],
  ['$SBU', 'SKY'], ['$SBU', 'BRI'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
