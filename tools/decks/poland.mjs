// Poland destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Warsaw (WAW) and Kraków (KRK) are the hubs; PKP Intercity joins the cities, FlixBus fills the gaps, and a ferry crosses to Hel.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PolandDeck',
  title: 'Poland',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.76, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  warsaw: [
    ['WAW', 'Chopin Airport', 0.5, 2],
    ['OLD', 'Old Town and Castle Square', 0.5, 2],
    ['ROY', 'Royal Castle', 0.5, 2],
    ['UPR', 'Warsaw Uprising Museum', 0.5, 2],
    ['POL', 'POLIN Museum', 0.5, 2],
    ['PKN', 'Palace of Culture view', 0.5, 2],
    ['LAZ', 'Łazienki Park', 0.5, 2],
    ['CHO', 'Chopin concert', 0.5, 2, 'pm'],
    ['WIL', 'Wilanów Palace', 0.5, 2],
    ['PRA', 'Praga district', 0.5, 2],
    ['VOD', 'Vodka tasting', 0.5, 2, 'pm'],
    ['MLE', 'Milk bar lunch', 0.5, 2],
    ['COP', 'Copernicus Science Centre', 0.5, 2],
  ],
  krakow: [
    ['KRK', 'Balice Airport', 0.5, 2],
    ['RYN', 'Rynek Główny', 0.5, 3],
    ['CLO', 'Cloth Hall', 0.5, 2],
    ['WAE', 'Wawel Castle', 0.5, 2],
    ['MAR', 'St. Mary\'s Basilica and trumpet', 0.5, 2],
    ['KAZ', 'Kazimierz', 0.5, 2],
    ['SCH', 'Schindler\'s Factory', 0.5, 2],
    ['ZAP', 'Zapiekanka at Plac Nowy', 0.5, 2, 'pm'],
    ['NOW', 'Nowa Huta', 0.5, 2],
    ['WIE', 'Wieliczka Salt Mine', 1, 2],
    ['AUS', 'Auschwitz-Birkenau', 1, 2],
    ['OJC', 'Ojców', 1, 2],
  ],
  south: [
    ['ZAK', 'Zakopane', 1, 3],
    ['KAS', 'Kasprowy Wierch', 1, 2],
    ['MOR', 'Morskie Oko', 1, 2],
    ['GIE', 'Gubałówka', 0.5, 2],
    ['OSC', 'Oscypek cheese', 0.5, 2],
    ['THE', 'Chochołowskie thermal baths', 0.5, 2],
    ['DUN', 'Dunajec rafting', 1, 2],
    ['PIE', 'Pieniny', 1, 2],
    ['BIE', 'Bieszczady', 1, 3],
    ['WOO', 'Wooden churches', 1, 2],
    ['LAN', 'Łańcut Castle', 1, 2],
    ['ZAL', 'Zalipie painted village', 1, 2],
  ],
  west: [
    ['WRO', 'Wrocław', 1, 2],
    ['DWA', 'Wrocław dwarves', 0.5, 2],
    ['PAN', 'Racławice Panorama', 0.5, 2],
    ['KSI', 'Książ Castle', 1, 2],
    ['KAR', 'Karkonosze', 1, 2],
    ['CHU', 'Churches of Peace', 1, 2],
    ['POZ', 'Poznań', 1, 2],
    ['GOA', 'Poznań goats', 0.5, 2],
    ['TOR', 'Toruń', 1, 2],
    ['GIN', 'Toruń gingerbread', 0.5, 2],
  ],
  north: [
    ['GDA', 'Gdańsk', 1, 3],
    ['DLU', 'Długi Targ', 0.5, 3],
    ['ECS', 'European Solidarity Centre', 0.5, 3],
    ['MOT', 'Museum of the Second World War', 0.5, 3],
    ['WES', 'Westerplatte', 0.5, 2],
    ['SOP', 'Sopot pier', 1, 2],
    ['GDY', 'Gdynia', 1, 3],
    ['HEL', 'Hel Peninsula', 1, 3],
    ['MAL', 'Malbork Castle', 1, 3],
    ['SLO', 'Słowiński dunes', 1, 2],
    ['MAZ', 'Masurian lakes', 1, 3],
    ['WOL', 'Wolf\'s Lair', 1, 2],
    ['BIA', 'Białowieża bison', 1, 3],
  ],
  transport: [
    ['$PKP', 'PKP Intercity', 1, 2],
    ['$TRM', 'Tram', 0.5, 2],
    ['$BUS', 'FlixBus', 1, 2],
    ['$LOT', 'LOT domestic flight', 0.5, 2],
    ['$FER', 'Hel ferry', 0.5, 2],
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
  ['$PKP', 'OLD'], ['$PKP', 'RYN'], ['$PKP', 'WRO'], ['$PKP', 'POZ'], ['$PKP', 'GDA'], ['$PKP', 'TOR'],
  ['$PKP', 'ZAK'], ['$PKP', 'MAL'], ['$TRM', 'OLD'], ['$TRM', 'PKN'], ['$TRM', 'PRA'], ['$TRM', 'RYN'],
  ['$TRM', 'KAZ'], ['$TRM', 'NOW'], ['$TRM', 'GDA'], ['$BUS', 'OLD'], ['$BUS', 'RYN'], ['$BUS', 'ZAK'],
  ['$BUS', 'BIE'], ['$BUS', 'MAZ'], ['$BUS', 'HEL'], ['$LOT', 'WAW'], ['$LOT', 'KRK'], ['$LOT', 'GDA'],
  ['$LOT', 'WRO'], ['$FER', 'GDA'], ['$FER', 'HEL'], ['$FER', 'SOP'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['OLD', 'WAW'], ['GDA', 'HEL'], ['GDA', 'MAL'], ['OLD', 'PKN'], ['PRA', 'WAW'], ['RYN', 'WIE'], ['GDA', 'SOP'], ['WIE', 'ZAK'],
  ['GDA', 'MAZ'], ['HEL', 'MAL'], ['BIA', 'WAW'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
