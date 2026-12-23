// March of the Ten Thousand (401 BC) trail deck: a history deck in the Grand Tour's past
// (design/historical-geography.md). A starting deck under Asia.
// Xenophon's Anabasis: Greek mercenaries march inland with Cyrus the Younger, lose him at Cunaxa, and fight their way
// home up the Tigris, through the Carduchian mountains and the Armenian snows, to the Black Sea at Trapezus. An army
// on foot that camped each night, so a trail; its stages run in order.
// Source: Xenophon, Anabasis. Most places after Cunaxa are identified only roughly.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'MarchOfTheTenThousandDeck',
  title: 'March of the Ten Thousand',
  kind: 'trail',
  countries: ['TUR', 'SYR', 'IRQ'],
  tileSet: 'MarchOfTheTenThousand',
  era: 'then',
  year: -401,
  summary: 'mean + 1 SD of reshuffles before a win is 0.1 (mean 0.01); a game averages 20 rounds and 9.7 tiles put back (1,000 games, seed 11, 4 players); quicker than the 0.75 mean even at its fewest copies',
};

export const days = ['S W W C', 'W C', 'W W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Up country', [
    ['SRD', 'Sardis', 'start', 2],
    ['MUS', 'Mustering the Greeks', 'start', 2],
    ['CEL', 'Celaenae\'s park', 'walk', 2],
    ['TYR', 'Review at Tyriaeum', 'walk', 2],
    ['CGT', 'The Cilician Gates', 'walk', 2],
    ['TRS', 'Tarsus', 'camp', 2],
    ['ISS', 'Issus', 'camp', 2],
    ['THP', 'Fording the Euphrates at Thapsacus', 'walk', 2],
    ['DES', 'The Arabian desert', 'walk', 2],
    ['CUN', 'Cunaxa', 'walk', 2],
  ]],
  ['Up the Tigris', [
    ['TSS', 'The death of the generals', 'walk', 2],
    ['XEN', 'Xenophon\'s dream', 'camp', 2],
    ['ZAP', 'Crossing the Zapatas', 'walk', 2],
    ['LAR', 'Larisa\'s empty walls', 'camp', 2],
    ['MSP', 'Mespila', 'camp', 2],
    ['SLG', 'The slingers of Rhodes', 'walk', 2],
    ['HLL', 'The running fight in the hills', 'walk', 2],
    ['VIL', 'The well-stocked villages', 'camp', 2],
  ]],
  ['Carduchia and Armenia', [
    ['CRD', 'Into the Carduchian mountains', 'walk', 2],
    ['RRG', 'The rearguard on the ridge', 'walk', 2],
    ['CNT', 'Fording the Centrites', 'walk', 2],
    ['SNW', 'The snows of Armenia', 'walk', 2],
    ['UND', 'The underground villages', 'camp', 2],
    ['EUP', 'The headwaters of the Euphrates', 'walk', 2],
    ['TAO', 'The Taochian stronghold', 'walk', 2],
    ['CHL', 'The Chalybes', 'camp', 2],
    ['GYM', 'Gymnias', 'camp', 2],
  ]],
  ['To the sea', [
    ['THE', 'Mount Theches', 'walk', 2],
    ['CAR', 'The cairn of shields', 'walk', 2],
    ['MAC', 'The Macrones', 'camp', 2],
    ['COL', 'The Colchian heights', 'walk', 2],
    ['HON', 'The maddening honey', 'camp', 2],
    ['TRP', 'Trapezus', 'finish', 2],
    ['THA', '"Thalatta! Thalatta!"', 'finish', 2],
  ]],
];

export const anyStage = [
  ['HOL', 'The hollow square', 'walk', 2],
  ['BIV', 'Camp in the open', 'camp', 2],
  ['ASM', 'The army assembly', 'camp', 2],
];

export const transport = [
  ['$PCK', 'Pack animals', 2],
  ['$SKN', 'Rafts of stuffed skins', 2],
];

export const weather = [
  ['~BLZ', 'Blizzard in Armenia', 4],
  ['~NRW', 'The north wind', 5],
];

export const links = [];

export const icons = {
  SRD: '🏛️', MUS: '🛡️', CEL: '🌳', TYR: '🎺', CGT: '⛰️', TRS: '🏘️', ISS: '⚓', THP: '🌊', DES: '🏜️', CUN: '⚔️',
  TSS: '🗡️', XEN: '⚡', ZAP: '🌊', LAR: '🧱', MSP: '🧱', SLG: '🪨', HLL: '⛰️', VIL: '🌾',
  CRD: '⛰️', RRG: '🛡️', CNT: '🌊', SNW: '❄️', UND: '🏚️', EUP: '🏞️', TAO: '🏰', CHL: '⚒️', GYM: '🏘️',
  THE: '🏔️', CAR: '🪨', MAC: '🤝', COL: '⛰️', HON: '🍯', TRP: '⚓', THA: '🌊',
  HOL: '🛡️', BIV: '⛺', ASM: '🗳️', $PCK: '🫏', $SKN: '🛶', '~BLZ': '🌨️', '~NRW': '💨',
};

// For the Guidebook: Xenophon's Anabasis is nearly the only source, so most places are placed by his marches.
export const history = {
  SRD: { now: 'Sart, Turkey', src: 'Xenophon, Anabasis 1.2.1–5', text: 'In 401 BC the Persian prince Cyrus the Younger set out from Sardis with Greek mercenaries, claiming a war on the Pisidians. His real aim was his brother\'s throne.' },
  MUS: { now: 'Western Turkey', src: 'Anabasis 1.1.6–11, 1.2.3', text: 'Cyrus had gathered Greek soldiers in small bands under friends\' names, so the King would not notice. About 13,000 came together.' },
  CEL: { now: 'Dinar, Turkey', src: 'Anabasis 1.2.7–9', text: 'Cyrus had a palace and a park full of game here, at the springs of the Maeander. The army stayed thirty days.' },
  TYR: { now: 'Near Ilgın, Turkey', src: 'Anabasis 1.2.14–18', text: 'Cyrus reviewed the army for the Cilician queen. The Greeks charged in play and the market people fled, to Cyrus\'s delight.', debated: 'Its exact site is unknown; most put it near Ilgın.', where: true },
  CGT: { now: 'Gülek pass, Turkey', src: 'Anabasis 1.2.21', text: 'A pass through the Taurus, wide enough for one wagon. Its guards withdrew and the army walked through.' },
  TRS: { now: 'Tarsus, Turkey', src: 'Anabasis 1.2.23–1.3.21', text: 'Here the Greeks guessed they were marching against the King and refused to go on. Cyrus raised their pay by half.' },
  ISS: { now: 'Near İskenderun, Turkey', src: 'Anabasis 1.4.1–3', text: 'A rich city on the sea, where Cyrus\'s fleet joined him with 700 more hoplites.' },
  THP: { now: 'The Euphrates, Syria', src: 'Anabasis 1.4.11–18', text: 'Told at last that the target was the King, the army forded the Euphrates. The water came no higher than the chest; the locals said it had never been crossed on foot.', debated: 'Thapsacus has not been located for certain.', where: true },
  DES: { now: 'The Syrian desert', src: 'Anabasis 1.5.1–8', text: 'A plain flat as the sea, full of wormwood, wild asses and ostriches. Pack animals died of hunger.' },
  CUN: { now: 'Near Baghdad, Iraq', src: 'Anabasis 1.8–1.10; Plutarch, Artaxerxes 8–13', text: 'The Greeks routed the wing before them, but Cyrus charged at his brother and was killed. The Greeks had won their part of a battle that was lost.', debated: 'The battlefield, north of Babylon, is not known exactly.', where: true },
  TSS: { now: 'Northern Iraq', src: 'Anabasis 2.5.31–2.6', text: 'The Persian satrap Tissaphernes invited the Greek generals to talks and had them seized and later beheaded.' },
  XEN: { now: 'Northern Iraq', src: 'Anabasis 3.1.11–14', text: 'Xenophon, an Athenian along as a guest, dreamt of lightning striking his father\'s house. He woke, rallied the officers and was chosen a general.' },
  ZAP: { now: 'The Great Zab, Iraq', src: 'Anabasis 3.3.6', text: 'The army crossed the Zapatas river with the Persians harrying them.' },
  LAR: { now: 'Nimrud, Iraq', src: 'Anabasis 3.4.7–9', text: 'A great deserted city with walls 25 feet thick. Xenophon heard the Medes once held it. It is the old Assyrian city of Kalhu, which Xenophon did not know by that name.' },
  MSP: { now: 'Nineveh, near Mosul, Iraq', src: 'Anabasis 3.4.10–12', text: 'Another vast ruined city, its walls of polished shell-stone, which Xenophon was told the Medes once held. This is Nineveh, sacked in 612 BC.' },
  SLG: { now: 'Northern Iraq', src: 'Anabasis 3.3.16–20', text: 'Rhodians in the army could sling lead bullets twice as far as the Persian slingers. Xenophon formed them into a unit.' },
  HLL: { now: 'Northern Iraq', src: 'Anabasis 3.4.24–30', text: 'Among the hills the Persians attacked from the heights while the Greeks fought their way from crest to crest.' },
  VIL: { now: 'Northern Iraq', src: 'Anabasis 3.4.31', text: 'Villages full of food, where the army rested three days and cared for its wounded.' },
  CRD: { now: 'Hakkari mountains, Turkey', src: 'Anabasis 3.5.15–4.1', text: 'Rather than face the Persians, the Greeks went into the mountains of the Carduchians, who had once destroyed a royal army of 120,000.' },
  RRG: { now: 'Southeastern Turkey', src: 'Anabasis 4.1.15–4.2', text: 'Seven days of fighting. Xenophon commanded the rearguard as the Carduchians rolled boulders down on the column.' },
  CNT: { now: 'The Botan river, Turkey', src: 'Anabasis 4.3', text: 'With Carduchians behind and Armenians in front, the army found a ford and crossed the Centrites.' },
  SNW: { now: 'Eastern Turkey', src: 'Anabasis 4.4.8–13, 4.5', text: 'Deep snow fell. Men lost toes and sight; some lay down and would not rise.' },
  UND: { now: 'Eastern Turkey', src: 'Anabasis 4.5.25–36', text: 'Houses dug into the ground, with people, cattle and barley wine inside. The wine was drunk through reeds.' },
  EUP: { now: 'Eastern Turkey', src: 'Anabasis 4.5.2', text: 'The army crossed the Euphrates near its springs, the water to the navel.' },
  TAO: { now: 'Northeastern Turkey', src: 'Anabasis 4.7.1–14', text: 'A stronghold holding the Taochians\' food. When the Greeks broke in, women threw their children and themselves from the cliff.', debated: 'The stronghold has never been found.', where: true },
  CHL: { now: 'Northeastern Turkey', src: 'Anabasis 4.7.15–17', text: 'The bravest people they met, Xenophon wrote. They lived by iron working.' },
  GYM: { now: 'Northeastern Turkey', src: 'Anabasis 4.7.19–20', text: 'A large town whose ruler gave the army a guide, to lead them through his enemies\' land.', debated: 'Its site is unknown; Bayburt is one guess.', where: true },
  THE: { now: 'Near Bayburt, Turkey', src: 'Anabasis 4.7.21–24', text: 'From this mountain the vanguard saw the Black Sea.', debated: 'The mountain is unidentified; several peaks have been proposed.', where: true },
  CAR: { now: 'Near Bayburt, Turkey', src: 'Anabasis 4.7.25–26', text: 'The soldiers piled a great cairn of stones and hung it with captured shields.' },
  MAC: { now: 'Northeastern Turkey', src: 'Anabasis 4.8.1–8', text: 'A soldier who had been a slave recognised their language. Spears were exchanged as pledges, and they let the army through.' },
  COL: { now: 'Pontic mountains, Turkey', src: 'Anabasis 4.8.9–19', text: 'Colchians held the heights. The Greeks attacked in columns, uphill, and broke them.' },
  HON: { now: 'Pontic mountains, Turkey', src: 'Anabasis 4.8.20–21', text: 'Soldiers who ate honey from the hives went mad, vomited and could not stand. All recovered within days. The honey came from rhododendron nectar, still known as "mad honey".' },
  TRP: { now: 'Trabzon, Turkey', src: 'Anabasis 4.8.22–28', text: 'A Greek city on the sea. The army held games and sacrifices for its safe arrival.' },
  THA: { now: 'Near Bayburt, Turkey', src: 'Anabasis 4.7.24', text: '"The sea! The sea!" The shout passed back down the column, and the soldiers embraced in tears.' },
  HOL: { src: 'Anabasis 3.4.19–23', text: 'The army marched in a hollow square with the baggage inside, and learned to reshape it at bridges and narrows.' },
  BIV: { src: 'Anabasis 4.4.11–14', text: 'Often there was nothing but open ground and snow. Xenophon got up and split wood to shame the others into following.' },
  ASM: { src: 'Anabasis 3.2', text: 'With the generals dead the army chose new ones and voted on its decisions, a city on the march.' },
  $PCK: { src: 'Anabasis 3.3.1, 4.1.12–14', text: 'Pack animals, and captives, carried the baggage. At times the generals ordered loads cut to move faster.' },
  $SKN: { src: 'Anabasis 1.5.10, 3.5.8–12', text: 'Hides stuffed with hay floated the army across rivers on the way out; on the Tigris a Rhodian offered to build a skin bridge.' },
  '~BLZ': { src: 'Anabasis 4.4.11, 4.5.3–4', text: 'Snow fell so deep in the night it buried the weapons and men. It locks day 4 until the next turn of whoever drew it.' },
  '~NRW': { src: 'Anabasis 4.5.3–4', text: 'A north wind blew in the soldiers\' faces, freezing them. A seer sacrificed to the wind and it eased. It locks day 5 until the next turn of whoever drew it.' },
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$PCK': 3, '$SKN': 2, 'ASM': 2, 'BIV': 2, 'HOL': 2, 'HLL': 2, 'LAR': 2, 'MSP': 2, 'SLG': 2, 'TSS': 2,
  'VIL': 2, 'XEN': 2, 'ZAP': 2, 'CHL': 2, 'CNT': 2, 'CRD': 2, 'EUP': 2, 'GYM': 2, 'RRG': 2, 'SNW': 2,
  'TAO': 2, 'UND': 2, 'CEL': 2, 'CGT': 2, 'CUN': 2, 'DES': 2, 'ISS': 2, 'MUS': 1, 'SRD': 1, 'THP': 1,
  'TRS': 1, 'TYR': 1, 'CAR': 1, 'COL': 1, 'HON': 1, 'MAC': 1, 'THA': 2, 'THE': 1, 'TRP': 2,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
