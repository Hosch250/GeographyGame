// Istanbul destination deck. Europe and Asia across the Bosphorus: the ferries and the Marmaray rail tunnel are
// transport between the shores, and the fast ferry from Yenikapı crosses the Sea of Marmara to Bursa and Yalova.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'IstanbulDeck',
  title: 'Istanbul',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 4.8 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  sultanahmet: [
    ['HAG', 'Hagia Sophia', 0.5, 2],
    ['BLU', 'Blue Mosque', 0.5, 2],
    ['CIS', 'Basilica Cistern', 0.5, 2],
    ['HIP', 'Hippodrome', 0.5, 3],
  ],
  topkapi: [
    ['TOP', 'Topkapı Palace', 0.5, 2],
    ['GUL', 'Gülhane Park', 0.5, 3],
    ['ARC', 'Istanbul Archaeology Museums', 0.5, 2],
  ],
  sirkeci: [['SEM', 'Whirling dervishes (Hodjapasha)', 0.5, 2, 'pm']],
  bazaars: [
    ['GBZ', 'Grand Bazaar', 0.5, 2],
    ['SPB', 'Spice Bazaar', 0.5, 3],
    ['SUL', 'Süleymaniye Mosque', 0.5, 2],
    ['RUS', 'Rüstem Paşa Mosque', 0.5, 2],
    ['CEM', 'Çemberlitaş Hammam', 0.5, 2],
  ],
  galata: [
    ['GAL', 'Galata Tower', 0.5, 2],
    ['KAR', 'Karaköy & Galata Bridge fishermen', 0.5, 2],
    ['ISM', 'Istanbul Modern', 0.5, 2],
    ['PER', 'Pera Museum', 0.5, 2],
  ],
  beyoglu: [
    ['ISK', 'İstiklal Avenue & the nostalgic tram', 0.5, 2],
    ['TAK', 'Taksim Square', 0.5, 2],
    ['MEY', 'Meyhane dinner in Asmalımescit', 0.5, 2, 'pm'],
  ],
  besiktas: [
    ['DOL', 'Dolmabahçe Palace', 0.5, 2],
    ['BJK', 'Beşiktaş football match', 0.5, 2, 'pm'],
  ],
  ortakoy: [
    ['ORT', 'Ortaköy Mosque & kumpir', 0.5, 2],
    ['RUM', 'Rumeli Fortress', 0.5, 2],
    ['BEB', 'Bebek', 0.5, 2],
  ],
  balat: [
    ['BAL', 'Balat & Fener colourful streets', 0.5, 2],
    ['CHO', 'Chora (Kariye) mosaics', 0.5, 2],
    ['EYU', 'Eyüp Sultan & Pierre Loti hill', 0.5, 2],
  ],
  walls: [['WAL', 'Theodosian Walls', 0.5, 2]],
  kadikoy: [
    ['KAD', 'Kadıköy market', 0.5, 2],
    ['MOD', 'Moda seaside', 0.5, 2, 'pm'],
  ],
  uskudar: [
    ['USK', 'Üsküdar', 0.5, 2],
    ['MAI', "Maiden's Tower", 0.5, 2],
    ['CAM', 'Çamlıca Hill & Mosque', 0.5, 2],
    ['BEY', 'Beylerbeyi Palace', 0.5, 2],
  ],
  istAirport: [['IST', 'Istanbul Airport', 0.5, 2]],
  sawAirport: [['SAW', 'Sabiha Gökçen Airport', 0.5, 2]],
  princes: [['PRI', "Princes' Islands (Büyükada)", 1, 2]],
  bosphorus: [['BOS', 'Full Bosphorus cruise to Anadolu Kavağı', 1, 2]],
  belgrade: [['BEL', 'Belgrade Forest', 1, 2]],
  sile: [['SIL', 'Şile & the Black Sea coast', 1, 2]],
  sapanca: [['SAP', 'Sapanca lake & Maşukiye', 1, 2]],
  bursa: [['BUR', 'Bursa & Uludağ', 1, 2]],
  iznik: [['IZN', 'İznik tiles & walls', 1, 2]],
  yalova: [['YAL', 'Yalova thermal springs', 1, 2]],
  edirne: [['EDI', 'Edirne Selimiye Mosque', 1, 2]],
  gallipoli: [['GLP', 'Gallipoli battlefields', 1, 2]],
  cappadocia: [['CAP', 'Cappadocia by air', 1, 2]],
  transport: [
    ['$BF', 'Bosphorus ferry', 0.5, 2],
    ['$MR', 'Marmaray rail tunnel', 0.5, 2],
    ['$FY', 'Fast ferry from Yenikapı', 0.5, 2],
  ],
};

export const links = [
  // the old city
  ['sultanahmet', 'topkapi'], ['HIP', 'GBZ'], ['CIS', 'CEM'], ['SEM', 'GUL'], ['SEM', 'SPB'],
  ['BAL', 'SUL'], ['WAL', 'CHO'],
  // across the Golden Horn
  ['SPB', 'KAR'], ['GAL', 'ISK'], ['PER', 'ISK'], ['TAK', 'DOL'], ['BJK', 'ORT'],
  // the Asian shore
  ['USK', 'KAD'],
  ['$BF', 'SPB'], ['$BF', 'KAR'], ['$BF', 'DOL'], ['$BF', 'ORT'], ['$BF', 'USK'], ['$BF', 'KAD'],
  ['$MR', 'GUL'], ['$MR', 'USK'], ['$MR', 'KAD'],
  // airports and day trips
  ['IST', 'TAK'], ['IST', 'CAP'], ['SAW', 'KAD'], ['SAW', 'CAP'],
  ['PRI', 'KAD'], ['PRI', 'KAR'], ['BOS', 'SPB'], ['BOS', 'USK'], ['BEL', 'RUM'], ['SIL', 'CAM'], ['SAP', 'SAW'],
  ['$FY', 'HIP'], ['$FY', 'BUR'], ['$FY', 'YAL'], ['YAL', 'IZN'], ['IZN', 'BUR'], ['EDI', 'WAL'], ['GLP', 'WAL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
