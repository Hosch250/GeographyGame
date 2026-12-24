// Berlin destination deck (design/destinations-plan.md, expanded). Bus 100 and the Spree river cruise are transport.
// Day trips leave from the Hauptbahnhof, from BER (Spreewald, Tropical Islands) or from Wannsee (Potsdam).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BerlinDeck',
  title: 'Berlin',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 1.03, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  government: [
    ['BRG', 'Brandenburg Gate', 0.5, 1],
    ['REI', 'Reichstag dome', 0.5, 1],
    ['MEM', 'Memorial to the Murdered Jews of Europe', 0.5, 1],
    ['UDL', 'Unter den Linden', 0.5, 1],
  ],
  tiergarten: [
    ['TIE', 'Tiergarten', 0.5, 2],
    ['VIC', 'Victory Column', 0.5, 1],
    ['SWM', 'Soviet War Memorial', 0.5, 1],
    ['BAU', 'Bauhaus Archive', 0.5, 1],
  ],
  kulturforum: [
    ['GEM', 'Gemäldegalerie', 0.5, 1],
    ['PHI', 'Berliner Philharmonie', 0.5, 1, 'pm'],
    ['POP', 'Potsdamer Platz', 0.5, 1],
    ['NNG', 'Neue Nationalgalerie', 0.5, 1],
  ],
  hauptbahnhof: [
    ['HBF', 'Berlin Hauptbahnhof', 0.5, 2],
    ['NHM', 'Natural History Museum (Brachiosaurus)', 0.5, 1],
    ['HBH', 'Hamburger Bahnhof (contemporary art)', 0.5, 1],
  ],
  museumIsland: [
    ['MUI', 'Museum Island', 0.5, 1],
    ['NEU', 'Neues Museum (Nefertiti)', 0.5, 1],
    ['BDM', 'Berlin Cathedral', 0.5, 1],
    ['DDR', 'DDR Museum', 0.5, 1],
    ['PER', 'Pergamon Museum', 0.5, 1],
    ['HUM', 'Humboldt Forum', 0.5, 1],
  ],
  alexanderplatz: [
    ['FTV', 'Fernsehturm (TV Tower)', 0.5, 1],
    ['ALX', 'Alexanderplatz', 0.5, 1],
    ['NIK', 'Nikolaiviertel', 0.5, 1],
    ['RTH', 'Red Town Hall', 0.5, 1],
  ],
  friedrichstrasse: [
    ['GEN', 'Gendarmenmarkt', 0.5, 1],
    ['TRA', 'Tränenpalast', 0.5, 1],
    ['BEB', 'Bebelplatz', 0.5, 1],
    ['DUS', 'Dussmann bookstore', 0.5, 1],
  ],
  checkpoint: [
    ['CHK', 'Checkpoint Charlie', 0.5, 1],
    ['TOP', 'Topography of Terror', 0.5, 1],
  ],
  kreuzberg: [
    ['KRZ', 'Kreuzberg', 0.5, 2],
    ['JMB', 'Jewish Museum', 0.5, 1],
    ['DTM', 'German Museum of Technology', 0.5, 1],
    ['MHN', 'Markthalle Neun', 0.5, 1],
    ['BGS', 'Bergmannstraße', 0.5, 1],
    ['VPK', 'Viktoriapark', 0.5, 1],
    ['MDO', 'Döner at Mustafa\'s', 0.5, 1],
  ],
  neukolln: [
    ['TEM', 'Tempelhofer Feld (former airport)', 0.5, 1],
    ['NKN', 'Neukölln', 0.5, 1],
    ['KLU', 'Klunkerkranich', 0.5, 1],
    ['KRP', 'Körnerpark', 0.5, 1],
  ],
  friedrichshain: [
    ['ESG', 'East Side Gallery', 0.5, 2],
    ['TRP', 'Treptower Park & Soviet War Memorial', 0.5, 1],
    ['RAW', 'RAW-Gelände', 0.5, 1],
    ['BOX', 'Boxhagener Platz market', 0.5, 1],
    ['KMA', 'Karl-Marx-Allee', 0.5, 1],
  ],
  lichtenberg: [
    ['STA', 'Stasi Museum', 0.5, 1],
    ['HSH', 'Hohenschönhausen Memorial', 0.5, 1],
  ],
  marzahn: [['GDW', 'Gardens of the World', 0.5, 1]],
  kopenick: [
    ['KOP', 'Köpenick old town', 0.5, 1],
    ['MUG', 'Müggelsee', 0.5, 1],
  ],
  wall: [
    ['BWM', 'Berlin Wall Memorial (Bernauer Straße)', 0.5, 1],
    ['MAU', 'Mauerpark Sunday flea market', 0.5, 1, 'am'],
    ['PRB', 'Prenzlauer Berg (Kollwitzplatz)', 0.5, 1],
    ['KBR', 'Kulturbrauerei', 0.5, 1],
  ],
  hackescher: [['HAK', 'Hackesche Höfe', 0.5, 1]],
  cityWest: [
    ['KAD', 'KaDeWe', 0.5, 1],
    ['KUR', 'Kurfürstendamm', 0.5, 1],
    ['ZOO', 'Berlin Zoo', 0.5, 1],
    ['KWG', 'Kaiser Wilhelm Memorial Church', 0.5, 1],
    ['BIK', 'Bikini Berlin', 0.5, 1],
  ],
  charlottenburg: [
    ['CHP', 'Charlottenburg Palace', 0.5, 1],
    ['OLY', 'Olympiastadion', 0.5, 1],
  ],
  spandau: [['SPA', 'Spandau Citadel', 0.5, 1]],
  southwest: [
    ['GRU', 'Grunewald & Teufelsberg', 0.5, 1],
    ['WAN', 'Wannsee', 0.5, 1],
    ['PFI', 'Peacock Island', 0.5, 1],
    ['GLI', 'Glienicke Bridge ("Bridge of Spies")', 0.5, 1],
  ],
  oranienburg: [['SAC', 'Sachsenhausen Memorial', 0.5, 1]],
  airport: [['BER', 'Berlin Brandenburg Airport (BER)', 0.5, 1]],
  potsdam: [['POT', 'Potsdam & Sanssouci', 1, 1]],
  beelitz: [['BEE', 'Beelitz treetop walk', 1, 1]],
  spreewald: [
    ['SPW', 'Spreewald by punt', 1, 1],
    ['TIS', 'Tropical Islands resort', 1, 1],
  ],
  saxony: [
    ['DRE', 'Dresden', 1, 1],
    ['SSW', 'Saxon Switzerland & the Bastei', 1, 1],
  ],
  leipzig: [
    ['LEI', 'Leipzig', 1, 1],
    ['WIT', 'Wittenberg (Luther)', 1, 1],
    ['WOR', 'Wörlitz Garden Realm', 1, 1],
  ],
  hamburg: [['HAM', 'Hamburg', 1, 1]],
  north: [
    ['RHE', 'Rheinsberg Palace', 1, 1],
    ['CHO', 'Chorin Abbey & Niederfinow boat lift', 1, 1],
  ],
  transport: [
    ['$100', 'Bus 100', 0.5, 2],
    ['$U2', 'U2', 0.5, 2],
    ['$U5', 'U5', 0.5, 2],
    ['$U6', 'U6', 0.5, 2],
    ['$U1', 'U1', 0.5, 2],
    ['$U8', 'U8', 0.5, 2],
    ['$U7', 'U7', 0.5, 2],
    ['$SST', 'S-Bahn Stadtbahn', 0.5, 2],
    ['$RNG', 'Ringbahn', 0.5, 2],
    ['$S1', 'S1', 0.5, 1],
    ['$S7W', 'S7 to Potsdam', 0.5, 1],
    ['$S7E', 'S7 to Marzahn', 0.5, 1],
    ['$S3', 'S3 to Köpenick', 0.5, 1],
    ['$FEX', 'Airport Express', 0.5, 1],
    ['$SPR', 'Spree river boat', 0.5, 2],
    ['$ICL', 'ICE to Leipzig', 0.5, 1],
    ['$ICH', 'ICE to Hamburg', 0.5, 1],
    ['$ECD', 'EC to Dresden', 0.5, 1],
    ['$RE2', 'RE2 to the Spreewald', 0.5, 1],
    ['$RE7', 'RE7 to Dessau', 0.5, 1],
    ['$RE3', 'RE3 north', 0.5, 1],
  ],
};

export const links = [
  // Mitte
  ['BRG', 'TIE'], ['REI', 'HBF'], ['MEM', 'GEN'], ['MEM', 'kulturforum'], ['TIE', 'kulturforum'], ['TOP', 'POP'],
  ['FTV', 'DDR'], ['GEN', 'CHK'], ['TRA', 'REI'], ['TRA', 'HAK'], ['HAK', 'MUI'], ['HAK', 'BWM'], ['STA', 'ALX'],
  ['GDW', 'ALX'], ['SAC', 'TRA'], ['PRB', 'ALX'],
  // Kreuzberg, Neukölln, Friedrichshain and Köpenick
  ['JMB', 'CHK'], ['DTM', 'TOP'], ['KRZ', 'ESG'], ['MHN', 'ESG'], ['neukolln', 'KRZ'], ['NKN', 'TRP'],
  ['KOP', 'TRP'],
  // the west
  ['cityWest', 'TIE'], ['CHP', 'KUR'], ['OLY', 'GRU'], ['SPA', 'OLY'],
  // airport and day trips
  ['BER', 'HBF'], ['BER', 'ALX'], ['BER', 'spreewald'], ['BER', 'KOP'], ['HBF', 'POT'], ['HBF', 'SPW'],
  ['HBF', 'saxony'], ['HBF', 'leipzig'], ['HBF', 'HAM'], ['HBF', 'north'], ['SPA', 'HAM'], ['CHO', 'PRB'],
  ['WAN', 'POT'], ['GLI', 'POT'], ['BEE', 'POT'], ['BEE', 'WAN'],
  // Bus 100 and the river
  
  // retune: transport lines and new links
  ['$100', 'cityWest'], ['$100', 'tiergarten'], ['$100', 'government'], ['$100', 'museumIsland'], ['$100', 'alexanderplatz'], ['$U2', 'cityWest'], ['$U2', 'kulturforum'],
  ['$U2', 'friedrichstrasse'], ['$U2', 'alexanderplatz'], ['$U2', 'wall'], ['$U5', 'hauptbahnhof'], ['$U5', 'government'], ['$U5', 'museumIsland'], ['$U5', 'alexanderplatz'],
  ['$U5', 'friedrichshain'], ['$U5', 'lichtenberg'], ['$U6', 'friedrichstrasse'], ['$U6', 'checkpoint'], ['$U6', 'kreuzberg'], ['$U6', 'neukolln'], ['$U1', 'cityWest'],
  ['$U1', 'kreuzberg'], ['$U1', 'friedrichshain'], ['$U8', 'hackescher'], ['$U8', 'wall'], ['$U8', 'kreuzberg'], ['$U8', 'neukolln'], ['$U7', 'spandau'],
  ['$U7', 'charlottenburg'], ['$U7', 'kreuzberg'], ['$U7', 'neukolln'], ['$SST', 'charlottenburg'], ['$SST', 'cityWest'], ['$SST', 'tiergarten'], ['$SST', 'hauptbahnhof'],
  ['$SST', 'museumIsland'], ['$SST', 'hackescher'], ['$SST', 'alexanderplatz'], ['$SST', 'friedrichshain'], ['$RNG', 'neukolln'], ['$RNG', 'friedrichshain'], ['$RNG', 'wall'],
  ['$RNG', 'charlottenburg'], ['$RNG', 'lichtenberg'], ['$S1', 'oranienburg'], ['$S1', 'government'], ['$S1', 'southwest'], ['$S1', 'wall'], ['$S7W', 'cityWest'],
  ['$S7W', 'southwest'], ['$S7W', 'potsdam'], ['$S7E', 'friedrichshain'], ['$S7E', 'marzahn'], ['$S3', 'friedrichshain'], ['$S3', 'kopenick'], ['$FEX', 'hauptbahnhof'],
  ['$FEX', 'BER'], ['$SPR', 'government'], ['$SPR', 'museumIsland'], ['$SPR', 'hauptbahnhof'], ['$ICL', 'hauptbahnhof'], ['$ICL', 'LEI'], ['$ICL', 'WIT'],
  ['$ICH', 'hauptbahnhof'], ['$ICH', 'HAM'], ['$ECD', 'hauptbahnhof'], ['$ECD', 'DRE'], ['$ECD', 'SSW'], ['$RE2', 'friedrichshain'], ['$RE2', 'SPW'],
  ['$RE2', 'TIS'], ['$RE7', 'hauptbahnhof'], ['$RE7', 'BEE'], ['$RE7', 'WOR'], ['$RE3', 'hauptbahnhof'], ['$RE3', 'north'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
