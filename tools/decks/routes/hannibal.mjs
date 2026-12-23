// Hannibal's march (218 BC) trail deck: a history deck in the Grand Tour's past (design/historical-geography.md,
// design/historical-geography-mockup.html). A starting deck under Europe.
// Carthago Nova over the Pyrenees, across the Rhône and over the Alps to the Trebia. An army on foot that camped each
// night, so a trail: its stages (Iberia, Gaul, the Alps, Italy) run in order, and the summit is a camp, where the army
// rested for two days. Places lead with the ancient name; `history` gives each one's story, sources and what
// historians still argue over, for the Guidebook.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'HannibalsMarchDeck',
  title: 'Hannibal\'s march',
  kind: 'trail',
  countries: ['ESP', 'FRA', 'ITA'],
  tileSet: 'HannibalsMarch',
  // the past: register.mjs gives it its TileSet and registry row but leaves the Grand Tour tree and the client alone
  era: 'then',
  year: -218,
  summary: 'mean + 1 SD of reshuffles before a win is 0.3 (mean 0.05); a game averages 21 rounds and 6.8 tiles put back (1,000 games, seed 11, 4 players); quicker than the 0.75 mean even at its fewest copies',
};

// the army camps every night; the summit camp is on day 4, the finish at the Trebia on day 6
export const days = ['S W W C', 'W C', 'W W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Iberia', [
    ['CNO', 'Carthago Nova', 'start', 2],
    ['GAD', 'Vows at Gades', 'start', 2],
    ['MUS', 'The spring muster', 'start', 2],
    ['SIL', 'The silver mines', 'walk', 2],
    ['SAG', 'Saguntum', 'walk', 2],
    ['DRM', 'Hannibal\'s dream', 'walk', 2],
    ['EBR', 'Crossing the Iberus', 'walk', 2],
    ['ILE', 'The hill tribes', 'walk', 2],
    ['HAN', 'Hanno\'s camp', 'camp', 2],
    ['CPY', 'Camp below the Pyrenees', 'camp', 2],
    ['CAR', 'The Carpetani go home', 'walk', 2],
    ['PYR', 'Over the Pyrenees', 'walk', 2],
  ]],
  ['Gaul', [
    ['ILI', 'Iliberris', 'camp', 2],
    ['RUS', 'Ruscino', 'walk', 2],
    ['COA', 'The coast road', 'walk', 2],
    ['RCA', 'Camp by the Rhodanus', 'camp', 2],
    ['RHO', 'Crossing the Rhodanus', 'walk', 2],
    ['HBO', 'Hanno\'s night crossing', 'walk', 2],
    ['ELE', 'The elephant rafts', 'walk', 2],
    ['NUM', 'The Numidian scouts', 'walk', 2],
    ['MGL', 'Magilus and the Boii', 'walk', 2],
    ['ISL', 'The Island', 'camp', 2],
    ['RIV', 'Ten days up the river', 'walk', 2],
  ]],
  ['The Alps', [
    ['ASC', 'Into the mountains', 'walk', 2],
    ['AMB', 'Ambush in the gorge', 'walk', 2],
    ['ALL', 'The Allobroges\' town', 'camp', 2],
    ['GUI', 'The false guides', 'walk', 2],
    ['WHI', 'The white rock', 'camp', 2],
    ['TOP', 'The summit', 'camp', 2],
    ['VIE', 'The plains of the Po', 'walk', 2],
    ['LAN', 'The landslip', 'walk', 2],
    ['ROC', 'Splitting the rock', 'walk', 2],
    ['DWN', 'Down to the Po', 'walk', 2],
  ]],
  ['Italy', [
    ['INS', 'Among the Insubres', 'camp', 2],
    ['TAU', 'Taurasia', 'camp', 2],
    ['TIC', 'The Ticinus', 'walk', 2],
    ['DES', 'The Gauls change sides', 'walk', 2],
    ['CLA', 'The granary at Clastidium', 'walk', 2],
    ['TCA', 'Camp on the Trebia', 'camp', 2],
    ['MAG', 'Mago\'s ambush', 'walk', 2],
    ['TRE', 'The Trebia', 'finish', 2],
    ['PLA', 'Placentia', 'finish', 2],
  ]],
];

// the army's own: these fit any stage
export const anyStage = [
  ['BIV', 'Marching camp', 'camp', 2],
  ['FOR', 'Foraging', 'walk', 2],
  ['ELP', 'The elephants', 'walk', 2],
];

export const transport = [
  ['$GUI', 'Gallic guides', 2],
  ['$PAC', 'Pack animals', 2],
];

export const weather = [
  ['~SNO', 'Early snow on the pass', 4],   // the summit day
  ['~SLE', 'Sleet on the Trebia', 6],   // the finish
];

export const links = [];

export const icons = {
  CNO: '🏛️', GAD: '🔥', MUS: '🛡️', SIL: '⛏️', SAG: '🏰', DRM: '🐍', EBR: '🌊', ILE: '⚔️', HAN: '⛺', CPY: '⛺',
  CAR: '🚶', PYR: '🥾', ILI: '⛺', RUS: '🤝', COA: '🥾', RCA: '⛺', RHO: '🛶', HBO: '🌫️', ELE: '🐘', NUM: '🐎',
  MGL: '🤝', ISL: '🏞️', RIV: '🥾', ASC: '⛰️', AMB: '⚔️', ALL: '🏘️', GUI: '🫒', WHI: '🪨', TOP: '🏔️', VIE: '🌄',
  LAN: '🪨', ROC: '🔥', DWN: '🥾', INS: '⛺', TAU: '🏰', TIC: '🐎', DES: '🔀', CLA: '🌾', TCA: '⛺', MAG: '🌿',
  TRE: '❄️', PLA: '🧱', BIV: '⛺', FOR: '🌾', ELP: '🐘', $GUI: '🧭', $PAC: '🫏', '~SNO': '❄️', '~SLE': '🌨️',
};

// For the Guidebook: what happened at each place, where the story comes from, and what is still argued over. The
// deck has today's map under it, so `now` names where the place is today.
export const history = {
  CNO: { now: 'Cartagena, Spain', src: 'Polybius 3.33–35; Livy 21.21–23', text: 'Founded by Hasdrubal around 227 BC as Carthage\'s capital in Iberia. Hannibal set out from here in late spring 218 BC with, by Polybius\'s count, about 90,000 foot and 12,000 horse.' },
  GAD: { now: 'Cádiz, Spain', src: 'Livy 21.21', text: 'Before the march Hannibal went to Gades to keep his vows at the temple of Hercules (Melqart), and made new ones for the war.' },
  MUS: { now: 'Cartagena, Spain', src: 'Livy 21.21; Polybius 3.33', text: 'He had sent his Iberian troops home for the winter. In spring they came back to Carthago Nova, and the army marched.' },
  SIL: { now: 'Near Cartagena, Spain', src: 'Pliny, Natural History 33.97', text: 'Iberian silver paid for the war. Pliny says one mine, Baebelo, yielded Hannibal 300 pounds of silver a day.', debated: 'Baebelo itself has not been identified for certain.', where: true },
  SAG: { now: 'Sagunto, Spain', src: 'Polybius 3.17; Livy 21.7–15', text: 'A city allied to Rome. Hannibal took it in 219 BC after an eight-month siege, and Rome treated its fall as the cause of the war.' },
  DRM: { now: 'Near the Ebro, Spain', src: 'Livy 21.22', text: 'Near the Ebro, Livy says, Hannibal dreamt of a godlike youth sent to guide him into Italy. Looking back, he saw a great serpent crushing everything in its path, and a storm behind it: the ruin of Italy.' },
  EBR: { now: 'The Ebro, Spain', src: 'Polybius 3.27, 3.35', text: 'In 226 BC Carthage had agreed not to cross the Iberus (the Ebro) in arms. Hannibal crossed it in 218 BC.', debated: 'The crossing point is unknown. Near Tortosa, close to the mouth, is a common guess.', where: true },
  ILE: { now: 'Catalonia, Spain', src: 'Polybius 3.35', text: 'North of the Ebro the army fought its way through the Ilergetes, the Bargusii, the Aerenosii and the Andosini, quickly and at heavy cost.' },
  HAN: { now: 'Catalonia, Spain', src: 'Polybius 3.35', text: 'Hannibal left Hanno here with 10,000 foot and 1,000 horse to hold the country, along with the heavy baggage.', debated: 'Polybius names the region, between the Ebro and the Pyrenees, but not the camp.', where: true },
  CPY: { now: 'Catalonia, Spain', src: 'Livy 21.23', text: 'The army camped below the mountains before the climb. Rumour went round the camp that the war was with Rome.' },
  CAR: { now: 'Catalonia, Spain', src: 'Livy 21.23', text: 'Three thousand Carpetani turned for home rather than cross the mountains. Hannibal let them go, and sent home 7,000 more he thought unwilling, so it would look like his choice.' },
  PYR: { now: 'The Pyrenees, Spain–France', src: 'Polybius 3.35, 3.40; Livy 21.23', text: 'With the army now lighter, Hannibal crossed the Pyrenees into Gaul.', debated: 'The pass is unknown; the Col du Perthus, on the coast road, is the usual guess.', where: true },
  ILI: { now: 'Elne, France', src: 'Livy 21.24', text: 'Over the mountains the army camped at Iliberris, a few miles from Ruscino.' },
  RUS: { now: 'Château-Roussillon, near Perpignan, France', src: 'Livy 21.24', text: 'Gallic chiefs gathered at Ruscino, armed, to bar the way. Hannibal asked to meet them, gave gifts, and they let the army through in peace.' },
  COA: { now: 'Languedoc, France', src: 'Polybius 3.41', text: 'The army marched up through Gaul towards the Rhône, keeping the sea on its right.' },
  RCA: { now: 'The Rhône, France', src: 'Polybius 3.42', text: 'At the river Hannibal camped and bought every boat and canoe the people along the bank would sell, and had more built.' },
  RHO: { now: 'The Rhône, France', src: 'Polybius 3.42–43; Livy 21.26–28', text: 'The army crossed the Rhône in boats and dugouts while Volcae warriors waited on the far bank.', debated: 'Polybius puts the crossing about four days\' march from the sea. Candidates run from Fourques, near Arles, to Roquemaure, above Avignon.', where: true },
  HBO: { now: 'The Rhône, France', src: 'Polybius 3.42–43; Livy 21.27', text: 'Hanno, son of Bomilcar, took a column upstream by night, crossed, and came down behind the Volcae. His smoke signal told Hannibal to start across.' },
  ELE: { now: 'The Rhône, France', src: 'Polybius 3.46; Livy 21.28', text: 'The elephants went over on rafts covered with earth, so they would think they were still on land. Some panicked and fell in, and walked across the riverbed with their trunks above the water.' },
  NUM: { now: 'The Rhône, France', src: 'Polybius 3.44–45; Livy 21.29', text: 'Five hundred Numidian horsemen sent to find the Romans ran into 300 Roman cavalry. The Romans won the skirmish, and the consul Scipio learned that Hannibal was already at the river.' },
  MGL: { now: 'The Rhône, France', src: 'Polybius 3.44', text: 'Envoys from the Gauls of the Po valley, led by the chief Magilus, came to the army to promise help and to guide it over the Alps.' },
  ISL: { now: 'Between the Rhône and the Isère, France', src: 'Polybius 3.49; Livy 21.31', text: 'Polybius\'s "Island" was the land between the Rhône and a river joining it. Hannibal settled a quarrel between two brothers here and was given food, arms and warm clothing for the climb.', debated: 'Most identify the river as the Isère; some prefer the Aygues.', where: true },
  RIV: { now: 'The Rhône valley, France', src: 'Polybius 3.50', text: 'The army marched for ten days along the river, about 800 stades, to the foot of the Alps.' },
  ASC: { now: 'The French Alps', src: 'Polybius 3.50', text: 'Up a valley into the mountains. Which valley depends on which pass you believe.' },
  AMB: { now: 'The French Alps', src: 'Polybius 3.50–51', text: 'The Allobroges held the heights above a narrow pass and attacked the column. Pack animals and men fell from the path before Hannibal cleared the ridge.', debated: 'The gorge depends on the route: the Arc, the Isère and the Durance valleys all have backers.', where: true },
  ALL: { now: 'The French Alps', src: 'Polybius 3.51', text: 'Hannibal took the Allobroges\' town, freed the captured men and animals, and found grain and cattle to feed the army for days. He rested here a day.' },
  GUI: { now: 'The French Alps', src: 'Polybius 3.52–53', text: 'Elders came with olive branches and wreaths, offering guides and hostages. Hannibal half trusted them; two days on, they attacked the column in a gorge.' },
  WHI: { now: 'The French Alps', src: 'Polybius 3.53', text: 'Cut off from his cavalry and baggage, Hannibal spent the night with half his army by a bare white rock, guarding the column as it passed.', debated: 'Like every place in the Alps, it moves with the pass.', where: true },
  TOP: { now: 'An Alpine pass, France–Italy', src: 'Polybius 3.53–54; Livy 21.35', text: 'Hannibal reached the top on the ninth day and camped there for two days to rest the army.', debated: 'Which pass it was is one of history\'s oldest arguments. The Col de la Traversette, the Col du Clapier, Mont Cenis and the Little St Bernard all have backers.', where: true },
  VIE: { now: 'An Alpine pass, France–Italy', src: 'Polybius 3.54; Livy 21.35', text: 'Hannibal showed his men the plains of the Po below to give them heart, and pointed out where Rome lay.' },
  LAN: { now: 'The Italian side of the Alps', src: 'Polybius 3.54–55', text: 'On the way down a landslip had swept the path away. A day\'s work let the horses through; the starving elephants waited three days for a way wide enough.' },
  ROC: { now: 'The Italian side of the Alps', src: 'Livy 21.37', text: 'Livy says the men felled trees, lit fires against the rock and split it with vinegar. Polybius says only that they cut a new path along the cliff.' },
  DWN: { now: 'Piedmont, Italy', src: 'Polybius 3.56', text: 'Five months after leaving Carthago Nova and fifteen days after starting the climb, the army came down into Italy: by Polybius\'s count 12,000 African and 8,000 Iberian foot and no more than 6,000 horse.' },
  INS: { now: 'Lombardy, Italy', src: 'Polybius 3.56, 3.60', text: 'Down in the plain, among the Insubres, Hannibal camped at the foot of the mountains and rested his worn-out army.' },
  TAU: { now: 'Turin, Italy', src: 'Polybius 3.60; Livy 21.39', text: 'The chief town of the Taurini. They would not ally with Hannibal, and he took the town after a three-day siege.', debated: 'Usually placed at or near Turin.', where: true },
  TIC: { now: 'The Ticino, near Pavia, Italy', src: 'Polybius 3.64–65; Livy 21.46', text: 'The first battle in Italy: a cavalry clash near the Ticino. The consul Publius Scipio was wounded; tradition says his son, the future Scipio Africanus, saved him.', debated: 'The battlefield is not known exactly.', where: true },
  DES: { now: 'Near Piacenza, Italy', src: 'Polybius 3.67', text: 'In the night 2,000 Gallic foot and 200 horse serving with the Romans killed the men near them and came over to Hannibal.' },
  CLA: { now: 'Casteggio, Italy', src: 'Polybius 3.69; Livy 21.48', text: 'The Roman granary at Clastidium was handed over to Hannibal by its commander, Dasius of Brundisium, for 400 gold pieces.' },
  TCA: { now: 'The Trebbia, near Piacenza, Italy', src: 'Polybius 3.68–71', text: 'Hannibal camped across the Trebia from the Romans and waited for them to come to him.' },
  MAG: { now: 'The Trebbia, near Piacenza, Italy', src: 'Polybius 3.71; Livy 21.54', text: 'Hannibal\'s brother Mago hid 2,000 picked men in an overgrown streambed on the flat ground between the armies.' },
  TRE: { now: 'The Trebbia, near Piacenza, Italy', src: 'Polybius 3.72–74; Livy 21.54–56', text: 'Around the winter solstice Hannibal lured the Romans across the icy, swollen Trebia on a snowy morning and beat them. About 10,000 legionaries broke through and escaped.' },
  PLA: { now: 'Piacenza, Italy', src: 'Polybius 3.40, 3.74', text: 'A Roman colony founded that same year on the Po. The survivors of the Trebia sheltered behind its walls.' },
  BIV: { src: 'Polybius 3.50–56', text: 'The army camped every night of the march, with the elephants, the baggage and the horses inside the lines.' },
  FOR: { src: 'Polybius 3.49, 3.51', text: 'An army this size ate the country bare. Grain and cattle, bought, given or taken, kept it moving.' },
  ELP: { src: 'Polybius 3.42, 3.53; Livy 21.28', text: 'War elephants from Africa. They terrified the mountain people, who had never seen one, but suffered badly in the cold; nearly all died after the Trebia.' },
  $GUI: { src: 'Polybius 3.44, 3.48', text: 'Gauls from the Po valley knew the passes and led the way, as they had led their own people over before.' },
  $PAC: { src: 'Polybius 3.51', text: 'Mules and horses carried the baggage. On the narrow paths they were the army\'s weak spot.' },
  '~SNO': { src: 'Polybius 3.54; Livy 21.35', text: 'Snow had already settled on the pass when the army arrived, near the setting of the Pleiades in late autumn. It locks day 4 until the next turn of whoever drew it.' },
  '~SLE': { src: 'Polybius 3.72; Livy 21.54', text: 'The day of the battle was snowy and bitterly cold, and the river was swollen with rain. It locks day 6 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$GUI': 2, '$PAC': 2, 'BIV': 2, 'ELP': 2, 'FOR': 2, 'COA': 2, 'ELE': 2, 'HBO': 2, 'ILI': 2, 'ISL': 2,
  'MGL': 2, 'NUM': 2, 'RCA': 2, 'RHO': 2, 'RIV': 2, 'RUS': 2, 'ALL': 2, 'AMB': 2, 'ASC': 2, 'DWN': 2,
  'GUI': 1, 'LAN': 1, 'ROC': 1, 'TOP': 1, 'VIE': 1, 'WHI': 1, 'CAR': 1, 'CNO': 1, 'CPY': 1, 'DRM': 1,
  'EBR': 1, 'GAD': 1, 'HAN': 1, 'ILE': 1, 'MUS': 1, 'PYR': 1, 'SAG': 1, 'SIL': 1, 'CLA': 1, 'DES': 1,
  'INS': 1, 'MAG': 1, 'PLA': 2, 'TAU': 1, 'TCA': 1, 'TIC': 1, 'TRE': 2,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
