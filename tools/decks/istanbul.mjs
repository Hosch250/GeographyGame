// Istanbul destination deck. Europe and Asia across the Bosphorus: the ferries and the Marmaray rail tunnel are
// transport between the shores, and the fast ferry from Yenikapı crosses the Sea of Marmara to Bursa and Yalova.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'IstanbulDeck',
  title: 'Istanbul',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 1.16, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  sultanahmet: [
    ['HAG', 'Hagia Sophia', 0.5, 2],
    ['BLU', 'Blue Mosque', 0.5, 2],
    ['CIS', 'Basilica Cistern', 0.5, 2],
    ['HIP', 'Hippodrome', 0.5, 2],
    ['LHS', 'Little Hagia Sophia', 0.5, 2],
    ['TIA', 'Turkish and Islamic Arts Museum', 0.5, 2],
    ['ARA', 'Arasta Bazaar', 0.5, 2],
    ['MOS', 'Great Palace Mosaic Museum', 0.5, 2],
    ['KOF', 'Sultanahmet köfte', 0.5, 2],
  ],
  topkapi: [
    ['TOP', 'Topkapı Palace', 0.5, 2],
    ['GUL', 'Gülhane Park', 0.5, 2],
    ['ARC', 'Istanbul Archaeology Museums', 0.5, 2],
    ['SOG', 'Soğukçeşme Street', 0.5, 2],
  ],
  sirkeci: [
    ['SEM', 'Whirling dervishes (Hodjapasha)', 0.5, 1, 'pm'],
    ['SIR', 'Sirkeci station', 0.5, 2],
    ['HOC', 'Hocapaşa food street', 0.5, 1],
    ['BEK', 'Balık ekmek at Eminönü', 0.5, 1],
  ],
  bazaars: [
    ['GBZ', 'Grand Bazaar', 0.5, 2],
    ['SPB', 'Spice Bazaar', 0.5, 2],
    ['SUL', 'Süleymaniye Mosque', 0.5, 2],
    ['RUS', 'Rüstem Paşa Mosque', 0.5, 2],
    ['CEM', 'Çemberlitaş Hammam', 0.5, 2],
    ['VAL', 'Büyük Valide Han rooftop', 0.5, 2],
    ['MAH', 'Mahmutpaşa market', 0.5, 2],
    ['SEH', 'Şehzade Mosque', 0.5, 2],
    ['VLN', 'Valens Aqueduct', 0.5, 2],
  ],
  galata: [
    ['GAL', 'Galata Tower', 0.5, 2],
    ['KAR', 'Karaköy & Galata Bridge fishermen', 0.5, 2],
    ['ISM', 'Istanbul Modern', 0.5, 2],
    ['PER', 'Pera Museum', 0.5, 2],
    ['SAL', 'SALT Galata', 0.5, 2],
    ['KAM', 'Kamondo Stairs', 0.5, 2],
    ['BAK', 'Karaköy baklava', 0.5, 2],
  ],
  beyoglu: [
    ['ISK', 'İstiklal Avenue & the nostalgic tram', 0.5, 2],
    ['TAK', 'Taksim Square', 0.5, 2],
    ['MEY', 'Meyhane dinner in Asmalımescit', 0.5, 1, 'pm'],
    ['CUK', 'Çukurcuma antiques', 0.5, 2],
    ['CIH', 'Cihangir cafés', 0.5, 2],
    ['INN', 'Museum of Innocence', 0.5, 2],
  ],
  besiktas: [
    ['DOL', 'Dolmabahçe Palace', 0.5, 2],
    ['BJK', 'Beşiktaş football match', 0.5, 1, 'pm'],
    ['NAV', 'Naval Museum', 0.5, 1],
    ['YIL', 'Yıldız Park', 0.5, 1],
  ],
  ortakoy: [
    ['ORT', 'Ortaköy Mosque & kumpir', 0.5, 1],
    ['RUM', 'Rumeli Fortress', 0.5, 1],
    ['BEB', 'Bebek', 0.5, 1],
    ['ARN', 'Arnavutköy', 0.5, 1],
  ],
  balat: [
    ['BAL', 'Balat & Fener colourful streets', 0.5, 1],
    ['CHO', 'Chora (Kariye) mosaics', 0.5, 1],
    ['EYU', 'Eyüp Sultan & Pierre Loti hill', 0.5, 1],
    ['FEN', 'Greek Orthodox Patriarchate', 0.5, 1],
    ['BUL', 'Bulgarian Iron Church', 0.5, 1],
  ],
  walls: [['WAL', 'Theodosian Walls', 0.5, 1]],
  kadikoy: [
    ['KAD', 'Kadıköy market', 0.5, 1],
    ['MOD', 'Moda seaside', 0.5, 1, 'pm'],
    ['BAG', 'Bağdat Avenue', 0.5, 1],
  ],
  uskudar: [
    ['USK', 'Üsküdar', 0.5, 2],
    ['MAI', "Maiden's Tower", 0.5, 1],
    ['CAM', 'Çamlıca Hill & Mosque', 0.5, 2],
    ['BEY', 'Beylerbeyi Palace', 0.5, 1],
    ['KUZ', 'Kuzguncuk', 0.5, 1],
  ],
  istAirport: [['IST', 'Istanbul Airport', 0.5, 1]],
  sawAirport: [['SAW', 'Sabiha Gökçen Airport', 0.5, 1]],
  princes: [['PRI', "Princes' Islands (Büyükada)", 1, 1]],
  bosphorus: [['BOS', 'Full Bosphorus cruise to Anadolu Kavağı', 1, 1]],
  belgrade: [['BEL', 'Belgrade Forest', 1, 1]],
  sile: [['SIL', 'Şile & the Black Sea coast', 1, 1]],
  sapanca: [['SAP', 'Sapanca lake & Maşukiye', 1, 1]],
  bursa: [['BUR', 'Bursa & Uludağ', 1, 1]],
  iznik: [['IZN', 'İznik tiles & walls', 1, 1]],
  yalova: [['YAL', 'Yalova thermal springs', 1, 1]],
  edirne: [['EDI', 'Edirne Selimiye Mosque', 1, 1]],
  gallipoli: [['GLP', 'Gallipoli battlefields', 1, 1]],
  cappadocia: [['CAP', 'Cappadocia by air', 1, 1]],
  transport: [
    ['$FY', 'Fast ferry from Yenikapı', 0.5, 1],
    ['$T1', 'T1 tram', 0.5, 2],
    ['$M2', 'M2 metro', 0.5, 2],
    ['$FUN', 'Kabataş funicular', 0.5, 1],
    ['$MAR', 'Marmaray', 0.5, 2],
    ['$BF', 'Bosphorus ferry', 0.5, 2],
    ['$BAL', 'Bus along the Golden Horn', 0.5, 2],
    ['$M11', 'M11 airport metro', 0.5, 2],
    ['$IZB', 'Bus to İznik', 0.5, 1],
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
  // airports and day trips
  ['IST', 'TAK'], ['IST', 'CAP'], ['SAW', 'KAD'], ['SAW', 'CAP'],
  ['PRI', 'KAD'], ['PRI', 'KAR'], ['BOS', 'SPB'], ['BOS', 'USK'], ['BEL', 'RUM'], ['SIL', 'CAM'], ['SAP', 'SAW'],
  ['$FY', 'HIP'], ['$FY', 'BUR'], ['$FY', 'YAL'], ['YAL', 'IZN'], ['IZN', 'BUR'], ['EDI', 'WAL'], ['GLP', 'WAL'],
  // retune: transport lines and new links
  ['$T1', 'sultanahmet'], ['$T1', 'topkapi'], ['$T1', 'sirkeci'], ['$T1', 'bazaars'], ['$T1', 'galata'], ['$T1', 'besiktas'], ['$M2', 'bazaars'],
  ['$M2', 'galata'], ['$M2', 'beyoglu'], ['$FUN', 'beyoglu'], ['$FUN', 'besiktas'], ['$MAR', 'sirkeci'], ['$MAR', 'uskudar'], ['$MAR', 'kadikoy'],
  ['$BF', 'sirkeci'], ['$BF', 'galata'], ['$BF', 'besiktas'], ['$BF', 'kadikoy'], ['$BF', 'uskudar'], ['$BF', 'ortakoy'], ['$BAL', 'sirkeci'],
  ['$BAL', 'balat'], ['$BAL', 'walls'], ['$M11', 'IST'], ['$M11', 'besiktas'], ['$M11', 'beyoglu'],
  // retune: transport lines and new links
  ['$IZB', 'SIR'], ['$IZB', 'IZN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
