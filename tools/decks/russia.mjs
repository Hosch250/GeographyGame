// Russia destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Moscow (SVO) and St Petersburg (LED) are the hubs; the Sapsan joins them, the Trans-Siberian runs east, and Aeroflot reaches Kaliningrad and the Far East.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'RussiaDeck',
  title: 'Russia',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 5.1 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  moscow: [
    ['SVO', 'Sheremetyevo Airport', 0.5, 2],
    ['RED', 'Red Square', 0.5, 2],
    ['BAS', 'St. Basil\'s Cathedral', 0.5, 2],
    ['KRE', 'Kremlin and Armoury', 1, 2],
    ['GUM', 'GUM', 0.5, 2],
    ['BOL', 'Bolshoi Theatre', 0.5, 2, 'pm'],
    ['TRE', 'Tretyakov Gallery', 0.5, 2],
    ['PUS', 'Pushkin Museum', 0.5, 2],
    ['MET', 'Metro station tour', 0.5, 2],
    ['ARB', 'Arbat', 0.5, 2],
    ['ZAR', 'Zaryadye Park', 0.5, 2],
    ['GOR', 'Gorky Park', 0.5, 2],
    ['VDN', 'VDNKh', 0.5, 2],
    ['NOV', 'Novodevichy Convent', 0.5, 2],
    ['KOL', 'Kolomenskoye', 0.5, 2],
    ['IZM', 'Izmailovo market', 0.5, 2],
    ['BAN', 'Sanduny banya', 0.5, 2],
  ],
  stPetersburg: [
    ['LED', 'Pulkovo Airport', 0.5, 2],
    ['HER', 'Hermitage', 1, 2],
    ['NEV', 'Nevsky Prospekt', 0.5, 2],
    ['SPB', 'Church of the Savior on Spilled Blood', 0.5, 2],
    ['ISA', 'St. Isaac\'s colonnade', 0.5, 2],
    ['PPF', 'Peter and Paul Fortress', 0.5, 2],
    ['MAR', 'Mariinsky ballet', 0.5, 2, 'pm'],
    ['CAN', 'Canal boat', 0.5, 2],
    ['BRI', 'Drawbridges at night', 0.5, 2, 'pm'],
    ['WHN', 'White Nights', 0.5, 2, 'pm'],
    ['FAB', 'Fabergé Museum', 0.5, 2],
    ['PET', 'Peterhof', 1, 2],
    ['TSA', 'Catherine Palace and Amber Room', 1, 2],
    ['PAV', 'Pavlovsk', 1, 2],
    ['KRO', 'Kronstadt', 1, 2],
  ],
  goldenRing: [
    ['SER', 'Sergiev Posad', 1, 2],
    ['VLA', 'Vladimir', 1, 2],
    ['SUZ', 'Suzdal', 1, 2],
    ['YAR', 'Yaroslavl', 1, 2],
    ['ROS', 'Rostov Veliky', 1, 2],
    ['KOS', 'Kostroma', 1, 2],
    ['VEL', 'Veliky Novgorod', 1, 2],
    ['PSK', 'Pskov', 1, 2],
  ],
  north: [
    ['KIZ', 'Kizhi', 1, 2],
    ['VAL', 'Valaam', 1, 2],
    ['SOL', 'Solovetsky Islands', 1, 2],
    ['MUR', 'Murmansk northern lights', 1, 2],
    ['TER', 'Teriberka', 1, 2],
    ['KAR', 'Karelian lakes', 1, 2],
  ],
  volgaAndTheSouth: [
    ['KZN', 'Kazan', 1, 2],
    ['KKR', 'Kazan Kremlin', 0.5, 2],
    ['SVI', 'Sviyazhsk', 1, 2],
    ['NIZ', 'Nizhny Novgorod', 1, 2],
    ['VOL', 'Volgograd Motherland Calls', 1, 2],
    ['SOC', 'Sochi', 1, 2],
    ['KRP', 'Krasnaya Polyana', 1, 2],
    ['ELB', 'Mount Elbrus', 1, 2],
    ['KAL', 'Kaliningrad', 1, 2],
    ['CUR', 'Curonian Spit', 1, 2],
  ],
  siberiaAndTheEast: [
    ['EKA', 'Yekaterinburg', 1, 2],
    ['ALT', 'Altai Mountains', 1, 2],
    ['BAI', 'Lake Baikal', 1, 2],
    ['OLK', 'Olkhon Island', 1, 2],
    ['ICE', 'Baikal ice', 1, 2],
    ['KAM', 'Kamchatka volcanoes', 1, 2],
    ['GEY', 'Valley of Geysers', 1, 2],
    ['YAK', 'Yakutsk', 1, 2],
  ],
  transport: [
    ['$SAP', 'Sapsan train', 0.5, 2],
    ['$TSR', 'Trans-Siberian sleeper', 1, 2],
    ['$RIV', 'Volga river cruise', 1, 2],
    ['$DOM', 'Aeroflot flight', 0.5, 2],
    ['$MET', 'Moscow Metro', 0.5, 2],
  ],
};

export const links = [
  // Moscow
  ['SVO', 'RED'], ['RED', 'BAS'], ['RED', 'KRE'], ['RED', 'GUM'], ['GUM', 'BOL'], ['BOL', 'MET'], ['KRE', 'PUS'],
  ['PUS', 'ARB'], ['ZAR', 'BAS'], ['ZAR', 'TRE'], ['TRE', 'GOR'], ['GOR', 'NOV'], ['NOV', 'ARB'], ['VDN', 'MET'],
  ['IZM', 'MET'], ['KOL', 'GOR'], ['BAN', 'BOL'],
  // St Petersburg
  ['LED', 'NEV'], ['NEV', 'SPB'], ['SPB', 'HER'], ['HER', 'PPF'], ['HER', 'ISA'], ['ISA', 'MAR'], ['NEV', 'FAB'],
  ['NEV', 'CAN'], ['CAN', 'BRI'], ['BRI', 'PPF'], ['WHN', 'BRI'], ['LED', 'PET'], ['PET', 'KRO'], ['LED', 'TSA'],
  ['TSA', 'PAV'],
  // the Golden Ring and the northwest
  ['SVO', 'SER'], ['SER', 'ROS'], ['ROS', 'YAR'], ['YAR', 'KOS'], ['SER', 'VLA'], ['VLA', 'SUZ'], ['SVO', 'VEL'],
  ['VEL', 'LED'], ['VEL', 'PSK'],
  // the north
  ['LED', 'VAL'], ['VAL', 'KAR'], ['KAR', 'KIZ'], ['KAR', 'SOL'], ['KAR', 'MUR'], ['MUR', 'TER'],
  // the Volga and the south
  ['VLA', 'NIZ'], ['NIZ', 'KZN'], ['KZN', 'KKR'], ['KZN', 'SVI'], ['KZN', 'VOL'], ['VOL', 'SOC'], ['SOC', 'KRP'],
  ['KRP', 'ELB'], ['KAL', 'CUR'],
  // Siberia and the east
  ['KZN', 'EKA'], ['EKA', 'ALT'], ['ALT', 'BAI'], ['BAI', 'OLK'], ['BAI', 'ICE'], ['KAM', 'GEY'],
  // transport
  ['$SAP', 'SVO'], ['$SAP', 'LED'], ['$SAP', 'VEL'], ['$TSR', 'SVO'], ['$TSR', 'YAR'], ['$TSR', 'KZN'],
  ['$TSR', 'EKA'], ['$TSR', 'BAI'], ['$RIV', 'YAR'], ['$RIV', 'NIZ'], ['$RIV', 'KZN'], ['$RIV', 'VOL'],
  ['$RIV', 'KIZ'], ['$RIV', 'VAL'], ['$DOM', 'SVO'], ['$DOM', 'LED'], ['$DOM', 'KAL'], ['$DOM', 'SOC'],
  ['$DOM', 'KAM'], ['$DOM', 'YAK'], ['$DOM', 'BAI'], ['$DOM', 'MUR'], ['$MET', 'RED'], ['$MET', 'BOL'],
  ['$MET', 'ARB'], ['$MET', 'VDN'], ['$MET', 'KOL'], ['$MET', 'GOR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
