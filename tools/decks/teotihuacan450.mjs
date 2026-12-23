// Teotihuacan (450) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City
// deck under Mesoamerica. Not balanced yet.
// The great city of the Valley of Mexico at its height, perhaps 100,000 people: the Avenue of the Dead, the Pyramids of
// the Sun and Moon, the Feathered Serpent temple, painted apartment compounds and foreign quarters. Its own name and
// language are unknown; Teotihuacan is the Aztecs' name for its ruins.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Teotihuacan450Deck',
  title: 'Teotihuacan',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.2 (mean 0.15, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 450,
};

export const areas = {
  avenue: [
    ['AVE', 'The Avenue of the Dead', 0.5, 3], ['PLZ', 'The Moon Plaza', 0.5, 3], ['JAG', 'The jaguar murals', 0.5, 3],
    ['QTP', 'The Quetzalpapalotl palace', 0.5, 3], ['PRC', 'A procession', 0.5, 3, 'am'],
  ],
  sun: [
    ['SUN', 'The Pyramid of the Sun', 0.5, 3], ['CLM', 'Climbing at dawn', 0.5, 4, 'am'], ['CAV', 'The cave beneath', 0.5, 3],
    ['SPL', 'The Sun plaza', 0.5, 3], ['VEW', 'The view of the valley', 0.5, 4, 'pm'],
  ],
  moon: [
    ['MON', 'The Pyramid of the Moon', 0.5, 3], ['OFR', 'Offerings in the pyramid', 0.5, 3], ['CRG', 'Cerro Gordo behind it', 0.5, 3],
    ['GDS', 'The Great Goddess', 0.5, 3], ['PMA', 'Platform temples', 0.5, 3],
  ],
  ciudadela: [
    ['CDL', 'The Ciudadela', 0.5, 3], ['FSP', 'The Feathered Serpent temple', 0.5, 3], ['HDS', 'The serpent heads', 0.5, 3],
    ['GRC', 'The Great Compound market', 0.5, 3, 'am'], ['RUL', 'The rulers\' palaces', 0.5, 2],
  ],
  compounds: [
    ['TTL', 'Tetitla murals', 0.5, 2], ['TPN', 'Tepantitla\'s paradise mural', 0.5, 3], ['ATT', 'Atetelco', 0.5, 3],
    ['ZAC', 'Zacuala', 0.5, 2], ['CMP', 'An apartment compound', 0.5, 3], ['FST', 'A compound feast', 0.5, 3, 'pm'],
  ],
  crafts: [
    ['OBS', 'Obsidian workshops', 0.5, 3], ['THN', 'Thin Orange pottery', 0.5, 3], ['MSK', 'Stone masks', 0.5, 3],
    ['OAX', 'The Oaxaca barrio', 0.5, 3], ['MRC', 'The Merchants\' barrio', 0.5, 3], ['MAY', 'Maya visitors', 0.5, 3],
  ],
  dayTrips: [
    ['PCH', 'The Pachuca obsidian mines', 1, 3], ['LTX', 'Lake Texcoco', 1, 3], ['CRL', 'Cerro Colorado', 1, 3],
    ['TLX', 'The Tlaxcala valley', 1, 2], ['CHL', 'Cholula', 1, 3], ['OTB', 'Otumba springs', 1, 3], ['CRP', 'The farmlands', 1, 3],
    ['AZC', 'Azcapotzalco', 1, 3],
  ],
  transport: [
    ['$CNO', 'A lake canoe', 0.5, 2], ['$PTR', 'A porter with a tumpline', 0.5, 3], ['$CAN', 'The San Juan canal', 0.5, 3],
  ],
};

export const links = [
  ['avenue', 'sun'], ['avenue', 'moon'], ['avenue', 'ciudadela'], ['ciudadela', 'crafts'], ['sun', 'compounds'],
  ['compounds', 'crafts'], ['moon', 'compounds'],
  ['$CNO', 'LTX'], ['$CNO', 'AZC'], ['$CNO', 'ciudadela'], ['$PTR', 'crafts'], ['$PTR', 'PCH'], ['$PTR', 'CRL'], ['$PTR', 'TLX'],
  ['$PTR', 'CHL'], ['$PTR', 'OTB'], ['$CAN', 'ciudadela'], ['$CAN', 'CRP'], ['$CAN', 'LTX'],
  ['TLX', 'CHL'], ['LTX', 'AZC'], ['OTB', 'CRP'], ['PCH', 'OTB'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
