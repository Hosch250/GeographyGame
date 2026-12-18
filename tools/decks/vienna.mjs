// Vienna destination deck (Grand Tour plan). City deck under Austria. Not balanced yet.
// Day trips leave from Wien Hauptbahnhof for the Railjet, Schwedenplatz for the Twin City Liner to Bratislava, Franz-Josefs-Bahnhof for the Wachau, or Vienna Airport (VIE).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ViennaDeck',
  title: 'Vienna',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  innereStadt: [
    ['STE', 'St Stephen\'s Cathedral', 0.5, 2],
    ['NTW', 'North Tower and the Pummerin bell', 0.5, 2],
    ['GRA', 'Graben and Kohlmarkt', 0.5, 2],
    ['PES', 'Plague Column', 0.5, 2],
    ['PET', 'Peterskirche organ recital', 0.5, 2, 'pm'],
    ['MOZ', 'Mozarthaus', 0.5, 2],
    ['JUD', 'Judenplatz', 0.5, 2],
    ['ANK', 'Anker Clock at noon', 0.5, 2, 'am'],
  ],
  hofburg: [
    ['HOF', 'Hofburg imperial apartments', 0.5, 2],
    ['SIS', 'Sisi Museum', 0.5, 2],
    ['TRE', 'Imperial Treasury', 0.5, 2],
    ['SRS', 'Spanish Riding School', 0.5, 2, 'am'],
    ['NLB', 'State Hall of the National Library', 0.5, 2],
    ['ALB', 'Albertina', 0.5, 2],
    ['AUG', 'Augustinian Church', 0.5, 2],
    ['BUT', 'Butterfly House', 0.5, 2],
  ],
  ringstrasse: [
    ['OPE', 'Vienna State Opera', 0.5, 2, 'pm'],
    ['KHM', 'Kunsthistorisches Museum', 0.5, 2],
    ['NHM', 'Natural History Museum', 0.5, 2],
    ['MQU', 'MuseumsQuartier', 0.5, 2],
    ['LEO', 'Leopold Museum', 0.5, 2],
    ['PAR', 'Parliament', 0.5, 2],
    ['RAT', 'Rathaus and the Christmas market', 0.5, 2, 'pm'],
    ['BUR', 'Burgtheater', 0.5, 2, 'pm'],
    ['VOT', 'Votivkirche', 0.5, 2],
    ['STP', 'Stadtpark and the Strauss statue', 0.5, 2],
  ],
  coffeeAndCake: [
    ['SAC', 'Sachertorte at Hotel Sacher', 0.5, 2],
    ['CAF', 'Café Central', 0.5, 2],
    ['DEM', 'Demel', 0.5, 2],
    ['HEU', 'Heuriger wine tavern', 0.5, 2, 'pm'],
  ],
  wiedenAndTheSouth: [
    ['NAS', 'Naschmarkt', 0.5, 2, 'am'],
    ['SEC', 'Secession', 0.5, 2],
    ['KAR', 'Karlskirche', 0.5, 2],
    ['BEL', 'Belvedere and The Kiss', 0.5, 2],
    ['MUS', 'Musikverein concert', 0.5, 2, 'pm'],
    ['HDW', 'Haus der Musik', 0.5, 2],
  ],
  leopoldstadt: [
    ['PRA', 'Prater', 0.5, 2],
    ['RIE', 'Riesenrad Ferris wheel', 0.5, 2],
    ['AGT', 'Augarten porcelain', 0.5, 2],
    ['DAN', 'Danube Island', 0.5, 2],
    ['ALT', 'Alte Donau swim', 0.5, 2],
  ],
  schonbrunnAndTheWest: [
    ['SCH', 'Schönbrunn Palace', 0.5, 2],
    ['GLO', 'Gloriette', 0.5, 2],
    ['ZOO', 'Tiergarten Schönbrunn', 0.5, 2],
    ['HUN', 'Hundertwasserhaus', 0.5, 2],
    ['KUN', 'KunstHausWien', 0.5, 2],
    ['STW', 'Steinhof church', 0.5, 2],
    ['KAH', 'Kahlenberg view', 0.5, 2],
    ['GRZ', 'Grinzing', 0.5, 2, 'pm'],
    ['CNT', 'Central Cemetery', 0.5, 2],
  ],
  dayTrips: [
    ['WAC', 'Wachau Valley', 1, 2],
    ['MEL', 'Melk Abbey', 1, 2],
    ['DUR', 'Dürnstein', 1, 2],
    ['BRA', 'Bratislava', 1, 2],
    ['MAY', 'Mayerling and the Vienna Woods', 1, 2],
    ['BAD', 'Baden spa', 1, 2],
    ['VIE', 'Vienna Airport', 0.5, 2],
  ],
  transport: [
    ['$UBN', 'U-Bahn', 0.5, 2],
    ['$TRM', 'Ring tram', 0.5, 2],
    ['$FIA', 'Fiaker carriage', 0.5, 2],
    ['$TWC', 'Twin City Liner to Bratislava', 0.5, 2],
    ['$RJX', 'Railjet', 0.5, 2],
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
