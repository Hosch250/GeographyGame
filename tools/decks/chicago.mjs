// Chicago destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// Day trips leave from Union Station, the Ogilvie Metra station or O'Hare (ORD).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ChicagoDeck',
  title: 'Chicago',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 0.2 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  theLoop: [
    ['BEA', 'Cloud Gate (the Bean)', 0.5, 4],
    ['MIL', 'Millennium Park', 0.5, 4],
    ['CRF', 'Crown Fountain', 0.5, 4],
    ['PRI', 'Pritzker Pavilion concert', 0.5, 2, 'pm'],
    ['AIC', 'Art Institute of Chicago', 0.5, 4],
    ['SKY', 'Skydeck at Willis Tower', 0.5, 4],
    ['ROO', 'The Rookery', 0.5, 4],
    ['CHT', 'Chicago Theatre', 0.5, 2, 'pm'],
    ['CHC', 'Chicago Cultural Center dome', 0.5, 4],
    ['PIC', 'Picasso sculpture at Daley Plaza', 0.5, 4],
    ['LYR', 'Lyric Opera', 0.5, 2, 'pm'],
  ],
  riverAndMagnificentMile: [
    ['ARC', 'Architecture river cruise', 0.5, 4],
    ['RWK', 'Riverwalk', 0.5, 4],
    ['MAG', 'Magnificent Mile', 0.5, 4],
    ['WRI', 'Wrigley Building and Tribune Tower', 0.5, 4],
    ['HAN', '360 Chicago at the Hancock', 0.5, 2, 'pm'],
    ['WAT', 'Water Tower', 0.5, 4],
    ['MCA', 'Museum of Contemporary Art', 0.5, 4],
    ['NAV', 'Navy Pier', 0.5, 4],
    ['FIR', 'Navy Pier fireworks', 0.5, 2, 'pm'],
  ],
  museumCampus: [
    ['FIE', 'Field Museum', 0.5, 3],
    ['SHE', 'Shedd Aquarium', 0.5, 3],
    ['ADL', 'Adler Planetarium', 0.5, 3],
    ['BUC', 'Buckingham Fountain', 0.5, 3],
    ['SOL', 'Soldier Field', 0.5, 3],
    ['SCI', 'Museum of Science and Industry', 0.5, 4],
  ],
  food: [
    ['DEE', 'Deep-dish pizza', 0.5, 2, 'pm'],
    ['ITB', 'Italian beef', 0.5, 3],
    ['HOT', 'Chicago-style hot dog', 0.5, 3],
    ['GAR', 'Garrett popcorn', 0.5, 3],
    ['FUL', 'Fulton Market dinner', 0.5, 2, 'pm'],
    ['RAN', 'Randolph Street restaurants', 0.5, 1, 'pm'],
    ['CHI', 'Chinatown', 0.5, 4],
    ['PIL', 'Pilsen murals and tacos', 0.5, 3],
  ],
  northSide: [
    ['WRG', 'Wrigley Field Cubs game', 0.5, 2, 'pm'],
    ['LIN', 'Lincoln Park Zoo', 0.5, 4],
    ['CON', 'Lincoln Park Conservatory', 0.5, 4],
    ['GRE', 'Green Mill jazz', 0.5, 2, 'pm'],
    ['IMP', 'Improv at Second City', 0.5, 2, 'pm'],
    ['BLU', 'Blues club', 0.5, 2, 'pm'],
    ['WIC', 'Wicker Park', 0.5, 4],
    ['THE', 'The 606 trail', 0.5, 4],
    ['NBC', 'North Avenue Beach', 0.5, 4],
    ['OAK', 'Oak Street Beach', 0.5, 4],
  ],
  southSide: [
    ['HPK', 'Hyde Park and the Robie House', 0.5, 3],
    ['OBA', 'Obama Presidential Center', 0.5, 3],
    ['GUA', 'White Sox game', 0.5, 1, 'pm'],
    ['JAC', 'Jackson Park and the Garden of the Phoenix', 0.5, 3],
  ],
  dayTrips: [
    ['OPK', 'Oak Park and Frank Lloyd Wright', 0.5, 4],
    ['BOT', 'Chicago Botanic Garden', 0.5, 4],
    ['BAH', 'Bahá\'í House of Worship', 0.5, 4],
    ['IND', 'Indiana Dunes', 1, 4],
    ['MIW', 'Milwaukee', 1, 4],
    ['STA', 'Starved Rock', 1, 4],
    ['GAL', 'Galena', 1, 4],
    ['ORD', 'O\'Hare Airport', 0.5, 4],
  ],
  transport: [
    ['$ELL', 'The \'L\'', 0.5, 4],
    ['$WTX', 'Water taxi', 0.5, 3],
    ['$DIV', 'Divvy bike', 0.5, 3],
    ['$MET', 'Metra', 0.5, 3],
    ['$AMT', 'Amtrak from Union Station', 0.5, 3],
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
  ['$ELL', 'ORD'], ['$ELL', 'SKY'], ['$ELL', 'MIL'], ['$ELL', 'WRG'], ['$ELL', 'WIC'], ['$ELL', 'GUA'],
  ['$ELL', 'CHI'], ['$ELL', 'OPK'], ['$WTX', 'RWK'], ['$WTX', 'NAV'], ['$WTX', 'CHI'], ['$WTX', 'ARC'],
  ['$DIV', 'NBC'], ['$DIV', 'LIN'], ['$DIV', 'MIL'], ['$DIV', 'FIE'], ['$DIV', 'THE'], ['$MET', 'MIL'],
  ['$MET', 'HPK'], ['$MET', 'BOT'], ['$MET', 'BAH'], ['$MET', 'IND'], ['$AMT', 'SKY'], ['$AMT', 'MIW'],
  ['$AMT', 'GAL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
