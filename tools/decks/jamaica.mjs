// Jamaica destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// Norman Manley (KIN) and Sangster (MBJ) are the airports; the Knutsford Express runs the north coast and over to Kingston.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'JamaicaDeck',
  title: 'Jamaica',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.63, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['DUB', 'Dub Club sound system', 0.5, 1, 'pm'],
    ['SUN', 'Sunday street dance', 0.5, 1, 'pm'],
    ['PRO', 'Port Royal', 0.5, 2],
    ['LIM', 'Lime Cay', 0.5, 2],
    ['HEL', 'Hellshire Beach fried fish', 0.5, 2],
    ['BLU', 'Blue Mountain Peak sunrise', 1, 2],
    ['COF', 'Blue Mountain coffee', 0.5, 2],
    ['HOL', 'Holywell park', 0.5, 2],
    ['HGD', 'Hope Gardens', 0.5, 2],
    ['CMK', 'Coronation Market', 0.5, 1, 'am'],
    ['SHI', 'Strawberry Hill', 0.5, 2],
  ],
  montegoBay: [
    ['MBJ', 'Sangster Airport', 0.5, 1],
    ['HIP', 'Hip Strip', 0.5, 1, 'pm'],
    ['DOC', 'Doctor\'s Cave Beach', 0.5, 1],
    ['ROS', 'Rose Hall Great House', 0.5, 1],
    ['GRE', 'Greenwood Great House', 0.5, 1],
    ['LUM', 'Luminous Lagoon', 0.5, 1, 'pm'],
    ['MAR', 'Martha Brae rafting', 0.5, 1],
    ['FAL', 'Falmouth', 0.5, 1],
    ['REF', 'Reggae Sumfest', 0.5, 1, 'pm'],
    ['SCO', 'Scotchie\'s jerk', 0.5, 1],
    ['SSS', 'Sam Sharpe Square', 0.5, 1],
  ],
  ochoRios: [
    ['DUN', 'Dunn\'s River Falls', 0.5, 1, 'am'],
    ['MYS', 'Mystic Mountain bobsled', 0.5, 1],
    ['BLH', 'Blue Hole', 0.5, 2],
    ['FER', 'Fern Gully', 0.5, 1],
    ['NIN', 'Nine Mile, Bob Marley\'s birthplace', 1, 1],
    ['FIR', 'Firefly, Noël Coward\'s house', 0.5, 1],
    ['GOL', 'GoldenEye', 0.5, 1],
    ['GRN', 'Green Grotto Caves', 0.5, 1],
    ['DOL', 'Dolphin Cove', 0.5, 2],
    ['KON', 'Konoko Falls', 0.5, 1],
    ['COY', 'Coyaba gardens', 0.5, 2],
  ],
  portAntonio: [
    ['POR', 'Port Antonio', 1, 2],
    ['BLA', 'Blue Lagoon', 0.5, 1],
    ['FRE', 'Frenchman\'s Cove', 0.5, 1],
    ['REA', 'Reach Falls', 0.5, 1],
    ['RIO', 'Rio Grande bamboo rafting', 1, 1],
    ['BOS', 'Boston Bay jerk', 0.5, 1],
    ['WIN', 'Winnifred Beach', 0.5, 1],
    ['SOM', 'Somerset Falls', 0.5, 1],
    ['LBS', 'Long Bay surf', 0.5, 1],
  ],
  southCoast: [
    ['TRA', 'Treasure Beach', 1, 1],
    ['PEL', 'Pelican Bar', 0.5, 1],
    ['YSF', 'YS Falls', 0.5, 1],
    ['BLC', 'Black River safari', 0.5, 1],
    ['APP', 'Appleton Estate rum', 0.5, 2],
    ['LOV', 'Lovers\' Leap', 0.5, 1],
    ['COC', 'Cockpit Country', 1, 1],
    ['ACC', 'Accompong Maroons', 1, 1],
    ['LOC', 'Little Ochie seafood', 0.5, 1],
    ['BLF', 'Bluefields beach', 0.5, 1],
  ],
  negril: [
    ['NEG', 'Seven Mile Beach', 1, 1],
    ['RIC', 'Rick\'s Café cliff jumping', 0.5, 1, 'pm'],
    ['LIG', 'Negril Lighthouse', 0.5, 1],
    ['MAY', 'Mayfield Falls', 1, 1],
    ['RPR', 'Royal Palm Reserve', 0.5, 1],
  ],
  food: [
    ['ACK', 'Ackee and saltfish', 0.5, 1, 'am'],
    ['PAT', 'Patty', 0.5, 1],
    ['RUM', 'Rum punch', 0.5, 1, 'pm'],
    ['DOM', 'Rum bar domino night', 0.5, 1, 'pm'],
  ],
  transport: [
    ['$KNU', 'Knutsford Express bus', 0.5, 1],
    ['$FLT', 'Domestic hop', 0.5, 1],
    ['$RSC', 'Route taxi along the south coast road', 0.5, 2],
    ['$RNC', 'Route taxi along the north coast', 0.5, 2],
    ['$CAR', 'Rental car into the Blue Mountains', 0.5, 1],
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
  ['$KNU', 'KIN'],
  ['$KNU', 'MBJ'], ['$KNU', 'DUN'], ['$KNU', 'FAL'], ['$KNU', 'NEG'], 
  ['$FLT', 'KIN'], ['$FLT', 'MBJ'], ['$FLT', 'POR'], ['$FLT', 'DUN'],
  // retune: transport lines and new links
  ['$RSC', 'negril'], ['$RSC', 'southCoast'], ['$RNC', 'ochoRios'], ['$RNC', 'portAntonio'],
  // retune: transport lines and new links
  ['$CAR', 'KIN'], ['$CAR', 'BLU'], ['$CAR', 'COF'], ['$CAR', 'HOL'], ['$CAR', 'SHI'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['TRA', 'COC'], ['TRA', 'ACC'], ['TRA', 'BLF'], ['PEL', 'COC'], ['PEL', 'ACC'], ['PEL', 'BLF'], ['LOV', 'COC'], ['LOV', 'ACC'],
  ['LOV', 'BLF'], ['LOC', 'COC'], ['LOC', 'ACC'], ['LOC', 'BLF'], ['BLU', 'PRO'], ['BLU', 'LIM'], ['BLU', 'HEL'], ['COF', 'PRO'],
  ['COF', 'LIM'], ['COF', 'HEL'], ['HOL', 'PRO'], ['HOL', 'LIM'], ['HOL', 'HEL'], ['SHI', 'PRO'], ['SHI', 'LIM'], ['SHI', 'HEL'],
  ['FAL', 'HIP'], ['FAL', 'DOC'], ['FAL', 'SSS'], ['FAL', 'MBJ'], ['FAL', 'SCO'], ['LUM', 'HIP'], ['LUM', 'DOC'], ['LUM', 'SSS'],
  ['LUM', 'MBJ'], ['LUM', 'SCO'], ['MAR', 'HIP'], ['MAR', 'DOC'], ['MAR', 'SSS'], ['MAR', 'MBJ'], ['MAR', 'SCO'], ['NIN', 'FIR'],
  ['NIN', 'GOL'], ['NIN', 'GRN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
