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
  summary: 'not balanced yet',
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

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeTrail({ stages, anyStage, transport, weather, links }, { ...copies, ...counts });
