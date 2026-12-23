// Berlin destination deck (design/destinations-plan.md, expanded). Bus 100 and the Spree river cruise are transport.
// Day trips leave from the Hauptbahnhof, from BER (Spreewald, Tropical Islands) or from Wannsee (Potsdam).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BerlinDeck',
  title: 'Berlin',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.78, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  government: [
    ['BRG', 'Brandenburg Gate', 0.5, 4],
    ['REI', 'Reichstag dome', 0.5, 4],
    ['MEM', 'Memorial to the Murdered Jews of Europe', 0.5, 4],
  ],
  tiergarten: [
    ['TIE', 'Tiergarten', 0.5, 4],
    ['VIC', 'Victory Column', 0.5, 3],
  ],
  kulturforum: [
    ['GEM', 'Gemäldegalerie', 0.5, 3],
    ['PHI', 'Berliner Philharmonie', 0.5, 3, 'pm'],
    ['POP', 'Potsdamer Platz', 0.5, 4],
  ],
  hauptbahnhof: [
    ['HBF', 'Berlin Hauptbahnhof', 0.5, 4],
    ['NHM', 'Natural History Museum (Brachiosaurus)', 0.5, 3],
    ['HBH', 'Hamburger Bahnhof (contemporary art)', 0.5, 3],
  ],
  museumIsland: [
    ['MUI', 'Museum Island', 0.5, 4],
    ['NEU', 'Neues Museum (Nefertiti)', 0.5, 3],
    ['BDM', 'Berlin Cathedral', 0.5, 4],
    ['DDR', 'DDR Museum', 0.5, 4],
  ],
  alexanderplatz: [
    ['FTV', 'Fernsehturm (TV Tower)', 0.5, 3],
    ['ALX', 'Alexanderplatz', 0.5, 4],
  ],
  friedrichstrasse: [
    ['GEN', 'Gendarmenmarkt', 0.5, 3],
    ['TRA', 'Tränenpalast', 0.5, 3],
  ],
  checkpoint: [
    ['CHK', 'Checkpoint Charlie', 0.5, 3],
    ['TOP', 'Topography of Terror', 0.5, 3],
  ],
  kreuzberg: [
    ['KRZ', 'Kreuzberg', 0.5, 4],
    ['JMB', 'Jewish Museum', 0.5, 3],
    ['DTM', 'German Museum of Technology', 0.5, 3],
    ['MHN', 'Markthalle Neun', 0.5, 3],
  ],
  neukolln: [
    ['TEM', 'Tempelhofer Feld (former airport)', 0.5, 3],
    ['NKN', 'Neukölln', 0.5, 3],
  ],
  friedrichshain: [
    ['ESG', 'East Side Gallery', 0.5, 3],
    ['TRP', 'Treptower Park & Soviet War Memorial', 0.5, 3],
  ],
  lichtenberg: [['STA', 'Stasi Museum', 0.5, 3]],
  marzahn: [['GDW', 'Gardens of the World', 0.5, 3]],
  kopenick: [
    ['KOP', 'Köpenick old town', 0.5, 3],
    ['MUG', 'Müggelsee', 0.5, 3],
  ],
  wall: [
    ['BWM', 'Berlin Wall Memorial (Bernauer Straße)', 0.5, 3],
    ['MAU', 'Mauerpark Sunday flea market', 0.5, 3, 'am'],
    ['PRB', 'Prenzlauer Berg (Kollwitzplatz)', 0.5, 3],
  ],
  hackescher: [['HAK', 'Hackesche Höfe', 0.5, 3]],
  cityWest: [
    ['KAD', 'KaDeWe', 0.5, 3],
    ['KUR', 'Kurfürstendamm', 0.5, 3],
    ['ZOO', 'Berlin Zoo', 0.5, 3],
  ],
  charlottenburg: [
    ['CHP', 'Charlottenburg Palace', 0.5, 3],
    ['OLY', 'Olympiastadion', 0.5, 3],
  ],
  spandau: [['SPA', 'Spandau Citadel', 0.5, 3]],
  southwest: [
    ['GRU', 'Grunewald & Teufelsberg', 0.5, 3],
    ['WAN', 'Wannsee', 0.5, 4],
    ['PFI', 'Peacock Island', 0.5, 3],
    ['GLI', 'Glienicke Bridge ("Bridge of Spies")', 0.5, 3],
  ],
  oranienburg: [['SAC', 'Sachsenhausen Memorial', 0.5, 3]],
  airport: [['BER', 'Berlin Brandenburg Airport (BER)', 0.5, 4]],
  potsdam: [['POT', 'Potsdam & Sanssouci', 1, 3]],
  beelitz: [['BEE', 'Beelitz treetop walk', 1, 3]],
  spreewald: [
    ['SPW', 'Spreewald by punt', 1, 3],
    ['TIS', 'Tropical Islands resort', 1, 3],
  ],
  saxony: [
    ['DRE', 'Dresden', 1, 3],
    ['SSW', 'Saxon Switzerland & the Bastei', 1, 3],
  ],
  leipzig: [
    ['LEI', 'Leipzig', 1, 3],
    ['WIT', 'Wittenberg (Luther)', 1, 3],
    ['WOR', 'Wörlitz Garden Realm', 1, 3],
  ],
  hamburg: [['HAM', 'Hamburg', 1, 3]],
  north: [
    ['RHE', 'Rheinsberg Palace', 1, 3],
    ['CHO', 'Chorin Abbey & Niederfinow boat lift', 1, 3],
  ],
  transport: [
    ['$BU', 'Bus 100 sightseeing route', 0.5, 4],
    ['$SP', 'Spree river cruise', 0.5, 4],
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
  ['$BU', 'ALX'], ['$BU', 'BDM'], ['$BU', 'BRG'], ['$BU', 'REI'], ['$BU', 'VIC'], ['$BU', 'ZOO'],
  ['$SP', 'REI'], ['$SP', 'MUI'], ['$SP', 'ESG'], ['$SP', 'HBF'], ['$SP', 'TRP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
