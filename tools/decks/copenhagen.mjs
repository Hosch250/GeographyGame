// Copenhagen destination deck (Grand Tour plan). City deck under Denmark. Not balanced yet.
// Day trips leave from Central Station or Kastrup (CPH); the Øresund train crosses the bridge to Malmö.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CopenhagenDeck',
  title: 'Copenhagen',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  nyhavnAndFrederiksstaden: [
    ['NYH', 'Nyhavn', 0.5, 2],
    ['AMA', 'Amalienborg changing of the guard', 0.5, 2, 'am'],
    ['MAR', 'Marble Church dome', 0.5, 2],
    ['MER', 'The Little Mermaid', 0.5, 2, 'am'],
    ['KAS', 'Kastellet', 0.5, 2],
    ['DES', 'Designmuseum Danmark', 0.5, 2],
    ['OPE', 'Royal Danish Opera', 0.5, 2, 'pm'],
    ['PLA', 'Royal Danish Playhouse', 0.5, 2],
  ],
  indreBy: [
    ['STR', 'Strøget', 0.5, 2],
    ['ROU', 'Round Tower', 0.5, 2],
    ['ROS', 'Rosenborg Castle and the Crown Jewels', 0.5, 2],
    ['KHA', 'King\'s Garden', 0.5, 2],
    ['CHB', 'Christiansborg Palace', 0.5, 2],
    ['TOW', 'Christiansborg tower', 0.5, 2],
    ['GLY', 'Ny Carlsberg Glyptotek', 0.5, 2],
    ['NAT', 'National Museum', 0.5, 2],
    ['SMK', 'SMK, the National Gallery', 0.5, 2],
    ['LIB', 'The Black Diamond library', 0.5, 2],
    ['TOR', 'Torvehallerne food market', 0.5, 2, 'am'],
    ['SMO', 'Smørrebrød lunch', 0.5, 2],
  ],
  tivoli: [
    ['TIV', 'Tivoli Gardens', 0.5, 2, 'pm'],
    ['TIN', 'Tivoli at night', 0.5, 2, 'pm'],
    ['CIT', 'City Hall tower', 0.5, 2],
  ],
  christianshavn: [
    ['CHR', 'Christiania', 0.5, 2],
    ['SAV', 'Church of Our Saviour spire', 0.5, 2],
    ['CPL', 'CopenHill ski slope', 0.5, 2],
    ['REF', 'Reffen street food', 0.5, 2, 'pm'],
    ['HAR', 'Harbour swim at Islands Brygge', 0.5, 2],
    ['NOM', 'New Nordic tasting menu', 0.5, 2, 'pm'],
  ],
  vesterbroAndNRrebro: [
    ['MEA', 'Meatpacking District', 0.5, 2, 'pm'],
    ['CAR', 'Carlsberg brewery', 0.5, 2],
    ['ASS', 'Assistens Cemetery', 0.5, 2],
    ['SUP', 'Superkilen park', 0.5, 2],
    ['JAE', 'Jægersborggade', 0.5, 2],
    ['LAK', 'The Lakes', 0.5, 2],
  ],
  northAndSterbro: [
    ['ZOO', 'Copenhagen Zoo', 0.5, 2],
    ['FRB', 'Frederiksberg Gardens', 0.5, 2],
    ['ESP', 'Experimentarium', 0.5, 2],
    ['BAK', 'Bakken amusement park', 0.5, 2],
    ['DYR', 'Dyrehavsbakken deer park', 0.5, 2],
  ],
  dayTrips: [
    ['LOU', 'Louisiana Museum of Modern Art', 1, 2],
    ['KRO', 'Kronborg, Hamlet\'s castle', 1, 2],
    ['FRE', 'Frederiksborg Castle', 1, 2],
    ['RVS', 'Roskilde Viking Ship Museum', 1, 2],
    ['MAL', 'Malmö, Sweden', 1, 2],
    ['DRA', 'Dragør', 0.5, 2],
    ['ARK', 'Arken', 0.5, 2],
    ['STE', 'Stevns Klint chalk cliffs', 1, 2],
    ['MON', 'Møns Klint', 1, 2],
    ['LEG', 'Legoland Billund', 1, 2],
    ['CPH', 'Kastrup Airport', 0.5, 2],
  ],
  transport: [
    ['$MET', 'Copenhagen Metro', 0.5, 2],
    ['$BIK', 'City bike', 0.5, 2],
    ['$HBB', 'Harbour bus', 0.5, 2],
    ['$GOB', 'GoBoat electric boat', 0.5, 2],
    ['$OBR', 'Øresund train', 0.5, 2],
  ],
};

export const links = [
  // Nyhavn and Frederiksstaden
  ['NYH', 'AMA'], ['AMA', 'MAR'], ['AMA', 'OPE'], ['KAS', 'MER'], ['KAS', 'DES'], ['DES', 'MAR'], ['NYH', 'PLA'],
  ['NYH', 'STR'],
  // the old town and Tivoli
  ['STR', 'ROU'], ['ROU', 'ROS'], ['ROS', 'KHA'], ['STR', 'CHB'], ['CHB', 'TOW'], ['CHB', 'NAT'], ['GLY', 'TIV'],
  ['SMK', 'KHA'], ['LIB', 'CHB'], ['TOR', 'ROS'], ['SMO', 'TOR'], ['TIV', 'TIN'], ['TIV', 'CIT'], ['CIT', 'STR'],
  // Christianshavn
  ['CHR', 'SAV'], ['CHR', 'REF'], ['REF', 'OPE'], ['CPL', 'REF'], ['HAR', 'SAV'], ['NOM', 'CHR'], ['CHB', 'SAV'],
  // Vesterbro, Nørrebro and the north
  ['MEA', 'TIV'], ['CAR', 'FRB'], ['ZOO', 'FRB'], ['ASS', 'JAE'], ['SUP', 'ASS'], ['LAK', 'ASS'], ['LAK', 'TOR'],
  ['ESP', 'ZOO'], ['BAK', 'DYR'],
  // day trips
  ['CPH', 'CIT'], ['CPH', 'DRA'], ['CPH', 'MAL'], ['CPH', 'dayTrips'], ['LOU', 'KRO'], ['KRO', 'FRE'], ['RVS', 'FRE'],
  ['STE', 'MON'], ['ARK', 'STE'], ['DYR', 'LOU'],
  // transport
  ['$MET', 'CPH'], ['$MET', 'NYH'], ['$MET', 'TOR'], ['$MET', 'CHR'], ['$MET', 'FRB'], ['$MET', 'CIT'],
  ['$MET', 'REF'], ['$BIK', 'LAK'], ['$BIK', 'ASS'], ['$BIK', 'STR'], ['$BIK', 'KAS'], ['$BIK', 'REF'],
  ['$HBB', 'NYH'], ['$HBB', 'OPE'], ['$HBB', 'REF'], ['$HBB', 'HAR'], ['$HBB', 'LIB'], ['$GOB', 'NYH'],
  ['$GOB', 'CHR'], ['$GOB', 'HAR'], ['$GOB', 'LIB'], ['$OBR', 'CPH'], ['$OBR', 'MAL'], ['$OBR', 'KRO'],
  ['$OBR', 'LOU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
