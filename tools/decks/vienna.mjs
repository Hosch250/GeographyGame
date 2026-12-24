// Vienna destination deck (Grand Tour plan). City deck under Austria. Not balanced yet.
// Day trips leave from Wien Hauptbahnhof for the Railjet, Schwedenplatz for the Twin City Liner to Bratislava, Franz-Josefs-Bahnhof for the Wachau, or Vienna Airport (VIE).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ViennaDeck',
  title: 'Vienna',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.90, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  innereStadt: [
    ['STE', 'St Stephen\'s Cathedral', 0.5, 2],
    ['NTW', 'North Tower and the Pummerin bell', 0.5, 2],
    ['GRA', 'Graben and Kohlmarkt', 0.5, 2],
    ['PES', 'Plague Column', 0.5, 2],
    ['PET', 'Peterskirche organ recital', 0.5, 1, 'pm'],
    ['MOZ', 'Mozarthaus', 0.5, 2],
    ['JUD', 'Judenplatz', 0.5, 2],
    ['ANK', 'Anker Clock at noon', 0.5, 1, 'am'],
    ['RUP', 'Ruprechtskirche', 0.5, 2],
    ['FIG', 'Schnitzel at Figlmüller', 0.5, 2],
    ['DOR', 'Dorotheum auction house', 0.5, 2],
    ['ROM', 'Roman Museum', 0.5, 2],
  ],
  hofburg: [
    ['HOF', 'Hofburg imperial apartments', 0.5, 2],
    ['SIS', 'Sisi Museum', 0.5, 2],
    ['TRE', 'Imperial Treasury', 0.5, 2],
    ['SRS', 'Spanish Riding School', 0.5, 1, 'am'],
    ['NLB', 'State Hall of the National Library', 0.5, 2],
    ['ALB', 'Albertina', 0.5, 2],
    ['AUG', 'Augustinian Church', 0.5, 2],
    ['BUT', 'Butterfly House', 0.5, 2],
    ['VGT', 'Volksgarten roses', 0.5, 2],
  ],
  ringstrasse: [
    ['OPE', 'Vienna State Opera', 0.5, 2, 'pm'],
    ['KHM', 'Kunsthistorisches Museum', 0.5, 2],
    ['NHM', 'Natural History Museum', 0.5, 2],
    ['MQU', 'MuseumsQuartier', 0.5, 2],
    ['LEO', 'Leopold Museum', 0.5, 2],
    ['PAR', 'Parliament', 0.5, 2],
    ['RAT', 'Rathaus and the Christmas market', 0.5, 1, 'pm'],
    ['BUR', 'Burgtheater', 0.5, 1, 'pm'],
    ['VOT', 'Votivkirche', 0.5, 2],
    ['STP', 'Stadtpark and the Strauss statue', 0.5, 2],
    ['MAK', 'MAK applied arts museum', 0.5, 2],
    ['FRE', 'Sigmund Freud Museum', 0.5, 2],
  ],
  coffeeAndCake: [
    ['SAC', 'Sachertorte at Hotel Sacher', 0.5, 1],
    ['CAF', 'Café Central', 0.5, 1],
    ['DEM', 'Demel', 0.5, 1],
    ['HEU', 'Heuriger wine tavern', 0.5, 1, 'pm'],
    ['SPE', 'Café Sperl', 0.5, 1],
  ],
  wiedenAndTheSouth: [
    ['NAS', 'Naschmarkt', 0.5, 1, 'am'],
    ['SEC', 'Secession', 0.5, 2],
    ['KAR', 'Karlskirche', 0.5, 1],
    ['BEL', 'Belvedere and The Kiss', 0.5, 2],
    ['MUS', 'Musikverein concert', 0.5, 1, 'pm'],
    ['HDW', 'Haus der Musik', 0.5, 2],
    ['WMU', 'Wien Museum', 0.5, 2],
    ['MHS', 'Mariahilfer Straße', 0.5, 2],
  ],
  leopoldstadt: [
    ['PRA', 'Prater', 0.5, 2],
    ['RIE', 'Riesenrad Ferris wheel', 0.5, 1],
    ['AGT', 'Augarten porcelain', 0.5, 1],
    ['DAN', 'Danube Island', 0.5, 1],
    ['ALT', 'Alte Donau swim', 0.5, 1],
    ['KMM', 'Karmelitermarkt', 0.5, 1],
    ['DTU', 'Danube Tower', 0.5, 1],
    ['WUR', 'Würstelstand supper', 0.5, 1],
  ],
  schonbrunnAndTheWest: [
    ['SCH', 'Schönbrunn Palace', 0.5, 1],
    ['GLO', 'Gloriette', 0.5, 1],
    ['ZOO', 'Tiergarten Schönbrunn', 0.5, 1],
    ['HUN', 'Hundertwasserhaus', 0.5, 1],
    ['KUN', 'KunstHausWien', 0.5, 1],
    ['STW', 'Steinhof church', 0.5, 1],
    ['KAH', 'Kahlenberg view', 0.5, 1],
    ['GRZ', 'Grinzing', 0.5, 1, 'pm'],
    ['CNT', 'Central Cemetery', 0.5, 1],
    ['MAZ', 'Schönbrunn maze', 0.5, 1],
  ],
  dayTrips: [
    ['WAC', 'Wachau Valley', 1, 1],
    ['MEL', 'Melk Abbey', 1, 1],
    ['DUR', 'Dürnstein', 1, 1],
    ['BRA', 'Bratislava', 1, 1],
    ['MAY', 'Mayerling and the Vienna Woods', 1, 1],
    ['BAD', 'Baden spa', 1, 1],
    ['VIE', 'Vienna Airport', 0.5, 1],
    ['GRZ2', 'Graz', 1, 2],
    ['SZB', 'Salzburg', 1, 2],
    ['NSL', 'Lake Neusiedl', 1, 2],
  ],
  transport: [
    ['$U1', 'U1', 0.5, 2],
    ['$U3', 'U3', 0.5, 2],
    ['$U4', 'U4', 0.5, 2],
    ['$RNG', 'Ring tram', 0.5, 2],
    ['$FIA', 'Fiaker ride', 0.5, 2],
    ['$T38', 'Tram 38 to Grinzing', 0.5, 2],
    ['$T1', 'Tram 1', 0.5, 2],
    ['$T71', 'Tram 71', 0.5, 2],
    ['$48A', 'Bus 48A to Steinhof', 0.5, 2],
    ['$CAT', 'City Airport Train', 0.5, 1],
    ['$TWC', 'Twin City Liner', 0.5, 2],
    ['$RBR', 'Train to Bratislava', 0.5, 1],
    ['$RJW', 'Railjet to Melk', 0.5, 2],
    ['$WLB', 'Badner Bahn', 0.5, 1],
    ['$GRZ', 'Train to Graz', 0.5, 1],
    ['$SZB', 'Railjet to Salzburg', 0.5, 1],
    ['$NSL', 'Train to Lake Neusiedl', 0.5, 1],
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
  // retune: transport lines and new links
  ['BAD', 'MAY'],
  // retune: transport lines and new links
  ['$U1', 'innereStadt'], ['$U1', 'wiedenAndTheSouth'], ['$U1', 'leopoldstadt'], ['$U3', 'innereStadt'], ['$U3', 'ringstrasse'], ['$U3', 'MHS'], ['$U4', 'innereStadt'],
  ['$U4', 'wiedenAndTheSouth'], ['$U4', 'SCH'], ['$U4', 'GLO'], ['$U4', 'ZOO'], ['$U4', 'MAZ'], ['$RNG', 'ringstrasse'], ['$RNG', 'hofburg'],
  ['$FIA', 'innereStadt'], ['$FIA', 'hofburg'], ['$FIA', 'OPE'], ['$T38', 'ringstrasse'], ['$T38', 'GRZ'], ['$T38', 'KAH'], ['$T1', 'ringstrasse'],
  ['$T1', 'HUN'], ['$T1', 'KUN'], ['$T1', 'leopoldstadt'], ['$T71', 'ringstrasse'], ['$T71', 'CNT'], ['$48A', 'ringstrasse'], ['$48A', 'STW'],
  ['$CAT', 'VIE'], ['$CAT', 'STP'], ['$CAT', 'HUN'], ['$CAT', 'KUN'], ['$TWC', 'innereStadt'], ['$TWC', 'BRA'], ['$RBR', 'wiedenAndTheSouth'],
  ['$RBR', 'BRA'], ['$RJW', 'wiedenAndTheSouth'], ['$RJW', 'MEL'], ['$RJW', 'WAC'], ['$WLB', 'OPE'], ['$WLB', 'BAD'],
  // retune: transport lines and new links
  ['$GRZ', 'BEL'], ['$GRZ', 'GRZ2'], ['$SZB', 'MHS'], ['$SZB', 'SZB'], ['$NSL', 'BEL'], ['$NSL', 'NSL'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['SCH', 'HUN'], ['SCH', 'KUN'], ['SCH', 'STW'], ['SCH', 'KAH'], ['SCH', 'GRZ'], ['SCH', 'CNT'], ['GLO', 'HUN'], ['GLO', 'KUN'],
  ['GLO', 'STW'], ['GLO', 'KAH'], ['GLO', 'GRZ'], ['GLO', 'CNT'], ['ZOO', 'HUN'], ['ZOO', 'KUN'], ['ZOO', 'STW'], ['ZOO', 'KAH'],
  ['ZOO', 'GRZ'], ['ZOO', 'CNT'], ['MAZ', 'HUN'], ['MAZ', 'KUN'], ['MAZ', 'STW'], ['MAZ', 'KAH'], ['MAZ', 'GRZ'], ['MAZ', 'CNT'],
  ['HUN', 'STW'], ['HUN', 'KAH'], ['HUN', 'GRZ'], ['HUN', 'CNT'], ['KUN', 'STW'], ['KUN', 'KAH'], ['KUN', 'GRZ'], ['KUN', 'CNT'],
  ['STW', 'KAH'], ['STW', 'GRZ'], ['STW', 'CNT'], ['KAH', 'CNT'], ['GRZ', 'CNT'], ['WAC', 'BRA'], ['WAC', 'MAY'], ['WAC', 'BAD'],
  ['WAC', 'VIE'], ['MEL', 'BRA'], ['MEL', 'MAY'], ['MEL', 'BAD'], ['MEL', 'VIE'], ['DUR', 'BRA'], ['DUR', 'MAY'], ['DUR', 'BAD'],
  ['DUR', 'VIE'], ['BRA', 'MAY'], ['BRA', 'BAD'], ['VIE', 'MAY'], ['VIE', 'BAD'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
