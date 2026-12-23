// Munich destination deck (Grand Tour plan). City deck under Germany. Not balanced yet.
// Day trips leave from the Hauptbahnhof for the Alps, Salzburg and Rothenburg, the S-Bahn for Dachau and Andechs, or Munich Airport (MUC).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MunichDeck',
  title: 'Munich',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.73, 0.3% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  altstadt: [
    ['MAR', 'Marienplatz', 0.5, 3],
    ['GLO', 'Glockenspiel at 11', 0.5, 2, 'am'],
    ['NRH', 'New Town Hall tower', 0.5, 2],
    ['FRA', 'Frauenkirche', 0.5, 2],
    ['PET', 'St Peter\'s tower (Alter Peter)', 0.5, 2],
    ['VIK', 'Viktualienmarkt', 0.5, 2, 'am'],
    ['ASA', 'Asam Church', 0.5, 3],
    ['MIC', 'St Michael\'s Church', 0.5, 3],
    ['JUD', 'Jewish Museum and Ohel Jakob', 0.5, 2],
  ],
  residenz: [
    ['RES', 'Residenz palace', 0.5, 2],
    ['TRE', 'Residenz Treasury', 0.5, 2],
    ['CUV', 'Cuvilliés Theatre', 0.5, 2],
    ['HOG', 'Hofgarten', 0.5, 2],
    ['ODE', 'Odeonsplatz and the Theatine Church', 0.5, 2],
    ['OPE', 'Bavarian State Opera', 0.5, 2, 'pm'],
  ],
  beer: [
    ['HBH', 'Hofbräuhaus', 0.5, 2, 'pm'],
    ['AUG', 'Augustiner beer hall', 0.5, 2, 'pm'],
    ['BEE', 'Chinese Tower beer garden', 0.5, 2],
    ['OKT', 'Oktoberfest on the Theresienwiese', 1, 2],
    ['BRE', 'Brewery tour', 0.5, 2],
    ['WEI', 'Weisswurst breakfast', 0.5, 2, 'am'],
  ],
  englischerGarten: [
    ['ENG', 'Englischer Garten', 0.5, 2],
    ['EIS', 'Eisbach surfers', 0.5, 2],
    ['MON', 'Monopteros', 0.5, 2],
  ],
  kunstareal: [
    ['ALT', 'Alte Pinakothek', 0.5, 2],
    ['NEU', 'Neue Pinakothek', 0.5, 2],
    ['MOD', 'Pinakothek der Moderne', 0.5, 2],
    ['LEN', 'Lenbachhaus', 0.5, 2],
    ['KON', 'Königsplatz', 0.5, 2],
    ['NSD', 'Documentation Centre for the History of National Socialism', 0.5, 2],
  ],
  museums: [
    ['DEU', 'Deutsches Museum', 0.5, 2],
    ['BMW', 'BMW Welt and Museum', 0.5, 2],
    ['OLY', 'Olympic Park and tower', 0.5, 3],
    ['ALL', 'Allianz Arena and a Bayern match', 0.5, 2, 'pm'],
    ['NAT', 'Bavarian National Museum', 0.5, 2],
  ],
  neighbourhoods: [
    ['SCH', 'Schwabing cafés', 0.5, 2],
    ['GLE', 'Gärtnerplatz nightlife', 0.5, 2, 'pm'],
    ['HAI', 'Haidhausen', 0.5, 2],
    ['ISA', 'Isar river beaches', 0.5, 2],
    ['TIE', 'Hellabrunn Zoo', 0.5, 2],
  ],
  palaces: [
    ['NYM', 'Nymphenburg Palace', 0.5, 2],
    ['SHL', 'Schleissheim Palace', 0.5, 2],
  ],
  dayTrips: [
    ['NSW', 'Neuschwanstein Castle', 1, 3],
    ['LIN', 'Linderhof Palace', 1, 3],
    ['DAC', 'Dachau Memorial', 0.5, 3],
    ['ZUG', 'Zugspitze', 1, 3],
    ['GAP', 'Garmisch-Partenkirchen', 1, 3],
    ['BER', 'Berchtesgaden and Eagle\'s Nest', 1, 3],
    ['KSE', 'Königssee boat', 1, 3],
    ['SAL', 'Salzburg', 1, 3],
    ['TEG', 'Tegernsee', 1, 3],
    ['CHI', 'Chiemsee and Herrenchiemsee', 1, 3],
    ['AND', 'Andechs Monastery beer', 0.5, 3],
    ['ROT', 'Rothenburg ob der Tauber', 1, 3],
    ['MUC', 'Munich Airport', 0.5, 3],
  ],
  transport: [
    ['$UBN', 'U-Bahn', 0.5, 2],
    ['$SBN', 'S-Bahn', 0.5, 2],
    ['$TRM', 'Tram', 0.5, 2],
    ['$ICE', 'ICE from the Hauptbahnhof', 0.5, 2],
    ['$BRB', 'Regional train to the Alps', 0.5, 2],
  ],
};

export const links = [
  // the Altstadt
  ['MAR', 'GLO'], ['GLO', 'NRH'], ['MAR', 'FRA'], ['MAR', 'PET'], ['PET', 'VIK'], ['VIK', 'ASA'], ['ASA', 'MIC'],
  ['MIC', 'FRA'], ['JUD', 'VIK'],
  // the Residenz
  ['MAR', 'RES'], ['RES', 'TRE'], ['RES', 'CUV'], ['CUV', 'OPE'], ['RES', 'ODE'], ['ODE', 'HOG'],
  // beer
  ['MAR', 'HBH'], ['HBH', 'OPE'], ['AUG', 'MIC'], ['BEE', 'ENG'], ['OKT', 'AUG'], ['BRE', 'AUG'], ['WEI', 'VIK'],
  // the Englischer Garten
  ['HOG', 'ENG'], ['ENG', 'EIS'], ['EIS', 'NAT'], ['ENG', 'MON'],
  // the Kunstareal
  ['ALT', 'NEU'], ['NEU', 'MOD'], ['MOD', 'LEN'], ['LEN', 'KON'], ['KON', 'NSD'], ['NSD', 'ODE'],
  // museums
  ['DEU', 'ISA'], ['BMW', 'OLY'], ['OLY', 'SCH'], ['ALL', 'SCH'], ['NAT', 'HOG'],
  // neighbourhoods and palaces
  ['SCH', 'ENG'], ['GLE', 'VIK'], ['GLE', 'DEU'], ['DEU', 'HAI'], ['ISA', 'TIE'], ['NYM', 'KON'], ['SHL', 'OLY'],
  // day trips
  ['OLY', 'DAC'], ['DAC', 'MUC'], ['NSW', 'LIN'], ['LIN', 'GAP'], ['GAP', 'ZUG'], ['TEG', 'BER'], ['BER', 'KSE'],
  ['KSE', 'SAL'], ['SAL', 'CHI'], ['CHI', 'TEG'], ['AND', 'NYM'], ['TEG', 'GAP'],
  // transport
  ['$UBN', 'MAR'], ['$UBN', 'ODE'], ['$UBN', 'KON'], ['$UBN', 'DEU'], ['$UBN', 'OLY'], ['$UBN', 'ALL'],
  ['$UBN', 'SCH'], ['$SBN', 'MAR'], ['$SBN', 'MUC'], ['$SBN', 'DAC'], ['$SBN', 'AND'], ['$SBN', 'TEG'],
  ['$TRM', 'MAR'], ['$TRM', 'NYM'], ['$TRM', 'HAI'], ['$TRM', 'BEE'], ['$TRM', 'TIE'], ['$ICE', 'AUG'],
  ['$ICE', 'SAL'], ['$ICE', 'ROT'], ['$BRB', 'AUG'], ['$BRB', 'GAP'], ['$BRB', 'NSW'], ['$BRB', 'BER'],
  ['$BRB', 'CHI'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
