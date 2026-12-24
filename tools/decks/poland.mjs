// Poland destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Warsaw (WAW) and Kraków (KRK) are the hubs; PKP Intercity joins the cities, FlixBus fills the gaps, and a ferry crosses to Hel.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PolandDeck',
  title: 'Poland',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.60, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  warsaw: [
    ['WAW', 'Chopin Airport', 0.5, 2],
    ['OLD', 'Old Town and Castle Square', 0.5, 2],
    ['ROY', 'Royal Castle', 0.5, 1],
    ['UPR', 'Warsaw Uprising Museum', 0.5, 1],
    ['POL', 'POLIN Museum', 0.5, 1],
    ['PKN', 'Palace of Culture view', 0.5, 2],
    ['LAZ', 'Łazienki Park', 0.5, 2],
    ['CHO', 'Chopin concert', 0.5, 1, 'pm'],
    ['WIL', 'Wilanów Palace', 0.5, 1],
    ['PRA', 'Praga district', 0.5, 1],
    ['VOD', 'Vodka tasting', 0.5, 1, 'pm'],
    ['MLE', 'Milk bar lunch', 0.5, 2],
    ['COP', 'Copernicus Science Centre', 0.5, 2],
    ['NEO', 'Neon Museum', 0.5, 2],
    ['SXG', 'Saxon Garden', 0.5, 1],
  ],
  krakow: [
    ['KRK', 'Balice Airport', 0.5, 1],
    ['RYN', 'Rynek Główny', 0.5, 1],
    ['CLO', 'Cloth Hall', 0.5, 1],
    ['WAE', 'Wawel Castle', 0.5, 1],
    ['MAR', 'St. Mary\'s Basilica and trumpet', 0.5, 1],
    ['KAZ', 'Kazimierz', 0.5, 1],
    ['SCH', 'Schindler\'s Factory', 0.5, 1],
    ['ZAP', 'Zapiekanka at Plac Nowy', 0.5, 1, 'pm'],
    ['NOW', 'Nowa Huta', 0.5, 1],
    ['WIE', 'Wieliczka Salt Mine', 1, 1],
    ['AUS', 'Auschwitz-Birkenau', 1, 1],
    ['OJC', 'Ojców', 1, 1],
    ['KMO', 'Kościuszko Mound', 0.5, 1],
  ],
  south: [
    ['ZAK', 'Zakopane', 1, 1],
    ['KAS', 'Kasprowy Wierch', 1, 1],
    ['MOR', 'Morskie Oko', 1, 1],
    ['GIE', 'Gubałówka', 0.5, 1],
    ['OSC', 'Oscypek cheese', 0.5, 1],
    ['THE', 'Chochołowskie thermal baths', 0.5, 1],
    ['DUN', 'Dunajec rafting', 1, 1],
    ['PIE', 'Pieniny', 1, 1],
    ['BIE', 'Bieszczady', 1, 1],
    ['WOO', 'Wooden churches', 1, 1],
    ['LAN', 'Łańcut Castle', 1, 1],
    ['ZAL', 'Zalipie painted village', 1, 1],
    ['KZB', 'Kalwaria Zebrzydowska', 0.5, 1],
  ],
  west: [
    ['WRO', 'Wrocław', 1, 1],
    ['DWA', 'Wrocław dwarves', 0.5, 1],
    ['PAN', 'Racławice Panorama', 0.5, 1],
    ['KSI', 'Książ Castle', 1, 1],
    ['KAR', 'Karkonosze', 1, 1],
    ['CHU', 'Churches of Peace', 1, 1],
    ['POZ', 'Poznań', 1, 1],
    ['GOA', 'Poznań goats', 0.5, 1],
    ['TOR', 'Toruń', 1, 1],
    ['GIN', 'Toruń gingerbread', 0.5, 1],
    ['CEN', 'Centennial Hall, Wrocław', 0.5, 1],
  ],
  north: [
    ['GDA', 'Gdańsk', 1, 1],
    ['DLU', 'Długi Targ', 0.5, 1],
    ['ECS', 'European Solidarity Centre', 0.5, 1],
    ['MOT', 'Museum of the Second World War', 0.5, 1],
    ['WES', 'Westerplatte', 0.5, 1],
    ['SOP', 'Sopot pier', 1, 1],
    ['GDY', 'Gdynia', 1, 1],
    ['HEL', 'Hel Peninsula', 1, 1],
    ['MAL', 'Malbork Castle', 1, 1],
    ['SLO', 'Słowiński dunes', 1, 1],
    ['MAZ', 'Masurian lakes', 1, 1],
    ['WOL', 'Wolf\'s Lair', 1, 1],
    ['BIA', 'Białowieża bison', 1, 1],
    ['ELB', 'Elbląg Canal boat lifts', 1, 1],
    ['GNI', 'Gniew castle', 0.5, 1],
    ['KSZ', 'Kashubian Switzerland', 1, 1],
  ],
  transport: [
    ['$FER', 'Hel ferry', 0.5, 1],
    ['$PWK', 'PKP Warsaw–Kraków', 1, 2],
    ['$PWG', 'PKP Warsaw–Gdańsk', 1, 2],
    ['$LWW', 'LOT Warsaw–Wrocław', 0.5, 1],
    ['$RTM', 'Regional train to Masuria', 1, 1],
    ['$PWP', 'PKP Warsaw–Poznań–Wrocław', 1, 2],
    ['$FKZ', 'FlixBus Kraków–Zakopane', 1, 1],
    ['$PWT', 'PKP Warsaw–Toruń', 1, 1],
  ],
};

export const links = [
  // Warsaw
  ['WAW', 'LAZ'], ['LAZ', 'CHO'], ['LAZ', 'WIL'], ['OLD', 'ROY'], ['ROY', 'PRA'], ['OLD', 'POL'], ['POL', 'UPR'],
  ['UPR', 'PKN'], ['PKN', 'LAZ'], ['COP', 'ROY'], ['VOD', 'OLD'], ['MLE', 'PKN'],
  // Kraków
  ['KRK', 'RYN'], ['RYN', 'CLO'], ['RYN', 'MAR'], ['RYN', 'WAE'], ['WAE', 'KAZ'], ['KAZ', 'SCH'], ['KAZ', 'ZAP'],
  ['RYN', 'NOW'], ['SCH', 'WIE'], ['KRK', 'AUS'], ['KRK', 'OJC'],
  // the south
  ['WIE', 'ZAK'], ['ZAK', 'GIE'], ['ZAK', 'KAS'], ['ZAK', 'MOR'], ['ZAK', 'OSC'], ['ZAK', 'THE'], ['ZAK', 'DUN'],
  ['DUN', 'PIE'], ['PIE', 'WOO'], ['WOO', 'BIE'], ['BIE', 'LAN'], ['LAN', 'ZAL'], ['ZAL', 'WIE'],
  // the west
  ['WRO', 'DWA'], ['WRO', 'PAN'], ['WRO', 'KSI'], ['KSI', 'KAR'], ['KAR', 'CHU'], ['CHU', 'WRO'], ['WRO', 'POZ'],
  ['POZ', 'GOA'], ['POZ', 'TOR'], ['TOR', 'GIN'], ['AUS', 'WRO'],
  // the north
  ['GDA', 'DLU'], ['DLU', 'ECS'], ['ECS', 'WES'], ['DLU', 'MOT'], ['GDA', 'SOP'], ['SOP', 'GDY'], ['GDY', 'HEL'],
  ['GDY', 'SLO'], ['GDA', 'MAL'], ['MAL', 'TOR'], ['MAL', 'MAZ'], ['MAZ', 'WOL'], ['MAZ', 'BIA'], ['BIA', 'WAW'],
  ['TOR', 'WAW'],
  // transport
  
  ['$FER', 'GDA'], ['$FER', 'HEL'], ['$FER', 'SOP'],
  // retune: transport lines and new links
  ['$PWK', 'warsaw'], ['$PWK', 'krakow'], ['$PWG', 'warsaw'], ['$PWG', 'GDA'], ['$PWG', 'DLU'], ['$PWG', 'ECS'], ['$PWG', 'MOT'],
  ['$PWG', 'WES'], ['$PWG', 'SOP'], ['$PWG', 'GDY'], ['$PWG', 'HEL'], ['$PWG', 'SLO'], ['$PWG', 'KSZ'], ['$PWG', 'MAL'],
  ['$LWW', 'WAW'], ['$LWW', 'WRO'], ['$RTM', 'GDA'],
  ['$RTM', 'MAL'], ['$RTM', 'MAZ'],
  // retune: transport lines and new links
  ['$PWP', 'warsaw'], ['$PWP', 'POZ'], ['$PWP', 'GOA'], ['$PWP', 'WRO'], ['$PWP', 'DWA'], ['$PWP', 'PAN'], ['$PWP', 'CEN'],
  ['$FKZ', 'krakow'], ['$FKZ', 'ZAK'], ['$FKZ', 'KAS'], ['$FKZ', 'MOR'], ['$FKZ', 'GIE'], ['$FKZ', 'OSC'], ['$FKZ', 'THE'],
  ['$PWT', 'warsaw'], ['$PWT', 'TOR'], ['$PWT', 'GIN'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MAZ', 'GDA'], ['MAZ', 'DLU'], ['MAZ', 'ECS'], ['MAZ', 'MOT'], ['MAZ', 'WES'], ['MAZ', 'SOP'], ['MAZ', 'GDY'], ['MAZ', 'HEL'],
  ['MAZ', 'SLO'], ['MAZ', 'KSZ'], ['WOL', 'GDA'], ['WOL', 'DLU'], ['WOL', 'ECS'], ['WOL', 'MOT'], ['WOL', 'WES'], ['WOL', 'SOP'],
  ['WOL', 'GDY'], ['WOL', 'HEL'], ['WOL', 'SLO'], ['WOL', 'KSZ'], ['BIA', 'GDA'], ['BIA', 'DLU'], ['BIA', 'ECS'], ['BIA', 'MOT'],
  ['BIA', 'WES'], ['BIA', 'SOP'], ['BIA', 'GDY'], ['BIA', 'HEL'], ['BIA', 'SLO'], ['BIA', 'KSZ'], ['WRO', 'POZ'], ['WRO', 'GOA'],
  ['WRO', 'TOR'], ['WRO', 'GIN'], ['DWA', 'POZ'], ['DWA', 'GOA'], ['DWA', 'TOR'], ['DWA', 'GIN'], ['PAN', 'POZ'], ['PAN', 'GOA'],
  ['PAN', 'TOR'], ['PAN', 'GIN'], ['CEN', 'POZ'], ['CEN', 'GOA'], ['CEN', 'TOR'], ['CEN', 'GIN'], ['KSI', 'POZ'], ['KSI', 'GOA'],
  ['KSI', 'TOR'], ['KSI', 'GIN'], ['CHU', 'POZ'], ['CHU', 'GOA'], ['CHU', 'TOR'], ['CHU', 'GIN'], ['KAR', 'POZ'], ['KAR', 'GOA'],
  ['KAR', 'TOR'], ['KAR', 'GIN'], ['POZ', 'TOR'], ['POZ', 'GIN'], ['GOA', 'TOR'], ['GOA', 'GIN'], ['ZAK', 'BIE'], ['ZAK', 'LAN'],
  ['ZAK', 'ZAL'], ['KAS', 'BIE'], ['KAS', 'LAN'], ['KAS', 'ZAL'], ['MOR', 'BIE'], ['MOR', 'LAN'], ['MOR', 'ZAL'], ['GIE', 'BIE'],
  ['GIE', 'LAN'], ['GIE', 'ZAL'], ['OSC', 'BIE'], ['OSC', 'LAN'], ['OSC', 'ZAL'], ['THE', 'BIE'], ['THE', 'LAN'], ['THE', 'ZAL'],
  ['KZB', 'BIE'], ['KZB', 'LAN'], ['KZB', 'ZAL'], ['DUN', 'BIE'], ['DUN', 'LAN'], ['PIE', 'BIE'], ['PIE', 'LAN'], ['SLO', 'GDA'],
  ['SLO', 'DLU'], ['SLO', 'ECS'], ['SLO', 'MOT'], ['SLO', 'WES'], ['SLO', 'SOP'], ['SLO', 'GDY'], ['SLO', 'HEL'], ['SLO', 'MAL'],
  ['SLO', 'ELB'], ['SLO', 'GNI'], ['MAL', 'SOP'], ['MAL', 'GDY'], ['MAL', 'HEL'], ['MAL', 'WES'], ['MAL', 'KSZ'], ['ELB', 'SOP'],
  ['ELB', 'GDY'], ['ELB', 'HEL'], ['ELB', 'WES'], ['ELB', 'KSZ'], ['GNI', 'SOP'], ['GNI', 'GDY'], ['GNI', 'HEL'], ['GNI', 'WES'],
  ['GNI', 'KSZ'], ['HEL', 'KSZ'], ['AUS', 'OJC'], ['AUS', 'WIE'], ['AUS', 'NOW'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
