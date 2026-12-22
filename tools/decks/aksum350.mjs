// Aksum (350) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The capital of King Ezana, the first Christian king of Aksum, minting gold coins and trading through Adulis between
// Rome and India: the giant stelae, the palaces, and the new faith from Frumentius.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Aksum350Deck',
  title: 'Aksum',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 4.2 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 350,
};

export const areas = {
  stelae: [
    ['GST', 'The Great Stele', 0.5, 4], ['KEZ', 'King Ezana\'s stele', 0.5, 4], ['FLS', 'The fallen giant', 0.5, 4],
    ['TMB', 'The tomb of the false door', 0.5, 4], ['NEC', 'The royal necropolis', 0.5, 4],
  ],
  palace: [
    ['DNG', 'Dungur palace', 0.5, 4], ['TAK', 'Ta\'akha Maryam palace', 0.5, 4], ['THR', 'The stone thrones', 0.5, 4],
    ['AUD', 'An audience with Ezana', 0.5, 3, 'am'], ['FST', 'A royal feast', 0.5, 3, 'pm'],
  ],
  church: [
    ['FRM', 'Frumentius, the first bishop', 0.5, 4], ['CRS', 'The cross on the coins', 0.5, 4], ['INS', 'The Ezana inscription', 0.5, 4],
    ['CHR', 'The first church', 0.5, 4], ['BAP', 'A baptism', 0.5, 3, 'am'],
  ],
  market: [
    ['MKT', 'The market', 0.5, 4, 'am'], ['MNT', 'The gold coin mint', 0.5, 4], ['IVR', 'Ivory from the interior', 0.5, 4],
    ['INC', 'Incense and myrrh', 0.5, 4], ['ROM', 'Roman glass and wine', 0.5, 4], ['IND', 'Indian cotton', 0.5, 4],
  ],
  town: [
    ['MAY', 'The Mai Shum reservoir', 0.5, 4], ['ELE', 'Elephants for the army', 0.5, 4], ['PTT', 'Potters', 0.5, 4],
    ['GEZ', 'Ge\'ez scribes', 0.5, 4], ['TEJ', 'Tella beer', 0.5, 3, 'pm'], ['HSE', 'Monkey-head beam houses', 0.5, 4],
  ],
  hills: [
    ['BTA', 'Beta Giyorgis hill', 0.5, 3, 'am'], ['GBS', 'Gobedra quarry', 0.5, 4], ['LNS', 'The lioness carving', 0.5, 4],
    ['TRC', 'Terraced fields', 0.5, 4], ['VEW', 'The view over the plain', 0.5, 3, 'pm'],
  ],
  dayTrips: [
    ['ADL', 'Adulis on the Red Sea', 1, 3], ['YEH', 'Yeha temple', 1, 3], ['MTR', 'Matara', 1, 3], ['QHT', 'Qohaito', 1, 3],
    ['DBD', 'Debre Damo', 1, 3], ['TKZ', 'The Tekezé gorge', 1, 3], ['SMN', 'The Simien mountains', 1, 4], ['ADW', 'Adwa\'s peaks', 1, 3],
  ],
  transport: [
    ['$CRV', 'A caravan', 0.5, 4], ['$MUL', 'A mule', 0.5, 3], ['$ELE', 'A war elephant', 0.5, 3],
  ],
};

export const links = [
  ['stelae', 'palace'], ['stelae', 'church'], ['palace', 'market'], ['church', 'market'], ['market', 'town'], ['town', 'hills'],
  ['stelae', 'hills'],
  ['$CRV', 'market'], ['$CRV', 'ADL'], ['$CRV', 'MTR'], ['$CRV', 'QHT'], ['$MUL', 'hills'], ['$MUL', 'YEH'], ['$MUL', 'DBD'],
  ['$MUL', 'ADW'], ['$MUL', 'SMN'], ['$ELE', 'palace'], ['$ELE', 'TKZ'], ['$ELE', 'SMN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
