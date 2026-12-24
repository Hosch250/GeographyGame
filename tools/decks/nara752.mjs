// Nara (752) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Japan's old provinces. Not balanced yet.
// Heijō-kyō the year the Great Buddha of Tōdai-ji was dedicated, with an Indian monk painting its eyes before 10,000
// monks: the palace, the grid of avenues, the great temples, and treasures from the Silk Road in the Shōsōin.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Nara752Deck',
  title: 'Nara',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 0.98, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 752,
};

export const areas = {
  palace: [
    ['DAI', 'The Daigokuden', 0.5, 2], ['SZK', 'The Suzaku gate', 0.5, 2], ['CHO', 'The state halls', 0.5, 2],
    ['GRD', 'The East Palace garden', 0.5, 2], ['AUD', 'A court audience', 0.5, 1, 'am'], ['MOK', 'Wooden tablets', 0.5, 2],
  ],
  todaiji: [
    ['DBT', 'The Great Buddha', 0.5, 1], ['EYE', 'The eye-opening ceremony', 0.5, 1, 'am'], ['DBD', 'The Great Buddha Hall', 0.5, 2],
    ['PAG', 'The seven-storey pagodas', 0.5, 2], ['SSN', 'The Shōsōin treasures', 0.5, 1], ['NGT', 'The Nigatsu-dō', 0.5, 2],
  ],
  kofukuji: [
    ['KFK', 'Kōfuku-ji', 0.5, 1], ['ASH', 'The Ashura statue', 0.5, 1], ['SRP', 'Sarusawa pond', 0.5, 2],
    ['KSG', 'Kasuga shrine', 0.5, 1], ['DER', 'The sacred deer', 0.5, 2],
  ],
  avenue: [
    ['SZO', 'Suzaku avenue', 0.5, 2], ['EMK', 'The East Market', 0.5, 1, 'am'], ['WMK', 'The West Market', 0.5, 1, 'am'],
    ['COI', 'Wadō coins', 0.5, 2], ['STR', 'Silk Road goods', 0.5, 1], ['RSM', 'The Rashōmon gate', 0.5, 1],
    ['DAJ', 'Daian-ji', 0.5, 2],
  ],
  westTemples: [
    ['YKS', 'Yakushi-ji', 0.5, 1], ['TSD', 'Tōshōdai-ji site', 0.5, 1], ['SDJ', 'Saidai-ji', 0.5, 1],
    ['HKJ', 'Hokke-ji', 0.5, 1], ['GKJ', 'Gangō-ji', 0.5, 1],
  ],
  court: [
    ['MNY', 'Poems for the Man\'yōshū', 0.5, 1, 'pm'], ['GKG', 'Gagaku court music', 0.5, 1, 'pm'], ['BGK', 'Bugaku dance', 0.5, 1, 'pm'],
    ['SMT', 'Sumo at court', 0.5, 2], ['MNS', 'A noble\'s mansion', 0.5, 2], ['TNG', 'Tang envoys', 0.5, 1],
  ],
  dayTrips: [
    ['HRY', 'Hōryū-ji', 1, 2], ['ASK', 'The old capital at Asuka', 1, 2], ['YSN', 'Mount Yoshino', 1, 2], ['MWA', 'Mount Miwa', 1, 2],
    ['NNI', 'Naniwa port', 1, 2], ['ISE', 'Ise shrine', 1, 2],
    ['KZU', 'Kuni-kyō ruins', 1, 2],
    ['TMD', 'Taima-dera', 1, 2],
    ['ISO', 'The Isonokami shrine', 1, 2],
    ['HAS', 'Hase-dera', 1, 2],
  ],
  eastHills: [
    ['SYJ', 'Shin-Yakushi-ji', 0.5, 1],
    ['HKD', 'The Hokke-dō', 0.5, 1],
    ['MKS', 'Mount Mikasa', 0.5, 1],
  ],
  north: [
    ['SKK', 'The Saki tombs', 0.5, 1],
  ],
  naniwaTown: [
    ['STJ', 'Shitennō-ji', 0.5, 1],
  ],
  horyujiTown: [
    ['CGJ', 'Chūgū-ji', 0.5, 1],
  ],
  asukaTown: [
    ['ASD', 'Asuka-dera', 0.5, 2],
  ],
  tkm: [['TKM', 'The Takamatsuzuka tombs', 0.5, 1]],
  ikm: [['IKM', 'Mount Ikoma', 0.5, 1]],
  transport: [
    ['$OXC', 'An ox cart', 0.5, 2], ['$HRS', 'A post horse', 0.5, 2], ['$RVR', 'A boat on the Yamato river', 0.5, 2],
    ['$YMB', 'The Yamanobe road', 0.5, 2],
  ],
};

export const links = [
  ['SZK', 'SZO'], ['GRD', 'COI'], ['DAI', 'GKG'], ['CHO', 'SMT'], ['WMK', 'YKS'], ['SZO', 'TSD'], ['DAJ', 'SRP'],
  ['EMK', 'KFK'], ['DER', 'PAG'], ['ASH', 'EYE'], ['BGK', 'DER'], ['MNS', 'SRP'], ['SZO', 'MNS'], ['COI', 'MNY'],
  ['$OXC', 'GRD'], ['$OXC', 'PAG'], ['$OXC', 'GKJ'], ['$OXC', 'HRY'], ['$OXC', 'KZU'], ['$HRS', 'ASK'], ['$HRS', 'YSN'],
  ['$HRS', 'MWA'], ['$HRS', 'TKM'], ['$HRS', 'ISE'], ['$RVR', 'NNI'], ['$RVR', 'HRY'], ['$RVR', 'RSM'], ['ASK', 'TKM'],
  ['ASK', 'YSN'], ['HRY', 'NNI'], ['$HRS', 'SZK'], ['HKD', 'NGT'], ['SYJ', 'PAG'], ['HKD', 'DER'], ['SYJ', 'KSG'],
  ['SKK', 'AUD'], ['STJ', 'NNI'], ['STJ', '$RVR'], ['CGJ', 'HRY'], ['CGJ', '$RVR'], ['ASD', 'ASK'], ['ASD', 'TKM'],
  ['IKM', 'STJ'], ['IKM', '$HRS'], ['TMD', 'ASD'], ['TMD', '$OXC'], ['ISO', 'MWA'], ['ISO', '$OXC'], ['HAS', 'MWA'],
  ['HAS', '$HRS'], ['DAJ', '$OXC'],
  // retune: transport lines and new links
  ['EYE', 'BGK'], ['DBT', 'BGK'], ['DBD', 'BGK'], ['MOK', 'GKG'], ['CHO', 'GKG'], ['AUD', 'GKG'], ['MOK', 'TNG'],
  ['AUD', 'SMT'], ['DAI', 'SMT'], ['GRD', 'MNS'], ['MOK', 'MNY'], ['GRD', 'MNY'],
  // retune: transport lines and new links
  ['YSN', 'ASD'], ['KZU', 'SKK'], ['ISE', 'HAS'], ['$YMB', 'SYJ'], ['$YMB', 'ISO'], ['$YMB', 'MWA'], ['$YMB', 'HAS'],
  ['$YMB', 'ASD'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
