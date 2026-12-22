// The Norse Atlantic (1000) journey deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// journey under Europe and North America.
// Norway to Iceland, Greenland and Vinland around the year 1000, when Leif Erikson sailed west. L'Anse aux Meadows in
// Newfoundland is the only Norse site found in the Americas; how far beyond it they went is still argued over.
// Sources: Grænlendinga saga; Eiríks saga rauða; Íslendingabók; the excavations at L'Anse aux Meadows.
import { makeJourney } from './routelib.mjs';

export const meta = {
  className: 'NorseAtlanticDeck',
  title: 'The Norse Atlantic',
  kind: 'journey',
  countries: ['NOR', 'ISL', 'GRL', 'CAN'],
  tileSet: 'NorseAtlantic',
  era: 'then',
  year: 1000,
  summary: 'not balanced yet',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Western Norway', days: 2, full: [], places: [
      p('KNG', 'King Olaf Tryggvason\'s court'), p('NID', 'Nidaros'), p('FJD', 'The fjord farms'),
      p('BLD', 'The boatbuilders'), p('THG', 'The Gulating assembly'), p('STF', 'Stockfish drying racks'),
      p('FST', 'A feast in the longhouse', 'pm'), p('BAP', 'A Christian baptism'), g('SHT', 'Hernar, the setting-out point'), g('BRG', 'The Bergen coast'),
    ],
  },
  {
    name: 'Iceland', days: 2, full: [], places: [
      p('ALT', 'The Althing at Thingvellir'), p('LAW', 'The law rock'), p('CNV', 'Iceland turns Christian'),
      p('GYS', 'The hot springs'), p('LHS', 'A turf longhouse'), p('SAG', 'Saga telling', 'pm'),
      p('HKL', 'Hekla'), p('SHE', 'Sheep on the hills'), g('BRF', 'Breiðafjörður'), g('EYR', 'Eyrar harbour'),
    ],
  },
  {
    name: 'Greenland', days: 2, full: [], places: [
      p('BRT', 'Brattahlíð, Erik\'s farm'), p('THJ', 'Thjodhild\'s church'), p('GRD', 'Garðar'),
      p('WSE', 'The Western Settlement'), p('WAL', 'Walrus ivory hunt'), p('NRS', 'The northern hunting grounds'),
      p('HLL', 'Erik\'s hall', 'pm'), p('ICE', 'The ice fjord'), g('ESF', 'Eiriksfjord'), g('HRJ', 'Herjolfsnes'),
    ],
  },
  {
    name: 'Vinland', days: 2, full: [], places: [
      p('LAM', 'L\'Anse aux Meadows'), p('HUT', 'The turf halls'), p('SMT', 'The smithy'),
      p('GRP', 'Wild grapes'), p('BTN', 'Butternuts from the south'), p('SKR', 'Meeting the Skrælings'),
      p('SAL', 'Salmon in the river'), p('TRE', 'Timber for Greenland'), g('LFB', 'Leifsbúðir'), g('BAY', 'Épaves Bay'),
    ],
  },
];

export const travel = [
  ['$FAR', 'By the Faroes', 'SHT', 'EYR', 2],
  ['$OPN', 'Across open sea', 'BRG', 'BRF', 2],
  ['$GRN', 'West to Greenland', 'BRF', 'ESF', 2],
  ['$IRM', 'Round Cape Farewell', 'EYR', 'HRJ', 2],
  ['$HEL', 'By Helluland and Markland', 'ESF', 'LFB', 2],
  ['$LBR', 'Down the Labrador coast', 'HRJ', 'BAY', 2],
];

export const weather = [
  ['~FOG', 'Hafvilla, the sea fog', 6],
  ['~ICE', 'Pack ice', 9],
];

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
