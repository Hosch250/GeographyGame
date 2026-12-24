// Vienna (1900) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Fin-de-siècle Vienna: the new Ringstrasse, Klimt and the Secession, Freud on the Berggasse, Mahler at the Court
// Opera, the coffeehouses, and the old emperor Franz Joseph in the Hofburg.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Vienna1900Deck',
  title: 'Vienna',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 1.09, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1900,
};

export const areas = {
  ring: [
    ['OPR', 'Mahler at the Court Opera', 0.5, 2, 'pm'], ['BRG', 'The Burgtheater', 0.5, 1, 'pm'], ['PRL', 'The Parliament', 0.5, 2],
    ['RTH', 'The Rathaus', 0.5, 2], ['UNI', 'The University', 0.5, 2], ['MUS', 'The Kunsthistorisches Museum', 0.5, 2],
    ['LDT', 'Café Landtmann', 0.5, 2],
    ['NHM', 'The Natural History Museum', 0.5, 2],
    ['STP', 'The Stadtpark and the Kursalon', 0.5, 2],
    ['MAK', 'The Museum of Applied Arts', 0.5, 2],
  ],
  hofburg: [
    ['HOF', 'The Hofburg', 0.5, 1], ['FJS', 'Franz Joseph\'s audience', 0.5, 1, 'am'], ['SRS', 'The Spanish Riding School', 0.5, 2],
    ['TRS', 'The treasury', 0.5, 2], ['KAP', 'The Capuchin crypt', 0.5, 2], ['VLK', 'The Volksgarten', 0.5, 2],
  ],
  innere: [
    ['STE', 'St Stephen\'s', 0.5, 2], ['GRA', 'The Graben', 0.5, 2], ['DEM', 'Demel\'s pastries', 0.5, 2],
    ['SAC', 'The Hotel Sacher', 0.5, 2], ['LOO', 'Loos\'s American Bar', 0.5, 1, 'pm'], ['CNT', 'Café Central', 0.5, 2],
    ['ALB', 'The Albertina', 0.5, 2],
    ['STT', 'The Stadttempel', 0.5, 2],
    ['PET', 'The Peterskirche', 0.5, 2],
  ],
  secession: [
    ['SEC', 'The Secession building', 0.5, 2], ['BTH', 'The Beethoven Frieze', 0.5, 2], ['NAS', 'The Naschmarkt', 0.5, 1, 'am'],
    ['WAG', 'Otto Wagner\'s Majolica House', 0.5, 2], ['KPL', 'The Karlsplatz station', 0.5, 2], ['KLM', 'Klimt\'s studio', 0.5, 2],
  ],
  alsergrund: [
    ['FRE', 'Freud\'s rooms at Berggasse 19', 0.5, 2], ['AKH', 'The General Hospital', 0.5, 1], ['LTN', 'The Liechtenstein palace', 0.5, 1],
    ['VOT', 'The Votivkirche', 0.5, 1], ['HDK', 'A Heuriger in Grinzing', 0.5, 1, 'pm'],
  ],
  prater: [
    ['RIE', 'The Riesenrad', 0.5, 2], ['WRS', 'The Wurstelprater', 0.5, 2, 'pm'], ['HPT', 'The Hauptallee', 0.5, 1],
    ['DNB', 'The Danube canal', 0.5, 2], ['BAL', 'A ball', 0.5, 1, 'pm'], ['WLZ', 'A Strauss waltz', 0.5, 1, 'pm'],
  ],
  dayTrips: [
    ['SCH', 'Schönbrunn', 1, 2], ['BLV', 'The Belvedere', 1, 2], ['WWD', 'The Vienna Woods', 1, 2], ['MYR', 'Mayerling', 1, 2],
    ['BAD', 'Baden\'s spa', 1, 2], ['KLB', 'Kahlenberg', 1, 2], ['STN', 'Steinhof sanatorium site', 1, 2],
    ['WCH', 'The Wachau by steamer', 1, 2],
    ['LAX', 'Laxenburg', 1, 2],
    ['KLO', 'Klosterneuburg abbey', 1, 2],
    ['SEM', 'The Semmering railway', 1, 2],
    ['PRS', 'Pressburg by steamer', 1, 2],
    ['CRN', 'Roman Carnuntum', 1, 2],
  ],
  wieden: [
    ['KRK', 'The Karlskirche', 0.5, 1],
    ['TAW', 'The Theater an der Wien', 0.5, 1],
    ['MVR', 'The Musikverein', 0.5, 1],
  ],
  leopoldstadt: [
    ['NBH', 'The Nordbahnhof', 0.5, 1],
    ['AUG', 'The Augarten', 0.5, 1],
  ],
  west: [
    ['WBH', 'The Westbahnhof', 0.5, 1],
    ['MHS', 'The Mariahilfer Strasse', 0.5, 1],
    ['HIE', 'Wagner\'s court pavilion at Hietzing', 0.5, 1],
  ],
  south: [
    ['ZFH', 'The Central Cemetery', 0.5, 1],
    ['SBH', 'The Südbahnhof', 0.5, 1],
  ],
  nussdorf: [
    ['NUS', 'Nussdorf', 0.5, 1],
  ],
  transport: [
    ['$TRM', 'The electric tram', 0.5, 2], ['$FIA', 'A fiaker', 0.5, 2], ['$STB', 'The Stadtbahn', 0.5, 2],
    ['$SDB', 'The Southern Railway', 0.5, 1],
    ['$DSG', 'A Danube steamer', 0.5, 1],
  ],
};

export const links = [
  ['BRG', 'VLK'], ['OPR', 'KAP'], ['OPR', 'SAC'], ['BRG', 'CNT'], ['OPR', 'KPL'], ['MUS', 'SEC'], ['UNI', 'VOT'],
  ['LDT', 'FRE'], ['SRS', 'DEM'], ['KAP', 'LOO'], ['ALB', 'BAL'], ['STT', 'DNB'], ['KPL', 'SAC'], ['BTH', 'ALB'],
  ['$TRM', 'STP'], ['$TRM', 'RIE'], ['$TRM', 'FRE'], ['$TRM', 'SCH'], ['$TRM', 'BLV'], ['$FIA', 'SAC'], ['$FIA', 'KAP'],
  ['$FIA', 'WLZ'], ['$FIA', 'BLV'], ['$FIA', 'KLB'], ['$STB', 'WAG'], ['$STB', 'SCH'], ['$STB', 'WWD'], ['$STB', 'STN'],
  ['$STB', 'BAD'], ['$STB', 'MYR'], ['$STB', 'WCH'], ['TAW', 'NAS'], ['MVR', 'KPL'], ['MVR', 'OPR'], ['TAW', 'MUS'],
  ['NBH', 'RIE'], ['AUG', 'DNB'], ['MHS', 'WAG'], ['WBH', 'KLM'], ['HIE', 'SCH'], ['HIE', '$STB'], ['ZFH', '$TRM'],
  ['LAX', 'ZFH'], ['LAX', '$FIA'], ['KLO', 'KLB'], ['KLO', '$STB'], ['SEM', 'WBH'], ['SEM', 'BAD'], ['PRS', '$STB'],
  ['PRS', 'CRN'], ['CRN', 'ZFH'], ['CRN', '$FIA'], ['WBH', '$STB'], ['NBH', '$TRM'],
  // retune: transport lines and new links
  ['STP', 'WLZ'], ['HOF', 'BAL'], ['TRS', 'BAL'], ['SEC', 'TAW'], ['BTH', 'TAW'], ['KAP', 'ALB'], ['FJS', 'DEM'],
  ['FJS', 'BAL'], ['SRS', 'BAL'], ['TRS', 'DEM'], ['PRL', 'VLK'], ['SRS', 'GRA'],
  // retune: transport lines and new links
  ['SBH', 'BLV'], ['SBH', 'ZFH'], ['NUS', 'KLB'], ['NUS', 'HDK'], ['MYR', 'BAD'], ['WWD', 'NUS'], ['$SDB', 'SBH'],
  ['$SDB', 'BAD'], ['$SDB', 'SEM'], ['$SDB', 'LAX'], ['$DSG', 'DNB'], ['$DSG', 'NUS'], ['$DSG', 'KLO'], ['$DSG', 'WCH'],
  ['$DSG', 'PRS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
