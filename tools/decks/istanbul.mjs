// Istanbul destination deck. Europe and Asia across the Bosphorus: the ferries and the Marmaray rail tunnel are
// transport between the shores, and the fast ferry from Yenikapı crosses the Sea of Marmara to Bursa and Yalova.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'IstanbulDeck',
  title: 'Istanbul',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.74, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  sultanahmet: [
    ['HAG', 'Hagia Sophia', 0.5, 3],
    ['BLU', 'Blue Mosque', 0.5, 3],
    ['CIS', 'Basilica Cistern', 0.5, 3],
    ['HIP', 'Hippodrome', 0.5, 3],
  ],
  topkapi: [
    ['TOP', 'Topkapı Palace', 0.5, 3],
    ['GUL', 'Gülhane Park', 0.5, 3],
    ['ARC', 'Istanbul Archaeology Museums', 0.5, 3],
  ],
  sirkeci: [['SEM', 'Whirling dervishes (Hodjapasha)', 0.5, 2, 'pm']],
  bazaars: [
    ['GBZ', 'Grand Bazaar', 0.5, 3],
    ['SPB', 'Spice Bazaar', 0.5, 3],
    ['SUL', 'Süleymaniye Mosque', 0.5, 3],
    ['RUS', 'Rüstem Paşa Mosque', 0.5, 3],
    ['CEM', 'Çemberlitaş Hammam', 0.5, 3],
  ],
  galata: [
    ['GAL', 'Galata Tower', 0.5, 3],
    ['KAR', 'Karaköy & Galata Bridge fishermen', 0.5, 3],
    ['ISM', 'Istanbul Modern', 0.5, 3],
    ['PER', 'Pera Museum', 0.5, 3],
  ],
  beyoglu: [
    ['ISK', 'İstiklal Avenue & the nostalgic tram', 0.5, 3],
    ['TAK', 'Taksim Square', 0.5, 3],
    ['MEY', 'Meyhane dinner in Asmalımescit', 0.5, 3, 'pm'],
  ],
  besiktas: [
    ['DOL', 'Dolmabahçe Palace', 0.5, 3],
    ['BJK', 'Beşiktaş football match', 0.5, 3, 'pm'],
  ],
  ortakoy: [
    ['ORT', 'Ortaköy Mosque & kumpir', 0.5, 3],
    ['RUM', 'Rumeli Fortress', 0.5, 3],
    ['BEB', 'Bebek', 0.5, 3],
  ],
  balat: [
    ['BAL', 'Balat & Fener colourful streets', 0.5, 3],
    ['CHO', 'Chora (Kariye) mosaics', 0.5, 3],
    ['EYU', 'Eyüp Sultan & Pierre Loti hill', 0.5, 3],
  ],
  walls: [['WAL', 'Theodosian Walls', 0.5, 3]],
  kadikoy: [
    ['KAD', 'Kadıköy market', 0.5, 3],
    ['MOD', 'Moda seaside', 0.5, 2, 'pm'],
  ],
  uskudar: [
    ['USK', 'Üsküdar', 0.5, 3],
    ['MAI', "Maiden's Tower", 0.5, 3],
    ['CAM', 'Çamlıca Hill & Mosque', 0.5, 3],
    ['BEY', 'Beylerbeyi Palace', 0.5, 3],
  ],
  istAirport: [['IST', 'Istanbul Airport', 0.5, 3]],
  sawAirport: [['SAW', 'Sabiha Gökçen Airport', 0.5, 3]],
  princes: [['PRI', "Princes' Islands (Büyükada)", 1, 3]],
  bosphorus: [['BOS', 'Full Bosphorus cruise to Anadolu Kavağı', 1, 3]],
  belgrade: [['BEL', 'Belgrade Forest', 1, 3]],
  sile: [['SIL', 'Şile & the Black Sea coast', 1, 2]],
  sapanca: [['SAP', 'Sapanca lake & Maşukiye', 1, 2]],
  bursa: [['BUR', 'Bursa & Uludağ', 1, 3]],
  iznik: [['IZN', 'İznik tiles & walls', 1, 3]],
  yalova: [['YAL', 'Yalova thermal springs', 1, 3]],
  edirne: [['EDI', 'Edirne Selimiye Mosque', 1, 3]],
  gallipoli: [['GLP', 'Gallipoli battlefields', 1, 3]],
  cappadocia: [['CAP', 'Cappadocia by air', 1, 3]],
  transport: [
    ['$BF', 'Bosphorus ferry', 0.5, 3],
    ['$MR', 'Marmaray rail tunnel', 0.5, 3],
    ['$FY', 'Fast ferry from Yenikapı', 0.5, 3],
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
