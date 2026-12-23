// Vienna (1900) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Fin-de-siècle Vienna: the new Ringstrasse, Klimt and the Secession, Freud on the Berggasse, Mahler at the Court
// Opera, the coffeehouses, and the old emperor Franz Joseph in the Hofburg.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Vienna1900Deck',
  title: 'Vienna',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 4.7 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1900,
};

export const areas = {
  ring: [
    ['OPR', 'Mahler at the Court Opera', 0.5, 3, 'pm'], ['BRG', 'The Burgtheater', 0.5, 3, 'pm'], ['PRL', 'The Parliament', 0.5, 4],
    ['RTH', 'The Rathaus', 0.5, 4], ['UNI', 'The University', 0.5, 4], ['MUS', 'The Kunsthistorisches Museum', 0.5, 4],
  ],
  hofburg: [
    ['HOF', 'The Hofburg', 0.5, 3], ['FJS', 'Franz Joseph\'s audience', 0.5, 3, 'am'], ['SRS', 'The Spanish Riding School', 0.5, 3],
    ['TRS', 'The treasury', 0.5, 3], ['KAP', 'The Capuchin crypt', 0.5, 3], ['VLK', 'The Volksgarten', 0.5, 3],
  ],
  innere: [
    ['STE', 'St Stephen\'s', 0.5, 4], ['GRA', 'The Graben', 0.5, 4], ['DEM', 'Demel\'s pastries', 0.5, 4],
    ['SAC', 'The Hotel Sacher', 0.5, 4], ['LOO', 'Loos\'s American Bar', 0.5, 3, 'pm'], ['CNT', 'Café Central', 0.5, 4],
  ],
  secession: [
    ['SEC', 'The Secession building', 0.5, 3], ['BTH', 'The Beethoven Frieze', 0.5, 4], ['NAS', 'The Naschmarkt', 0.5, 3, 'am'],
    ['WAG', 'Otto Wagner\'s Majolica House', 0.5, 3], ['KPL', 'The Karlsplatz station', 0.5, 3], ['KLM', 'Klimt\'s studio', 0.5, 3],
  ],
  alsergrund: [
    ['FRE', 'Freud\'s rooms at Berggasse 19', 0.5, 3], ['AKH', 'The General Hospital', 0.5, 3], ['LTN', 'The Liechtenstein palace', 0.5, 3],
    ['VOT', 'The Votivkirche', 0.5, 3], ['HDK', 'A Heuriger in Grinzing', 0.5, 3, 'pm'],
  ],
  prater: [
    ['RIE', 'The Riesenrad', 0.5, 3], ['WRS', 'The Wurstelprater', 0.5, 3, 'pm'], ['HPT', 'The Hauptallee', 0.5, 3],
    ['DNB', 'The Danube canal', 0.5, 3], ['BAL', 'A ball', 0.5, 3, 'pm'], ['WLZ', 'A Strauss waltz', 0.5, 3, 'pm'],
  ],
  dayTrips: [
    ['SCH', 'Schönbrunn', 1, 3], ['BLV', 'The Belvedere', 1, 2], ['WWD', 'The Vienna Woods', 1, 3], ['MYR', 'Mayerling', 1, 3],
    ['BAD', 'Baden\'s spa', 1, 3], ['KLB', 'Kahlenberg', 1, 3], ['STN', 'Steinhof sanatorium site', 1, 3],
    ['WCH', 'The Wachau by steamer', 1, 3],
  ],
  transport: [
    ['$TRM', 'The electric tram', 0.5, 4], ['$FIA', 'A fiaker', 0.5, 4], ['$STB', 'The Stadtbahn', 0.5, 3],
  ],
};

export const links = [
  ['ring', 'hofburg'], ['ring', 'innere'], ['ring', 'secession'], ['ring', 'alsergrund'], ['hofburg', 'innere'],
  ['innere', 'prater'], ['secession', 'innere'],
  ['$TRM', 'ring'], ['$TRM', 'prater'], ['$TRM', 'alsergrund'], ['$TRM', 'SCH'], ['$TRM', 'BLV'], ['$FIA', 'innere'],
  ['$FIA', 'hofburg'], ['$FIA', 'prater'], ['$FIA', 'BLV'], ['$FIA', 'KLB'], ['$STB', 'secession'], ['$STB', 'SCH'],
  ['$STB', 'WWD'], ['$STB', 'STN'], ['$STB', 'BAD'], ['$STB', 'MYR'], ['$STB', 'WCH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
