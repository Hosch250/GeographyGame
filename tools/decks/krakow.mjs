// Kraków destination deck (Grand Tour plan). City deck under Poland. Not balanced yet.
// Day trips leave from Kraków Główny, the MDA bus station next door or Kraków Airport (KRK).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KrakowDeck',
  title: 'Kraków',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 11.1 (mean 4.50, 24.6% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldTown: [
    ['RYN', 'Main Market Square', 0.5, 4],
    ['CLO', 'Cloth Hall', 0.5, 4],
    ['UND', 'Rynek Underground', 0.5, 4],
    ['MAR', 'St Mary\'s Basilica', 0.5, 4],
    ['HEJ', 'Hejnał trumpet call', 0.5, 4],
    ['TOW', 'Town Hall Tower', 0.5, 4],
    ['FLO', 'St Florian\'s Gate and the Barbican', 0.5, 4],
    ['PLA', 'Planty park', 0.5, 4],
    ['COL', 'Collegium Maius', 0.5, 3],
    ['CZA', 'Czartoryski Museum and Lady with an Ermine', 0.5, 4],
    ['PIE', 'Pierogi', 0.5, 4],
    ['OBW', 'Obwarzanek pretzel', 0.5, 4, 'am'],
    ['VOD', 'Vodka tasting', 0.5, 4, 'pm'],
    ['JAZ', 'Jazz cellar', 0.5, 4, 'pm'],
    ['CHO', 'Chopin concert', 0.5, 4, 'pm'],
  ],
  wawel: [
    ['WAW', 'Wawel Castle', 0.5, 4],
    ['WCA', 'Wawel Cathedral', 0.5, 4],
    ['DRG', 'Dragon\'s Den', 0.5, 4],
    ['DRA', 'Fire-breathing dragon statue', 0.5, 4],
    ['VIS', 'Vistula boulevards', 0.5, 4],
  ],
  kazimierz: [
    ['KAZ', 'Kazimierz', 0.5, 4],
    ['SYN', 'Old Synagogue', 0.5, 4],
    ['REM', 'Remuh Synagogue and cemetery', 0.5, 4],
    ['ZAP', 'Zapiekanka at Plac Nowy', 0.5, 3, 'pm'],
    ['BAR', 'Kazimierz bars', 0.5, 3, 'pm'],
    ['KLZ', 'Klezmer concert', 0.5, 3, 'pm'],
    ['GAL', 'Galicia Jewish Museum', 0.5, 4],
    ['CCC', 'Corpus Christi Church', 0.5, 4],
  ],
  podgorze: [
    ['SCH', 'Schindler\'s Factory', 0.5, 4],
    ['MOC', 'MOCAK', 0.5, 4],
    ['GHE', 'Ghetto Heroes Square', 0.5, 4],
    ['FBR', 'Father Bernatek Footbridge', 0.5, 4],
    ['KRA', 'Krakus Mound', 0.5, 3, 'pm'],
    ['LIB', 'Liban quarry', 0.5, 4],
  ],
  furtherOut: [
    ['NOW', 'Nowa Huta', 0.5, 4],
    ['KOS', 'Kościuszko Mound', 0.5, 4],
    ['TYN', 'Tyniec Abbey', 0.5, 4],
    ['ZOO', 'Kraków Zoo', 0.5, 4],
    ['BIE', 'Bielany Monastery', 0.5, 4],
  ],
  dayTrips: [
    ['AUS', 'Auschwitz-Birkenau', 1, 4],
    ['WIE', 'Wieliczka Salt Mine', 1, 4],
    ['ZAK', 'Zakopane', 1, 4],
    ['MOR', 'Morskie Oko', 1, 4],
    ['KAS', 'Kasprowy Wierch', 1, 4],
    ['DUN', 'Dunajec rafting', 1, 4],
    ['OJC', 'Ojców National Park', 1, 4],
    ['WAD', 'Wadowice', 1, 4],
    ['CZE', 'Częstochowa', 1, 4],
    ['ZAL', 'Zalipie painted village', 1, 4],
    ['KRK', 'Kraków Airport', 0.5, 4],
  ],
  transport: [
    ['$TRM', 'Tram', 0.5, 4],
    ['$GOL', 'Golf cart tour', 0.5, 4],
    ['$TRN', 'PKP Intercity', 0.5, 4],
    ['$BUS', 'Bus to Zakopane', 0.5, 4],
  ],
};

export const links = [
  // the Old Town
  ['RYN', 'CLO'], ['CLO', 'UND'], ['RYN', 'MAR'], ['MAR', 'HEJ'], ['RYN', 'TOW'], ['RYN', 'COL'], ['COL', 'CZA'],
  ['CZA', 'FLO'], ['FLO', 'PLA'], ['PLA', 'COL'], ['PIE', 'RYN'], ['OBW', 'RYN'], ['VOD', 'RYN'], ['JAZ', 'RYN'],
  ['CHO', 'MAR'],
  // Wawel
  ['PLA', 'WAW'], ['WAW', 'WCA'], ['WAW', 'DRG'], ['DRG', 'DRA'], ['DRA', 'VIS'],
  // Kazimierz
  ['VIS', 'KAZ'], ['KAZ', 'SYN'], ['SYN', 'REM'], ['REM', 'ZAP'], ['ZAP', 'BAR'], ['BAR', 'KLZ'], ['KAZ', 'GAL'],
  ['KAZ', 'CCC'], ['WAW', 'KAZ'],
  // Podgórze
  ['KAZ', 'FBR'], ['FBR', 'SCH'], ['SCH', 'GHE'], ['SCH', 'MOC'], ['GHE', 'KRA'], ['KRA', 'LIB'], ['FBR', 'VIS'],
  // further out
  ['FLO', 'NOW'], ['PLA', 'KOS'], ['KOS', 'BIE'], ['BIE', 'ZOO'], ['VIS', 'TYN'],
  // day trips
  ['KRK', 'AUS'], ['AUS', 'WAD'], ['WAD', 'ZAK'], ['ZAK', 'KAS'], ['ZAK', 'MOR'], ['ZAK', 'DUN'], ['WIE', 'GHE'],
  ['OJC', 'KRK'], ['CZE', 'OJC'], ['ZAL', 'WIE'], ['FLO', 'KRK'],
  // transport
  ['$TRM', 'RYN'], ['$TRM', 'KAZ'], ['$TRM', 'GHE'], ['$TRM', 'NOW'], ['$TRM', 'KOS'], ['$GOL', 'RYN'],
  ['$GOL', 'KAZ'], ['$GOL', 'SCH'], ['$GOL', 'WAW'], ['$TRN', 'FLO'], ['$TRN', 'KRK'], ['$TRN', 'WIE'],
  ['$TRN', 'CZE'], ['$TRN', 'ZAK'], ['$BUS', 'FLO'], ['$BUS', 'ZAK'], ['$BUS', 'AUS'], ['$BUS', 'MOR'],
  ['$BUS', 'OJC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
