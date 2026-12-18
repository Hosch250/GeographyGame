// Vanuatu destination deck (Grand Tour plan). Country deck under Oceania. Not balanced yet.
// Bauerfield (VLI) on Efate is the hub; Air Vanuatu flies to every island, cargo boats run Vila to Santo and the south, and banana boats reach the offshore islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'VanuatuDeck',
  title: 'Vanuatu',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  portVilaAndEfate: [
    ['VLI', 'Bauerfield Airport', 0.5, 2],
    ['MAR', 'Port Vila market', 0.5, 2],
    ['NAT', 'National Museum', 0.5, 2],
    ['WAT', 'Waterfront', 0.5, 2, 'pm'],
    ['KAV', 'Kava bar (nakamal)', 0.5, 2, 'pm'],
    ['LAP', 'Laplap', 0.5, 2],
    ['MEL', 'Mele Cascades', 0.5, 2],
    ['HID', 'Hideaway Island underwater post office', 1, 2],
    ['ERA', 'Erakor Lagoon', 0.5, 2],
    ['IRI', 'Iririki Island', 0.5, 2],
    ['EKA', 'Ekasup cultural village', 0.5, 2],
    ['BLU', 'Blue Lagoon', 0.5, 2],
    ['ETO', 'Eton Beach', 0.5, 2],
    ['RON', 'Rarru Rentapao River', 1, 2],
    ['PEL', 'Pele Island', 1, 2],
    ['NGU', 'Nguna Island', 1, 2],
    ['LEL', 'Lelepa Island', 1, 2],
    ['ROI', 'Roi Mata\'s Domain', 1, 2],
    ['FES', 'Fest\'Napuan', 1, 2],
    ['ZIP', 'Vanuatu Jungle Zipline', 0.5, 2],
  ],
  tanna: [
    ['TAN', 'Tanna', 1, 2],
    ['YAS', 'Mount Yasur crater rim', 0.5, 2, 'pm'],
    ['ASH', 'Ash plain', 0.5, 2],
    ['JFR', 'John Frum village', 1, 2],
    ['CUS', 'Kastom village', 1, 2],
    ['NEK', 'Nekowiar ceremony', 1, 2],
    ['BLA', 'Blue Cave swim', 1, 2],
    ['SHA', 'Shark Bay', 0.5, 2],
    ['PFF', 'Port Resolution', 1, 2],
    ['TOW', 'Tanna coffee', 0.5, 2],
  ],
  espirituSanto: [
    ['SON', 'Luganville', 1, 2],
    ['PRE', 'SS President Coolidge dive', 1, 2],
    ['MIL', 'Million Dollar Point', 0.5, 2],
    ['CHA', 'Champagne Beach', 1, 2],
    ['POR', 'Port Olry', 1, 2],
    ['BLH', 'Matevulu Blue Hole', 0.5, 2],
    ['NAN', 'Nanda Blue Hole', 0.5, 2],
    ['RIR', 'Riri Blue Hole', 0.5, 2],
    ['MIE', 'Millennium Cave', 1, 2],
    ['LON', 'Lonnoc Beach', 0.5, 2],
    ['OYS', 'Oyster Island', 1, 2],
    ['BIG', 'Big Bay', 1, 2],
  ],
  otherIslands: [
    ['PEN', 'Pentecost', 1, 2],
    ['LAN', 'Land diving (naghol)', 1, 2],
    ['AMB', 'Ambrym', 1, 2],
    ['MLL', 'Marum lava lake', 1, 2],
    ['ROM', 'Rom dance', 1, 2],
    ['SAN', 'Sand drawing', 0.5, 2],
    ['MLK', 'Malekula', 1, 2],
    ['BIN', 'Big Nambas', 1, 2],
    ['SMA', 'Smol Nambas', 1, 2],
    ['MAS', 'Maskelyne Islands', 1, 2],
    ['DUG', 'Dugongs at Epi', 1, 2],
    ['ANE', 'Aneityum Mystery Island', 1, 2],
    ['BAN', 'Banks Islands', 1, 2],
    ['WMO', 'Water music of Gaua', 0.5, 2],
    ['TOR', 'Torres Islands', 1, 2],
    ['AMA', 'Ambae', 1, 2],
  ],
  transport: [
    ['$AIR', 'Air Vanuatu flight', 0.5, 2],
    ['$CAR', 'Cargo boat', 1, 2],
    ['$MIN', 'Minibus', 0.5, 2],
    ['$BAN', 'Banana boat', 0.5, 2],
    ['$TRU', 'Truck taxi', 0.5, 2],
  ],
};

export const links = [
  // Port Vila and Efate
  ['VLI', 'MAR'], ['MAR', 'WAT'], ['WAT', 'NAT'], ['NAT', 'MAR'], ['WAT', 'IRI'], ['WAT', 'KAV'], ['LAP', 'MAR'],
  ['ERA', 'WAT'], ['ERA', 'EKA'], ['VLI', 'MEL'], ['MEL', 'HID'], ['HID', 'LEL'], ['LEL', 'ROI'], ['ROI', 'NGU'],
  ['NGU', 'PEL'], ['VLI', 'ZIP'], ['ERA', 'ETO'], ['ETO', 'BLU'], ['BLU', 'RON'], ['FES', 'WAT'],
  // Tanna
  ['WAT', 'TAN'], ['TAN', 'YAS'], ['YAS', 'ASH'], ['ASH', 'JFR'], ['YAS', 'PFF'], ['PFF', 'SHA'], ['TAN', 'CUS'],
  ['CUS', 'NEK'], ['TAN', 'BLA'], ['TOW', 'TAN'],
  // Espiritu Santo
  ['WAT', 'SON'], ['SON', 'MIL'], ['SON', 'PRE'], ['SON', 'NAN'], ['NAN', 'BLH'], ['BLH', 'RIR'], ['SON', 'MIE'],
  ['BLH', 'CHA'], ['CHA', 'POR'], ['POR', 'LON'], ['BIG', 'POR'], ['OYS', 'BLH'],
  // the other islands
  ['PEN', 'LAN'], ['AMB', 'MLL'], ['AMB', 'ROM'], ['AMB', 'SAN'], ['MLK', 'BIN'], ['MLK', 'SMA'], ['MLK', 'MAS'],
  ['DUG', 'MLK'], ['BAN', 'WMO'], ['BAN', 'TOR'], ['MLK', 'SON'], ['PEN', 'AMA'],
  // transport
  ['$AIR', 'VLI'], ['$AIR', 'TAN'], ['$AIR', 'SON'], ['$AIR', 'PEN'], ['$AIR', 'AMB'], ['$AIR', 'MLK'],
  ['$AIR', 'ANE'], ['$AIR', 'BAN'], ['$AIR', 'TOR'], ['$CAR', 'WAT'], ['$CAR', 'SON'], ['$CAR', 'TAN'],
  ['$CAR', 'MLK'], ['$CAR', 'PEN'], ['$CAR', 'AMB'], ['$MIN', 'MAR'], ['$MIN', 'WAT'], ['$MIN', 'VLI'],
  ['$MIN', 'MEL'], ['$MIN', 'ERA'], ['$BAN', 'HID'], ['$BAN', 'PEL'], ['$BAN', 'NGU'], ['$BAN', 'LEL'],
  ['$BAN', 'IRI'], ['$BAN', 'MAS'], ['$BAN', 'OYS'], ['$TRU', 'TAN'], ['$TRU', 'YAS'], ['$TRU', 'SON'],
  ['$TRU', 'CHA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
