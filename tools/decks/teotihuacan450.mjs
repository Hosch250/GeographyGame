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
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 3.7 (mean 0.98, 3.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 450,
};

export const areas = {
  avenue: [
    ['AVE', 'The Avenue of the Dead', 0.5, 2], ['PLZ', 'The Moon Plaza', 0.5, 2], ['JAG', 'The jaguar murals', 0.5, 2],
    ['QTP', 'The Quetzalpapalotl palace', 0.5, 2], ['PRC', 'A procession', 0.5, 1, 'am'],
  ],
  sun: [
    ['SUN', 'The Pyramid of the Sun', 0.5, 2], ['CLM', 'Climbing at dawn', 0.5, 1, 'am'], ['CAV', 'The cave beneath', 0.5, 2],
    ['SPL', 'The Sun plaza', 0.5, 1], ['VEW', 'The view of the valley', 0.5, 1, 'pm'],
  ],
  moon: [
    ['MON', 'The Pyramid of the Moon', 0.5, 1], ['OFR', 'Offerings in the pyramid', 0.5, 2], ['CRG', 'Cerro Gordo behind it', 0.5, 1],
    ['GDS', 'The Great Goddess', 0.5, 2], ['PMA', 'Platform temples', 0.5, 2],
  ],
  ciudadela: [
    ['CDL', 'The Ciudadela', 0.5, 1], ['FSP', 'The Feathered Serpent temple', 0.5, 1], ['HDS', 'The serpent heads', 0.5, 1],
    ['GRC', 'The Great Compound market', 0.5, 1, 'am'], ['RUL', 'The rulers\' palaces', 0.5, 1],
  ],
  compounds: [
    ['TTL', 'Tetitla murals', 0.5, 2], ['TPN', 'Tepantitla\'s paradise mural', 0.5, 2], ['ATT', 'Atetelco', 0.5, 2],
    ['ZAC', 'Zacuala', 0.5, 2], ['CMP', 'An apartment compound', 0.5, 2], ['FST', 'A compound feast', 0.5, 1, 'pm'],
    ['VNT', 'La Ventilla', 0.5, 2],
    ['XLL', 'The Xalla palace', 0.5, 2],
    ['YYH', 'Yayahuala', 0.5, 2],
    ['OZT', 'Oztoyahualco', 0.5, 2],
    ['TPC', 'Teopancazco', 0.5, 2],
    ['TML', 'Tlamimilolpa', 0.5, 2],
  ],
  crafts: [
    ['OBS', 'Obsidian workshops', 0.5, 2], ['THN', 'Thin Orange pottery', 0.5, 1], ['MSK', 'Stone masks', 0.5, 2],
    ['OAX', 'The Oaxaca barrio', 0.5, 2], ['MRC', 'The Merchants\' barrio', 0.5, 2], ['MAY', 'Maya visitors', 0.5, 1],
    ['TLJ', 'The Tlajinga barrio', 0.5, 1],
  ],
  dayTrips: [
    ['PCH', 'The Pachuca obsidian mines', 1, 1], ['LTX', 'Lake Texcoco', 1, 2], 
    ['TLX', 'The Tlaxcala valley', 1, 1], ['CHL', 'Cholula', 1, 2], ['OTB', 'Otumba springs', 1, 2], 
    ['AZC', 'Azcapotzalco', 1, 2],
  ],
  crp: [['CRP', 'The farmlands', 1, 1]],
  crl: [['CRL', 'Cerro Colorado', 1, 1]],
  transport: [
    ['$CNO', 'A lake canoe', 0.5, 1], ['$PTR', 'A porter with a tumpline', 0.5, 1], ['$CAN', 'The San Juan canal', 0.5, 1],
  ],
};

export const links = [
  ['AVE', 'SPL'], ['PRC', 'CLM'], ['PLZ', 'GDS'], ['PRC', 'PMA'], ['AVE', 'RUL'], ['PRC', 'GRC'], ['GRC', 'OAX'],
  ['RUL', 'MSK'], ['SPL', 'CMP'], ['CAV', 'TPN'], ['TPN', 'OBS'], ['CMP', 'MSK'], ['OFR', 'TPN'], ['PMA', 'CMP'],
  ['$CNO', 'LTX'], ['$CNO', 'AZC'], ['$CNO', 'GRC'], ['$PTR', 'OAX'], ['$PTR', 'PCH'], ['$PTR', 'CRL'], ['$PTR', 'TLX'],
  ['$PTR', 'CHL'], ['$PTR', 'OTB'], ['$CAN', 'GRC'], ['$CAN', 'CRP'], ['$CAN', 'LTX'], ['TLX', 'CHL'], ['LTX', 'AZC'],
  ['OTB', 'CRP'], ['PCH', 'OTB'],
  // retune: transport lines and new links
  ['QTP', 'GDS'], ['JAG', 'GDS'], ['PLZ', 'MON'], ['PLZ', 'OFR'], ['QTP', 'MON'], ['QTP', 'OFR'], ['JAG', 'MON'],
  ['JAG', 'OFR'], ['CAV', 'MSK'], ['VEW', 'MSK'], ['JAG', 'PMA'], ['PRC', 'MSK'],
  // retune: transport lines and new links
  ['CRL', 'OAX'], ['OTB', 'MRC'], ['CRP', 'OAX'], ['PCH', 'CRG'], ['TLX', 'MRC'], ['CHL', 'MRC'], ['AZC', 'OAX'],
  // retune: transport lines and new links
  ['QTP', 'PMA'], ['AVE', 'CLM'], ['PLZ', 'PMA'], ['PRC', 'CAV'], ['AVE', 'SUN'], ['AVE', 'VEW'], ['PLZ', 'OBS'],
  ['CAV', 'OBS'],
  // retune: transport lines and new links
  ['VEW', 'OBS'], ['JAG', 'CAV'], ['QTP', 'SUN'], ['SUN', 'GDS'], ['VEW', 'GDS'],
  // retune: transport lines and new links
  ['GDS', 'XLL'], ['PLZ', 'XLL'], ['GRC', 'VNT'], ['SUN', 'MSK'], ['PRC', 'SUN'],
  // retune: transport lines and new links
 
  // retune: transport lines and new links
 
  // retune: transport lines and new links
  ['TML', 'OTB'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
