// Nara (752) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Japan's old provinces. Not balanced yet.
// Heijō-kyō the year the Great Buddha of Tōdai-ji was dedicated, with an Indian monk painting its eyes before 10,000
// monks: the palace, the grid of avenues, the great temples, and treasures from the Silk Road in the Shōsōin.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Nara752Deck',
  title: 'Nara',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 4.7 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 752,
};

export const areas = {
  palace: [
    ['DAI', 'The Daigokuden', 0.5, 4], ['SZK', 'The Suzaku gate', 0.5, 4], ['CHO', 'The state halls', 0.5, 4],
    ['GRD', 'The East Palace garden', 0.5, 4], ['AUD', 'A court audience', 0.5, 3, 'am'], ['MOK', 'Wooden tablets', 0.5, 4],
  ],
  todaiji: [
    ['DBT', 'The Great Buddha', 0.5, 4], ['EYE', 'The eye-opening ceremony', 0.5, 3, 'am'], ['DBD', 'The Great Buddha Hall', 0.5, 4],
    ['PAG', 'The seven-storey pagodas', 0.5, 4], ['SSN', 'The Shōsōin treasures', 0.5, 4], ['NGT', 'The Nigatsu-dō', 0.5, 4],
  ],
  kofukuji: [
    ['KFK', 'Kōfuku-ji', 0.5, 4], ['ASH', 'The Ashura statue', 0.5, 4], ['SRP', 'Sarusawa pond', 0.5, 4],
    ['KSG', 'Kasuga shrine', 0.5, 4], ['DER', 'The sacred deer', 0.5, 4],
  ],
  avenue: [
    ['SZO', 'Suzaku avenue', 0.5, 4], ['EMK', 'The East Market', 0.5, 4, 'am'], ['WMK', 'The West Market', 0.5, 4, 'am'],
    ['COI', 'Wadō coins', 0.5, 4], ['STR', 'Silk Road goods', 0.5, 4], ['RSM', 'The Rashōmon gate', 0.5, 4],
  ],
  westTemples: [
    ['YKS', 'Yakushi-ji', 0.5, 3], ['TSD', 'Tōshōdai-ji site', 0.5, 4], ['SDJ', 'Saidai-ji', 0.5, 4],
    ['HKJ', 'Hokke-ji', 0.5, 4], ['GKJ', 'Gangō-ji', 0.5, 4],
  ],
  court: [
    ['MNY', 'Poems for the Man\'yōshū', 0.5, 3, 'pm'], ['GKG', 'Gagaku court music', 0.5, 3, 'pm'], ['BGK', 'Bugaku dance', 0.5, 3, 'pm'],
    ['SMT', 'Sumo at court', 0.5, 4], ['MNS', 'A noble\'s mansion', 0.5, 4], ['TNG', 'Tang envoys', 0.5, 4],
  ],
  dayTrips: [
    ['HRY', 'Hōryū-ji', 1, 3], ['ASK', 'The old capital at Asuka', 1, 3], ['YSN', 'Mount Yoshino', 1, 3], ['MWA', 'Mount Miwa', 1, 3],
    ['NNI', 'Naniwa port', 1, 3], ['TKM', 'The Takamatsuzuka tombs', 1, 3], ['ISE', 'Ise shrine', 1, 3],
    ['KZU', 'Kuni-kyō ruins', 1, 3],
  ],
  transport: [
    ['$OXC', 'An ox cart', 0.5, 4], ['$HRS', 'A post horse', 0.5, 4], ['$RVR', 'A boat on the Yamato river', 0.5, 3],
  ],
};

export const links = [
  ['palace', 'avenue'], ['palace', 'court'], ['avenue', 'westTemples'], ['avenue', 'kofukuji'], ['kofukuji', 'todaiji'],
  ['court', 'kofukuji'], ['avenue', 'court'],
  ['$OXC', 'palace'], ['$OXC', 'todaiji'], ['$OXC', 'westTemples'], ['$OXC', 'HRY'], ['$OXC', 'KZU'], ['$HRS', 'ASK'], ['$HRS', 'YSN'],
  ['$HRS', 'MWA'], ['$HRS', 'TKM'], ['$HRS', 'ISE'], ['$RVR', 'NNI'], ['$RVR', 'HRY'], ['$RVR', 'avenue'],
  ['ASK', 'TKM'], ['ASK', 'YSN'], ['HRY', 'NNI'], ['$HRS', 'palace'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
