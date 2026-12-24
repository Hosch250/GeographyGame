// Sri Lanka destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Bandaranaike Airport (CMB) is the hub; the Kandy–Ella train climbs the hills, a car and driver does the loop, and seaplanes hop to the coast.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SrilankaDeck',
  title: 'Sri Lanka',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.73, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  colombo: [
    ['CMB', 'Bandaranaike Airport', 0.5, 2],
    ['GAL', 'Galle Face Green', 0.5, 1, 'pm'],
    ['PET', 'Pettah market', 0.5, 2],
    ['RED', 'Red Mosque', 0.5, 2],
    ['GAN', 'Gangaramaya Temple', 0.5, 2],
    ['NAT', 'National Museum', 0.5, 2],
    ['INF', 'Independence Square', 0.5, 2],
    ['MIN', 'Ministry of Crab', 0.5, 1, 'pm'],
    ['KOT', 'Kottu roti', 0.5, 2],
    ['NEG', 'Negombo', 1, 2],
    ['HOP', 'Hoppers breakfast', 0.5, 2],
  ],
  culturalTriangle: [
    ['SIG', 'Sigiriya', 1, 1],
    ['PID', 'Pidurangala at sunrise', 0.5, 1, 'am'],
    ['DAM', 'Dambulla cave temple', 1, 1],
    ['POL', 'Polonnaruwa', 1, 1],
    ['ANU', 'Anuradhapura', 1, 1],
    ['MIH', 'Mihintale', 1, 1],
    ['MEG', 'Minneriya elephant gathering', 1, 1],
    ['HAB', 'Habarana village tour', 0.5, 1],
    ['RIT', 'Ritigala', 1, 1],
  ],
  hillCountry: [
    ['KAN', 'Kandy', 1, 1],
    ['TOO', 'Temple of the Tooth', 0.5, 1],
    ['PER', 'Esala Perahera', 1, 1],
    ['KDA', 'Kandyan dance', 0.5, 1, 'pm'],
    ['PEA', 'Peradeniya Gardens', 0.5, 1],
    ['PIN', 'Pinnawala', 1, 1],
    ['NUW', 'Nuwara Eliya', 1, 1],
    ['TEA', 'Tea factory', 0.5, 1],
    ['HOR', 'Horton Plains', 1, 1],
    ['WOR', 'World\'s End', 0.5, 1, 'am'],
    ['ELL', 'Ella', 1, 1],
    ['NIN', 'Nine Arches Bridge', 0.5, 1],
    ['LIT', 'Little Adam\'s Peak', 0.5, 1],
    ['RAV', 'Ravana Falls', 0.5, 1],
    ['ADA', 'Adam\'s Peak night climb', 1, 1],
    ['HAP', 'Haputale', 1, 1],
    ['KNU', 'Knuckles Range', 1, 1],
  ],
  south: [
    ['GLL', 'Galle Fort', 1, 1],
    ['UNA', 'Unawatuna', 1, 1],
    ['JUN', 'Jungle Beach', 0.5, 1],
    ['STI', 'Stilt fishermen', 0.5, 2],
    ['MIR', 'Mirissa', 1, 1],
    ['WHA', 'Blue whale watching', 0.5, 1, 'am'],
    ['WEL', 'Weligama surf', 1, 1],
    ['TAN', 'Tangalle', 1, 1],
    ['HIK', 'Hikkaduwa turtles', 1, 1],
    ['BEN', 'Bentota river', 1, 1],
    ['BRI', 'Brief Garden', 0.5, 1],
    ['SIN', 'Sinharaja rainforest', 1, 1],
    ['UDA', 'Udawalawe', 1, 1],
    ['YAL', 'Yala leopards', 1, 1],
    ['KAT', 'Kataragama', 1, 1],
  ],
  eastAndNorth: [
    ['ARU', 'Arugam Bay', 1, 1],
    ['TRI', 'Trincomalee', 1, 1],
    ['NIL', 'Nilaveli', 1, 1],
    ['PIG', 'Pigeon Island', 1, 1],
    ['PAS', 'Pasikudah', 1, 1],
    ['JAF', 'Jaffna', 1, 1],
    ['NAL', 'Nallur Kandaswamy', 0.5, 1],
    ['DEL', 'Delft Island', 1, 1],
    ['WIL', 'Wilpattu', 1, 1],
    ['KAL', 'Kalpitiya kitesurf', 1, 1],
  ],
  transport: [
    ['$SEA', 'Seaplane', 0.5, 1],
    ['$MLH', 'Main line to the hills', 1, 2],
    ['$BKD', 'Bus Kandy–Dambulla', 1, 1],
    ['$BTA', 'Bus Tangalle–Arugam Bay', 1, 1],
    ['$DST', 'Driver from Sigiriya to Trincomalee', 1, 1],
    ['$TSC', 'Tuk-tuk down the south coast', 0.5, 1],
    ['$CLG', 'Coast line to Galle', 1, 2],
    ['$NLJ', 'Northern line to Jaffna', 1, 2],
  ],
};

export const links = [
  // Colombo
  ['CMB', 'NEG'], ['GAL', 'INF'], ['INF', 'NAT'], ['NAT', 'GAN'], ['GAN', 'GAL'], ['GAL', 'PET'], ['PET', 'RED'],
  ['MIN', 'GAL'], ['KOT', 'PET'], ['HOP', 'GAL'], ['CMB', 'PET'],
  // the Cultural Triangle
  ['SIG', 'PID'], ['SIG', 'DAM'], ['DAM', 'HAB'], ['HAB', 'MEG'], ['MEG', 'POL'], ['HAB', 'RIT'], ['RIT', 'ANU'],
  ['ANU', 'MIH'], ['NEG', 'KAL'], ['KAL', 'WIL'], ['WIL', 'ANU'],
  // the hill country
  ['DAM', 'KAN'], ['KAN', 'TOO'], ['TOO', 'PER'], ['TOO', 'KDA'], ['KAN', 'PEA'], ['PEA', 'PIN'], ['PIN', 'CMB'],
  ['KAN', 'KNU'], ['KAN', 'NUW'], ['NUW', 'TEA'], ['NUW', 'HOR'], ['HOR', 'WOR'], ['NUW', 'ELL'], ['ELL', 'NIN'],
  ['ELL', 'LIT'], ['ELL', 'RAV'], ['HOR', 'HAP'], ['HAP', 'ELL'], ['NUW', 'ADA'],
  // the south
  ['PET', 'BEN'], ['BEN', 'BRI'], ['BEN', 'HIK'], ['HIK', 'GLL'], ['GLL', 'UNA'], ['UNA', 'JUN'], ['UNA', 'STI'],
  ['STI', 'WEL'], ['WEL', 'MIR'], ['MIR', 'WHA'], ['MIR', 'TAN'], ['TAN', 'YAL'], ['YAL', 'KAT'], ['KAT', 'UDA'],
  ['UDA', 'SIN'], ['SIN', 'GLL'], ['ELL', 'YAL'], ['UDA', 'HAP'],
  // the east and north
  ['YAL', 'ARU'], ['POL', 'PAS'], ['PAS', 'TRI'], ['TRI', 'NIL'], ['NIL', 'PIG'], ['ANU', 'JAF'], ['JAF', 'NAL'],
  ['JAF', 'DEL'], ['MIH', 'TRI'],
  // transport
  ['$SEA', 'CMB'], ['$SEA', 'KAN'],
  ['$SEA', 'NUW'], ['$SEA', 'TRI'], ['$SEA', 'KAL'],
  // retune: transport lines and new links
  ['$MLH', 'colombo'], ['$MLH', 'KAN'], ['$MLH', 'TOO'], ['$MLH', 'PEA'], ['$MLH', 'NUW'], ['$MLH', 'TEA'], ['$MLH', 'ELL'],
  ['$MLH', 'NIN'], ['$MLH', 'LIT'], ['$MLH', 'RAV'], ['$MLH', 'HAP'], ['$BKD', 'KAN'], ['$BKD', 'TOO'], ['$BKD', 'PEA'],
  ['$BKD', 'KDA'], ['$BKD', 'PER'], ['$BKD', 'DAM'], ['$BTA', 'TAN'], ['$BTA', 'ARU'], ['$DST', 'SIG'], ['$DST', 'PID'],
  ['$DST', 'TRI'], ['$DST', 'NIL'], ['$DST', 'PIG'], ['$TSC', 'GLL'], ['$TSC', 'MIR'], ['$CLG', 'colombo'], ['$CLG', 'BEN'],
  ['$CLG', 'HIK'], ['$CLG', 'GLL'], ['$CLG', 'UNA'], ['$CLG', 'STI'], ['$CLG', 'WEL'], ['$CLG', 'MIR'], ['$NLJ', 'colombo'],
  ['$NLJ', 'JAF'], ['$NLJ', 'NAL'], ['$NLJ', 'DEL'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['GLL', 'MIR'], ['GLL', 'WHA'], ['GLL', 'WEL'], ['GLL', 'TAN'], ['GLL', 'YAL'], ['GLL', 'KAT'], ['GLL', 'UDA'], ['UNA', 'MIR'],
  ['UNA', 'WHA'], ['UNA', 'WEL'], ['UNA', 'TAN'], ['UNA', 'YAL'], ['UNA', 'KAT'], ['UNA', 'UDA'], ['JUN', 'MIR'], ['JUN', 'WHA'],
  ['JUN', 'WEL'], ['JUN', 'TAN'], ['JUN', 'YAL'], ['JUN', 'KAT'], ['JUN', 'UDA'], ['HIK', 'MIR'], ['HIK', 'WHA'], ['HIK', 'WEL'],
  ['HIK', 'TAN'], ['HIK', 'YAL'], ['HIK', 'KAT'], ['HIK', 'UDA'], ['BEN', 'MIR'], ['BEN', 'WHA'], ['BEN', 'WEL'], ['BEN', 'TAN'],
  ['BEN', 'YAL'], ['BEN', 'KAT'], ['BEN', 'UDA'], ['BRI', 'MIR'], ['BRI', 'WHA'], ['BRI', 'WEL'], ['BRI', 'TAN'], ['BRI', 'YAL'],
  ['BRI', 'KAT'], ['BRI', 'UDA'], ['KAN', 'ELL'], ['KAN', 'NIN'], ['KAN', 'LIT'], ['KAN', 'RAV'], ['KAN', 'HAP'], ['KAN', 'HOR'],
  ['KAN', 'WOR'], ['TOO', 'ELL'], ['TOO', 'NIN'], ['TOO', 'LIT'], ['TOO', 'RAV'], ['TOO', 'HAP'], ['TOO', 'HOR'], ['TOO', 'WOR'],
  ['PER', 'ELL'], ['PER', 'NIN'], ['PER', 'LIT'], ['PER', 'RAV'], ['PER', 'HAP'], ['PER', 'HOR'], ['PER', 'WOR'], ['KDA', 'ELL'],
  ['KDA', 'NIN'], ['KDA', 'LIT'], ['KDA', 'RAV'], ['KDA', 'HAP'], ['KDA', 'HOR'], ['KDA', 'WOR'], ['PEA', 'ELL'], ['PEA', 'NIN'],
  ['PEA', 'LIT'], ['PEA', 'RAV'], ['PEA', 'HAP'], ['PEA', 'HOR'], ['PEA', 'WOR'], ['PIN', 'ELL'], ['PIN', 'NIN'], ['PIN', 'LIT'],
  ['PIN', 'RAV'], ['PIN', 'HAP'], ['PIN', 'HOR'], ['PIN', 'WOR'], ['KNU', 'ELL'], ['KNU', 'NIN'], ['KNU', 'LIT'], ['KNU', 'RAV'],
  ['KNU', 'HAP'], ['KNU', 'HOR'], ['KNU', 'WOR'], ['ADA', 'ELL'], ['ADA', 'NIN'], ['ADA', 'LIT'], ['ADA', 'RAV'], ['ADA', 'HAP'],
  ['TRI', 'ARU'], ['TRI', 'JAF'], ['TRI', 'NAL'], ['TRI', 'DEL'], ['TRI', 'WIL'], ['TRI', 'KAL'], ['NIL', 'ARU'], ['NIL', 'JAF'],
  ['NIL', 'NAL'], ['NIL', 'DEL'], ['NIL', 'WIL'], ['NIL', 'KAL'], ['PIG', 'ARU'], ['PIG', 'JAF'], ['PIG', 'NAL'], ['PIG', 'DEL'],
  ['PIG', 'WIL'], ['PIG', 'KAL'], ['PAS', 'ARU'], ['PAS', 'JAF'], ['PAS', 'NAL'], ['PAS', 'DEL'], ['PAS', 'WIL'], ['PAS', 'KAL'],
  ['ARU', 'JAF'], ['ARU', 'NAL'], ['ARU', 'DEL'], ['ARU', 'WIL'], ['ARU', 'KAL'], ['JAF', 'WIL'], ['JAF', 'KAL'], ['NAL', 'WIL'],
  ['NAL', 'KAL'], ['DEL', 'WIL'], ['DEL', 'KAL'], ['ANU', 'POL'], ['ANU', 'MEG'], ['MIH', 'POL'], ['MIH', 'MEG'], ['SIN', 'YAL'],
  ['SIN', 'KAT'], ['SIN', 'UDA'], ['SIN', 'TAN'], ['KAN', 'NUW'], ['KAN', 'TEA'], ['KAN', 'ADA'], ['TOO', 'NUW'], ['TOO', 'TEA'],
  ['TOO', 'ADA'], ['PER', 'NUW'], ['PER', 'TEA'], ['PER', 'ADA'], ['KDA', 'NUW'], ['KDA', 'TEA'], ['KDA', 'ADA'], ['PEA', 'NUW'],
  ['PEA', 'TEA'], ['PEA', 'ADA'], ['PIN', 'NUW'], ['PIN', 'TEA'], ['PIN', 'ADA'], ['KNU', 'NUW'], ['KNU', 'TEA'], ['KNU', 'ADA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
