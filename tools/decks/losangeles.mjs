// Los Angeles destination deck (design/destinations-plan.md, expanded). Union Station and the Pacific Coast Highway are
// transport: Metro and Amtrak lines out of Union Station, and the coast road from Long Beach to Santa Barbara.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LosAngelesDeck',
  title: 'Los Angeles',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 1.07, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  elPueblo: [
    ['OLV', 'Olvera Street (El Pueblo)', 0.5, 2],
    ['LTK', 'Little Tokyo', 0.5, 2],
    ['UNS', 'Union Station', 0.5, 2],
    ['CHT', 'Chinatown', 0.5, 2],
    ['JAN', 'Japanese American National Museum', 0.5, 2],
  ],
  artsDistrict: [
    ['ART', 'Arts District', 0.5, 1],
    ['ACB', 'Angel City Brewery', 0.5, 1],
    ['HAW', 'Hauser & Wirth', 0.5, 1],
  ],
  bunkerHill: [
    ['GCM', 'Grand Central Market', 0.5, 2],
    ['WDC', 'Walt Disney Concert Hall', 0.5, 2],
    ['BRD', 'The Broad', 0.5, 2],
    ['LBS', 'The Last Bookstore', 0.5, 2],
    ['ANF', 'Angels Flight', 0.5, 2],
    ['BRB', 'Bradbury Building', 0.5, 2],
    ['MOC', 'MOCA', 0.5, 2],
    ['CHO', 'City Hall observation deck', 0.5, 2],
  ],
  southPark: [['CRY', 'Crypto.com Arena', 0.5, 1, 'pm']],
  dodgers: [['DOD', 'Dodger Stadium', 0.5, 1, 'pm']],
  eastside: [
    ['ECH', 'Echo Park Lake', 0.5, 1],
    ['SIL', 'Silver Lake', 0.5, 1],
  ],
  expoPark: [
    ['CSC', 'California Science Center (Space Shuttle Endeavour)', 0.5, 2],
    ['NHM', 'Natural History Museum', 0.5, 1],
  ],
  watts: [['WAT', 'Watts Towers', 0.5, 1]],
  koreatown: [
    ['KTN', 'Koreatown', 0.5, 2],
    ['KBQ', 'Korean barbecue', 0.5, 1],
  ],
  museumRow: [
    ['LAC', 'LACMA', 0.5, 2],
    ['LBT', 'La Brea Tar Pits', 0.5, 2],
    ['ACM', 'Academy Museum of Motion Pictures', 0.5, 2],
    ['PET', 'Petersen Automotive Museum', 0.5, 2],
    ['FMK', 'Original Farmers Market', 0.5, 2],
  ],
  melrose: [['MEL', 'Melrose Avenue', 0.5, 2]],
  hollywood: [
    ['HWF', 'Hollywood Walk of Fame & TCL Chinese Theatre', 0.5, 2],
    ['RUN', 'Runyon Canyon', 0.5, 2],
    ['HBL', 'Hollywood Bowl', 0.5, 1, 'pm'],
    ['TCL', 'TCL Chinese Theatre', 0.5, 2],
    ['HFC', 'Hollywood Forever Cemetery', 0.5, 2],
    ['AMO', 'Amoeba Music', 0.5, 2],
  ],
  griffith: [
    ['GPH', 'Griffith Park & Hollywood Sign hike', 0.5, 1],
    ['GOB', 'Griffith Observatory', 0.5, 1, 'pm'],
  ],
  valley: [
    ['BUR', 'Hollywood Burbank Airport', 0.5, 1],
    ['WBS', 'Warner Bros. Studio Tour', 0.5, 1],
  ],
  universal: [['UNI', 'Universal Studios Hollywood', 1, 1]],
  westside: [
    ['GET', 'Getty Center', 0.5, 1],
    ['ROD', 'Rodeo Drive', 0.5, 1],
  ],
  santaMonica: [
    ['SMP', 'Santa Monica Pier', 0.5, 2],
    ['VEN', 'Venice Beach & Canals', 0.5, 2],
    ['TSP', 'Third Street Promenade', 0.5, 2],
    ['ABK', 'Abbot Kinney Boulevard', 0.5, 2],
    ['MUS', 'Muscle Beach', 0.5, 2],
  ],
  malibu: [
    ['GVI', 'Getty Villa', 0.5, 1],
    ['SMM', 'Santa Monica Mountains', 0.5, 1],
    ['MAB', 'Malibu (El Matador Beach)', 0.5, 1],
  ],
  southBay: [
    ['LAX', 'LAX', 0.5, 2],
    ['MBH', 'Manhattan Beach', 0.5, 1],
    ['HER', 'Hermosa Beach', 0.5, 1],
  ],
  inglewood: [['SOF', 'SoFi Stadium', 0.5, 1]],
  sanPedro: [
    ['POL', 'Port of Los Angeles (San Pedro)', 0.5, 2],
    ['IOW', 'Battleship Iowa', 0.5, 1],
  ],
  longBeach: [
    ['LGB', 'Long Beach (Queen Mary & Aquarium of the Pacific)', 0.5, 2],
    ['AQP', 'Aquarium of the Pacific', 0.5, 1],
  ],
  catalina: [['CAT', 'Catalina Island', 1, 1]],
  pasadena: [
    ['HUN', 'The Huntington Library & Gardens', 0.5, 2],
    ['NSM', 'Norton Simon Museum', 0.5, 2],
    ['ROS', 'Rose Bowl', 0.5, 2],
    ['OPA', 'Old Pasadena', 0.5, 2],
  ],
  mountWilson: [['MWO', 'Mount Wilson Observatory', 0.5, 2]],
  anaheim: [
    ['DIS', 'Disneyland (Anaheim)', 1, 1],
    ['KNB', "Knott's Berry Farm", 1, 1],
  ],
  orangeCoast: [
    ['HTB', 'Huntington Beach', 0.5, 1],
    ['LAG', 'Laguna Beach', 1, 1],
  ],
  sanDiego: [['SDG', 'San Diego', 1, 1]],
  temecula: [['TEM', 'Temecula wine country', 1, 1]],
  santaClarita: [['SFM', 'Six Flags Magic Mountain', 1, 1]],
  antelopeValley: [['AVP', 'Antelope Valley poppy reserve', 1, 1]],
  desert: [
    ['PSP', 'Palm Springs', 1, 1],
    ['JTN', 'Joshua Tree National Park', 1, 1],
  ],
  bigBear: [['BBL', 'Big Bear Lake', 1, 1]],
  santaBarbara: [
    ['SBA', 'Santa Barbara', 1, 1],
    ['SOL', 'Solvang', 1, 1],
  ],
  ojai: [['OJA', 'Ojai', 1, 1]],
  channelIslands: [['CHI', 'Channel Islands National Park', 1, 1]],
  transport: [
    ['$US', 'Union Station', 0.5, 2],
    ['$PC', 'Pacific Coast Highway drive', 0.5, 2],
    ['$MB', 'Metro B Line', 0.5, 2],
    ['$ME', 'Metro E Line', 0.5, 2],
    ['$MA', 'Metro A Line', 0.5, 2],
    ['$MD', 'Metro D Line', 0.5, 2],
    ['$BBB', 'Big Blue Bus', 0.5, 2],
    ['$CEX', 'Catalina Express', 0.5, 2],
    ['$TMB', 'Bus to Temecula', 0.5, 1],
    ['$AVL', 'Metrolink Antelope Valley line', 0.5, 1],
    ['$JTB', 'Bus to Joshua Tree', 0.5, 1],
    ['$SOB', 'Pacific Surfliner to Solvang', 0.5, 1],
  ],
};

export const links = [
  // downtown and the eastside
  ['OLV', 'GCM'], ['LTK', 'GCM'], ['ART', 'LTK'], ['CRY', 'LBS'], ['CRY', 'CSC'], ['DOD', 'OLV'], ['DOD', 'ECH'],
  ['ECH', 'BRD'], ['SIL', 'GPH'], ['KTN', 'BRD'], ['KTN', 'LAC'], ['CSC', 'GCM'], ['WAT', 'CSC'],
  // Hollywood and the hills
  ['HWF', 'GPH'], ['RUN', 'GOB'], ['UNI', 'HWF'], ['UNI', 'WBS'], ['SFM', 'BUR'], ['AVP', 'SFM'],
  ['HWF', 'LAC'], ['MEL', 'museumRow'], ['MEL', 'HWF'],
  // the westside and the coast
  ['ROD', 'LAC'], ['GET', 'SMP'], ['GVI', 'SMP'], ['LAX', 'VEN'], ['SOF', 'LAX'], ['POL', 'MBH'], ['POL', 'CAT'],
  ['LGB', 'CAT'], ['LGB', 'POL'], ['HTB', 'LGB'], ['LAG', 'SDG'],
  // Pasadena and the mountains
  ['MWO', 'pasadena'], ['MWO', 'BBL'], ['BBL', 'JTN'], ['ROS', 'GPH'],
  // inland: Anaheim, Temecula and San Diego by the 5 and 15
  ['anaheim', 'HTB'], ['DIS', 'TEM'], ['TEM', 'SDG'], ['OJA', 'SBA'],
  // Union Station: Metro to Hollywood, Expo Park, Santa Monica and Pasadena; Amtrak to Anaheim, San Diego,
  // Santa Barbara and Palm Springs
  ['$US', 'elPueblo'], ['$US', 'HWF'], ['$US', 'CSC'], ['$US', 'SMP'], ['$US', 'HUN'], ['$US', 'DIS'],
  ['$US', 'SDG'], ['$US', 'SBA'], ['$US', 'PSP'],
  // the coast road
  ['$PC', 'LGB'], ['$PC', 'MBH'], ['$PC', 'SMP'], ['$PC', 'MAB'], ['$PC', 'SBA'], ['$PC', 'CHI'], ['$PC', 'OJA'],
  // retune: transport lines and new links
  ['$MB', 'elPueblo'], ['$MB', 'bunkerHill'], ['$MB', 'koreatown'], ['$MB', 'hollywood'], ['$MB', 'universal'], ['$ME', 'bunkerHill'], ['$ME', 'southPark'],
  ['$ME', 'expoPark'], ['$ME', 'santaMonica'], ['$MA', 'elPueblo'], ['$MA', 'bunkerHill'], ['$MA', 'longBeach'], ['$MA', 'pasadena'], ['$MD', 'bunkerHill'],
  ['$MD', 'koreatown'], ['$MD', 'museumRow'], ['$BBB', 'santaMonica'], ['$BBB', 'westside'], ['$BBB', 'LAX'], ['$CEX', 'longBeach'], ['$CEX', 'sanPedro'],
  ['$CEX', 'catalina'],
  // retune: transport lines and new links
  ['$TMB', 'UNS'], ['$TMB', 'TEM'], ['$AVL', 'UNS'], ['$AVL', 'AVP'], ['$JTB', 'UNS'], ['$JTB', 'JTN'], ['$SOB', 'UNS'],
  ['$SOB', 'SOL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
