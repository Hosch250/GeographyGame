// The Royal Road (500 BC) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// journey under Achaemenid Persia.
// Darius's road from Sardis to Susa: 111 royal stations over about 2,500 km, a three-month walk, or about a week for
// the king's relay riders. Herodotus describes it stage by stage.
// Source: Herodotus 5.52–54, 8.98. Its route east of the Halys is uncertain.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'RoyalRoadDeck',
  title: 'The Royal Road',
  kind: 'journey',
  countries: ['TUR', 'IRQ', 'IRN'],
  tileSet: 'RoyalRoad',
  era: 'then',
  year: -500,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.66); a game averages 34 rounds and 19.4 tiles put back (1,000 games, seed 11, 4 players)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Sardis', days: 2, full: [], places: [
      p('ACR', 'The acropolis'), p('PCT', 'Panning gold in the Pactolus'), p('ART', 'The temple of Artemis'),
      p('SAT', 'The satrap\'s palace'), p('MNT', 'The royal mint'), p('BZR', 'The Lydian market'),
      p('BIN', 'The royal tombs of Bin Tepe'), p('PRK', 'A Persian paradise garden'), g('ROD', 'The first royal station'), g('HRM', 'The Hermus road'),
    ],
  },
  {
    name: 'Cappadocia', days: 2, full: [], places: [
      p('HLY', 'The gates of the Halys'), p('PTR', 'Pteria'), p('GDN', 'Gordion'),
      p('HRS', 'Cappadocian horses'), p('FRT', 'The guard fort'), p('CVE', 'Cave dwellings'),
      p('MZC', 'Mazaca'), p('SAL', 'The salt lake'), g('CLG', 'The Cilician gates'), g('EUP', 'The Euphrates crossing'),
    ],
  },
  {
    name: 'Arbela', days: 2, full: [], places: [
      p('CTD', 'The citadel'), p('ISH', 'The temple of Ishtar'), p('NNV', 'The ruins of Nineveh'),
      p('ZAB', 'The two Zab rivers'), p('BHS', 'The Behistun inscription'), p('ARM', 'Armenian traders'),
      p('PLM', 'Date palms'), p('WHL', 'The royal storehouse'), g('TGR', 'The Tigris ferry'), g('GYN', 'The Gyndes'),
    ],
  },
  {
    name: 'Susa', days: 2, full: [], places: [
      p('APD', 'The Apadana'), p('GTE', 'The gate of Darius'), p('STA', 'The statue of Darius'),
      p('FRZ', 'The archers\' frieze'), p('TRS', 'The treasury'), p('AUD', 'An audience with the king', 'pm'),
      p('ELA', 'The Elamite acropolis'), p('SHR', 'The Shaur river palace'), g('CHO', 'The Choaspes'), g('KNG', 'The king\'s gate'),
    ],
  },
];

export const travel = [
  ['$ANG', 'The royal relay riders', 'ROD', 'CLG', 2],
  ['$PHR', 'Through Phrygia', 'HRM', 'EUP', 2],
  ['$ARM', 'Through Armenia', 'EUP', 'TGR', 2],
  ['$MAT', 'Through Matiene', 'CLG', 'GYN', 2],
  ['$CSS', 'Into Cissia', 'TGR', 'CHO', 2],
  ['$ZGR', 'Along the Zagros foothills', 'GYN', 'KNG', 2],
];

export const weather = [
  ['~DST', 'Dust storm', 9],
  ['~FLD', 'Spring flood', 6],
];

export const icons = {
  ACR: '🏰', PCT: '🪙', ART: '🛕', SAT: '🏛️', MNT: '🪙', BZR: '🧺', BIN: '⛰️', PRK: '🌳', ROD: '🛣️', HRM: '🌊',
  HLY: '🚪', PTR: '🏰', GDN: '🏛️', HRS: '🐎', FRT: '🏰', CVE: '🕳️', MZC: '🏘️', SAL: '🧂', CLG: '⛰️', EUP: '⛴️',
  CTD: '🏰', ISH: '🛕', NNV: '🧱', ZAB: '🌊', BHS: '🪨', ARM: '🧺', PLM: '🌴', WHL: '📦', TGR: '⛴️', GYN: '🌊',
  APD: '🏛️', GTE: '🚪', STA: '🗿', FRZ: '🏹', TRS: '💰', AUD: '👑', ELA: '🏰', SHR: '🏛️', CHO: '💧', KNG: '🚪',
  $ANG: '🏇', $PHR: '🛣️', $ARM: '🛣️', $MAT: '🛣️', $CSS: '🛣️', $ZGR: '⛰️', '~DST': '🌪️', '~FLD': '🌊',
};

// For the Guidebook. Herodotus describes the road Darius kept from Sardis to Susa: 111 stations, about 13,500 stades,
// three months on foot.
export const history = {
  ACR: { now: 'Sart, Turkey', src: 'Herodotus 1.84', text: 'The citadel of the old Lydian kings, taken by Cyrus in 546 BC.' },
  PCT: { now: 'Sart, Turkey', src: 'Herodotus 5.101', text: 'The Pactolus river carried gold dust through the market place.' },
  ART: { now: 'Sart, Turkey', src: 'Herodotus 5.102', text: 'The temple of the goddess Cybebe, burned by Ionian rebels in 499 BC. The great temple of Artemis seen today is later.' },
  SAT: { now: 'Sart, Turkey', src: 'Herodotus 5.25', text: 'Seat of the Persian governor, Artaphernes, Darius\'s brother.' },
  MNT: { now: 'Sart, Turkey', src: 'Herodotus 1.94', text: 'The Lydians, Herodotus says, were the first to strike coins of gold and silver.' },
  BZR: { now: 'Sart, Turkey', src: 'Herodotus 5.101', text: 'The market place by the river.' },
  BIN: { now: 'Near Sart, Turkey', src: 'Herodotus 1.93', text: 'Great burial mounds of the Lydian kings; Alyattes\'s was the largest work in Lydia.' },
  PRK: { now: 'Western Turkey', src: 'Xenophon, Oeconomicus 4.20–25', text: 'Persian nobles laid out walled parks of trees and game, the paradeisos.' },
  ROD: { now: 'Sart, Turkey', src: 'Herodotus 5.52', text: 'Royal stations with fine inns stood all along the road.' },
  HRM: { now: 'The Gediz valley, Turkey', src: 'Herodotus 5.52', text: 'The road east followed the Hermus valley.' },
  HLY: { now: 'The Kızılırmak, Turkey', src: 'Herodotus 5.52', text: 'At the Halys river were gates that had to be passed, and a strong guard post.' },
  PTR: { now: 'Kerkenes Dağ, Turkey', src: 'Herodotus 1.76', text: 'A city where Croesus fought Cyrus, then destroyed.', debated: 'Its site is debated; Kerkenes Dağ is the leading candidate.', where: true },
  GDN: { now: 'Yassıhüyük, Turkey', src: 'Herodotus 1.14', text: 'The old Phrygian capital, home of King Midas.' },
  HRS: { now: 'Cappadocia, Turkey', src: 'Strabo 11.13.8', text: 'Cappadocia paid part of its tribute in horses.' },
  FRT: { now: 'Central Turkey', src: 'Herodotus 5.52', text: 'Guard posts watched the road.' },
  CVE: { now: 'Cappadocia, Turkey', src: 'Xenophon, Anabasis 4.5.25', text: 'People dug homes into the soft volcanic rock. Most of Cappadocia\'s cave dwellings are much later.' },
  MZC: { now: 'Kayseri, Turkey', src: 'Strabo 12.2.7', text: 'The chief town of Cappadocia, under Mount Argaeus.' },
  SAL: { now: 'Tuz Gölü, Turkey', src: 'Strabo 12.5.4', text: 'A great salt lake on the plateau.' },
  CLG: { now: 'Gülek pass, Turkey', src: 'Herodotus 5.52', text: 'Two gates and two guard posts on the border of Cilicia.' },
  EUP: { now: 'The Euphrates, Turkey', src: 'Herodotus 5.52', text: 'The road crossed the Euphrates by boat.' },
  CTD: { now: 'Erbil, Iraq', src: 'Arrian, Anabasis 3.15', text: 'Arbela, an ancient city on its mound, one of the oldest lived-in places in the world.' },
  ISH: { now: 'Erbil, Iraq', src: 'Assyrian royal inscriptions', text: 'A famous temple of Ishtar of Arbela.' },
  NNV: { now: 'Mosul, Iraq', src: 'Xenophon, Anabasis 3.4.10', text: 'The ruins of the Assyrian capital, sacked in 612 BC.' },
  ZAB: { now: 'Northern Iraq', src: 'Herodotus 5.52', text: 'Rivers that had to be crossed by boat.' },
  BHS: { now: 'Bisotun, Iran', src: 'The Behistun inscription', text: 'Darius carved his victories in three languages on a cliff around 520 BC, on the road to Ecbatana.' },
  ARM: { now: 'Northern Iraq', src: 'Herodotus 1.194', text: 'Armenians floated wine down the river in round boats of hide.' },
  PLM: { now: 'Iraq', src: 'Herodotus 1.193', text: 'Date palms gave bread, wine and honey.' },
  WHL: { now: 'Northern Iraq', src: 'Persepolis Fortification Tablets', text: 'Travellers with a royal pass drew rations at storehouses on the road.' },
  TGR: { now: 'The Tigris, Iraq', src: 'Herodotus 5.52', text: 'The road crossed the Tigris by ferry.' },
  GYN: { now: 'The Diyala, Iraq', src: 'Herodotus 1.189', text: 'When a sacred horse drowned in it, Cyrus punished the river by splitting it into 360 channels.' },
  APD: { now: 'Shush, Iran', src: 'Darius\'s foundation charter (DSf)', text: 'Darius\'s great columned audience hall, built with materials from across the empire.' },
  GTE: { now: 'Shush, Iran', src: 'Perrot, The Palace of Darius at Susa', text: 'A monumental gatehouse.' },
  STA: { now: 'Shush, Iran', src: 'Perrot, The Palace of Darius at Susa', text: 'A statue of Darius made in Egypt, found in 1972.' },
  FRZ: { now: 'Shush, Iran', src: 'Perrot, The Palace of Darius at Susa', text: 'Royal guards in glazed brick, now in the Louvre.' },
  TRS: { now: 'Shush, Iran', src: 'Herodotus 3.96', text: 'The king melted tribute into jars and broke off pieces as he needed them.' },
  AUD: { now: 'Shush, Iran', src: 'Herodotus 5.53', text: 'The road\'s end, where the king received envoys.' },
  ELA: { now: 'Shush, Iran', src: 'Perrot, The Palace of Darius at Susa', text: 'Susa had been the capital of Elam for thousands of years.' },
  SHR: { now: 'Shush, Iran', src: 'Perrot, The Palace of Darius at Susa', text: 'A palace by the river, built a century later.' },
  CHO: { now: 'The Karkheh, Iran', src: 'Herodotus 1.188', text: 'The king drank only water from the Choaspes, carried with him in silver jars.' },
  KNG: { now: 'Shush, Iran', src: 'Herodotus 5.53', text: 'The gate of the royal city.' },
  $ANG: { src: 'Herodotus 8.98', text: 'Relays of riders, one per day\'s stage, carried the king\'s messages: neither snow nor rain nor heat nor night stopped them.' },
  $PHR: { src: 'Herodotus 5.52', text: 'Through Phrygia, 94 parasangs.' },
  $ARM: { src: 'Herodotus 5.52', text: 'Through Armenia.' },
  $MAT: { src: 'Herodotus 5.52', text: 'Through the land of the Matieni.' },
  $CSS: { src: 'Herodotus 5.52', text: 'Into Cissia, Susa\'s country.' },
  $ZGR: { src: 'Herodotus 5.52', text: 'Along the foot of the mountains.' },
  '~DST': { src: 'Herodotus 3.26', text: 'Desert storms could bury whole armies, Herodotus claims. It locks day 9 until the next turn of whoever drew it.' },
  '~FLD': { src: 'Herodotus 1.193', text: 'Rivers swollen with spring melt. It locks day 6 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  'CLG': 2, 'EUP': 2, 'GYN': 2, 'TGR': 2, 'CHO': 2, 'HRM': 2, 'KNG': 2, 'ROD': 2, 'ACR': 2, 'APD': 2,
  'ARM': 2, 'ART': 2, 'AUD': 2, 'BHS': 2, 'BIN': 2, 'BZR': 2, 'CTD': 2, 'CVE': 2, 'ELA': 2, 'FRT': 2,
  'FRZ': 2, 'GDN': 2, 'GTE': 2, 'HLY': 2, 'HRS': 2, 'ISH': 2, 'MNT': 2, 'MZC': 2, 'NNV': 2, 'PCT': 2,
  'PLM': 2, 'PRK': 1, 'PTR': 1, 'SAL': 1, 'SAT': 1, 'SHR': 1, 'STA': 1, 'TRS': 1, 'WHL': 1, 'ZAB': 1,
  '$ANG': 1, '$ARM': 1, '$CSS': 1, '$MAT': 1, '$PHR': 1, '$ZGR': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
