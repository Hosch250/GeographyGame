// Aksum (350) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The capital of King Ezana, the first Christian king of Aksum, minting gold coins and trading through Adulis between
// Rome and India: the giant stelae, the palaces, and the new faith from Frumentius.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Aksum350Deck',
  title: 'Aksum',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.8 (mean 1.12, 1.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 350,
};

export const areas = {
  stelae: [
    ['GST', 'The Great Stele', 0.5, 2], ['KEZ', 'King Ezana\'s stele', 0.5, 2], ['FLS', 'The fallen giant', 0.5, 2],
    ['TMB', 'The tomb of the false door', 0.5, 2], ['NEC', 'The royal necropolis', 0.5, 2],
    ['GUD', 'The Gudit stelae field', 0.5, 2],
    ['TBA', 'The Tomb of the Brick Arches', 0.5, 2],
    ['NFM', 'Nefas Mawcha', 0.5, 2],
    ['BZN', 'The Tomb of Bazen', 0.5, 2],
  ],
  palace: [
    ['DNG', 'Dungur palace', 0.5, 2], ['TAK', 'Ta\'akha Maryam palace', 0.5, 1], ['THR', 'The stone thrones', 0.5, 2],
    ['AUD', 'An audience with Ezana', 0.5, 1, 'am'], ['FST', 'A royal feast', 0.5, 1, 'pm'],
    ['ENM', 'Enda Mikael', 0.5, 2],
    ['ENS', 'Enda Semon', 0.5, 2],
  ],
  church: [
    ['FRM', 'Frumentius, the first bishop', 0.5, 1], ['CRS', 'The cross on the coins', 0.5, 2], ['INS', 'The Ezana inscription', 0.5, 1],
    ['CHR', 'The first church', 0.5, 1], ['BAP', 'A baptism', 0.5, 1, 'am'],
  ],
  market: [
    ['MKT', 'The market', 0.5, 1, 'am'], ['MNT', 'The gold coin mint', 0.5, 2], ['IVR', 'Ivory from the interior', 0.5, 2],
    ['INC', 'Incense and myrrh', 0.5, 2], ['ROM', 'Roman glass and wine', 0.5, 2], ['IND', 'Indian cotton', 0.5, 2],
  ],
  town: [
    ['MAY', 'The Mai Shum reservoir', 0.5, 2], ['ELE', 'Elephants for the army', 0.5, 2], ['PTT', 'Potters', 0.5, 1],
    ['GEZ', 'Ge\'ez scribes', 0.5, 2], ['TEJ', 'Tella beer', 0.5, 1, 'pm'], ['HSE', 'Monkey-head beam houses', 0.5, 1],
  ],
  hills: [
    ['BTA', 'Beta Giyorgis hill', 0.5, 1, 'am'], ['GBS', 'Gobedra quarry', 0.5, 1], ['LNS', 'The lioness carving', 0.5, 1],
    ['TRC', 'Terraced fields', 0.5, 2], ['VEW', 'The view over the plain', 0.5, 1, 'pm'],
  ],
  dayTrips: [
    ['ADL', 'Adulis on the Red Sea', 1, 2], ['YEH', 'Yeha temple', 1, 2], ['MTR', 'Matara', 1, 2], ['QHT', 'Qohaito', 1, 2],
    ['DBD', 'Debre Damo', 1, 2], ['TKZ', 'The Tekezé gorge', 1, 2], ['SMN', 'The Simien mountains', 1, 2], 
  ],
  adw: [['ADW', 'Adwa\'s peaks', 1, 2]],
  transport: [
    ['$CRV', 'A caravan', 0.5, 1], ['$MUL', 'A mule', 0.5, 2], ['$ELE', 'A war elephant', 0.5, 1],
  ],
};

export const links = [
  ['GST', 'THR'], ['TMB', 'AUD'], ['KEZ', 'INS'], ['FLS', 'BAP'], ['THR', 'MNT'], ['AUD', 'IND'], ['CRS', 'ROM'],
  ['BAP', 'MKT'], ['IND', 'GEZ'], ['ROM', 'TEJ'], ['ELE', 'TRC'], ['MAY', 'VEW'], ['TMB', 'BTA'], ['GST', 'TRC'],
  ['$CRV', 'IVR'], ['$CRV', 'ADL'], ['$CRV', 'MTR'], ['$CRV', 'QHT'], ['$MUL', 'TRC'], ['$MUL', 'YEH'], ['$MUL', 'DBD'],
  ['$MUL', 'ADW'], ['$MUL', 'SMN'], ['$ELE', 'DNG'], ['$ELE', 'TKZ'], ['$ELE', 'SMN'],
  // retune: transport lines and new links
  ['CRS', 'INC'], ['THR', 'IVR'], ['FRM', 'TEJ'], ['CRS', 'MKT'], ['CRS', 'IND'], ['BAP', 'IND'], ['BAP', 'ROM'],
  ['THR', 'MKT'], ['CRS', 'IVR'], ['FRM', 'GEZ'], ['THR', 'IND'], ['THR', 'ROM'],
  // retune: transport lines and new links
  ['ADL', 'MKT'], ['YEH', 'MAY'], ['MTR', 'MAY'], ['QHT', 'MKT'], ['DBD', 'MAY'], ['TKZ', 'GBS'], ['ADW', 'MAY'],
  // retune: transport lines and new links
  ['ADW', 'MAY'], ['ADW', 'YEH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
