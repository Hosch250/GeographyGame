// Russia destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Moscow (SVO) and St Petersburg (LED) are the hubs; the Sapsan joins them, the Trans-Siberian runs east, and Aeroflot reaches Kaliningrad and the Far East.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'RussiaDeck',
  title: 'Russia',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.73, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  redSquare: [
    ['RED', 'Red Square', 0.5, 3],
    ['BAS', 'St. Basil\'s Cathedral', 0.5, 3],
    ['KRE', 'Kremlin and Armoury', 1, 3],
    ['GUM', 'GUM', 0.5, 3],
    ['ZAR', 'Zaryadye Park', 0.5, 3],
  ],
  theatreSquare: [
    ['BOL', 'Bolshoi Theatre', 0.5, 3, 'pm'],
    ['BAN', 'Sanduny banya', 0.5, 3],
  ],
  metroTour: [
    ['MET', 'Metro station tour', 0.5, 3],
  ],
  volkhonka: [
    ['PUS', 'Pushkin Museum', 0.5, 2],
    ['ARB', 'Arbat', 0.5, 3],
  ],
  tretyakov: [
    ['TRE', 'Tretyakov Gallery', 0.5, 2],
  ],
  gorkyPark: [
    ['GOR', 'Gorky Park', 0.5, 3],
  ],
  novodevichy: [
    ['NOV', 'Novodevichy Convent', 0.5, 2],
  ],
  vdnkh: [
    ['VDN', 'VDNKh', 0.5, 2],
  ],
  kolomenskoye: [
    ['KOL', 'Kolomenskoye', 0.5, 3],
  ],
  izmailovo: [
    ['IZM', 'Izmailovo market', 0.5, 2],
  ],
  sheremetyevo: [
    ['SVO', 'Sheremetyevo Airport', 0.5, 3],
  ],
  stPetersburg: [
    ['HER', 'Hermitage', 1, 3],
    ['NEV', 'Nevsky Prospekt', 0.5, 2],
    ['SPB', 'Church of the Savior on Spilled Blood', 0.5, 3],
    ['ISA', 'St. Isaac\'s colonnade', 0.5, 3],
    ['PPF', 'Peter and Paul Fortress', 0.5, 3],
    ['MAR', 'Mariinsky ballet', 0.5, 3, 'pm'],
    ['CAN', 'Canal boat', 0.5, 3],
    ['BRI', 'Drawbridges at night', 0.5, 3, 'pm'],
    ['WHN', 'White Nights', 0.5, 3, 'pm'],
    ['FAB', 'Fabergé Museum', 0.5, 3],
  ],
  peterhof: [
    ['PET', 'Peterhof', 1, 3],
  ],
  pushkinAndPavlovsk: [
    ['TSA', 'Catherine Palace and Amber Room', 1, 2],
    ['PAV', 'Pavlovsk', 1, 2],
  ],
  kronstadt: [
    ['KRO', 'Kronstadt', 1, 1],
  ],
  pulkovo: [
    ['LED', 'Pulkovo Airport', 0.5, 3],
  ],
  goldenRing: [
    ['SER', 'Sergiev Posad', 1, 3],
    ['VLA', 'Vladimir', 1, 3],
    ['SUZ', 'Suzdal', 1, 3],
    ['YAR', 'Yaroslavl', 1, 3],
    ['ROS', 'Rostov Veliky', 1, 3],
    ['KOS', 'Kostroma', 1, 3],
  ],
  velikyNovgorod: [
    ['VEL', 'Veliky Novgorod', 1, 3],
  ],
  pskov: [
    ['PSK', 'Pskov', 1, 2],
  ],
  karelia: [
    ['KIZ', 'Kizhi', 1, 3],
    ['VAL', 'Valaam', 1, 3],
    ['KAR', 'Karelian lakes', 1, 3],
  ],
  solovetsky: [
    ['SOL', 'Solovetsky Islands', 1, 2],
  ],
  kola: [
    ['MUR', 'Murmansk northern lights', 1, 3],
    ['TER', 'Teriberka', 1, 2],
  ],
  kazan: [
    ['KZN', 'Kazan', 1, 3],
    ['KKR', 'Kazan Kremlin', 0.5, 3],
    ['SVI', 'Sviyazhsk', 1, 1],
  ],
  nizhnyNovgorod: [
    ['NIZ', 'Nizhny Novgorod', 1, 3],
  ],
  volgograd: [
    ['VOL', 'Volgograd Motherland Calls', 1, 2],
  ],
  sochi: [
    ['SOC', 'Sochi', 1, 3],
    ['KRP', 'Krasnaya Polyana', 1, 3],
  ],
  elbrus: [
    ['ELB', 'Mount Elbrus', 1, 2],
  ],
  kaliningrad: [
    ['KAL', 'Kaliningrad', 1, 3],
    ['CUR', 'Curonian Spit', 1, 2],
  ],
  yekaterinburg: [
    ['EKA', 'Yekaterinburg', 1, 3],
  ],
  altai: [
    ['ALT', 'Altai Mountains', 1, 3],
  ],
  baikal: [
    ['BAI', 'Lake Baikal', 1, 3],
    ['OLK', 'Olkhon Island', 1, 2],
    ['ICE', 'Baikal ice', 1, 3],
  ],
  kamchatka: [
    ['KAM', 'Kamchatka volcanoes', 1, 3],
    ['GEY', 'Valley of Geysers', 1, 2],
  ],
  yakutsk: [
    ['YAK', 'Yakutsk', 1, 2],
  ],
  transport: [
    ['$SAP', 'Sapsan train', 0.5, 3],
    ['$TSR', 'Trans-Siberian sleeper', 1, 3],
    ['$RIV', 'Volga river cruise', 1, 3],
    ['$DOM', 'Aeroflot flight', 0.5, 3],
    ['$MET', 'Moscow Metro', 0.5, 3],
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
  ['TSA', 'PAV'], ['PET', 'HER'],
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
