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
  summary: 'not balanced yet',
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

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
