// Austria destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Vienna (VIE), Salzburg (SZG) and Innsbruck (INN) are the airports; the Railjet runs along the Danube and through the Alps.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AustriaDeck',
  title: 'Austria',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.72, 0.2% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  vienna: [
    ['VIE', 'Vienna Airport', 0.5, 3],
    ['STE', 'St Stephen\'s Cathedral', 0.5, 3],
    ['HOF', 'Hofburg', 0.5, 3],
    ['SCH', 'Schönbrunn', 0.5, 3],
    ['BEL', 'Belvedere and The Kiss', 0.5, 3],
    ['OPE', 'Vienna State Opera', 0.5, 3, 'pm'],
    ['SRS', 'Spanish Riding School', 0.5, 3, 'am'],
    ['KHM', 'Kunsthistorisches Museum', 0.5, 3],
    ['NAS', 'Naschmarkt', 0.5, 3, 'am'],
    ['PRA', 'Prater and the Riesenrad', 0.5, 3],
    ['SAC', 'Sachertorte', 0.5, 3],
    ['HEU', 'Heuriger', 0.5, 3, 'pm'],
  ],
  lowerAustria: [
    ['WAC', 'Wachau Valley', 1, 3],
    ['MEL', 'Melk Abbey', 1, 3],
    ['DUR', 'Dürnstein', 1, 3],
    ['KRE', 'Krems', 1, 3],
    ['SEM', 'Semmering Railway', 1, 3],
    ['BAD', 'Baden', 1, 3],
    ['SCB', 'Schneeberg', 1, 3],
  ],
  burgenlandAndStyria: [
    ['NEU', 'Lake Neusiedl', 1, 3],
    ['RUS', 'Rust storks', 1, 3],
    ['GRZ', 'Graz', 1, 3],
    ['SCL', 'Schlossberg, Graz', 0.5, 3],
    ['EGG', 'Eggenberg Palace', 0.5, 3],
    ['RIE', 'Riegersburg Castle', 1, 3],
    ['ERZ', 'Erzberg', 1, 3],
    ['SWR', 'Styrian wine road', 1, 3],
  ],
  upperAustria: [
    ['LNZ', 'Linz\'s Ars Electronica', 1, 3],
    ['HAL', 'Hallstatt', 1, 3],
    ['DAC', 'Dachstein ice caves', 1, 3],
    ['FIV', 'Five Fingers viewpoint', 1, 3],
    ['GMU', 'Gmunden ceramics', 1, 3],
    ['STW', 'St Wolfgang', 1, 3],
    ['MAU', 'Mauthausen Memorial', 1, 3],
  ],
  salzburg: [
    ['SZG', 'Salzburg Airport', 0.5, 4],
    ['SAL', 'Salzburg\'s old town', 0.5, 3],
    ['MOZ', 'Mozart\'s birthplace', 0.5, 4],
    ['HSF', 'Hohensalzburg Fortress', 0.5, 4],
    ['MIR', 'Mirabell Gardens', 0.5, 4],
    ['SOM', 'Sound of Music tour', 1, 3],
    ['HEL', 'Hellbrunn trick fountains', 0.5, 4],
    ['UNT', 'Untersberg', 1, 4],
    ['HSM', 'Hallein salt mine', 1, 4],
    ['WER', 'Werfen ice cave', 1, 3],
    ['KRI', 'Krimml Waterfalls', 1, 4],
    ['GRO', 'Grossglockner High Alpine Road', 1, 4],
    ['ZEL', 'Zell am See', 1, 4],
    ['KAP', 'Kaprun glacier', 1, 4],
    ['GAS', 'Bad Gastein', 1, 4],
  ],
  tyrolAndVorarlberg: [
    ['INN', 'Innsbruck Airport', 0.5, 3],
    ['GOL', 'Golden Roof', 0.5, 3],
    ['NOR', 'Nordkette', 1, 3],
    ['SWA', 'Swarovski Crystal Worlds', 1, 3],
    ['AMB', 'Ambras Castle', 0.5, 3],
    ['KIT', 'Kitzbühel', 1, 3],
    ['STA', 'St Anton', 1, 3],
    ['ISC', 'Ischgl', 1, 3],
    ['ZIL', 'Zillertal', 1, 3],
    ['ACH', 'Achensee', 1, 3],
    ['STU', 'Stubai Glacier', 1, 3],
    ['BRE', 'Bregenz lake stage', 1, 3],
  ],
  carinthia: [
    ['WOR', 'Wörthersee', 1, 2],
    ['PYR', 'Pyramidenkogel tower', 0.5, 1],
    ['HOH', 'Hochosterwitz Castle', 1, 2],
  ],
  transport: [
    ['$RJX', 'Railjet', 0.5, 3],
    ['$PSB', 'Postbus', 0.5, 3],
    ['$CAB', 'Cable car', 0.5, 3],
    ['$DBO', 'Danube boat', 0.5, 3],
    ['$CAR', 'Rental car', 0.5, 3],
  ],
};

export const links = [
  // Vienna
  ['VIE', 'STE'], ['STE', 'HOF'], ['STE', 'OPE'], ['HOF', 'SRS'], ['HOF', 'KHM'], ['OPE', 'SAC'], ['KHM', 'NAS'],
  ['SCH', 'NAS'], ['BEL', 'PRA'], ['PRA', 'STE'], ['HEU', 'SCH'],
  // Lower Austria, Burgenland and Styria
  ['WAC', 'KRE'], ['KRE', 'DUR'], ['DUR', 'MEL'], ['MEL', 'VIE'], ['BAD', 'VIE'], ['SEM', 'BAD'], ['SCB', 'SEM'],
  ['NEU', 'RUS'], ['NEU', 'VIE'], ['GRZ', 'SCL'], ['GRZ', 'EGG'], ['GRZ', 'SEM'], ['RIE', 'GRZ'], ['ERZ', 'GRZ'],
  ['SWR', 'GRZ'],
  // Upper Austria and Salzburg
  ['LNZ', 'MEL'], ['LNZ', 'MAU'], ['LNZ', 'GMU'], ['HAL', 'DAC'], ['DAC', 'FIV'], ['HAL', 'GMU'], ['STW', 'SZG'],
  ['STW', 'HAL'], ['SZG', 'SAL'], ['SAL', 'MOZ'], ['SAL', 'HSF'], ['SAL', 'MIR'], ['SOM', 'MIR'], ['HEL', 'SAL'],
  ['UNT', 'HEL'], ['HSM', 'SAL'], ['WER', 'HSM'], ['ZEL', 'KAP'], ['ZEL', 'GRO'], ['GRO', 'KRI'], ['GAS', 'ZEL'],
  ['WER', 'GAS'],
  // Tyrol, Vorarlberg and Carinthia
  ['INN', 'GOL'], ['GOL', 'NOR'], ['GOL', 'AMB'], ['SWA', 'INN'], ['KIT', 'ZEL'], ['KIT', 'ZIL'], ['ZIL', 'ACH'],
  ['ACH', 'INN'], ['STU', 'INN'], ['STA', 'INN'], ['ISC', 'STA'], ['BRE', 'STA'], ['KRI', 'ZIL'], ['WOR', 'PYR'],
  ['HOH', 'WOR'], ['WOR', 'GRZ'], ['GRO', 'HOH'], ['GAS', 'WOR'],
  // transport
  ['$RJX', 'VIE'], ['$RJX', 'LNZ'], ['$RJX', 'SZG'], ['$RJX', 'INN'], ['$RJX', 'GRZ'], ['$RJX', 'STA'],
  ['$RJX', 'BRE'], ['$PSB', 'HAL'], ['$PSB', 'STW'], ['$PSB', 'GRO'], ['$PSB', 'KRI'], ['$PSB', 'WOR'],
  ['$PSB', 'GMU'], ['$CAB', 'NOR'], ['$CAB', 'KAP'], ['$CAB', 'DAC'], ['$CAB', 'STU'], ['$CAB', 'UNT'],
  ['$CAB', 'SCB'], ['$DBO', 'VIE'], ['$DBO', 'WAC'], ['$DBO', 'DUR'], ['$DBO', 'MEL'], ['$DBO', 'KRE'],
  ['$DBO', 'LNZ'], ['$CAR', 'GRO'], ['$CAR', 'HAL'], ['$CAR', 'WAC'], ['$CAR', 'SWR'], ['$CAR', 'ZEL'],
  ['$CAR', 'KRI'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
