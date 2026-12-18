// Philippines destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Manila (MNL) and Cebu are the hubs; domestic flights and the 2GO ferries link the islands, and bangkas do the island-hopping.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PhilippinesDeck',
  title: 'Philippines',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 4.8 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  manila: [
    ['MNL', 'NAIA Airport', 0.5, 1],
    ['INT', 'Intramuros', 0.5, 1],
    ['FTS', 'Fort Santiago', 0.5, 1],
    ['SAG', 'San Agustin Church', 0.5, 1],
    ['RIZ', 'Rizal Park', 0.5, 1],
    ['NMP', 'National Museum', 0.5, 1],
    ['BIN', 'Binondo food walk', 0.5, 1],
    ['BGC', 'BGC street art', 0.5, 1],
    ['POB', 'Poblacion bars', 0.5, 1, 'pm'],
    ['MOA', 'Manila Bay sunset', 0.5, 1, 'pm'],
    ['TAG', 'Tagaytay and Taal', 1, 1],
    ['COR', 'Corregidor', 1, 1],
    ['PAG', 'Pagsanjan Falls', 1, 1],
    ['ANI', 'Anilao diving', 1, 1],
  ],
  luzon: [
    ['BAN', 'Banaue rice terraces', 1, 1],
    ['BAT', 'Batad', 1, 1],
    ['SHC', 'Sagada hanging coffins', 1, 1],
    ['CAV', 'Sumaguing Cave', 0.5, 1],
    ['BAG', 'Baguio', 1, 1],
    ['VIG', 'Vigan', 1, 1],
    ['CAL', 'Calle Crisologo', 0.5, 1],
    ['PAU', 'Paoay Church', 0.5, 1],
    ['PAD', 'Pagudpud', 1, 1],
    ['BTA', 'Batanes', 1, 1],
    ['PIN', 'Mount Pinatubo', 1, 1],
    ['LEG', 'Legazpi', 1, 1],
    ['MAY', 'Mayon Volcano', 1, 1],
    ['DON', 'Donsol whale sharks', 1, 2],
    ['CAR', 'Caramoan', 1, 2],
    ['BAL', 'Baler surf', 1, 2],
  ],
  palawan: [
    ['PPS', 'Puerto Princesa', 1, 1],
    ['UND', 'Underground River', 1, 1],
    ['ELN', 'El Nido', 1, 2],
    ['TOU', 'Island-hopping Tour A', 1, 1],
    ['BIG', 'Big Lagoon', 0.5, 1],
    ['NAC', 'Nacpan Beach', 1, 1],
    ['POR', 'Port Barton', 1, 1],
    ['COO', 'Coron', 1, 1],
    ['KAY', 'Kayangan Lake', 0.5, 1],
    ['WRE', 'WWII wreck diving', 1, 1],
    ['BAA', 'Balabac', 1, 1],
    ['TUB', 'Tubbataha', 1, 1],
  ],
  visayas: [
    ['CEB', 'Cebu', 1, 1],
    ['MAG', 'Magellan\'s Cross', 0.5, 1],
    ['LEC', 'Lechon', 0.5, 1],
    ['OSL', 'Oslob', 1, 1],
    ['KAW', 'Kawasan Falls canyoneering', 1, 1],
    ['MSR', 'Moalboal sardine run', 1, 1],
    ['MAL', 'Malapascua thresher sharks', 1, 1],
    ['BOR', 'Boracay White Beach', 1, 1],
    ['BSU', 'Boracay sunset sail', 0.5, 1, 'pm'],
    ['BOH', 'Bohol', 1, 1],
    ['CHO', 'Chocolate Hills', 0.5, 1],
    ['TAR', 'Tarsier sanctuary', 0.5, 1],
    ['LOB', 'Loboc river lunch', 0.5, 1],
    ['PAN', 'Panglao', 1, 1],
    ['SIQ', 'Siquijor', 1, 1],
    ['APO', 'Apo Island', 1, 1],
    ['DUM', 'Dumaguete', 1, 2],
    ['ILO', 'Iloilo', 1, 2],
    ['SIN', 'Sinulog festival', 1, 1],
    ['ATI', 'Ati-Atihan', 1, 1],
  ],
  mindanao: [
    ['SIA', 'Siargao', 1, 1],
    ['CLO', 'Cloud 9 surf', 1, 1],
    ['SUG', 'Sugba Lagoon', 1, 1],
    ['CAM', 'Camiguin', 1, 1],
    ['DAV', 'Davao', 1, 1],
  ],
  transport: [
    ['$BAN', 'Bangka boat', 0.5, 1],
    ['$TRI', 'Tricycle', 0.5, 1],
    ['$FER', '2GO ferry', 1, 1],
    ['$DOM', 'Domestic flight', 0.5, 2],
    ['$JEE', 'Jeepney', 0.5, 1],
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
