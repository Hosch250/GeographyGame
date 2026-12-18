// Austria destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Vienna (VIE), Salzburg (SZG) and Innsbruck (INN) are the airports; the Railjet runs along the Danube and through the Alps.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AustriaDeck',
  title: 'Austria',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 4.7 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  vienna: [
    ['VIE', 'Vienna Airport', 0.5, 2],
    ['STE', 'St Stephen\'s Cathedral', 0.5, 2],
    ['HOF', 'Hofburg', 0.5, 2],
    ['SCH', 'Schönbrunn', 0.5, 2],
    ['BEL', 'Belvedere and The Kiss', 0.5, 2],
    ['OPE', 'Vienna State Opera', 0.5, 2, 'pm'],
    ['SRS', 'Spanish Riding School', 0.5, 2, 'am'],
    ['KHM', 'Kunsthistorisches Museum', 0.5, 2],
    ['NAS', 'Naschmarkt', 0.5, 2, 'am'],
    ['PRA', 'Prater and the Riesenrad', 0.5, 2],
    ['SAC', 'Sachertorte', 0.5, 2],
    ['HEU', 'Heuriger', 0.5, 2, 'pm'],
  ],
  lowerAustria: [
    ['WAC', 'Wachau Valley', 1, 2],
    ['MEL', 'Melk Abbey', 1, 2],
    ['DUR', 'Dürnstein', 1, 2],
    ['KRE', 'Krems', 1, 2],
    ['SEM', 'Semmering Railway', 1, 2],
    ['BAD', 'Baden', 1, 2],
    ['SCB', 'Schneeberg', 1, 2],
  ],
  burgenlandAndStyria: [
    ['NEU', 'Lake Neusiedl', 1, 2],
    ['RUS', 'Rust storks', 1, 2],
    ['GRZ', 'Graz', 1, 2],
    ['SCL', 'Schlossberg, Graz', 0.5, 2],
    ['EGG', 'Eggenberg Palace', 0.5, 2],
    ['RIE', 'Riegersburg Castle', 1, 2],
    ['ERZ', 'Erzberg', 1, 2],
    ['SWR', 'Styrian wine road', 1, 2],
  ],
  upperAustria: [
    ['LNZ', 'Linz\'s Ars Electronica', 1, 2],
    ['HAL', 'Hallstatt', 1, 2],
    ['DAC', 'Dachstein ice caves', 1, 2],
    ['FIV', 'Five Fingers viewpoint', 1, 2],
    ['GMU', 'Gmunden ceramics', 1, 2],
    ['STW', 'St Wolfgang', 1, 2],
    ['MAU', 'Mauthausen Memorial', 1, 2],
  ],
  salzburg: [
    ['SZG', 'Salzburg Airport', 0.5, 3],
    ['SAL', 'Salzburg\'s old town', 0.5, 2],
    ['MOZ', 'Mozart\'s birthplace', 0.5, 2],
    ['HSF', 'Hohensalzburg Fortress', 0.5, 3],
    ['MIR', 'Mirabell Gardens', 0.5, 2],
    ['SOM', 'Sound of Music tour', 1, 2],
    ['HEL', 'Hellbrunn trick fountains', 0.5, 3],
    ['UNT', 'Untersberg', 1, 3],
    ['HSM', 'Hallein salt mine', 1, 3],
    ['WER', 'Werfen ice cave', 1, 2],
    ['KRI', 'Krimml Waterfalls', 1, 3],
    ['GRO', 'Grossglockner High Alpine Road', 1, 3],
    ['ZEL', 'Zell am See', 1, 3],
    ['KAP', 'Kaprun glacier', 1, 3],
    ['GAS', 'Bad Gastein', 1, 3],
  ],
  tyrolAndVorarlberg: [
    ['INN', 'Innsbruck Airport', 0.5, 2],
    ['GOL', 'Golden Roof', 0.5, 2],
    ['NOR', 'Nordkette', 1, 2],
    ['SWA', 'Swarovski Crystal Worlds', 1, 2],
    ['AMB', 'Ambras Castle', 0.5, 2],
    ['KIT', 'Kitzbühel', 1, 2],
    ['STA', 'St Anton', 1, 2],
    ['ISC', 'Ischgl', 1, 2],
    ['ZIL', 'Zillertal', 1, 2],
    ['ACH', 'Achensee', 1, 2],
    ['STU', 'Stubai Glacier', 1, 2],
    ['BRE', 'Bregenz lake stage', 1, 2],
  ],
  carinthia: [
    ['WOR', 'Wörthersee', 1, 2],
    ['PYR', 'Pyramidenkogel tower', 0.5, 2],
    ['HOH', 'Hochosterwitz Castle', 1, 2],
  ],
  transport: [
    ['$RJX', 'Railjet', 0.5, 2],
    ['$PSB', 'Postbus', 0.5, 2],
    ['$CAB', 'Cable car', 0.5, 2],
    ['$DBO', 'Danube boat', 0.5, 2],
    ['$CAR', 'Rental car', 0.5, 2],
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
