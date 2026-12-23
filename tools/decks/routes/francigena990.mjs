// Via Francigena (990) trail deck: a history deck in the Grand Tour's past (design/historical-geography.md). A trail
// under Europe.
// Archbishop Sigeric of Canterbury went to Rome for his pallium in 990 and listed the 79 places he stopped at on the
// way home. This trail walks his list the pilgrims' way, Canterbury to Rome. Places lead with the names he wrote
// where the list gives one.
// Source: Sigeric's itinerary, British Library Cotton MS Tiberius B V.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'ViaFrancigena990Deck',
  title: 'Via Francigena',
  kind: 'trail',
  countries: ['GBR', 'FRA', 'CHE', 'ITA'],
  tileSet: 'ViaFrancigena990',
  era: 'then',
  year: 990,
  summary: 'mean + 1 SD of reshuffles before a win is 0.1 (mean 0.01); a game averages 24 rounds and 12.5 tiles put back (1,000 games, seed 11, 4 players); quicker than the 0.75 mean even at its fewest copies',
};

export const days = ['S W C', 'W W C', 'W W C', 'W W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Kent and Picardy', [
    ['CNT', 'Canterbury', 'start', 2],
    ['BLS', 'The archbishop\'s blessing', 'start', 2],
    ['DOV', 'Dover', 'walk', 2],
    ['SUM', 'Sumeran', 'camp', 2],
    ['GSN', 'Guînes', 'walk', 2],
    ['TRW', 'Thérouanne', 'camp', 2],
    ['ARR', 'Arras', 'walk', 2],
  ]],
  ['Champagne and Burgundy', [
    ['LAO', 'Laon', 'camp', 2],
    ['RHM', 'Reims cathedral', 'walk', 2],
    ['CHA', 'Châlons', 'camp', 2],
    ['BAR', 'Bar-sur-Aube', 'walk', 2],
    ['LNG', 'Langres', 'camp', 2],
    ['BES', 'Besançon', 'walk', 2],
    ['PON', 'Pontarlier', 'walk', 2],
  ]],
  ['The Alps', [
    ['LAU', 'Lausanne', 'camp', 2],
    ['VEV', 'Vevey', 'walk', 2],
    ['SMA', 'Saint-Maurice abbey', 'camp', 2],
    ['BSB', 'The Great St Bernard', 'walk', 2],
    ['HSP', 'The pass hospice', 'camp', 2],
    ['AOS', 'Aosta', 'walk', 2],
    ['IVR', 'Ivrea', 'walk', 2],
  ]],
  ['Lombardy and the Apennines', [
    ['VCL', 'Vercelli', 'camp', 2],
    ['PAV', 'Pavia', 'walk', 2],
    ['PCZ', 'Piacenza', 'walk', 2],
    ['FID', 'Fidenza', 'camp', 2],
    ['MBR', 'Mons Bardonis', 'walk', 2],
    ['PTR', 'Pontremoli', 'camp', 2],
    ['LUN', 'Luni', 'walk', 2],
  ]],
  ['Tuscany and Lazio', [
    ['LUC', 'Lucca and the Volto Santo', 'walk', 2],
    ['SGM', 'San Gimignano', 'camp', 2],
    ['SIE', 'Siena', 'walk', 2],
    ['SQR', 'San Quirico', 'camp', 2],
    ['BOL', 'Bolsena', 'walk', 2],
    ['VIT', 'Viterbo', 'walk', 2],
    ['SUT', 'Sutri', 'camp', 2],
    ['MGD', 'Monte Mario, the Mount of Joy', 'walk', 2],
    ['SPT', 'Saint Peter\'s', 'finish', 2],
    ['PAL', 'The pallium from the pope', 'finish', 2],
  ]],
];

export const anyStage = [
  ['HOS', 'A pilgrims\' hostel', 'camp', 2],
  ['ABB', 'Monastery guesthouse', 'camp', 2],
  ['REL', 'Relics on the way', 'walk', 2],
];

export const transport = [
  ['$CHN', 'Crossing the Channel', 2],
  ['$HRS', 'A borrowed horse', 2],
];

export const weather = [
  ['~SNW', 'Snow on the pass', 4],
  ['~FLD', 'The Po in flood', 5],
];

export const links = [];

export const icons = {
  CNT: '⛪', BLS: '🙏', DOV: '⚓', SUM: '🏘️', GSN: '🏘️', TRW: '⛪', ARR: '⛪',
  LAO: '⛰️', RHM: '⛪', CHA: '⛪', BAR: '🏘️', LNG: '🏰', BES: '⛪', PON: '🏘️',
  LAU: '⛪', VEV: '🌊', SMA: '⛪', BSB: '🏔️', HSP: '🏠', AOS: '🏛️', IVR: '🏘️',
  VCL: '⛪', PAV: '👑', PCZ: '🏘️', FID: '⛪', MBR: '⛰️', PTR: '🏘️', LUN: '🏛️',
  LUC: '✝️', SGM: '🏘️', SIE: '🏘️', SQR: '⛪', BOL: '🌊', VIT: '🏘️', SUT: '🏛️', MGD: '⛰️', SPT: '⛪', PAL: '🧣',
  HOS: '🏠', ABB: '⛪', REL: '🦴', $CHN: '⛵', $HRS: '🐎', '~SNW': '❄️', '~FLD': '🌊',
};

// For the Guidebook. In 990 Archbishop Sigeric of Canterbury went to Rome for his pallium and a clerk wrote down the
// 79 stages of his journey home. The deck walks it the other way, out to Rome.
export const history = {
  CNT: { now: 'Canterbury, England', src: 'Sigeric\'s itinerary (British Library, Cotton Tiberius B V)', text: 'Sigeric became archbishop of Canterbury in 990 and set out for Rome.' },
  BLS: { now: 'Canterbury, England', src: 'Anglo-Saxon Chronicle, 990', text: 'Archbishops travelled to Rome to receive the pallium in person from the pope.' },
  DOV: { now: 'Dover, England', src: 'Sigeric\'s itinerary', text: 'The crossing to the Continent.' },
  SUM: { now: 'Wissant area, France', src: 'Sigeric\'s itinerary', text: 'Sumeran, the last stage of the list, on the French coast.', debated: 'Usually placed at Sombre, near Wissant.', where: true },
  GSN: { now: 'Guînes, France', src: 'Sigeric\'s itinerary', text: 'Gisne, a stage near the coast.' },
  TRW: { now: 'Thérouanne, France', src: 'Sigeric\'s itinerary', text: 'Teranburh, a bishop\'s city, destroyed in 1553.' },
  ARR: { now: 'Arras, France', src: 'Sigeric\'s itinerary', text: 'Atherats, a city with the abbey of Saint-Vaast.' },
  LAO: { now: 'Laon, France', src: 'Sigeric\'s itinerary', text: 'Mundlothuin, a hilltop city, still a seat of the last Carolingian kings.' },
  RHM: { now: 'Reims, France', src: 'Sigeric\'s itinerary', text: 'Rems, where the kings of France were crowned. Today\'s Gothic cathedral came later.' },
  CHA: { now: 'Châlons-en-Champagne, France', src: 'Sigeric\'s itinerary', text: 'Chateluns.' },
  BAR: { now: 'Bar-sur-Aube, France', src: 'Sigeric\'s itinerary', text: 'Bar, a market town of Champagne.' },
  LNG: { now: 'Langres, France', src: 'Sigeric\'s itinerary', text: 'Langres, a walled city on a ridge.' },
  BES: { now: 'Besançon, France', src: 'Sigeric\'s itinerary', text: 'Bysiceon, a city in a loop of the Doubs.' },
  PON: { now: 'Pontarlier, France', src: 'Sigeric\'s itinerary', text: 'Punterlin, below the Jura passes.' },
  LAU: { now: 'Lausanne, Switzerland', src: 'Sigeric\'s itinerary', text: 'Losanna, a bishop\'s city above Lake Geneva.' },
  VEV: { now: 'Vevey, Switzerland', src: 'Sigeric\'s itinerary', text: 'Vivaec, on the lake shore.' },
  SMA: { now: 'Saint-Maurice, Switzerland', src: 'Sigeric\'s itinerary', text: 'Sancte Maurici, an abbey founded in 515 at the shrine of the martyr Maurice.' },
  BSB: { now: 'Great St Bernard Pass, Switzerland–Italy', src: 'Sigeric\'s itinerary', text: 'Sancte Remei, the stage below the pass the Romans called the Summus Poeninus.' },
  HSP: { now: 'Great St Bernard Pass, Switzerland–Italy', src: 'Sigeric\'s itinerary', text: 'Travellers sheltered where they could. The famous hospice was founded about 60 years later.' },
  AOS: { now: 'Aosta, Italy', src: 'Sigeric\'s itinerary', text: 'Agusta, a Roman town with its arch and gates.' },
  IVR: { now: 'Ivrea, Italy', src: 'Sigeric\'s itinerary', text: 'Everi, where the valley opens on the plain.' },
  VCL: { now: 'Vercelli, Italy', src: 'Sigeric\'s itinerary', text: 'Vercel, a bishop\'s city.' },
  PAV: { now: 'Pavia, Italy', src: 'Sigeric\'s itinerary', text: 'Pamphica, the old capital of the kings of Italy.' },
  PCZ: { now: 'Piacenza, Italy', src: 'Sigeric\'s itinerary', text: 'Placentia, where the road crossed the Po.' },
  FID: { now: 'Fidenza, Italy', src: 'Sigeric\'s itinerary', text: 'Sancte Domnine, the shrine of a martyr.' },
  MBR: { now: 'Cisa Pass, Italy', src: 'Sigeric\'s itinerary', text: 'The pass over the Apennines, then called Mons Bardonis.' },
  PTR: { now: 'Pontremoli, Italy', src: 'Sigeric\'s itinerary', text: 'Puntremel, at the foot of the pass.' },
  LUN: { now: 'Luni, Italy', src: 'Sigeric\'s itinerary', text: 'Luna, a Roman port city slowly emptying.' },
  LUC: { now: 'Lucca, Italy', src: 'Sigeric\'s itinerary', text: 'Luca, where pilgrims venerated the Volto Santo, a carved crucifix.' },
  SGM: { now: 'San Gimignano, Italy', src: 'Sigeric\'s itinerary', text: 'Sce Gemiane, a hill village. Its towers came later.' },
  SIE: { now: 'Siena, Italy', src: 'Sigeric\'s itinerary', text: 'Seocine, a small hill town.' },
  SQR: { now: 'San Quirico d\'Orcia, Italy', src: 'Sigeric\'s itinerary', text: 'Sce Quiric.' },
  BOL: { now: 'Bolsena, Italy', src: 'Sigeric\'s itinerary', text: 'Sancte Cristine, by the volcanic lake.' },
  VIT: { now: 'Viterbo, Italy', src: 'Sigeric\'s itinerary', text: 'Furcari, near Viterbo.' },
  SUT: { now: 'Sutri, Italy', src: 'Sigeric\'s itinerary', text: 'Suteria, an Etruscan town on its rock.' },
  MGD: { now: 'Monte Mario, Rome, Italy', src: 'Sigeric\'s itinerary', text: 'From the hill pilgrims first saw Rome, and called it the Mount of Joy.' },
  SPT: { now: 'Vatican City', src: 'Sigeric\'s itinerary (the list of Roman churches)', text: 'Sigeric visited 23 churches in two days, starting with the old basilica of Saint Peter.' },
  PAL: { now: 'Vatican City', src: 'Sigeric\'s itinerary', text: 'Pope John XV gave Sigeric the pallium, a woollen band, and he dined with him.' },
  HOS: { src: 'Ohler, Medieval Travellers', text: 'Hostels along the road gave pilgrims a bed and food.' },
  ABB: { src: 'Rule of Saint Benedict, ch. 53', text: 'Monasteries had to receive guests as Christ himself.' },
  REL: { src: 'Ohler, Medieval Travellers', text: 'Pilgrims prayed at saints\' shrines along the way.' },
  $CHN: { src: 'Sigeric\'s itinerary', text: 'A ship across the Channel.' },
  $HRS: { src: 'Ohler, Medieval Travellers', text: 'An archbishop rode, with a retinue.' },
  '~SNW': { src: 'Ohler, Medieval Travellers', text: 'Snow could close the pass for months. It locks day 4 until the next turn of whoever drew it.' },
  '~FLD': { src: 'Ohler, Medieval Travellers', text: 'The Po and its tributaries flooded the plain. It locks day 5 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$CHN': 3, '$HRS': 3, 'ABB': 3, 'HOS': 3, 'REL': 3, 'FID': 3, 'LUN': 2, 'MBR': 2, 'PAV': 2, 'PCZ': 2,
  'PTR': 2, 'VCL': 2, 'AOS': 2, 'BAR': 2, 'BES': 2, 'BSB': 2, 'CHA': 2, 'HSP': 2, 'IVR': 2, 'LAO': 2,
  'LAU': 2, 'LNG': 2, 'PON': 2, 'RHM': 2, 'SMA': 2, 'VEV': 2, 'BOL': 2, 'LUC': 2, 'MGD': 2, 'PAL': 3,
  'SGM': 1, 'SIE': 1, 'SPT': 2, 'SQR': 1, 'SUT': 1, 'VIT': 1, 'ARR': 1, 'BLS': 1, 'CNT': 1, 'DOV': 1,
  'GSN': 1, 'SUM': 1, 'TRW': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
