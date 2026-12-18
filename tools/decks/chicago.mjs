// Chicago destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// Day trips leave from Union Station, the Ogilvie Metra station or O'Hare (ORD).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ChicagoDeck',
  title: 'Chicago',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 4.8 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  theLoop: [
    ['BEA', 'Cloud Gate (the Bean)', 0.5, 3],
    ['MIL', 'Millennium Park', 0.5, 4],
    ['CRF', 'Crown Fountain', 0.5, 3],
    ['PRI', 'Pritzker Pavilion concert', 0.5, 1, 'pm'],
    ['AIC', 'Art Institute of Chicago', 0.5, 3],
    ['SKY', 'Skydeck at Willis Tower', 0.5, 3],
    ['ROO', 'The Rookery', 0.5, 3],
    ['CHT', 'Chicago Theatre', 0.5, 2, 'pm'],
    ['CHC', 'Chicago Cultural Center dome', 0.5, 3],
    ['PIC', 'Picasso sculpture at Daley Plaza', 0.5, 3],
    ['LYR', 'Lyric Opera', 0.5, 2, 'pm'],
  ],
  riverAndMagnificentMile: [
    ['ARC', 'Architecture river cruise', 0.5, 3],
    ['RWK', 'Riverwalk', 0.5, 3],
    ['MAG', 'Magnificent Mile', 0.5, 3],
    ['WRI', 'Wrigley Building and Tribune Tower', 0.5, 3],
    ['HAN', '360 Chicago at the Hancock', 0.5, 1, 'pm'],
    ['WAT', 'Water Tower', 0.5, 3],
    ['MCA', 'Museum of Contemporary Art', 0.5, 3],
    ['NAV', 'Navy Pier', 0.5, 3],
    ['FIR', 'Navy Pier fireworks', 0.5, 2, 'pm'],
  ],
  museumCampus: [
    ['FIE', 'Field Museum', 0.5, 3],
    ['SHE', 'Shedd Aquarium', 0.5, 4],
    ['ADL', 'Adler Planetarium', 0.5, 4],
    ['BUC', 'Buckingham Fountain', 0.5, 4],
    ['SOL', 'Soldier Field', 0.5, 4],
    ['SCI', 'Museum of Science and Industry', 0.5, 4],
  ],
  food: [
    ['DEE', 'Deep-dish pizza', 0.5, 2, 'pm'],
    ['ITB', 'Italian beef', 0.5, 3],
    ['HOT', 'Chicago-style hot dog', 0.5, 3],
    ['GAR', 'Garrett popcorn', 0.5, 3],
    ['FUL', 'Fulton Market dinner', 0.5, 2, 'pm'],
    ['RAN', 'Randolph Street restaurants', 0.5, 2, 'pm'],
    ['CHI', 'Chinatown', 0.5, 4],
    ['PIL', 'Pilsen murals and tacos', 0.5, 3],
  ],
  northSide: [
    ['WRG', 'Wrigley Field Cubs game', 0.5, 2, 'pm'],
    ['LIN', 'Lincoln Park Zoo', 0.5, 3],
    ['CON', 'Lincoln Park Conservatory', 0.5, 4],
    ['GRE', 'Green Mill jazz', 0.5, 2, 'pm'],
    ['IMP', 'Improv at Second City', 0.5, 2, 'pm'],
    ['BLU', 'Blues club', 0.5, 2, 'pm'],
    ['WIC', 'Wicker Park', 0.5, 3],
    ['THE', 'The 606 trail', 0.5, 3],
    ['NBC', 'North Avenue Beach', 0.5, 3],
    ['OAK', 'Oak Street Beach', 0.5, 3],
  ],
  southSide: [
    ['HPK', 'Hyde Park and the Robie House', 0.5, 3],
    ['OBA', 'Obama Presidential Center', 0.5, 3],
    ['GUA', 'White Sox game', 0.5, 2, 'pm'],
    ['JAC', 'Jackson Park and the Garden of the Phoenix', 0.5, 3],
  ],
  dayTrips: [
    ['OPK', 'Oak Park and Frank Lloyd Wright', 0.5, 4],
    ['BOT', 'Chicago Botanic Garden', 0.5, 3],
    ['BAH', 'Bahá\'í House of Worship', 0.5, 4],
    ['IND', 'Indiana Dunes', 1, 4],
    ['MIW', 'Milwaukee', 1, 4],
    ['STA', 'Starved Rock', 1, 4],
    ['GAL', 'Galena', 1, 4],
    ['ORD', 'O\'Hare Airport', 0.5, 4],
  ],
  transport: [
    ['$ELL', 'The \'L\'', 0.5, 3],
    ['$WTX', 'Water taxi', 0.5, 4],
    ['$DIV', 'Divvy bike', 0.5, 4],
    ['$MET', 'Metra', 0.5, 4],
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

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MIL', 'SKY'], ['MIL', 'ROO'], ['MIL', 'RWK'], ['LIN', 'WIC'], ['BEA', 'MIL'], ['CRF', 'SKY'], ['WIC', 'WRG'], ['MIL', 'PRI'],
  ['AIC', 'SKY'], ['MIL', 'PIC'], ['ROO', 'SKY'], ['CHT', 'LYR'], ['LIN', 'WRG'], ['THE', 'WIC'], ['NBC', 'OAK'], ['BEA', 'CHC'],
  ['ARC', 'RWK'], ['CHI', 'DEE'], ['CRF', 'MIL'], ['PRI', 'SKY'], ['AIC', 'ROO'], ['CHT', 'PIC'], ['CHC', 'LYR'], ['MAG', 'RWK'],
  ['HAN', 'NAV'], ['CHI', 'HOT'], ['LIN', 'THE'], ['CON', 'WRG'], ['GRE', 'IMP'], ['BLU', 'WIC'], ['OPK', 'ORD'], ['BAH', 'IND'],
  ['HAN', 'OAK'], ['CHI', 'GAR'], ['LIN', 'NBC'], ['BEA', 'CRF'], ['PRI', 'ROO'], ['AIC', 'MIL'], ['CHT', 'SKY'], ['CHC', 'PIC'],
  ['ARC', 'MAG'], ['RWK', 'WRI'], ['MCA', 'WAT'], ['FIR', 'NAV'], ['FUL', 'RAN'], ['CON', 'GRE'], ['IMP', 'WRG'], ['BLU', 'THE'],
  ['NBC', 'WIC'], ['BOT', 'OPK'], ['BAH', 'MIW'], ['IND', 'ORD'], ['$ELL', 'CHI'], ['BEA', 'LYR'], ['LIN', 'OAK'], ['BOT', 'GAL'],
  ['IND', 'SCI'], ['CRF', 'PRI'], ['AIC', 'CHT'], ['CHC', 'MIL'], ['PIC', 'SKY'], ['LYR', 'ROO'], ['ARC', 'WRI'], ['RWK', 'WAT'],
  ['MAG', 'MCA'], ['FIR', 'HAN'], ['DEE', 'ITB'], ['HOT', 'RAN'], ['GAR', 'PIL'], ['FUL', 'WIC'], ['CON', 'IMP'], ['GRE', 'WRG'],
  ['BLU', 'NBC'], ['OAK', 'THE'], ['OPK', 'STA'], ['BAH', 'GAL'], ['MIW', 'ORD'], ['ARC', 'NAV'], ['FIE', 'SCI'], ['CHI', 'ITB'],
  ['$ELL', 'ORD'], ['BEA', 'PRI'], ['CRF', 'ROO'], ['AIC', 'CHC'], ['CHT', 'MIL'], ['LYR', 'SKY'], ['MAG', 'WRI'], ['HAN', 'RWK'],
  ['MCA', 'NAV'], ['FIR', 'WAT'], ['BUC', 'SOL'], ['DEE', 'HOT'], ['GAR', 'RAN'], ['FUL', 'PIL'], ['CON', 'LIN'], ['GRE', 'WIC'],
  ['IMP', 'THE'], ['BLU', 'WRG'], ['BOT', 'IND'], ['BAH', 'OPK'], ['MIW', 'STA'], ['BEA', 'PIC'], ['ADL', 'SCI'], ['CHI', 'FUL'],
  ['CON', 'NBC'], ['GRE', 'OAK'], ['GAL', 'OPK'], ['$ELL', 'SKY'], ['CRF', 'PIC'], ['AIC', 'PRI'], ['CHT', 'ROO'], ['LYR', 'MIL'],
  ['ARC', 'HAN'], ['MAG', 'WAT'], ['MCA', 'RWK'], ['NAV', 'WRI'], ['FIE', 'SHE'], ['BUC', 'SCI'], ['DEE', 'GAR'], ['ITB', 'RAN'],
  ['HOT', 'PIL'], ['CHI', 'GUA'], ['IMP', 'LIN'], ['BLU', 'OAK'], ['THE', 'WRG'], ['BOT', 'MIW'], ['BAH', 'STA'], ['GAL', 'IND'],
  ['$ELL', 'WIC'], ['$DIV', 'NBC'], ['$MET', 'HPK'], ['CHC', 'CRF'], ['ARC', 'FIR'], ['FIE', 'SOL'], ['BOT', 'ORD'], ['BEA', 'SKY'],
  ['AIC', 'PIC'], ['CHT', 'PRI'], ['CHC', 'ROO'], ['MAG', 'NAV'], ['HAN', 'WRI'], ['FIR', 'RWK'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
