// Copenhagen destination deck (Grand Tour plan). City deck under Denmark. Not balanced yet.
// Day trips leave from Central Station or Kastrup (CPH); the Øresund train crosses the bridge to Malmö.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CopenhagenDeck',
  title: 'Copenhagen',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 1.07, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  nyhavnAndFrederiksstaden: [
    ['NYH', 'Nyhavn', 0.5, 2],
    ['AMA', 'Amalienborg changing of the guard', 0.5, 1, 'am'],
    ['MAR', 'Marble Church dome', 0.5, 2],
    ['MER', 'The Little Mermaid', 0.5, 1, 'am'],
    ['KAS', 'Kastellet', 0.5, 2],
    ['DES', 'Designmuseum Danmark', 0.5, 2],
    ['OPE', 'Royal Danish Opera', 0.5, 1, 'pm'],
    ['PLA', 'Royal Danish Playhouse', 0.5, 2],
    ['NYB', 'Nyboder', 0.5, 2],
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
    ['THO', 'Thorvaldsens Museum', 0.5, 2],
    ['RLG', 'Royal Library Garden', 0.5, 2],
    ['BOT', 'Botanical Garden and Palm House', 0.5, 2],
    ['POL', 'Hot dog from a pølsevogn', 0.5, 2],
    ['PAS', 'Danish pastry', 0.5, 2],
    ['NRP', 'Nørreport station', 0.5, 2],
  ],
  tivoli: [
    ['TIV', 'Tivoli Gardens', 0.5, 1, 'pm'],
    ['TIN', 'Tivoli at night', 0.5, 1, 'pm'],
    ['CIT', 'City Hall tower', 0.5, 1],
    ['KBH', 'Copenhagen Central Station', 0.5, 2],
  ],
  christianshavn: [
    ['CHR', 'Christiania', 0.5, 2],
    ['SAV', 'Church of Our Saviour spire', 0.5, 2],
    ['CPL', 'CopenHill ski slope', 0.5, 2],
    ['REF', 'Reffen street food', 0.5, 1, 'pm'],
    ['HAR', 'Harbour swim at Islands Brygge', 0.5, 2],
    ['NOM', 'New Nordic tasting menu', 0.5, 1, 'pm'],
    ['DAC', 'Danish Architecture Center', 0.5, 2],
    ['KAY', 'Canal kayak', 0.5, 2],
    ['AMS', 'Amager Strand', 0.5, 2],
  ],
  vesterbroAndNRrebro: [
    ['MEA', 'Meatpacking District', 0.5, 1, 'pm'],
    ['CAR', 'Carlsberg brewery', 0.5, 2],
    ['ASS', 'Assistens Cemetery', 0.5, 2],
    ['SUP', 'Superkilen park', 0.5, 2],
    ['JAE', 'Jægersborggade', 0.5, 2],
    ['LAK', 'The Lakes', 0.5, 2],
    ['VAE', 'Værnedamsvej', 0.5, 2],
    ['HAL', 'Halmtorvet bars', 0.5, 2],
  ],
  northAndSterbro: [
    ['ZOO', 'Copenhagen Zoo', 0.5, 2],
    ['FRB', 'Frederiksberg Gardens', 0.5, 2],
    ['ESP', 'Experimentarium', 0.5, 2],
    ['BAK', 'Bakken amusement park', 0.5, 2],
    ['DYR', 'Dyrehavsbakken deer park', 0.5, 2],
    ['CIS', 'Cisternerne', 0.5, 2],
    ['FAE', 'Fælledparken', 0.5, 2],
  ],
  dayTrips: [
    ['LOU', 'Louisiana Museum of Modern Art', 1, 2],
    ['KRO', 'Kronborg, Hamlet\'s castle', 1, 2],
    ['FRE', 'Frederiksborg Castle', 1, 2],
    ['RVS', 'Roskilde Viking Ship Museum', 1, 2],
    ['MAL', 'Malmö, Sweden', 1, 2],
    ['DRA', 'Dragør', 0.5, 1],
    ['ARK', 'Arken', 0.5, 1],
    ['STE', 'Stevns Klint chalk cliffs', 1, 2],
    ['MON', 'Møns Klint', 1, 2],
    ['LEG', 'Legoland Billund', 1, 1],
    ['CPH', 'Kastrup Airport', 0.5, 2],
  ],
  northZealand: [
    ['HEL', 'Helsingør harbour front', 0.5, 1],
    ['HUM', 'Humlebæk fishing harbour', 0.5, 1],
    ['HIL', 'Hillerød Slotsgade', 0.5, 1],
  ],
  roskilde: [
    ['RCA', 'Roskilde Cathedral', 0.5, 1],
  ],
  malmo: [
    ['LIL', 'Lilla Torg, Malmö', 0.5, 1],
  ],
  stevns: [
    ['HOJ', 'Højerup old church', 0.5, 1],
  ],
  mon: [
    ['STG', 'Stege old town', 0.5, 1],
  ],
  billund: [
    ['LGH', 'LEGO House', 0.5, 1],
  ],
  transport: [
    ['$HBB', 'Harbour bus', 0.5, 1],
    ['$GOB', 'GoBoat electric boat', 0.5, 1],
    
    
    
    ['$DRB', 'Bus to Dragør', 0.5, 1],
    ['$M2', 'Metro M2', 0.5, 2],
    ['$M3', 'Metro City Circle', 0.5, 2],
    ['$BIK', 'City bike', 0.5, 2],
    
    
    ['$HHF', 'Ferry to Helsingborg', 0.5, 1],
    ['$KYS', 'Coast line north', 0.5, 2],
    ['$SAS', 'S-train to Hillerød', 0.5, 1],
    ['$RVT', 'Train to Roskilde', 0.5, 1],
    ['$OBR', 'Øresund train', 0.5, 1],
    ['$STB', 'S-train and bus south', 0.5, 1],
    ['$MOB', 'Train and bus to Møn', 0.5, 1],
    ['$LGT', 'Train to Jutland', 0.5, 1],
    ['$FBL', 'Flight to Billund', 0.5, 1],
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
  ['$HBB', 'NYH'], ['$HBB', 'OPE'], ['$HBB', 'REF'], ['$HBB', 'HAR'], ['$HBB', 'LIB'], ['$GOB', 'NYH'],
  ['$GOB', 'CHR'], ['$GOB', 'HAR'], ['$GOB', 'LIB'], 
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['$DRB', 'NRP'], ['$DRB', 'CPH'],
  ['$DRB', 'DRA'], ['$M2', 'CPH'], ['$M2', 'AMS'], ['$M2', 'SAV'], ['$M2', 'NYH'], ['$M2', 'NRP'], ['$M3', 'KBH'],
  ['$M3', 'CIT'], ['$M3', 'NYH'], ['$M3', 'MAR'], ['$M3', 'ASS'], ['$M3', 'FRB'], ['$BIK', 'STR'], ['$BIK', 'NYH'],
  ['$BIK', 'CHR'], ['$BIK', 'LAK'], ['$BIK', 'JAE'], ['$BIK', 'SUP'],
  // retune: transport lines and new links
  ['HEL', 'KRO'], ['HEL', 'HUM'], ['HUM', 'LOU'], ['HIL', 'FRE'], ['RCA', 'RVS'], ['LIL', 'MAL'], 
  ['$HHF', 'HEL'], ['$HHF', 'KRO'],
  // retune: transport lines and new links
  ['HOJ', 'STE'], ['STG', 'MON'], ['LGH', 'LEG'], ['$KYS', 'NRP'], ['$KYS', 'KBH'], ['$KYS', 'HUM'], ['$KYS', 'LOU'],
  ['$KYS', 'HEL'], ['$KYS', 'KRO'], ['$SAS', 'NRP'], ['$SAS', 'KBH'], ['$SAS', 'HIL'], ['$SAS', 'FRE'], ['$RVT', 'KBH'],
  ['$RVT', 'RCA'], ['$RVT', 'RVS'], ['$OBR', 'KBH'], ['$OBR', 'CPH'], ['$OBR', 'LIL'], ['$OBR', 'MAL'], ['$STB', 'KBH'],
  ['$STB', 'ARK'], ['$STB', 'HOJ'], ['$STB', 'STE'], ['$MOB', 'KBH'], ['$MOB', 'STG'], ['$MOB', 'MON'], ['$LGT', 'KBH'],
  ['$LGT', 'LGH'], ['$LGT', 'LEG'], ['$FBL', 'CPH'], ['$FBL', 'LGH'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['LEG', 'LOU'], ['LEG', 'KRO'], ['LEG', 'FRE'], ['LEG', 'RVS'], ['LEG', 'MAL'], ['LEG', 'DRA'], ['LEG', 'ARK'], ['LEG', 'STE'],
  ['LEG', 'MON'], ['DRA', 'LOU'], ['DRA', 'KRO'], ['DRA', 'FRE'], ['DRA', 'RVS'], ['DRA', 'STE'], ['DRA', 'MON'], ['ARK', 'LOU'],
  ['ARK', 'KRO'], ['ARK', 'FRE'], ['ARK', 'RVS'], ['ARK', 'STE'], ['ARK', 'MON'], ['CPH', 'LOU'], ['CPH', 'KRO'], ['CPH', 'FRE'],
  ['CPH', 'RVS'], ['CPH', 'STE'], ['CPH', 'MON'], ['CPH', 'LEG'], ['DRA', 'MAL'], ['ARK', 'MAL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
