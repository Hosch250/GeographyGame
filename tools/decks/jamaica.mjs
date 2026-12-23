// Jamaica destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// Norman Manley (KIN) and Sangster (MBJ) are the airports; the Knutsford Express runs the north coast and over to Kingston.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'JamaicaDeck',
  title: 'Jamaica',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.76, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  kingston: [
    ['KIN', 'Norman Manley Airport', 0.5, 2],
    ['BOB', 'Bob Marley Museum', 0.5, 2],
    ['TUF', 'Tuff Gong studios', 0.5, 2],
    ['DEV', 'Devon House ice cream', 0.5, 2],
    ['NGJ', 'National Gallery of Jamaica', 0.5, 2],
    ['EMA', 'Emancipation Park', 0.5, 2],
    ['TRE', 'Trench Town Culture Yard', 0.5, 2],
    ['DUB', 'Dub Club sound system', 0.5, 2, 'pm'],
    ['SUN', 'Sunday street dance', 0.5, 2, 'pm'],
    ['PRO', 'Port Royal', 0.5, 2],
    ['LIM', 'Lime Cay', 0.5, 2],
    ['HEL', 'Hellshire Beach fried fish', 0.5, 2],
    ['BLU', 'Blue Mountain Peak sunrise', 1, 2],
    ['COF', 'Blue Mountain coffee', 0.5, 2],
    ['HOL', 'Holywell park', 0.5, 2],
  ],
  montegoBay: [
    ['MBJ', 'Sangster Airport', 0.5, 2],
    ['HIP', 'Hip Strip', 0.5, 2, 'pm'],
    ['DOC', 'Doctor\'s Cave Beach', 0.5, 2],
    ['ROS', 'Rose Hall Great House', 0.5, 2],
    ['GRE', 'Greenwood Great House', 0.5, 2],
    ['LUM', 'Luminous Lagoon', 0.5, 2, 'pm'],
    ['MAR', 'Martha Brae rafting', 0.5, 2],
    ['FAL', 'Falmouth', 0.5, 2],
    ['REF', 'Reggae Sumfest', 0.5, 2, 'pm'],
    ['SCO', 'Scotchie\'s jerk', 0.5, 2],
  ],
  ochoRios: [
    ['DUN', 'Dunn\'s River Falls', 0.5, 2, 'am'],
    ['MYS', 'Mystic Mountain bobsled', 0.5, 2],
    ['BLH', 'Blue Hole', 0.5, 3],
    ['FER', 'Fern Gully', 0.5, 3],
    ['NIN', 'Nine Mile, Bob Marley\'s birthplace', 1, 2],
    ['FIR', 'Firefly, Noël Coward\'s house', 0.5, 3],
    ['GOL', 'GoldenEye', 0.5, 2],
    ['GRN', 'Green Grotto Caves', 0.5, 3],
    ['DOL', 'Dolphin Cove', 0.5, 2],
  ],
  portAntonio: [
    ['POR', 'Port Antonio', 1, 2],
    ['BLA', 'Blue Lagoon', 0.5, 3],
    ['FRE', 'Frenchman\'s Cove', 0.5, 2],
    ['REA', 'Reach Falls', 0.5, 2],
    ['RIO', 'Rio Grande bamboo rafting', 1, 2],
    ['BOS', 'Boston Bay jerk', 0.5, 3],
    ['WIN', 'Winnifred Beach', 0.5, 3],
  ],
  southCoast: [
    ['TRA', 'Treasure Beach', 1, 2],
    ['PEL', 'Pelican Bar', 0.5, 2],
    ['YSF', 'YS Falls', 0.5, 2],
    ['BLC', 'Black River safari', 0.5, 3],
    ['APP', 'Appleton Estate rum', 0.5, 3],
    ['LOV', 'Lovers\' Leap', 0.5, 2],
    ['COC', 'Cockpit Country', 1, 3],
    ['ACC', 'Accompong Maroons', 1, 3],
  ],
  negril: [
    ['NEG', 'Seven Mile Beach', 1, 2],
    ['RIC', 'Rick\'s Café cliff jumping', 0.5, 2, 'pm'],
    ['LIG', 'Negril Lighthouse', 0.5, 2],
    ['MAY', 'Mayfield Falls', 1, 2],
  ],
  food: [
    ['ACK', 'Ackee and saltfish', 0.5, 2, 'am'],
    ['PAT', 'Patty', 0.5, 2],
    ['RUM', 'Rum punch', 0.5, 2, 'pm'],
  ],
  transport: [
    ['$ROU', 'Route taxi', 0.5, 2],
    ['$KNU', 'Knutsford Express bus', 0.5, 3],
    ['$CAR', 'Rental car', 0.5, 3],
    ['$FLT', 'Domestic hop', 0.5, 2],
  ],
};

export const links = [
  // Kingston and the Blue Mountains
  ['KIN', 'PRO'], ['PRO', 'LIM'], ['KIN', 'HEL'], ['BOB', 'DEV'], ['DEV', 'EMA'], ['TUF', 'TRE'], ['TRE', 'NGJ'],
  ['DUB', 'HOL'], ['SUN', 'TRE'], ['HOL', 'COF'], ['COF', 'BLU'], ['EMA', 'NGJ'], ['BOB', 'TUF'], ['KIN', 'NGJ'],
  // Montego Bay and Negril
  ['MBJ', 'HIP'], ['HIP', 'DOC'], ['ROS', 'GRE'], ['ROS', 'HIP'], ['FAL', 'GRE'], ['FAL', 'LUM'], ['FAL', 'MAR'],
  ['REF', 'HIP'], ['SCO', 'ROS'], ['NEG', 'RIC'], ['RIC', 'LIG'], ['MAY', 'NEG'], ['NEG', 'MBJ'],
  // Ocho Rios and Port Antonio
  ['DUN', 'MYS'], ['MYS', 'DOL'], ['DUN', 'BLH'], ['FER', 'DUN'], ['NIN', 'FER'], ['FIR', 'GOL'], ['GOL', 'GRN'],
  ['GRN', 'FAL'], ['POR', 'BLA'], ['BLA', 'FRE'], ['FRE', 'REA'], ['REA', 'BOS'], ['RIO', 'POR'], ['WIN', 'FRE'],
  ['GOL', 'POR'],
  // the south coast
  ['TRA', 'PEL'], ['TRA', 'YSF'], ['YSF', 'BLC'], ['BLC', 'APP'], ['TRA', 'LOV'], ['COC', 'ACC'], ['ACC', 'APP'],
  ['COC', 'FAL'], ['NEG', 'TRA'], ['KIN', 'APP'], ['BLU', 'POR'],
  // food
  ['ACK', 'DEV'], ['PAT', 'HIP'], ['RUM', 'RIC'],
  // transport
  ['$ROU', 'KIN'], ['$ROU', 'DUN'], ['$ROU', 'POR'], ['$ROU', 'TRA'], ['$ROU', 'NEG'], ['$KNU', 'KIN'],
  ['$KNU', 'MBJ'], ['$KNU', 'DUN'], ['$KNU', 'FAL'], ['$KNU', 'NEG'], ['$CAR', 'BLU'], ['$CAR', 'TRA'],
  ['$CAR', 'POR'], ['$CAR', 'COC'], ['$FLT', 'KIN'], ['$FLT', 'MBJ'], ['$FLT', 'POR'], ['$FLT', 'DUN'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['BLU', 'KIN'], ['DEV', 'KIN'], ['KIN', 'TUF'], ['KIN', 'NGJ'], ['BLU', 'BOB'], ['KIN', 'TRE'], ['DEV', 'EMA'], ['DUB', 'SUN'],
  ['LIM', 'PRO'], ['HEL', 'HOL'], ['BLU', 'COF'], ['KIN', 'SUN'], ['BOB', 'TUF'], ['DEV', 'NGJ'], ['EMA', 'TRE'], ['DUB', 'PRO'],
  ['HEL', 'LIM'], ['BLU', 'HOL'], ['BOB', 'COF'], ['KIN', 'PRO'], ['DEV', 'TUF'], ['NGJ', 'TRE'], ['EMA', 'SUN'], ['DUB', 'LIM'],
  ['BLU', 'HEL'], ['COF', 'HOL'], ['FAL', 'MBJ'], ['KIN', 'LIM'], ['BOB', 'DEV'], ['NGJ', 'TUF'], ['EMA', 'PRO'], ['DUB', 'TRE'],
  ['HEL', 'SUN'], ['BLU', 'POR'], ['BOB', 'HOL'], ['COF', 'KIN'], ['HIP', 'MBJ'], ['DEV', 'TRE'], ['NGJ', 'SUN'], ['EMA', 'TUF'],
  ['DUB', 'HEL'], ['BLU', 'PRO'], ['COF', 'LIM'], ['DOC', 'FAL'], ['DUN', 'GOL'], ['DEV', 'HOL'], ['MBJ', 'ROS'], ['FAL', 'HIP'],
  ['DUN', 'GRN'], ['COC', 'TRA'], ['BOB', 'KIN'], ['NGJ', 'PRO'], ['EMA', 'LIM'], ['TRE', 'TUF'], ['DUB', 'HOL'], ['BLU', 'SUN'],
  ['COF', 'HEL'], ['MBJ', 'REF'], ['GRE', 'LUM'], ['MAR', 'SCO'], ['GOL', 'POR'], ['FAL', 'ROS'], ['DUN', 'MYS'], ['APP', 'TRA'],
  ['BOB', 'NGJ'], ['DEV', 'DUB'], ['EMA', 'KIN'], ['SUN', 'TUF'], ['PRO', 'TRE'], ['BLU', 'LIM'], ['MBJ', 'SCO'], ['HIP', 'LUM'],
  ['DOC', 'GRE'], ['MAR', 'REF'], ['FAL', 'GRN'], ['DUN', 'FER'], ['BLH', 'NIN'], ['DOL', 'FIR'], ['BOB', 'HEL'], ['EMA', 'HOL'],
  ['COF', 'TUF'], ['POR', 'REA'], ['TRA', 'YSF'], ['BLC', 'COC'], ['DEV', 'SUN'], ['DUB', 'KIN'], ['LIM', 'NGJ'], ['HEL', 'TRE'],
  ['COF', 'PRO'], ['MBJ', 'NEG'], ['HIP', 'ROS'], ['DOC', 'LUM'], ['GRE', 'MAR'], ['FAL', 'REF'], ['DUN', 'NIN'], ['BLH', 'MYS'],
  ['FER', 'FIR'], ['GOL', 'GRN'], ['POR', 'RIO'], ['PEL', 'TRA'], ['APP', 'LOV'], ['ACC', 'COC'], ['BLU', 'TUF'], ['HOL', 'KIN'],
  ['HIP', 'SCO'], ['BLH', 'DOL'], ['POR', 'WIN'], ['BOB', 'EMA'], ['DEV', 'PRO'], ['DUB', 'NGJ'], ['SUN', 'TRE'], ['HOL', 'LIM'],
  ['DOC', 'MBJ'], ['ROS', 'SCO'], ['GRE', 'REF'], ['LUM', 'MAR'], ['DUN', 'FIR'], ['MYS', 'NIN'], ['FER', 'GOL'], ['DOL', 'GRN'],
  ['BLA', 'POR'], ['BOS', 'FRE'], ['PEL', 'YSF'], ['BLC', 'TRA'], ['APP', 'COC'], ['ACC', 'LOV'], ['DEV', 'HEL'], ['BLU', 'NGJ'],
  ['COF', 'EMA'], ['FAL', 'GRE'], ['NEG', 'TRA'], ['BOB', 'TRE'], ['DUB', 'TUF'], ['PRO', 'SUN'], ['HEL', 'KIN'], ['HIP', 'MAR'],
  ['DOC', 'ROS'], ['LUM', 'MBJ'], ['FAL', 'SCO'], ['BLH', 'DUN'], ['FER', 'MYS'], ['FIR', 'NIN'], ['DOL', 'GOL'], ['BLA', 'FRE'],
  ['REA', 'RIO'], ['BOS', 'POR'], ['BLC', 'PEL'], ['APP', 'YSF'], ['COC', 'LOV'], ['$ROU', 'NEG'], ['BOB', 'LIM'], ['BLU', 'DEV'],
  ['COF', 'NGJ'], ['HOL', 'TUF'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
