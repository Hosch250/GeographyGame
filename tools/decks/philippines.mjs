// Philippines destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Manila (MNL) and Cebu are the hubs; domestic flights and the 2GO ferries link the islands, and bangkas do the island-hopping.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PhilippinesDeck',
  title: 'Philippines',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.74, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  manila: [
    ['MNL', 'NAIA Airport', 0.5, 3],
    ['INT', 'Intramuros', 0.5, 3],
    ['FTS', 'Fort Santiago', 0.5, 3],
    ['SAG', 'San Agustin Church', 0.5, 3],
    ['RIZ', 'Rizal Park', 0.5, 3],
    ['NMP', 'National Museum', 0.5, 3],
    ['BIN', 'Binondo food walk', 0.5, 3],
    ['BGC', 'BGC street art', 0.5, 3],
    ['POB', 'Poblacion bars', 0.5, 3, 'pm'],
    ['MOA', 'Manila Bay sunset', 0.5, 3, 'pm'],
    ['TAG', 'Tagaytay and Taal', 1, 3],
    ['COR', 'Corregidor', 1, 3],
    ['PAG', 'Pagsanjan Falls', 1, 3],
    ['ANI', 'Anilao diving', 1, 3],
  ],
  luzon: [
    ['BAN', 'Banaue rice terraces', 1, 3],
    ['BAT', 'Batad', 1, 3],
    ['SHC', 'Sagada hanging coffins', 1, 3],
    ['CAV', 'Sumaguing Cave', 0.5, 3],
    ['BAG', 'Baguio', 1, 3],
    ['VIG', 'Vigan', 1, 3],
    ['CAL', 'Calle Crisologo', 0.5, 3],
    ['PAU', 'Paoay Church', 0.5, 3],
    ['PAD', 'Pagudpud', 1, 3],
    ['BTA', 'Batanes', 1, 3],
    ['PIN', 'Mount Pinatubo', 1, 3],
    ['LEG', 'Legazpi', 1, 3],
    ['MAY', 'Mayon Volcano', 1, 3],
    ['DON', 'Donsol whale sharks', 1, 3],
    ['CAR', 'Caramoan', 1, 3],
    ['BAL', 'Baler surf', 1, 3],
  ],
  palawan: [
    ['PPS', 'Puerto Princesa', 1, 3],
    ['UND', 'Underground River', 1, 3],
    ['ELN', 'El Nido', 1, 3],
    ['TOU', 'Island-hopping Tour A', 1, 3],
    ['BIG', 'Big Lagoon', 0.5, 3],
    ['NAC', 'Nacpan Beach', 1, 3],
    ['POR', 'Port Barton', 1, 3],
    ['COO', 'Coron', 1, 3],
    ['KAY', 'Kayangan Lake', 0.5, 3],
    ['WRE', 'WWII wreck diving', 1, 3],
    ['BAA', 'Balabac', 1, 3],
    ['TUB', 'Tubbataha', 1, 3],
  ],
  visayas: [
    ['CEB', 'Cebu', 1, 3],
    ['MAG', 'Magellan\'s Cross', 0.5, 3],
    ['LEC', 'Lechon', 0.5, 3],
    ['OSL', 'Oslob', 1, 3],
    ['KAW', 'Kawasan Falls canyoneering', 1, 3],
    ['MSR', 'Moalboal sardine run', 1, 3],
    ['MAL', 'Malapascua thresher sharks', 1, 3],
    ['BOR', 'Boracay White Beach', 1, 3],
    ['BSU', 'Boracay sunset sail', 0.5, 3, 'pm'],
    ['BOH', 'Bohol', 1, 3],
    ['CHO', 'Chocolate Hills', 0.5, 3],
    ['TAR', 'Tarsier sanctuary', 0.5, 3],
    ['LOB', 'Loboc river lunch', 0.5, 3],
    ['PAN', 'Panglao', 1, 3],
    ['SIQ', 'Siquijor', 1, 3],
    ['APO', 'Apo Island', 1, 3],
    ['DUM', 'Dumaguete', 1, 3],
    ['ILO', 'Iloilo', 1, 3],
    ['SIN', 'Sinulog festival', 1, 3],
    ['ATI', 'Ati-Atihan', 1, 3],
  ],
  mindanao: [
    ['SIA', 'Siargao', 1, 3],
    ['CLO', 'Cloud 9 surf', 1, 2],
    ['SUG', 'Sugba Lagoon', 1, 3],
    ['CAM', 'Camiguin', 1, 3],
    ['DAV', 'Davao', 1, 3],
  ],
  transport: [
    ['$BAN', 'Bangka boat', 0.5, 3],
    ['$TRI', 'Tricycle', 0.5, 3],
    ['$FER', '2GO ferry', 1, 3],
    ['$DOM', 'Domestic flight', 0.5, 3],
    ['$JEE', 'Jeepney', 0.5, 2],
  ],
};

export const links = [
  // Manila and around
  ['MNL', 'MOA'], ['MOA', 'RIZ'], ['RIZ', 'NMP'], ['RIZ', 'INT'], ['INT', 'FTS'], ['INT', 'SAG'], ['FTS', 'BIN'],
  ['BGC', 'POB'], ['POB', 'MNL'], ['MNL', 'TAG'], ['TAG', 'ANI'], ['MOA', 'COR'], ['TAG', 'PAG'],
  // Luzon
  ['MNL', 'PIN'], ['PIN', 'BAG'], ['BAG', 'SHC'], ['SHC', 'CAV'], ['SHC', 'BAN'], ['BAN', 'BAT'], ['BAG', 'VIG'],
  ['VIG', 'CAL'], ['VIG', 'PAU'], ['PAU', 'PAD'], ['MNL', 'BAL'], ['PAG', 'LEG'], ['LEG', 'MAY'], ['LEG', 'DON'],
  ['MAY', 'CAR'],
  // Palawan
  ['MNL', 'COO'], ['COO', 'ELN'], ['PPS', 'UND'], ['UND', 'POR'], ['POR', 'ELN'], ['ELN', 'TOU'], ['TOU', 'BIG'],
  ['ELN', 'NAC'], ['COO', 'KAY'], ['KAY', 'WRE'], ['PPS', 'BAA'],
  // the Visayas
  ['DON', 'CEB'], ['CEB', 'BOH'], ['OSL', 'DUM'], ['CEB', 'ILO'], ['BOH', 'CAM'], ['CEB', 'MAG'], ['CEB', 'LEC'],
  ['CEB', 'SIN'], ['CEB', 'KAW'], ['KAW', 'MSR'], ['KAW', 'OSL'], ['CEB', 'MAL'], ['BOR', 'BSU'], ['BOR', 'ATI'],
  ['BOH', 'CHO'], ['CHO', 'TAR'], ['TAR', 'LOB'], ['BOH', 'PAN'], ['DUM', 'APO'], ['DUM', 'SIQ'], ['ILO', 'BOR'],
  // Mindanao
  ['SIA', 'DAV'], ['CAM', 'SIA'], ['SIA', 'CLO'], ['SIA', 'SUG'], ['CAM', 'DAV'],
  // transport
  ['$BAN', 'ELN'], ['$BAN', 'COO'], ['$BAN', 'TOU'], ['$BAN', 'BOR'], ['$BAN', 'PAN'], ['$BAN', 'APO'],
  ['$BAN', 'SUG'], ['$BAN', 'MAL'], ['$BAN', 'ANI'], ['$TRI', 'BOR'], ['$TRI', 'SIQ'], ['$TRI', 'PAN'],
  ['$TRI', 'SIA'], ['$TRI', 'VIG'], ['$FER', 'MNL'], ['$FER', 'CEB'], ['$FER', 'BOH'], ['$FER', 'ILO'],
  ['$FER', 'DUM'], ['$FER', 'SIQ'], ['$FER', 'CAM'], ['$FER', 'COO'], ['$FER', 'PPS'], ['$DOM', 'MNL'],
  ['$DOM', 'CEB'], ['$DOM', 'PPS'], ['$DOM', 'BOR'], ['$DOM', 'BOH'], ['$DOM', 'SIA'], ['$DOM', 'DAV'],
  ['$DOM', 'COO'], ['$DOM', 'BTA'], ['$DOM', 'ELN'], ['$DOM', 'ILO'], ['$DOM', 'LEG'], ['$JEE', 'MNL'],
  ['$JEE', 'BAG'], ['$JEE', 'CEB'], ['$JEE', 'ILO'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['CEB', 'ILO'], ['BOR', 'CEB'], ['BOH', 'CEB'], ['BOR', 'PAN'], ['BOH', 'SIQ'], ['BOR', 'ILO'], ['CEB', 'MAL'], ['BOH', 'PAN'],
  ['APO', 'SIQ'], ['DUM', 'ILO'], ['CEB', 'MAG'], ['LEC', 'OSL'], ['KAW', 'MSR'], ['MAL', 'TAR'], ['BOR', 'BSU'], ['BOH', 'CHO'],
  ['LOB', 'PAN'], ['APO', 'DUM'], ['ILO', 'SIQ'], ['ATI', 'SIN'], ['CEB', 'LEC'], ['MAG', 'OSL'], ['KAW', 'MAL'], ['MSR', 'TAR'],
  ['BOR', 'CHO'], ['BSU', 'LOB'], ['BOH', 'DUM'], ['PAN', 'SIQ'], ['APO', 'ILO'], ['MNL', 'PIN'], ['CEB', 'SIN'], ['APO', 'ATI'],
  ['BAL', 'MNL'], ['MAG', 'MSR'], ['LEC', 'MAL'], ['OSL', 'TAR'], ['KAW', 'LOB'], ['BOR', 'SIQ'], ['BSU', 'CHO'], ['BOH', 'ILO'],
  ['PAN', 'SIN'], ['ATI', 'DUM'], ['BAG', 'LEG'], ['BTA', 'VIG'], ['DON', 'LEG'], ['COO', 'MNL'], ['CEB', 'OSL'], ['MAG', 'MAL'],
  ['LEC', 'MSR'], ['KAW', 'TAR'], ['BOR', 'LOB'], ['BSU', 'PAN'], ['BOH', 'SIN'], ['CHO', 'SIQ'], ['ATI', 'ILO'], ['CEB', 'DUM'],
  ['APO', 'MAG'], ['MNL', 'PAG'], ['BAN', 'BAT'], ['SHC', 'VIG'], ['CAV', 'PAU'], ['BAG', 'CAL'], ['PAD', 'PIN'], ['BTA', 'LEG'],
  ['DON', 'MAY'], ['BAL', 'CAR'], ['LEC', 'TAR'], ['OSL', 'PAN'], ['KAW', 'SIQ'], ['MSR', 'SIN'], ['BOR', 'MAL'], ['BSU', 'DUM'],
  ['BOH', 'LOB'], ['CHO', 'ILO'], ['ANI', 'MNL'], ['APO', 'CEB'], ['ATI', 'MAG'], ['BAN', 'SHC'], ['BAT', 'CAV'], ['BAG', 'VIG'],
  ['CAL', 'PAU'], ['BTA', 'PAD'], ['LEG', 'PIN'], ['CAR', 'MAY'], ['BAL', 'DON'], ['LEC', 'LOB'], ['OSL', 'SIQ'], ['KAW', 'PAN'],
  ['MAL', 'MSR'], ['BOR', 'TAR'], ['BSU', 'ILO'], ['CHO', 'DUM'], ['APO', 'BOH'], ['MNL', 'SAG'], ['COO', 'PPS'], ['MAG', 'SIN'],
  ['ATI', 'CEB'], ['MNL', 'RIZ'], ['INT', 'NMP'], ['FTS', 'POB'], ['BIN', 'MOA'], ['BGC', 'TAG'], ['COR', 'PAG'], ['BAN', 'CAV'],
  ['BAT', 'SHC'], ['BAG', 'PAU'], ['CAL', 'VIG'], ['BTA', 'PIN'], ['LEG', 'PAD'], ['CAR', 'DON'], ['BAL', 'MAY'], ['COO', 'ELN'],
  ['LEC', 'PAN'], ['OSL', 'SIN'], ['MSR', 'SIQ'], ['BOR', 'KAW'], ['BSU', 'MAL'], ['BOH', 'TAR'], ['CHO', 'LOB'], ['ANI', 'INT'],
  ['BOR', 'DUM'], ['APO', 'LEC'], ['ILO', 'MAG'], ['ATI', 'OSL'], ['MNL', 'NMP'], ['FTS', 'SAG'], ['RIZ', 'TAG'], ['BIN', 'POB'],
  ['BGC', 'MOA'], ['ANI', 'COR'], ['BAN', 'VIG'], ['BAT', 'CAL'], ['CAV', 'SHC'], ['BAG', 'PAD'], ['PAU', 'PIN'], ['BTA', 'MAY'],
  ['LEG', 'PAG'], ['PPS', 'TOU'], ['CEB', 'KAW'], ['MSR', 'PAN'], ['MAL', 'SIQ'], ['BSU', 'TAR'], ['CHO', 'SIN'], ['APO', 'LOB'],
  ['ATI', 'BOH'], ['$DOM', 'COO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
