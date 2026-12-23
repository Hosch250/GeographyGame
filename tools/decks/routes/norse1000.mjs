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
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.77); a game averages 33 rounds and 18.9 tiles put back (0.1% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

const p = (code, name, only = null) => [code, name, 0.5, 2, only];
const g = (code, name) => [code, name, 0.5, 2, null, true];

export const legs = [
  {
    name: 'Western Norway', days: 2, full: [], places: [
      p('KNG', 'King Olaf Tryggvason\'s court'), p('NID', 'Nidaros'), p('FJD', 'The fjord farms'),
      p('BLD', 'The boatbuilders'), p('THG', 'The Gulating assembly'), p('STF', 'Stockfish drying racks'),
      p('FST', 'A feast in the longhouse', 'pm'), p('MOS', 'The church at Moster'), g('SHT', 'Hernar, the setting-out point'), g('BRG', 'The Bergen coast'),
      p('LAD', 'Lade'), p('SOG', 'The Sognefjord'), p('AVA', 'Avaldsnes'),
    ],
  },
  {
    name: 'Iceland', days: 2, full: [], places: [
      p('ALT', 'The Althing at Thingvellir'), p('LAW', 'The law rock'), p('BOR', 'Borg á Mýrum'),
      p('GYS', 'The hot springs'), p('LHS', 'A turf longhouse'), p('SAG', 'Saga telling', 'pm'),
      p('HKL', 'Hekla'), p('SHE', 'Sheep on the hills'), g('BRF', 'Breiðafjörður'), g('EYR', 'Eyrar harbour'),
      p('SNF', 'Snæfellsjökull'), p('GUD', 'Glaumbær'), p('KOL', 'Kolkuós harbour'),
    ],
  },
  {
    name: 'Greenland', days: 2, full: [], places: [
      p('BRT', 'Brattahlíð, Erik\'s farm'), p('THJ', 'Thjodhild\'s church'), p('GRD', 'Garðar'),
      p('WSE', 'The Western Settlement'), p('WAL', 'Walrus ivory hunt'), p('NRS', 'The northern hunting grounds'),
      p('HLL', 'Erik\'s hall', 'pm'), p('ICE', 'The ice fjord'), g('ESF', 'Eiriksfjord'), g('HRJ', 'Herjolfsnes'),
      p('UNA', 'The warm spring of Uunartoq'), p('EIR', 'Eiriksey'), p('VOL', 'A seeress\'s feast'),
    ],
  },
  {
    name: 'Vinland', days: 2, full: [], places: [
      p('LAM', 'L\'Anse aux Meadows'), p('HUT', 'The turf halls'), p('SMT', 'The smithy'),
      p('GRP', 'Wild grapes'), p('BTN', 'Butternuts from the south'), p('SKR', 'Trading cloth with the Skrælings'),
      p('SAL', 'Salmon in the river'), p('TRE', 'Timber for Greenland'), g('LFB', 'Leifsbúðir'), g('BAY', 'Épaves Bay'),
      p('SFJ', 'Straumfjord'), p('KJA', 'Kjalarnes, Keel Point'), p('HOP', 'Hóp, the tidal lagoon'),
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

export const icons = {
  KNG: '👑', NID: '🏘️', FJD: '🏡', BLD: '🔨', THG: '⚖️', STF: '🐟', FST: '🍖', MOS: '⛪', SHT: '⛵', BRG: '🌊',
  ALT: '⚖️', LAW: '🪨', BOR: '🏠', GYS: '♨️', LHS: '🏠', SAG: '📜', HKL: '🌋', SHE: '🐑', BRF: '🌊', EYR: '⚓',
  BRT: '🏡', THJ: '⛪', GRD: '🏡', WSE: '🏘️', WAL: '🦭', NRS: '🧊', HLL: '🍖', ICE: '🧊', ESF: '🌊', HRJ: '⚓',
  LAM: '🏘️', HUT: '🏠', SMT: '🔨', GRP: '🍇', BTN: '🌰', SKR: '🤝', SAL: '🐟', TRE: '🪵', LFB: '🏠', BAY: '🌊',
  $FAR: '⛵', $OPN: '⛵', $GRN: '⛵', $IRM: '⛵', $HEL: '⛵', $LBR: '⛵', '~FOG': '🌫️', '~ICE': '🧊',
  LAD: '🏠', SOG: '🏞️', AVA: '👑', SNF: '🏔️', GUD: '🏠', KOL: '⚓', UNA: '♨️', EIR: '🏝️', VOL: '🔮', SFJ: '🌊',
  KJA: '🛶', HOP: '🌊',
};

// For the Guidebook. The Saga of the Greenlanders and the Saga of Erik the Red tell this story; L'Anse aux Meadows
// proves the Norse reached America. Wood cut there has been dated to 1021.
export const history = {
  KNG: { now: 'Norway', src: 'Heimskringla, Olaf Tryggvason\'s saga', text: 'King Olaf Tryggvason forced Christianity on Norway and sent missionaries west.' },
  NID: { now: 'Trondheim, Norway', src: 'Heimskringla, Olaf Tryggvason\'s saga', text: 'The town Olaf founded in 997.' },
  FJD: { now: 'Western Norway', src: 'Landnámabók', text: 'Too little farmland drove many to settle new lands.' },
  BLD: { now: 'Western Norway', src: 'Crumlin-Pedersen, Viking-Age Ships', text: 'Ocean-going knarrs carried people, animals and goods.' },
  THG: { now: 'Gulen, Norway', src: 'Gulathing Law', text: 'The law assembly of western Norway.' },
  STF: { now: 'Northern Norway', src: 'Egil\'s saga', text: 'Cod dried in the wind kept for years: food for voyages.' },
  FST: { now: 'Norway', src: 'Heimskringla', text: 'A feast in the longhouse.' },
  MOS: { now: 'Bømlo, Norway', src: 'Snorri, Heimskringla', text: 'Norway\'s first church, built where Olaf Tryggvason landed in 995.' },
  SHT: { now: 'Hernar, Norway', src: 'Landnámabók (Hauksbók)', text: 'Sailing directions say to steer due west from Hernar to reach Greenland.' },
  BRG: { now: 'Bergen coast, Norway', src: 'Landnámabók', text: 'The coast of western Norway.' },
  ALT: { now: 'Þingvellir, Iceland', src: 'Íslendingabók', text: 'Iceland\'s assembly, founded around 930, met here each summer.' },
  LAW: { now: 'Þingvellir, Iceland', src: 'Íslendingabók', text: 'The lawspeaker recited the law from this rock.' },
  BOR: { now: 'Borgarnes, Iceland', src: 'Egil\'s Saga', text: 'The great farm of Egil Skallagrimsson\'s family.' },
  GYS: { now: 'Haukadalur, Iceland', src: 'Byock, Viking Age Iceland', text: 'Hot springs were used for bathing.' },
  LHS: { now: 'Iceland', src: 'Byock, Viking Age Iceland', text: 'Houses of turf on stone footings, warm in winter.' },
  SAG: { now: 'Iceland', src: 'Byock, Viking Age Iceland', text: 'The tales later written down as sagas were told aloud.' },
  HKL: { now: 'Hekla, Iceland', src: 'Thordarson & Larsen, Volcanism in Iceland', text: 'A volcano later called the gateway to hell. Its great eruption came in 1104.' },
  SHE: { now: 'Iceland', src: 'Byock, Viking Age Iceland', text: 'Sheep gave wool, the island\'s main export.' },
  BRF: { now: 'Breiðafjörður, Iceland', src: 'Saga of Erik the Red 2', text: 'Erik the Red sailed from here around 982 to find the land in the west.' },
  EYR: { now: 'Eyrarbakki, Iceland', src: 'Saga of the Greenlanders 2', text: 'Bjarni Herjólfsson sailed from Eyrar for Greenland, was blown off course and sighted America.' },
  BRT: { now: 'Qassiarsuk, Greenland', src: 'Saga of Erik the Red 2', text: 'Erik the Red\'s farm.' },
  THJ: { now: 'Qassiarsuk, Greenland', src: 'Saga of Erik the Red 5', text: 'Erik\'s wife became a Christian and built a small church, refusing to live with him until he converted.' },
  GRD: { now: 'Igaliku, Greenland', src: 'Saga of Erik the Red', text: 'A great farm, later the bishop\'s seat.' },
  WSE: { now: 'Near Nuuk, Greenland', src: 'Saga of Erik the Red', text: 'A second, northern settlement.' },
  WAL: { now: 'Disko Bay, Greenland', src: 'The King\'s Mirror', text: 'Walrus tusks and hides were Greenland\'s great export.' },
  NRS: { now: 'Disko Bay, Greenland', src: 'Arneborg, Greenland and Europe', text: 'The Norðrsetr, the northern hunting grounds.' },
  HLL: { now: 'Qassiarsuk, Greenland', src: 'Saga of the Greenlanders', text: 'Erik\'s hall.' },
  ICE: { now: 'Greenland', src: 'The King\'s Mirror', text: 'Icebergs calved from the glaciers.' },
  ESF: { now: 'Tunulliarfik fjord, Greenland', src: 'Saga of Erik the Red 2', text: 'The fjord where Erik settled.' },
  HRJ: { now: 'Ikigait, Greenland', src: 'Saga of the Greenlanders 2', text: 'Herjolf\'s farm near the southern tip, the first landfall from Iceland.' },
  LAM: { now: 'L\'Anse aux Meadows, Canada', src: 'Ingstad, The Norse Discovery of America; Kuitems et al., Nature 2021', text: 'The only proven Norse site in America, found in 1960. Wood cut there has been dated to 1021.' },
  HUT: { now: 'L\'Anse aux Meadows, Canada', src: 'Ingstad, The Norse Discovery of America', text: 'Turf halls in the Icelandic style.' },
  SMT: { now: 'L\'Anse aux Meadows, Canada', src: 'Ingstad, The Norse Discovery of America', text: 'A smithy where bog iron was worked.' },
  GRP: { now: 'Eastern Canada', src: 'Saga of the Greenlanders 4', text: 'A German in the crew found grapes, and Leif named the land Vinland.', debated: 'Where Vinland lay is argued.', where: true },
  BTN: { now: 'L\'Anse aux Meadows, Canada', src: 'Ingstad, The Norse Discovery of America', text: 'Butternuts found at the site grow only far to the south: proof of voyages beyond.' },
  SKR: { now: 'Eastern Canada', src: 'Saga of Erik the Red', text: 'The Norse traded red cloth for furs with the people they called Skrælings.' },
  SAL: { now: 'Eastern Canada', src: 'Saga of the Greenlanders', text: 'Salmon bigger than any they had seen.' },
  TRE: { now: 'Eastern Canada', src: 'Saga of the Greenlanders', text: 'Timber, which Greenland lacked, was loaded for home.' },
  LFB: { now: 'Eastern Canada', src: 'Saga of the Greenlanders', text: 'Leif\'s booths, the houses he built.', debated: 'Whether L\'Anse aux Meadows is Leifsbúðir is debated.', where: true },
  BAY: { now: 'L\'Anse aux Meadows, Canada', src: 'Ingstad, The Norse Discovery of America', text: 'The shallow bay by the site.' },
  $FAR: { src: 'Landnámabók (Hauksbók)', text: 'Past the Faroes, keeping Shetland in sight.' },
  $OPN: { src: 'Landnámabók', text: 'Days out of sight of land.' },
  $GRN: { src: 'Saga of Erik the Red 2', text: 'West from Iceland to Greenland.' },
  $IRM: { src: 'Landnámabók', text: 'Round Greenland\'s southern cape.' },
  $HEL: { src: 'Saga of the Greenlanders', text: 'Leif named a land of flat stones Helluland and a land of forests Markland.' },
  $LBR: { src: 'Saga of the Greenlanders', text: 'South along the coast.' },
  '~FOG': { src: 'Saga of the Greenlanders 2', text: 'Hafvilla: lost in fog with no sense of direction, as Bjarni was. It locks day 6 until the next turn of whoever drew it.' },
  '~ICE': { src: 'The King\'s Mirror', text: 'Sea ice could trap ships off Greenland. It locks day 9 until the next turn of whoever drew it.' },
  LAD: { now: 'Trondheim, Norway', src: 'Snorri, Heimskringla', text: 'The earls\' great estate on the fjord by Nidaros.' },
  SOG: { now: 'Sognefjord, Norway', src: 'Snorri, Heimskringla', text: 'Norway\'s longest fjord, with farms on every shelf of land.' },
  AVA: { now: 'Avaldsnes, Norway', src: 'Snorri, Heimskringla', text: 'A royal farm guarding the sea lane up the coast, the North Way.' },
  SNF: { now: 'Snæfellsnes, Iceland', src: 'Erik the Red\'s Saga 2', text: 'The ice-capped volcano Erik sailed west from to look for new land.' },
  GUD: { now: 'Skagafjörður, Iceland', src: 'Saga of the Greenlanders 9', text: 'Gudrid\'s farm in Skagafjord, where she later built a church.' },
  KOL: { now: 'Skagafjörður, Iceland', src: 'Byock, Viking Age Iceland', text: 'The trading harbour in Skagafjord where ships from Norway came in.' },
  UNA: { now: 'Uunartoq, Greenland', src: 'Ívar Bárðarson, Description of Greenland', text: 'A hot spring on an island near the southern farms, where the Norse bathed.' },
  EIR: { now: 'Eastern Settlement, Greenland', src: 'Erik the Red\'s Saga 2', text: 'The island where Erik spent his first winter exploring the coast.' },
  VOL: { now: 'Herjolfsnes, Greenland', src: 'Erik the Red\'s Saga 4', text: 'A farm feast where the seeress Thorbjorg was asked about the year ahead.' },
  SFJ: { now: 'Vinland', src: 'Erik the Red\'s Saga 8', text: 'The fjord of strong currents where Karlsefni\'s people made their first camp.' },
  KJA: { now: 'Vinland', src: 'Saga of the Greenlanders 5', text: 'The cape where Thorvald set up his ship\'s broken keel.' },
  HOP: { now: 'Vinland', src: 'Erik the Red\'s Saga 10', text: 'Karlsefni\'s people wintered by a lagoon where the river met the sea, with no snow at all.', debated: 'Hóp has been placed anywhere from New Brunswick to New York; no site has been found.', where: true },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$FAR': 1, '$GRN': 1, '$HEL': 1, '$IRM': 1, '$LBR': 1, '$OPN': 1, 'BRF': 2, 'ESF': 2, 'EYR': 2, 'HRJ': 2,
  'BAY': 2, 'BRG': 2, 'LFB': 2, 'SHT': 2, 'ALT': 2, 'AVA': 2, 'BLD': 2, 'BOR': 2, 'BRT': 2, 'BTN': 2,
  'EIR': 2, 'FJD': 2, 'FST': 1, 'GRD': 1, 'GRP': 1, 'GUD': 1, 'GYS': 1, 'HKL': 1, 'HLL': 1, 'HOP': 1,
  'HUT': 1, 'ICE': 1, 'KJA': 2, 'KNG': 1, 'KOL': 1, 'LAD': 1, 'LAM': 1, 'LAW': 1, 'LHS': 1, 'MOS': 2,
  'NID': 1, 'NRS': 1, 'SAG': 1, 'SAL': 1, 'SFJ': 1, 'SHE': 1, 'SKR': 1, 'SMT': 1, 'SNF': 1, 'SOG': 2,
  'STF': 1, 'THG': 1, 'THJ': 1, 'TRE': 1, 'UNA': 1, 'VOL': 1, 'WAL': 1, 'WSE': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeJourney({ legs, travel, weather }, { ...copies, ...counts });
