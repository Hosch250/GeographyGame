// Kraków destination deck (Grand Tour plan). City deck under Poland. Not balanced yet.
// Day trips leave from Kraków Główny, the MDA bus station next door or Kraków Airport (KRK).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KrakowDeck',
  title: 'Kraków',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.4 (mean 1.07, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldTown: [
    ['RYN', 'Main Market Square', 0.5, 2],
    ['CLO', 'Cloth Hall', 0.5, 2],
    ['UND', 'Rynek Underground', 0.5, 2],
    ['MAR', 'St Mary\'s Basilica', 0.5, 2],
    ['HEJ', 'Hejnał trumpet call', 0.5, 2],
    ['TOW', 'Town Hall Tower', 0.5, 2],
    ['FLO', 'St Florian\'s Gate and the Barbican', 0.5, 2],
    ['PLA', 'Planty park', 0.5, 2],
    ['COL', 'Collegium Maius', 0.5, 2],
    ['CZA', 'Czartoryski Museum and Lady with an Ermine', 0.5, 2],
    ['PIE', 'Pierogi', 0.5, 2],
    ['OBW', 'Obwarzanek pretzel', 0.5, 2, 'am'],
    ['VOD', 'Vodka tasting', 0.5, 2, 'pm'],
    ['JAZ', 'Jazz cellar', 0.5, 2, 'pm'],
    ['CHO', 'Chopin concert', 0.5, 2, 'pm'],
    ['BBC', 'Barbican', 0.5, 2],
    ['DOM', 'Dominican church', 0.5, 2],
    ['FRA', 'Franciscan basilica', 0.5, 2],
    ['KAN', 'Kanonicza Street', 0.5, 2],
    ['MLK', 'Milk bar lunch', 0.5, 2],
    ['KGL', 'Kraków Główny station', 0.5, 2],
    ['MDA', 'Kraków bus station', 0.5, 2],
  ],
  wawel: [
    ['WAW', 'Wawel Castle', 0.5, 2],
    ['WCA', 'Wawel Cathedral', 0.5, 1],
    ['DRG', 'Dragon\'s Den', 0.5, 1],
    ['DRA', 'Fire-breathing dragon statue', 0.5, 1],
    ['VIS', 'Vistula boulevards', 0.5, 2],
  ],
  kazimierz: [
    ['KAZ', 'Kazimierz', 0.5, 2],
    ['SYN', 'Old Synagogue', 0.5, 2],
    ['REM', 'Remuh Synagogue and cemetery', 0.5, 2],
    ['ZAP', 'Zapiekanka at Plac Nowy', 0.5, 1, 'pm'],
    ['BAR', 'Kazimierz bars', 0.5, 1, 'pm'],
    ['KLZ', 'Klezmer concert', 0.5, 1, 'pm'],
    ['GAL', 'Galicia Jewish Museum', 0.5, 2],
    ['CCC', 'Corpus Christi Church', 0.5, 2],
    ['PNM', 'Plac Nowy flea market', 0.5, 2],
    ['TEM', 'Tempel Synagogue', 0.5, 2],
    ['ISA', 'Isaac Synagogue', 0.5, 2],
    ['ETH', 'Ethnographic Museum', 0.5, 2],
  ],
  podgorze: [
    ['SCH', 'Schindler\'s Factory', 0.5, 2],
    ['MOC', 'MOCAK', 0.5, 1],
    ['GHE', 'Ghetto Heroes Square', 0.5, 2],
    ['FBR', 'Father Bernatek Footbridge', 0.5, 2],
    ['KRA', 'Krakus Mound', 0.5, 1, 'pm'],
    ['LIB', 'Liban quarry', 0.5, 1],
    ['PHA', 'Pharmacy Under the Eagle', 0.5, 1],
    ['CRI', 'Cricoteka', 0.5, 1],
  ],
  furtherOut: [
    ['NOW', 'Nowa Huta', 0.5, 2],
    ['KOS', 'Kościuszko Mound', 0.5, 1],
    ['TYN', 'Tyniec Abbey', 0.5, 2],
    ['ZOO', 'Kraków Zoo', 0.5, 1],
    ['BIE', 'Bielany Monastery', 0.5, 1],
    ['BLO', 'Błonia meadow', 0.5, 1],
    ['AVI', 'Polish Aviation Museum', 0.5, 1],
  ],
  dayTrips: [
    ['AUS', 'Auschwitz-Birkenau', 1, 2],
    ['WIE', 'Wieliczka Salt Mine', 1, 2],
    ['ZAK', 'Zakopane', 1, 2],
    ['MOR', 'Morskie Oko', 1, 1],
    ['KAS', 'Kasprowy Wierch', 1, 1],
    ['DUN', 'Dunajec rafting', 1, 1],
    ['OJC', 'Ojców National Park', 1, 2],
    ['WAD', 'Wadowice', 1, 2],
    ['CZE', 'Częstochowa', 1, 1],
    ['ZAL', 'Zalipie painted village', 1, 1],
    ['KRK', 'Kraków Airport', 0.5, 2],
  ],
  tatras: [
    ['KRU', 'Krupówki street', 0.5, 1],
  ],
  oswiecim: [
    ['OSJ', 'Oświęcim Jewish Center', 0.5, 1],
  ],
  wieliczka: [
    ['WRY', 'Wieliczka market square', 0.5, 1],
  ],
  pieniny: [
    ['SZC', 'Szczawnica spa town', 0.5, 1],
  ],
  ojcow: [
    ['PSK', 'Pieskowa Skała castle', 0.5, 1],
  ],
  wadowice: [
    ['KRE', 'Kremówka in Wadowice', 0.5, 1],
    ['KZB', 'Kalwaria Zebrzydowska', 0.5, 1],
  ],
  czestochowa: [
    ['NMP', 'Aleja NMP, Częstochowa', 0.5, 1],
  ],
  tarnow: [
    ['TAR', 'Tarnów old town', 0.5, 1],
  ],
  podhale: [
    ['NTG', 'Nowy Targ market', 0.5, 1],
  ],
  transport: [
    ['$ZTR', 'Train to Zakopane', 0.5, 1],
    ['$ZBS', 'Minibus to Zakopane', 0.5, 1],
    ['$MOB', 'Bus to Morskie Oko', 0.5, 1],
    ['$TRM', 'Tram through Kazimierz', 0.5, 2],
    ['$T4', 'Tram to Nowa Huta', 0.5, 1],
    ['$GOL', 'Golf-cart tour', 0.5, 1],
    ['$BOT', 'Boat to Tyniec', 0.5, 1],
    ['$AUB', 'Bus to Oświęcim', 0.5, 1],
    ['$WDB', 'Bus to Wadowice', 0.5, 1],
    ['$DUB', 'Bus to the Pieniny', 0.5, 1],
    ['$OJB', 'Bus to Ojców', 0.5, 1],
    ['$CZT', 'Train to Częstochowa', 0.5, 1],
    ['$ZLB', 'Bus to Zalipie', 0.5, 1],
    ['$TTR', 'Train to Tarnów', 0.5, 1],
    ['$SKA', 'Train to Wieliczka and the airport', 0.5, 1],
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
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['KRU', 'ZAK'], ['KRU', 'KAS'], ['KRU', 'MOR'], ['$ZTR', 'KGL'],
  ['$ZTR', 'KRU'], ['$ZTR', 'ZAK'], 
  ['$ZBS', 'MDA'], ['$ZBS', 'KRU'], ['$ZBS', 'ZAK'], ['$MOB', 'KRU'],
  ['$MOB', 'MOR'], ['$TRM', 'KGL'], ['$TRM', 'FLO'],
  ['$TRM', 'DOM'], ['$TRM', 'WAW'], ['$TRM', 'KAZ'], ['$TRM', 'GHE'], ['$TRM', 'SCH'], ['$T4', 'KGL'], ['$T4', 'AVI'],
  ['$T4', 'NOW'], ['$GOL', 'RYN'], ['$GOL', 'WAW'], ['$GOL', 'KAZ'], ['$GOL', 'SYN'], ['$GOL', 'GHE'], ['$GOL', 'SCH'],
  ['$BOT', 'VIS'], ['$BOT', 'TYN'],
  // retune: transport lines and new links
  ['OSJ', 'AUS'], ['WRY', 'WIE'], ['SZC', 'DUN'], ['PSK', 'OJC'], ['KRE', 'WAD'], ['NMP', 'CZE'], ['TAR', 'ZAL'],
  ['$AUB', 'MDA'], ['$AUB', 'OSJ'], ['$AUB', 'AUS'], ['$WDB', 'MDA'], ['$WDB', 'KRE'], ['$WDB', 'WAD'], ['$DUB', 'MDA'],
  ['$DUB', 'SZC'], ['$DUB', 'DUN'], ['$OJB', 'MDA'], ['$OJB', 'PSK'], ['$OJB', 'OJC'], ['$CZT', 'KGL'], ['$CZT', 'NMP'],
  ['$CZT', 'CZE'], ['$ZLB', 'TAR'], ['$ZLB', 'ZAL'], ['$TTR', 'KGL'], ['$TTR', 'TAR'], ['$SKA', 'KGL'], ['$SKA', 'WRY'],
  ['$SKA', 'WIE'], ['$SKA', 'KRK'],
  // retune: transport lines and new links
  ['KAN', 'WAW'], ['KAN', 'WCA'], ['PLA', 'WAW'], ['VIS', 'KAZ'], ['VIS', 'CCC'], ['FBR', 'KAZ'], ['FBR', 'CCC'],
  ['BLO', 'KOS'], ['BLO', 'PLA'], ['ZOO', 'KOS'],
  // retune: transport lines and new links
  ['NTG', 'ZAK'], ['NTG', 'DUN'], ['$ZBS', 'NTG'], ['KZB', 'WAD'], ['$WDB', 'KZB'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['ZAK', 'AUS'], ['ZAK', 'WAD'], ['ZAK', 'CZE'], ['ZAK', 'OJC'], ['ZAK', 'ZAL'], ['ZAK', 'WIE'], ['MOR', 'AUS'], ['MOR', 'WAD'],
  ['MOR', 'CZE'], ['MOR', 'OJC'], ['MOR', 'ZAL'], ['MOR', 'WIE'], ['KAS', 'AUS'], ['KAS', 'WAD'], ['KAS', 'CZE'], ['KAS', 'OJC'],
  ['KAS', 'ZAL'], ['KAS', 'WIE'], ['DUN', 'AUS'], ['DUN', 'WAD'], ['DUN', 'CZE'], ['DUN', 'OJC'], ['DUN', 'ZAL'], ['DUN', 'WIE'],
  ['CZE', 'ZAL'], ['CZE', 'WIE'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
