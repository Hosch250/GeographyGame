// Chicago destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// Day trips leave from Union Station, the Ogilvie Metra station or O'Hare (ORD).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ChicagoDeck',
  title: 'Chicago',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 1.09, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  theLoop: [
    ['BEA', 'Cloud Gate (the Bean)', 0.5, 2],
    ['MIL', 'Millennium Park', 0.5, 2],
    ['CRF', 'Crown Fountain', 0.5, 2],
    ['PRI', 'Pritzker Pavilion concert', 0.5, 2, 'pm'],
    ['AIC', 'Art Institute of Chicago', 0.5, 2],
    ['SKY', 'Skydeck at Willis Tower', 0.5, 2],
    ['ROO', 'The Rookery', 0.5, 2],
    ['CHT', 'Chicago Theatre', 0.5, 2, 'pm'],
    ['CHC', 'Chicago Cultural Center dome', 0.5, 2],
    ['PIC', 'Picasso sculpture at Daley Plaza', 0.5, 2],
    ['LYR', 'Lyric Opera', 0.5, 2, 'pm'],
  ],
  riverAndMagnificentMile: [
    ['ARC', 'Architecture river cruise', 0.5, 2],
    ['RWK', 'Riverwalk', 0.5, 2],
    ['MAG', 'Magnificent Mile', 0.5, 2],
    ['WRI', 'Wrigley Building and Tribune Tower', 0.5, 2],
    ['HAN', '360 Chicago at the Hancock', 0.5, 1, 'pm'],
    ['WAT', 'Water Tower', 0.5, 2],
    ['MCA', 'Museum of Contemporary Art', 0.5, 2],
    ['NAV', 'Navy Pier', 0.5, 2],
    ['FIR', 'Navy Pier fireworks', 0.5, 1, 'pm'],
  ],
  museumCampus: [
    ['FIE', 'Field Museum', 0.5, 2],
    ['SHE', 'Shedd Aquarium', 0.5, 2],
    ['ADL', 'Adler Planetarium', 0.5, 2],
    ['BUC', 'Buckingham Fountain', 0.5, 2],
    ['SOL', 'Soldier Field', 0.5, 2],
    ['SCI', 'Museum of Science and Industry', 0.5, 2],
  ],
  food: [
    ['DEE', 'Deep-dish pizza', 0.5, 1, 'pm'],
    ['ITB', 'Italian beef', 0.5, 2],
    ['HOT', 'Chicago-style hot dog', 0.5, 2],
    ['GAR', 'Garrett popcorn', 0.5, 2],
    ['FUL', 'Fulton Market dinner', 0.5, 1, 'pm'],
    ['RAN', 'Randolph Street restaurants', 0.5, 1, 'pm'],
    ['CHI', 'Chinatown', 0.5, 2],
    ['PIL', 'Pilsen murals and tacos', 0.5, 2],
  ],
  northSide: [
    ['WRG', 'Wrigley Field Cubs game', 0.5, 1, 'pm'],
    ['LIN', 'Lincoln Park Zoo', 0.5, 2],
    ['CON', 'Lincoln Park Conservatory', 0.5, 2],
    ['GRE', 'Green Mill jazz', 0.5, 1, 'pm'],
    ['IMP', 'Improv at Second City', 0.5, 1, 'pm'],
    ['BLU', 'Blues club', 0.5, 1, 'pm'],
    ['WIC', 'Wicker Park', 0.5, 2],
    ['THE', 'The 606 trail', 0.5, 2],
    ['NBC', 'North Avenue Beach', 0.5, 1],
    ['OAK', 'Oak Street Beach', 0.5, 2],
  ],
  southSide: [
    ['HPK', 'Hyde Park and the Robie House', 0.5, 2],
    ['OBA', 'Obama Presidential Center', 0.5, 1],
    ['GUA', 'White Sox game', 0.5, 1, 'pm'],
    ['JAC', 'Jackson Park and the Garden of the Phoenix', 0.5, 1],
  ],
  dayTrips: [
    ['OPK', 'Oak Park and Frank Lloyd Wright', 0.5, 2],
    ['BOT', 'Chicago Botanic Garden', 0.5, 1],
    ['BAH', 'Bahá\'í House of Worship', 0.5, 1],
    ['IND', 'Indiana Dunes', 1, 1],
    ['MIW', 'Milwaukee', 1, 2],
    ['STA', 'Starved Rock', 1, 1],
    ['GAL', 'Galena', 1, 2],
    ['ORD', 'O\'Hare Airport', 0.5, 2],
    ['MSU', 'Michigan wine and beach towns', 1, 1],
    ['SPR', 'Springfield and Lincoln\'s home', 1, 2],
    ['LAG', 'Lake Geneva', 1, 2],
    ['ROU', 'Route 66 drive', 1, 1],
    ['MAD', 'Madison', 1, 2],
    ['SSC', 'Shipwreck Coast kayaking', 1, 2],
    ['CPR', 'Cantigny and Morton Arboretum', 1, 2],
  ],
  wisconsin: [
    ['MPM', 'Milwaukee Public Market', 0.5, 1],
    ['GLS', 'Geneva Lake shore path', 0.5, 1],
    ['CSM', 'Capitol Square, Madison', 0.5, 1],
  ],
  downstate: [
    ['GMS', 'Galena Main Street', 0.5, 1],
    ['LHS', 'Lincoln Home, Springfield', 0.5, 1],
  ],
  indiana: [
    ['MCI', 'Michigan City lighthouse', 0.5, 1],
  ],
  transport: [
    ['$BLU', 'Blue Line', 0.5, 2],
    ['$RED', 'Red Line', 0.5, 2],
    ['$GRN', 'Green Line', 0.5, 2],
    ['$PNK', 'Pink Line', 0.5, 2],
    ['$WTX', 'Water taxi', 0.5, 1],
    ['$146', 'Bus 146', 0.5, 2],
    ['$DIV', 'Divvy bike on the Lakefront Trail', 0.5, 2],
    ['$MED', 'Metra Electric', 0.5, 1],
    ['$NSL', 'South Shore Line', 0.5, 1],
    ['$UPN', 'Metra UP-North', 0.5, 2],
    ['$BNS', 'Metra BNSF', 0.5, 1],
    ['$AMT', 'Amtrak west', 0.5, 2],
    ['$VAN', 'Van Galder bus to Wisconsin', 0.5, 2],
  ],
};

export const links = [
  // the Loop
  ['BEA', 'MIL'], ['MIL', 'CRF'], ['MIL', 'PRI'], ['MIL', 'AIC'], ['AIC', 'CHC'], ['SKY', 'ROO'], ['ROO', 'PIC'],
  ['PIC', 'CHT'], ['CHT', 'CHC'], ['LYR', 'ROO'],
  // the river and the Magnificent Mile
  ['ARC', 'RWK'], ['RWK', 'WRI'], ['WRI', 'MAG'], ['MAG', 'WAT'], ['WAT', 'HAN'], ['WAT', 'MCA'], ['NAV', 'FIR'],
  ['NAV', 'MAG'], ['RWK', 'MIL'],
  // the Museum Campus and the south side
  ['FIE', 'SHE'], ['SHE', 'ADL'], ['FIE', 'SOL'], ['BUC', 'MIL'], ['BUC', 'FIE'], ['SCI', 'HPK'], ['HPK', 'OBA'],
  ['OBA', 'JAC'], ['JAC', 'SCI'], ['GUA', 'CHI'],
  // food
  ['DEE', 'RWK'], ['ITB', 'RAN'], ['HOT', 'WRG'], ['GAR', 'MAG'], ['FUL', 'RAN'], ['CHI', 'SOL'], ['PIL', 'FUL'],
  ['RAN', 'ROO'],
  // the north side
  ['WRG', 'GRE'], ['LIN', 'CON'], ['LIN', 'NBC'], ['NBC', 'OAK'], ['OAK', 'HAN'], ['IMP', 'LIN'], ['BLU', 'LIN'],
  ['WIC', 'THE'], ['WIC', 'FUL'],
  // day trips
  ['ORD', 'SKY'], ['ORD', 'OPK'], ['OPK', 'WIC'], ['BOT', 'BAH'], ['BAH', 'LIN'], ['IND', 'SCI'], ['MIW', 'BOT'],
  ['STA', 'ORD'], ['GAL', 'STA'],
  // transport
  // retune: transport lines and new links
  ['$BLU', 'ORD'], ['$BLU', 'theLoop'], ['$BLU', 'WIC'], ['$BLU', 'OPK'], ['$RED', 'theLoop'], ['$RED', 'WRG'], ['$RED', 'LIN'],
  ['$RED', 'GRE'], ['$RED', 'CHI'], ['$RED', 'GUA'], ['$GRN', 'theLoop'], ['$GRN', 'FUL'], ['$GRN', 'RAN'], ['$GRN', 'HPK'],
  ['$GRN', 'JAC'], ['$GRN', 'OPK'], ['$PNK', 'theLoop'], ['$PNK', 'PIL'], ['$WTX', 'RWK'], ['$WTX', 'NAV'], ['$WTX', 'CHI'],
  ['$WTX', 'ARC'], ['$146', 'riverAndMagnificentMile'], ['$146', 'museumCampus'], ['$146', 'theLoop'], ['$DIV', 'NBC'], ['$DIV', 'OAK'], ['$DIV', 'NAV'],
  ['$DIV', 'museumCampus'], ['$DIV', 'SCI'], ['$DIV', 'THE'], ['$MED', 'MIL'], ['$MED', 'HPK'], ['$MED', 'SCI'], ['$MED', 'SSC'],
  ['$NSL', 'MIL'], ['$NSL', 'IND'], ['$NSL', 'MSU'], ['$UPN', 'OAK'], ['$UPN', 'BAH'], ['$UPN', 'BOT'], ['$UPN', 'MIW'],
  ['$BNS', 'SKY'], ['$BNS', 'CPR'], ['$BNS', 'ROU'], ['$AMT', 'SKY'], ['$AMT', 'SPR'], ['$AMT', 'STA'], ['$AMT', 'GAL'],
  ['$VAN', 'ORD'], ['$VAN', 'LAG'], ['$VAN', 'MAD'],
  // retune: transport lines and new links
  ['MPM', 'MIW'], ['GLS', 'LAG'], ['CSM', 'MAD'], ['$UPN', 'MPM'], ['$VAN', 'GLS'], ['$VAN', 'CSM'], ['GMS', 'GAL'],
  ['LHS', 'SPR'], ['$AMT', 'GMS'], ['$AMT', 'LHS'], ['MCI', 'IND'], ['MCI', 'MSU'], ['$NSL', 'MCI'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MIW', 'IND'], ['MIW', 'MSU'], ['MIW', 'STA'], ['MIW', 'SPR'], ['MIW', 'ROU'], ['MIW', 'GAL'], ['MAD', 'IND'], ['MAD', 'MSU'],
  ['MAD', 'STA'], ['MAD', 'SPR'], ['MAD', 'ROU'], ['MAD', 'GAL'], ['LAG', 'IND'], ['LAG', 'MSU'], ['LAG', 'STA'], ['LAG', 'SPR'],
  ['LAG', 'ROU'], ['LAG', 'GAL'], ['SPR', 'IND'], ['SPR', 'MSU'], ['SPR', 'SSC'], ['STA', 'IND'], ['STA', 'MSU'], ['STA', 'SSC'],
  ['ROU', 'IND'], ['ROU', 'MSU'], ['ROU', 'SSC'], ['GAL', 'IND'], ['GAL', 'MSU'], ['GAL', 'SSC'], ['IND', 'CPR'], ['IND', 'OPK'],
  ['MSU', 'CPR'], ['MSU', 'OPK'], ['MPM', 'GLS'], ['MPM', 'CSM'], ['GLS', 'CSM'], ['GMS', 'LHS'], ['OPK', 'MIW'], ['OPK', 'STA'],
  ['OPK', 'GAL'], ['OPK', 'SPR'], ['OPK', 'LAG'], ['OPK', 'ROU'], ['OPK', 'MAD'], ['OPK', 'SSC'], ['OPK', 'CPR'], ['BOT', 'IND'],
  ['BOT', 'MIW'], ['BOT', 'STA'], ['BOT', 'GAL'], ['BOT', 'MSU'], ['BOT', 'SPR'], ['BOT', 'LAG'], ['BOT', 'ROU'], ['BOT', 'MAD'],
  ['BOT', 'SSC'], ['BOT', 'CPR'], ['BAH', 'IND'], ['BAH', 'MIW'], ['BAH', 'STA'], ['BAH', 'GAL'], ['BAH', 'MSU'], ['BAH', 'SPR'],
  ['BAH', 'LAG'], ['BAH', 'ROU'], ['BAH', 'MAD'], ['BAH', 'SSC'], ['BAH', 'CPR'], ['ORD', 'IND'], ['ORD', 'MIW'], ['ORD', 'STA'],
  ['ORD', 'GAL'], ['ORD', 'MSU'], ['ORD', 'SPR'], ['ORD', 'LAG'], ['ORD', 'ROU'], ['ORD', 'MAD'], ['ORD', 'SSC'], ['ORD', 'CPR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
