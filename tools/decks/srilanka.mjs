// Sri Lanka destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Bandaranaike Airport (CMB) is the hub; the Kandy–Ella train climbs the hills, a car and driver does the loop, and seaplanes hop to the coast.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SrilankaDeck',
  title: 'Sri Lanka',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  colombo: [
    ['CMB', 'Bandaranaike Airport', 0.5, 2],
    ['GAL', 'Galle Face Green', 0.5, 2, 'pm'],
    ['PET', 'Pettah market', 0.5, 2],
    ['RED', 'Red Mosque', 0.5, 2],
    ['GAN', 'Gangaramaya Temple', 0.5, 2],
    ['NAT', 'National Museum', 0.5, 2],
    ['INF', 'Independence Square', 0.5, 2],
    ['MIN', 'Ministry of Crab', 0.5, 2, 'pm'],
    ['KOT', 'Kottu roti', 0.5, 2],
    ['NEG', 'Negombo', 1, 2],
    ['HOP', 'Hoppers breakfast', 0.5, 2],
  ],
  culturalTriangle: [
    ['SIG', 'Sigiriya', 1, 2],
    ['PID', 'Pidurangala at sunrise', 0.5, 2, 'am'],
    ['DAM', 'Dambulla cave temple', 1, 2],
    ['POL', 'Polonnaruwa', 1, 2],
    ['ANU', 'Anuradhapura', 1, 2],
    ['MIH', 'Mihintale', 1, 2],
    ['MEG', 'Minneriya elephant gathering', 1, 2],
    ['HAB', 'Habarana village tour', 0.5, 2],
    ['RIT', 'Ritigala', 1, 2],
  ],
  hillCountry: [
    ['KAN', 'Kandy', 1, 2],
    ['TOO', 'Temple of the Tooth', 0.5, 2],
    ['PER', 'Esala Perahera', 1, 2],
    ['KDA', 'Kandyan dance', 0.5, 2, 'pm'],
    ['PEA', 'Peradeniya Gardens', 0.5, 2],
    ['PIN', 'Pinnawala', 1, 2],
    ['NUW', 'Nuwara Eliya', 1, 2],
    ['TEA', 'Tea factory', 0.5, 2],
    ['HOR', 'Horton Plains', 1, 2],
    ['WOR', 'World\'s End', 0.5, 2, 'am'],
    ['ELL', 'Ella', 1, 2],
    ['NIN', 'Nine Arches Bridge', 0.5, 2],
    ['LIT', 'Little Adam\'s Peak', 0.5, 2],
    ['RAV', 'Ravana Falls', 0.5, 2],
    ['ADA', 'Adam\'s Peak night climb', 1, 2],
    ['HAP', 'Haputale', 1, 2],
    ['KNU', 'Knuckles Range', 1, 2],
  ],
  south: [
    ['GLL', 'Galle Fort', 1, 2],
    ['UNA', 'Unawatuna', 1, 2],
    ['JUN', 'Jungle Beach', 0.5, 2],
    ['STI', 'Stilt fishermen', 0.5, 2],
    ['MIR', 'Mirissa', 1, 2],
    ['WHA', 'Blue whale watching', 0.5, 2, 'am'],
    ['WEL', 'Weligama surf', 1, 2],
    ['TAN', 'Tangalle', 1, 2],
    ['HIK', 'Hikkaduwa turtles', 1, 2],
    ['BEN', 'Bentota river', 1, 2],
    ['BRI', 'Brief Garden', 0.5, 2],
    ['SIN', 'Sinharaja rainforest', 1, 2],
    ['UDA', 'Udawalawe', 1, 2],
    ['YAL', 'Yala leopards', 1, 2],
    ['KAT', 'Kataragama', 1, 2],
  ],
  eastAndNorth: [
    ['ARU', 'Arugam Bay', 1, 2],
    ['TRI', 'Trincomalee', 1, 2],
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
    ['$TRN', 'Kandy–Ella train', 1, 2],
    ['$TUK', 'Tuk-tuk', 0.5, 2],
    ['$BUS', 'Local bus', 1, 2],
    ['$DRV', 'Car and driver', 1, 2],
    ['$SEA', 'Seaplane', 0.5, 2],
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

export const buildDeck = (counts) => makeDeck(areas, links, counts);
