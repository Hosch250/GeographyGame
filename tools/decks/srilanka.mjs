// Sri Lanka destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Bandaranaike Airport (CMB) is the hub; the Kandy–Ella train climbs the hills, a car and driver does the loop, and seaplanes hop to the coast.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SrilankaDeck',
  title: 'Sri Lanka',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.75, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  colombo: [
    ['CMB', 'Bandaranaike Airport', 0.5, 1],
    ['GAL', 'Galle Face Green', 0.5, 1, 'pm'],
    ['PET', 'Pettah market', 0.5, 1],
    ['RED', 'Red Mosque', 0.5, 1],
    ['GAN', 'Gangaramaya Temple', 0.5, 1],
    ['NAT', 'National Museum', 0.5, 1],
    ['INF', 'Independence Square', 0.5, 1],
    ['MIN', 'Ministry of Crab', 0.5, 1, 'pm'],
    ['KOT', 'Kottu roti', 0.5, 1],
    ['NEG', 'Negombo', 1, 1],
    ['HOP', 'Hoppers breakfast', 0.5, 1],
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
    ['STI', 'Stilt fishermen', 0.5, 1],
    ['MIR', 'Mirissa', 1, 2],
    ['WHA', 'Blue whale watching', 0.5, 1, 'am'],
    ['WEL', 'Weligama surf', 1, 1],
    ['TAN', 'Tangalle', 1, 2],
    ['HIK', 'Hikkaduwa turtles', 1, 2],
    ['BEN', 'Bentota river', 1, 2],
    ['BRI', 'Brief Garden', 0.5, 2],
    ['SIN', 'Sinharaja rainforest', 1, 2],
    ['UDA', 'Udawalawe', 1, 1],
    ['YAL', 'Yala leopards', 1, 2],
    ['KAT', 'Kataragama', 1, 2],
  ],
  eastAndNorth: [
    ['ARU', 'Arugam Bay', 1, 2],
    ['TRI', 'Trincomalee', 1, 1],
    ['NIL', 'Nilaveli', 1, 2],
    ['PIG', 'Pigeon Island', 1, 2],
    ['PAS', 'Pasikudah', 1, 2],
    ['JAF', 'Jaffna', 1, 2],
    ['NAL', 'Nallur Kandaswamy', 0.5, 2],
    ['DEL', 'Delft Island', 1, 2],
    ['WIL', 'Wilpattu', 1, 2],
    ['KAL', 'Kalpitiya kitesurf', 1, 2],
  ],
  transport: [
    ['$TRN', 'Kandy–Ella train', 1, 1],
    ['$TUK', 'Tuk-tuk', 0.5, 1],
    ['$BUS', 'Local bus', 1, 1],
    ['$DRV', 'Car and driver', 1, 1],
    ['$SEA', 'Seaplane', 0.5, 1],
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
  ['$TRN', 'CMB'], ['$TRN', 'KAN'], ['$TRN', 'NUW'], ['$TRN', 'ELL'], ['$TRN', 'HAP'], ['$TRN', 'GLL'],
  ['$TRN', 'JAF'], ['$TRN', 'TRI'], ['$TUK', 'GAL'], ['$TUK', 'PET'], ['$TUK', 'KAN'], ['$TUK', 'ELL'],
  ['$TUK', 'GLL'], ['$TUK', 'MIR'], ['$TUK', 'SIG'], ['$BUS', 'PET'], ['$BUS', 'KAN'], ['$BUS', 'DAM'],
  ['$BUS', 'GLL'], ['$BUS', 'TAN'], ['$BUS', 'ARU'], ['$DRV', 'CMB'], ['$DRV', 'SIG'], ['$DRV', 'KAN'],
  ['$DRV', 'NUW'], ['$DRV', 'YAL'], ['$DRV', 'ARU'], ['$DRV', 'TRI'], ['$SEA', 'CMB'], ['$SEA', 'KAN'],
  ['$SEA', 'NUW'], ['$SEA', 'TRI'], ['$SEA', 'KAL'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['KAN', 'NUW'], ['ELL', 'KAN'], ['HAP', 'KAN'], ['KAN', 'PIN'], ['ELL', 'NUW'], ['KAN', 'TOO'], ['ELL', 'HAP'], ['GLL', 'YAL'],
  ['KAN', 'PER'], ['KDA', 'NUW'], ['KAN', 'PEA'], ['PIN', 'TEA'], ['NUW', 'WOR'], ['HOR', 'NIN'], ['ELL', 'LIT'], ['ADA', 'RAV'],
  ['HAP', 'KNU'], ['ELL', 'YAL'], ['GLL', 'MIR'], ['KAN', 'KDA'], ['TOO', 'WOR'], ['PER', 'PIN'], ['PEA', 'TEA'], ['NUW', 'RAV'],
  ['HOR', 'LIT'], ['ADA', 'NIN'], ['HAP', 'UDA'], ['GLL', 'TAN'], ['BEN', 'YAL'], ['KAN', 'KNU'], ['CMB', 'PIN'], ['PER', 'TOO'],
  ['KDA', 'PEA'], ['NUW', 'TEA'], ['HOR', 'WOR'], ['ELL', 'NIN'], ['LIT', 'RAV'], ['ADA', 'HAP'], ['GLL', 'UNA'], ['JUN', 'STI'],
  ['MIR', 'WHA'], ['WEL', 'YAL'], ['TAN', 'UDA'], ['HIK', 'SIN'], ['BEN', 'BRI'], ['KDA', 'KNU'], ['GLL', 'KAT'], ['CMB', 'PET'],
  ['KAN', 'TEA'], ['PER', 'WOR'], ['PEA', 'TOO'], ['PIN', 'RAV'], ['HOR', 'NUW'], ['ELL', 'KNU'], ['LIT', 'NIN'], ['UNA', 'WHA'],
  ['JUN', 'MIR'], ['STI', 'WEL'], ['TAN', 'YAL'], ['HIK', 'UDA'], ['BEN', 'SIN'], ['BRI', 'KAT'], ['ADA', 'KAN'], ['HAP', 'TOO'],
  ['ARU', 'TRI'], ['PER', 'TEA'], ['KDA', 'PIN'], ['PEA', 'WOR'], ['HOR', 'RAV'], ['NIN', 'NUW'], ['ADA', 'ELL'], ['HAP', 'LIT'],
  ['GLL', 'JUN'], ['UNA', 'WEL'], ['STI', 'WHA'], ['MIR', 'TAN'], ['HIK', 'YAL'], ['BEN', 'UDA'], ['BRI', 'SIN'], ['CMB', 'GAL'],
  ['NEG', 'PET'], ['HOR', 'KNU'], ['JUN', 'KAT'], ['JAF', 'TRI'], ['KAN', 'WOR'], ['PER', 'RAV'], ['KDA', 'TOO'], ['PEA', 'PIN'],
  ['ELL', 'TEA'], ['LIT', 'NUW'], ['ADA', 'KNU'], ['HAP', 'NIN'], ['GLL', 'STI'], ['UNA', 'YAL'], ['MIR', 'WEL'], ['TAN', 'WHA'],
  ['HIK', 'KAT'], ['BEN', 'PET'], ['BRI', 'UDA'], ['ARU', 'KAL'], ['CMB', 'RED'], ['GLL', 'SIN'], ['TRI', 'WIL'], ['CMB', 'GAN'],
  ['GAL', 'PET'], ['NAT', 'NEG'], ['INF', 'MIN'], ['HOP', 'KOT'], ['DAM', 'SIG'], ['ANU', 'JAF'], ['KAN', 'NIN'], ['KDA', 'PER'],
  ['PEA', 'RAV'], ['PIN', 'TOO'], ['TEA', 'WOR'], ['ELL', 'HOR'], ['ADA', 'NUW'], ['KNU', 'LIT'], ['JUN', 'UNA'], ['STI', 'TAN'],
  ['MIR', 'SIN'], ['WHA', 'YAL'], ['HIK', 'WEL'], ['BEN', 'KAT'], ['ARU', 'PAS'], ['KAL', 'TRI'], ['HAP', 'PER'], ['GLL', 'UDA'],
  ['BRI', 'UNA'], ['CMB', 'NAT'], ['GAL', 'RED'], ['GAN', 'PET'], ['INF', 'KOT'], ['MIN', 'NEG'], ['DAM', 'POL'], ['ANU', 'SIG'],
  ['MIH', 'TRI'], ['KAN', 'LIT'], ['KDA', 'TEA'], ['PIN', 'WOR'], ['NUW', 'TOO'], ['HOR', 'PEA'], ['ELL', 'RAV'], ['KNU', 'NIN'],
  ['JUN', 'WHA'], ['STI', 'UDA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
