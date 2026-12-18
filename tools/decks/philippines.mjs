// Philippines destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Manila (MNL) and Cebu are the hubs; domestic flights and the 2GO ferries link the islands, and bangkas do the island-hopping.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PhilippinesDeck',
  title: 'Philippines',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  manila: [
    ['MNL', 'NAIA Airport', 0.5, 2],
    ['INT', 'Intramuros', 0.5, 2],
    ['FTS', 'Fort Santiago', 0.5, 2],
    ['SAG', 'San Agustin Church', 0.5, 2],
    ['RIZ', 'Rizal Park', 0.5, 2],
    ['NMP', 'National Museum', 0.5, 2],
    ['BIN', 'Binondo food walk', 0.5, 2],
    ['BGC', 'BGC street art', 0.5, 2],
    ['POB', 'Poblacion bars', 0.5, 2, 'pm'],
    ['MOA', 'Manila Bay sunset', 0.5, 2, 'pm'],
    ['TAG', 'Tagaytay and Taal', 1, 2],
    ['COR', 'Corregidor', 1, 2],
    ['PAG', 'Pagsanjan Falls', 1, 2],
    ['ANI', 'Anilao diving', 1, 2],
  ],
  luzon: [
    ['BAN', 'Banaue rice terraces', 1, 2],
    ['BAT', 'Batad', 1, 2],
    ['SHC', 'Sagada hanging coffins', 1, 2],
    ['CAV', 'Sumaguing Cave', 0.5, 2],
    ['BAG', 'Baguio', 1, 2],
    ['VIG', 'Vigan', 1, 2],
    ['CAL', 'Calle Crisologo', 0.5, 2],
    ['PAU', 'Paoay Church', 0.5, 2],
    ['PAD', 'Pagudpud', 1, 2],
    ['BTA', 'Batanes', 1, 2],
    ['PIN', 'Mount Pinatubo', 1, 2],
    ['LEG', 'Legazpi', 1, 2],
    ['MAY', 'Mayon Volcano', 1, 2],
    ['DON', 'Donsol whale sharks', 1, 2],
    ['CAR', 'Caramoan', 1, 2],
    ['BAL', 'Baler surf', 1, 2],
  ],
  palawan: [
    ['PPS', 'Puerto Princesa', 1, 2],
    ['UND', 'Underground River', 1, 2],
    ['ELN', 'El Nido', 1, 2],
    ['TOU', 'Island-hopping Tour A', 1, 2],
    ['BIG', 'Big Lagoon', 0.5, 2],
    ['NAC', 'Nacpan Beach', 1, 2],
    ['POR', 'Port Barton', 1, 2],
    ['COO', 'Coron', 1, 2],
    ['KAY', 'Kayangan Lake', 0.5, 2],
    ['WRE', 'WWII wreck diving', 1, 2],
    ['BAA', 'Balabac', 1, 2],
    ['TUB', 'Tubbataha', 1, 2],
  ],
  visayas: [
    ['CEB', 'Cebu', 1, 2],
    ['MAG', 'Magellan\'s Cross', 0.5, 2],
    ['LEC', 'Lechon', 0.5, 2],
    ['OSL', 'Oslob', 1, 2],
    ['KAW', 'Kawasan Falls canyoneering', 1, 2],
    ['MSR', 'Moalboal sardine run', 1, 2],
    ['MAL', 'Malapascua thresher sharks', 1, 2],
    ['BOR', 'Boracay White Beach', 1, 2],
    ['BSU', 'Boracay sunset sail', 0.5, 2, 'pm'],
    ['BOH', 'Bohol', 1, 2],
    ['CHO', 'Chocolate Hills', 0.5, 2],
    ['TAR', 'Tarsier sanctuary', 0.5, 2],
    ['LOB', 'Loboc river lunch', 0.5, 2],
    ['PAN', 'Panglao', 1, 2],
    ['SIQ', 'Siquijor', 1, 2],
    ['APO', 'Apo Island', 1, 2],
    ['DUM', 'Dumaguete', 1, 2],
    ['ILO', 'Iloilo', 1, 2],
    ['SIN', 'Sinulog festival', 1, 2],
    ['ATI', 'Ati-Atihan', 1, 2],
  ],
  mindanao: [
    ['SIA', 'Siargao', 1, 2],
    ['CLO', 'Cloud 9 surf', 1, 2],
    ['SUG', 'Sugba Lagoon', 1, 2],
    ['CAM', 'Camiguin', 1, 2],
    ['DAV', 'Davao', 1, 2],
  ],
  transport: [
    ['$BAN', 'Bangka boat', 0.5, 2],
    ['$TRI', 'Tricycle', 0.5, 2],
    ['$FER', '2GO ferry', 1, 2],
    ['$DOM', 'Domestic flight', 0.5, 2],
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

export const buildDeck = (counts) => makeDeck(areas, links, counts);
