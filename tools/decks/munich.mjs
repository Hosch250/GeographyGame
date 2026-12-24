// Munich destination deck (Grand Tour plan). City deck under Germany. Not balanced yet.
// Day trips leave from the Hauptbahnhof for the Alps, Salzburg and Rothenburg, the S-Bahn for Dachau and Andechs, or Munich Airport (MUC).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MunichDeck',
  title: 'Munich',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.97, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  altstadt: [
    ['MAR', 'Marienplatz', 0.5, 2],
    ['GLO', 'Glockenspiel at 11', 0.5, 1, 'am'],
    ['NRH', 'New Town Hall tower', 0.5, 2],
    ['FRA', 'Frauenkirche', 0.5, 2],
    ['PET', 'St Peter\'s tower (Alter Peter)', 0.5, 2],
    ['VIK', 'Viktualienmarkt', 0.5, 2, 'am'],
    ['ASA', 'Asam Church', 0.5, 2],
    ['MIC', 'St Michael\'s Church', 0.5, 2],
    ['JUD', 'Jewish Museum and Ohel Jakob', 0.5, 2],
    ['SEN', 'Sendlinger Tor and the Asamhof', 0.5, 2],
  ],
  residenz: [
    ['RES', 'Residenz palace', 0.5, 2],
    ['TRE', 'Residenz Treasury', 0.5, 1],
    ['CUV', 'Cuvilliés Theatre', 0.5, 1],
    ['HOG', 'Hofgarten', 0.5, 2],
    ['ODE', 'Odeonsplatz and the Theatine Church', 0.5, 2],
    ['OPE', 'Bavarian State Opera', 0.5, 1, 'pm'],
  ],
  beer: [
    ['HBH', 'Hofbräuhaus', 0.5, 1, 'pm'],
    ['AUG', 'Augustiner beer hall', 0.5, 1, 'pm'],
    ['BEE', 'Chinese Tower beer garden', 0.5, 2],
    ['OKT', 'Oktoberfest on the Theresienwiese', 1, 1],
    ['BRE', 'Brewery tour', 0.5, 1],
    ['WEI', 'Weisswurst breakfast', 0.5, 1, 'am'],
  ],
  englischerGarten: [
    ['ENG', 'Englischer Garten', 0.5, 2],
    ['EIS', 'Eisbach surfers', 0.5, 1],
    ['MON', 'Monopteros', 0.5, 1],
    ['KLE', 'Kleinhesseloher See', 0.5, 1],
  ],
  kunstareal: [
    ['ALT', 'Alte Pinakothek', 0.5, 2],
    ['NEU', 'Neue Pinakothek', 0.5, 2],
    ['MOD', 'Pinakothek der Moderne', 0.5, 2],
    ['LEN', 'Lenbachhaus', 0.5, 2],
    ['KON', 'Königsplatz', 0.5, 2],
    ['NSD', 'Documentation Centre for the History of National Socialism', 0.5, 1],
  ],
  museums: [
    ['DEU', 'Deutsches Museum', 0.5, 2],
    ['BMW', 'BMW Welt and Museum', 0.5, 1],
    ['OLY', 'Olympic Park and tower', 0.5, 2],
    ['ALL', 'Allianz Arena and a Bayern match', 0.5, 1, 'pm'],
    ['NAT', 'Bavarian National Museum', 0.5, 2],
  ],
  neighbourhoods: [
    ['SCH', 'Schwabing cafés', 0.5, 2],
    ['GLE', 'Gärtnerplatz nightlife', 0.5, 1, 'pm'],
    ['HAI', 'Haidhausen', 0.5, 2],
    ['ISA', 'Isar river beaches', 0.5, 2],
    ['TIE', 'Hellabrunn Zoo', 0.5, 2],
    ['WES', 'Westpark', 0.5, 1],
  ],
  palaces: [
    ['NYM', 'Nymphenburg Palace', 0.5, 1],
    ['SHL', 'Schleissheim Palace', 0.5, 1],
    ['BLU', 'Blutenburg Castle', 0.5, 1],
  ],
  dayTrips: [
    ['NSW', 'Neuschwanstein Castle', 1, 2],
    ['LIN', 'Linderhof Palace', 1, 2],
    ['DAC', 'Dachau Memorial', 0.5, 2],
    ['ZUG', 'Zugspitze', 1, 2],
    ['GAP', 'Garmisch-Partenkirchen', 1, 2],
    ['BER', 'Berchtesgaden and Eagle\'s Nest', 1, 2],
    ['KSE', 'Königssee boat', 1, 2],
    ['SAL', 'Salzburg', 1, 2],
    ['TEG', 'Tegernsee', 1, 2],
    ['CHI', 'Chiemsee and Herrenchiemsee', 1, 2],
    ['AND', 'Andechs Monastery beer', 0.5, 2],
    ['ROT', 'Rothenburg ob der Tauber', 1, 2],
    ['MUC', 'Munich Airport', 0.5, 2],
  ],
  transport: [
    ['$U3', 'U-Bahn U3/U6', 0.5, 2],
    ['$U2', 'U-Bahn U2', 0.5, 2],
    ['$SST', 'S-Bahn trunk line', 0.5, 2],
    ['$T19', 'Tram 19', 0.5, 2],
    ['$T17', 'Tram 17 to Nymphenburg', 0.5, 1],
    ['$BIK', 'Bike along the Isar', 0.5, 2],
    ['$S2', 'S-Bahn to Dachau', 0.5, 1],
    ['$S8', 'S-Bahn to the airport', 0.5, 1],
    ['$S8A', 'S-Bahn to Ammersee', 0.5, 1],
    ['$BOB', 'Train to Tegernsee', 0.5, 1],
    ['$WRB', 'Werdenfels train', 0.5, 1],
    ['$FUS', 'Train and bus to Füssen', 0.5, 1],
    ['$MER', 'Meridian to Salzburg', 0.5, 1],
    ['$ICE', 'ICE to Franconia', 0.5, 1],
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
  
  
  // retune: transport lines and new links
  ['$U3', 'MAR'], ['$U3', 'SEN'], ['$U3', 'ODE'], ['$U3', 'SCH'], ['$U3', 'OLY'], ['$U3', 'ALL'], ['$U3', 'TIE'],
  ['$U2', 'kunstareal'], ['$U2', 'HBH'], ['$U2', 'museums'], ['$U2', 'beer'], ['$SST', 'altstadt'], ['$SST', 'WES'], ['$SST', 'HAI'],
  ['$SST', 'DEU'], ['$T19', 'residenz'], ['$T19', 'altstadt'], ['$T19', 'HAI'], ['$T17', 'MAR'], ['$T17', 'NYM'], ['$T17', 'BLU'],
  ['$BIK', 'englischerGarten'], ['$BIK', 'ISA'], ['$BIK', 'TIE'], ['$BIK', 'GLE'], ['$BIK', 'DEU'], ['$S2', 'MAR'], ['$S2', 'DAC'],
  ['$S2', 'SHL'], ['$S8', 'MAR'], ['$S8', 'MUC'], ['$S8A', 'MAR'], ['$S8A', 'AND'], ['$BOB', 'SEN'], ['$BOB', 'TEG'],
  ['$WRB', 'SEN'], ['$WRB', 'GAP'], ['$WRB', 'ZUG'], ['$WRB', 'LIN'], ['$FUS', 'SEN'], ['$FUS', 'NSW'], ['$MER', 'HAI'],
  ['$MER', 'CHI'], ['$MER', 'SAL'], ['$MER', 'BER'], ['$MER', 'KSE'], ['$ICE', 'AUG'], ['$ICE', 'ROT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
