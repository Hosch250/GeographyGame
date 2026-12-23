// Vienna destination deck (Grand Tour plan). City deck under Austria. Not balanced yet.
// Day trips leave from Wien Hauptbahnhof for the Railjet, Schwedenplatz for the Twin City Liner to Bratislava, Franz-Josefs-Bahnhof for the Wachau, or Vienna Airport (VIE).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ViennaDeck',
  title: 'Vienna',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.61, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  innereStadt: [
    ['STE', 'St Stephen\'s Cathedral', 0.5, 4],
    ['NTW', 'North Tower and the Pummerin bell', 0.5, 3],
    ['GRA', 'Graben and Kohlmarkt', 0.5, 3],
    ['PES', 'Plague Column', 0.5, 3],
    ['PET', 'Peterskirche organ recital', 0.5, 3, 'pm'],
    ['MOZ', 'Mozarthaus', 0.5, 3],
    ['JUD', 'Judenplatz', 0.5, 3],
    ['ANK', 'Anker Clock at noon', 0.5, 3, 'am'],
  ],
  hofburg: [
    ['HOF', 'Hofburg imperial apartments', 0.5, 4],
    ['SIS', 'Sisi Museum', 0.5, 3],
    ['TRE', 'Imperial Treasury', 0.5, 3],
    ['SRS', 'Spanish Riding School', 0.5, 3, 'am'],
    ['NLB', 'State Hall of the National Library', 0.5, 3],
    ['ALB', 'Albertina', 0.5, 3],
    ['AUG', 'Augustinian Church', 0.5, 3],
    ['BUT', 'Butterfly House', 0.5, 3],
  ],
  ringstrasse: [
    ['OPE', 'Vienna State Opera', 0.5, 3, 'pm'],
    ['KHM', 'Kunsthistorisches Museum', 0.5, 3],
    ['NHM', 'Natural History Museum', 0.5, 3],
    ['MQU', 'MuseumsQuartier', 0.5, 4],
    ['LEO', 'Leopold Museum', 0.5, 3],
    ['PAR', 'Parliament', 0.5, 3],
    ['RAT', 'Rathaus and the Christmas market', 0.5, 3, 'pm'],
    ['BUR', 'Burgtheater', 0.5, 3, 'pm'],
    ['VOT', 'Votivkirche', 0.5, 3],
    ['STP', 'Stadtpark and the Strauss statue', 0.5, 2],
  ],
  coffeeAndCake: [
    ['SAC', 'Sachertorte at Hotel Sacher', 0.5, 3],
    ['CAF', 'Café Central', 0.5, 3],
    ['DEM', 'Demel', 0.5, 3],
    ['HEU', 'Heuriger wine tavern', 0.5, 4, 'pm'],
  ],
  wiedenAndTheSouth: [
    ['NAS', 'Naschmarkt', 0.5, 4, 'am'],
    ['SEC', 'Secession', 0.5, 3],
    ['KAR', 'Karlskirche', 0.5, 3],
    ['BEL', 'Belvedere and The Kiss', 0.5, 3],
    ['MUS', 'Musikverein concert', 0.5, 4, 'pm'],
    ['HDW', 'Haus der Musik', 0.5, 3],
  ],
  leopoldstadt: [
    ['PRA', 'Prater', 0.5, 4],
    ['RIE', 'Riesenrad Ferris wheel', 0.5, 3],
    ['AGT', 'Augarten porcelain', 0.5, 3],
    ['DAN', 'Danube Island', 0.5, 3],
    ['ALT', 'Alte Donau swim', 0.5, 3],
  ],
  schonbrunnAndTheWest: [
    ['SCH', 'Schönbrunn Palace', 0.5, 4],
    ['GLO', 'Gloriette', 0.5, 3],
    ['ZOO', 'Tiergarten Schönbrunn', 0.5, 3],
    ['HUN', 'Hundertwasserhaus', 0.5, 3],
    ['KUN', 'KunstHausWien', 0.5, 3],
    ['STW', 'Steinhof church', 0.5, 3],
    ['KAH', 'Kahlenberg view', 0.5, 4],
    ['GRZ', 'Grinzing', 0.5, 3, 'pm'],
    ['CNT', 'Central Cemetery', 0.5, 1],
  ],
  dayTrips: [
    ['WAC', 'Wachau Valley', 1, 3],
    ['MEL', 'Melk Abbey', 1, 3],
    ['DUR', 'Dürnstein', 1, 3],
    ['BRA', 'Bratislava', 1, 3],
    ['MAY', 'Mayerling and the Vienna Woods', 1, 3],
    ['BAD', 'Baden spa', 1, 3],
    ['VIE', 'Vienna Airport', 0.5, 3],
  ],
  transport: [
    ['$UBN', 'U-Bahn', 0.5, 3],
    ['$TRM', 'Ring tram', 0.5, 3],
    ['$FIA', 'Fiaker carriage', 0.5, 4],
    ['$TWC', 'Twin City Liner to Bratislava', 0.5, 4],
    ['$RJX', 'Railjet', 0.5, 3],
  ],
};

export const links = [
  // the Innere Stadt
  ['STE', 'NTW'], ['STE', 'GRA'], ['GRA', 'PES'], ['PES', 'PET'], ['STE', 'MOZ'], ['GRA', 'JUD'], ['JUD', 'ANK'],
  // the Hofburg
  ['GRA', 'HOF'], ['HOF', 'SIS'], ['HOF', 'TRE'], ['HOF', 'SRS'], ['SRS', 'NLB'], ['NLB', 'AUG'], ['AUG', 'ALB'],
  ['ALB', 'BUT'], ['BUT', 'HOF'],
  // the Ringstrasse
  ['ALB', 'OPE'], ['OPE', 'KHM'], ['KHM', 'NHM'], ['NHM', 'MQU'], ['MQU', 'LEO'], ['NHM', 'PAR'], ['PAR', 'RAT'],
  ['RAT', 'BUR'], ['BUR', 'HOF'], ['RAT', 'VOT'], ['STP', 'STE'],
  // coffee and cake
  ['SAC', 'OPE'], ['CAF', 'HOF'], ['DEM', 'GRA'], ['HEU', 'GRZ'],
  // Wieden and the south
  ['OPE', 'NAS'], ['NAS', 'SEC'], ['SEC', 'KAR'], ['KAR', 'MUS'], ['MUS', 'OPE'], ['KAR', 'BEL'], ['HDW', 'STE'],
  // Leopoldstadt
  ['STE', 'PRA'], ['PRA', 'RIE'], ['PRA', 'AGT'], ['PRA', 'DAN'], ['DAN', 'ALT'],
  // Schönbrunn and the west
  ['SCH', 'GLO'], ['GLO', 'ZOO'], ['HUN', 'KUN'], ['KUN', 'STP'], ['STW', 'SCH'], ['KAH', 'GRZ'], ['BEL', 'CNT'],
  // day trips
  ['VIE', 'BRA'], ['SCH', 'MAY'], ['MAY', 'BAD'], ['KAH', 'DUR'], ['DUR', 'WAC'], ['WAC', 'MEL'],
  // transport
  ['$UBN', 'STE'], ['$UBN', 'KAR'], ['$UBN', 'SCH'], ['$UBN', 'PRA'], ['$UBN', 'RAT'], ['$UBN', 'MQU'],
  ['$UBN', 'VIE'], ['$TRM', 'OPE'], ['$TRM', 'PAR'], ['$TRM', 'RAT'], ['$TRM', 'STP'], ['$TRM', 'BUR'],
  ['$FIA', 'STE'], ['$FIA', 'HOF'], ['$FIA', 'OPE'], ['$TWC', 'PRA'], ['$TWC', 'BRA'], ['$RJX', 'BEL'],
  ['$RJX', 'MEL'], ['$RJX', 'BRA'], ['$RJX', 'VIE'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
