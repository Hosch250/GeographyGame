// Russia destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Moscow (SVO) and St Petersburg (LED) are the hubs; the Sapsan joins them, the Trans-Siberian runs east, and Aeroflot reaches Kaliningrad and the Far East.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'RussiaDeck',
  title: 'Russia',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.80, 0.3% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  redSquare: [
    ['RED', 'Red Square', 0.5, 2],
    ['BAS', 'St. Basil\'s Cathedral', 0.5, 1],
    ['KRE', 'Kremlin and Armoury', 1, 2],
    ['GUM', 'GUM', 0.5, 2],
    ['ZAR', 'Zaryadye Park', 0.5, 2],
    ['LEN', 'Lenin\'s Mausoleum', 0.5, 1, 'am'],
  ],
  theatreSquare: [
    ['BOL', 'Bolshoi Theatre', 0.5, 1, 'pm'],
    ['BAN', 'Sanduny banya', 0.5, 1],
    ['ELI', 'Eliseevsky food hall', 0.5, 1],
  ],
  metroTour: [
    ['MET', 'Metro station tour', 0.5, 1],
  ],
  volkhonka: [
    ['PUS', 'Pushkin Museum', 0.5, 1],
    ['ARB', 'Arbat', 0.5, 1],
    ['TSY', 'Tsaritsyno', 0.5, 1],
  ],
  tretyakov: [
    ['TRE', 'Tretyakov Gallery', 0.5, 1],
  ],
  gorkyPark: [
    ['GOR', 'Gorky Park', 0.5, 1],
  ],
  novodevichy: [
    ['NOV', 'Novodevichy Convent', 0.5, 1],
  ],
  vdnkh: [
    ['VDN', 'VDNKh', 0.5, 1],
  ],
  kolomenskoye: [
    ['KOL', 'Kolomenskoye', 0.5, 1],
  ],
  izmailovo: [
    ['IZM', 'Izmailovo market', 0.5, 1],
  ],
  sheremetyevo: [
    ['SVO', 'Sheremetyevo Airport', 0.5, 1],
  ],
  stPetersburg: [
    ['HER', 'Hermitage', 1, 2],
    ['NEV', 'Nevsky Prospekt', 0.5, 2],
    ['SPB', 'Church of the Savior on Spilled Blood', 0.5, 2],
    ['ISA', 'St. Isaac\'s colonnade', 0.5, 2],
    ['PPF', 'Peter and Paul Fortress', 0.5, 2],
    ['MAR', 'Mariinsky ballet', 0.5, 1, 'pm'],
    ['CAN', 'Canal boat', 0.5, 2],
    ['BRI', 'Drawbridges at night', 0.5, 1, 'pm'],
    ['WHN', 'White Nights', 0.5, 1, 'pm'],
    ['FAB', 'Fabergé Museum', 0.5, 2],
    ['KZC', 'Kazan Cathedral', 0.5, 2],
    ['YUS', 'Yusupov Palace', 0.5, 2],
  ],
  peterhof: [
    ['PET', 'Peterhof', 1, 1],
  ],
  pushkinAndPavlovsk: [
    ['TSA', 'Catherine Palace and Amber Room', 1, 1],
    ['PAV', 'Pavlovsk', 1, 1],
  ],
  kronstadt: [
    ['KRO', 'Kronstadt', 1, 1],
  ],
  pulkovo: [
    ['LED', 'Pulkovo Airport', 0.5, 1],
  ],
  goldenRing: [
    ['SER', 'Sergiev Posad', 1, 1],
    ['VLA', 'Vladimir', 1, 1],
    ['SUZ', 'Suzdal', 1, 1],
    ['YAR', 'Yaroslavl', 1, 2],
    ['ROS', 'Rostov Veliky', 1, 1],
    ['KOS', 'Kostroma', 1, 1],
    ['PER', 'Pereslavl-Zalessky', 0.5, 1],
  ],
  velikyNovgorod: [
    ['VEL', 'Veliky Novgorod', 1, 1],
  ],
  pskov: [
    ['PSK', 'Pskov', 1, 1],
  ],
  karelia: [
    ['KIZ', 'Kizhi', 1, 1],
    ['VAL', 'Valaam', 1, 1],
    ['KAR', 'Karelian lakes', 1, 1],
    ['RUS', 'Ruskeala marble canyon', 1, 1],
  ],
  solovetsky: [
    ['SOL', 'Solovetsky Islands', 1, 1],
  ],
  kola: [
    ['MUR', 'Murmansk northern lights', 1, 1],
    ['TER', 'Teriberka', 1, 1],
  ],
  kazan: [
    ['KZN', 'Kazan', 1, 1],
    ['KKR', 'Kazan Kremlin', 0.5, 1],
    ['SVI', 'Sviyazhsk', 1, 1],
  ],
  nizhnyNovgorod: [
    ['NIZ', 'Nizhny Novgorod', 1, 1],
  ],
  volgograd: [
    ['VOL', 'Volgograd Motherland Calls', 1, 1],
  ],
  sochi: [
    ['SOC', 'Sochi', 1, 1],
    ['KRP', 'Krasnaya Polyana', 1, 1],
  ],
  elbrus: [
    ['ELB', 'Mount Elbrus', 1, 1],
  ],
  kaliningrad: [
    ['KAL', 'Kaliningrad', 1, 1],
    ['CUR', 'Curonian Spit', 1, 1],
  ],
  yekaterinburg: [
    ['EKA', 'Yekaterinburg', 1, 1],
  ],
  altai: [
    ['ALT', 'Altai Mountains', 1, 1],
  ],
  baikal: [
    ['BAI', 'Lake Baikal', 1, 1],
    ['OLK', 'Olkhon Island', 1, 1],
    ['ICE', 'Baikal ice', 1, 1],
    ['LIS', 'Listvyanka', 0.5, 1],
  ],
  kamchatka: [
    ['KAM', 'Kamchatka volcanoes', 1, 1],
    ['GEY', 'Valley of Geysers', 1, 1],
  ],
  yakutsk: [
    ['YAK', 'Yakutsk', 1, 2],
  ],
  transport: [
    ['$TSR', 'Trans-Siberian sleeper', 1, 1],
    ['$RIV', 'Volga river cruise', 1, 1],
    ['$DOM', 'Aeroflot flight', 0.5, 1],
    ['$MET', 'Moscow Metro', 0.5, 2],
    ['$SAP', 'Sapsan train', 0.5, 2],
    ['$AEX', 'Aeroexpress', 0.5, 2],
    ['$LGR', 'Lastochka to the Golden Ring', 1, 2],
    ['$ELK', 'Elektrichka around St Petersburg', 0.5, 2],
    ['$MTR', 'Meteor hydrofoil', 0.5, 2],
    ['$TNP', 'Train to Novgorod and Pskov', 1, 2],
    ['$TKA', 'Lastochka to Karelia', 1, 2],
    ['$ARK', 'Arktika train', 1, 2],
    ['$BSO', 'Boat to Solovetsky', 1, 1],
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
  ['$TSR', 'SVO'], ['$TSR', 'YAR'], ['$TSR', 'KZN'],
  ['$TSR', 'EKA'], ['$TSR', 'BAI'], ['$RIV', 'YAR'], ['$RIV', 'NIZ'], ['$RIV', 'KZN'], ['$RIV', 'VOL'],
  ['$RIV', 'KIZ'], ['$RIV', 'VAL'], ['$DOM', 'SVO'], ['$DOM', 'LED'], ['$DOM', 'KAL'], ['$DOM', 'SOC'],
  ['$DOM', 'KAM'], ['$DOM', 'YAK'], ['$DOM', 'BAI'], ['$DOM', 'MUR'], 
  // retune: transport lines and new links
  ['$MET', 'redSquare'], ['$MET', 'theatreSquare'], ['$MET', 'metroTour'], ['$MET', 'volkhonka'], ['$MET', 'tretyakov'], ['$MET', 'gorkyPark'], ['$MET', 'novodevichy'],
  ['$MET', 'vdnkh'], ['$MET', 'kolomenskoye'], ['$MET', 'izmailovo'], ['$SAP', 'redSquare'], ['$SAP', 'theatreSquare'], ['$SAP', 'stPetersburg'], ['$AEX', 'sheremetyevo'],
  ['$AEX', 'redSquare'], ['$AEX', 'theatreSquare'], ['$LGR', 'redSquare'], ['$LGR', 'theatreSquare'], ['$LGR', 'goldenRing'], ['$ELK', 'stPetersburg'], ['$ELK', 'peterhof'],
  ['$ELK', 'pushkinAndPavlovsk'], ['$ELK', 'pulkovo'], ['$MTR', 'stPetersburg'], ['$MTR', 'peterhof'], ['$MTR', 'kronstadt'], ['$TNP', 'stPetersburg'], ['$TNP', 'velikyNovgorod'],
  ['$TNP', 'pskov'], ['$TKA', 'stPetersburg'], ['$TKA', 'karelia'],
  // retune: transport lines and new links
  ['$ARK', 'stPetersburg'], ['$ARK', 'karelia'], ['$ARK', 'kola'], ['$BSO', 'karelia'], ['$BSO', 'solovetsky'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
