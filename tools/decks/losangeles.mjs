// Los Angeles destination deck (design/destinations-plan.md, expanded). Union Station and the Pacific Coast Highway are
// transport: Metro and Amtrak lines out of Union Station, and the coast road from Long Beach to Santa Barbara.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LosAngelesDeck',
  title: 'Los Angeles',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.77, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  elPueblo: [
    ['OLV', 'Olvera Street (El Pueblo)', 0.5, 3],
    ['LTK', 'Little Tokyo', 0.5, 3],
  ],
  artsDistrict: [['ART', 'Arts District', 0.5, 3]],
  bunkerHill: [
    ['GCM', 'Grand Central Market', 0.5, 4],
    ['WDC', 'Walt Disney Concert Hall', 0.5, 3],
    ['BRD', 'The Broad', 0.5, 4],
    ['LBS', 'The Last Bookstore', 0.5, 3],
  ],
  southPark: [['CRY', 'Crypto.com Arena', 0.5, 3, 'pm']],
  dodgers: [['DOD', 'Dodger Stadium', 0.5, 3, 'pm']],
  eastside: [
    ['ECH', 'Echo Park Lake', 0.5, 3],
    ['SIL', 'Silver Lake', 0.5, 3],
  ],
  expoPark: [
    ['CSC', 'California Science Center (Space Shuttle Endeavour)', 0.5, 3],
    ['NHM', 'Natural History Museum', 0.5, 3],
  ],
  watts: [['WAT', 'Watts Towers', 0.5, 3]],
  koreatown: [['KTN', 'Koreatown', 0.5, 3]],
  museumRow: [
    ['LAC', 'LACMA', 0.5, 4],
    ['LBT', 'La Brea Tar Pits', 0.5, 3],
    ['ACM', 'Academy Museum of Motion Pictures', 0.5, 3],
    ['PET', 'Petersen Automotive Museum', 0.5, 3],
  ],
  melrose: [['MEL', 'Melrose Avenue', 0.5, 4]],
  hollywood: [
    ['HWF', 'Hollywood Walk of Fame & TCL Chinese Theatre', 0.5, 4],
    ['RUN', 'Runyon Canyon', 0.5, 3],
    ['HBL', 'Hollywood Bowl', 0.5, 3, 'pm'],
  ],
  griffith: [
    ['GPH', 'Griffith Park & Hollywood Sign hike', 0.5, 3],
    ['GOB', 'Griffith Observatory', 0.5, 3, 'pm'],
  ],
  valley: [
    ['BUR', 'Hollywood Burbank Airport', 0.5, 3],
    ['WBS', 'Warner Bros. Studio Tour', 0.5, 3],
  ],
  universal: [['UNI', 'Universal Studios Hollywood', 1, 3]],
  westside: [
    ['GET', 'Getty Center', 0.5, 3],
    ['ROD', 'Rodeo Drive', 0.5, 3],
  ],
  santaMonica: [
    ['SMP', 'Santa Monica Pier', 0.5, 3],
    ['VEN', 'Venice Beach & Canals', 0.5, 3],
  ],
  malibu: [
    ['GVI', 'Getty Villa', 0.5, 3],
    ['SMM', 'Santa Monica Mountains', 0.5, 3],
    ['MAB', 'Malibu (El Matador Beach)', 0.5, 3],
  ],
  southBay: [
    ['LAX', 'LAX', 0.5, 3],
    ['MBH', 'Manhattan Beach', 0.5, 3],
  ],
  inglewood: [['SOF', 'SoFi Stadium', 0.5, 3]],
  sanPedro: [['POL', 'Port of Los Angeles (San Pedro)', 0.5, 3]],
  longBeach: [['LGB', 'Long Beach (Queen Mary & Aquarium of the Pacific)', 0.5, 3]],
  catalina: [['CAT', 'Catalina Island', 1, 3]],
  pasadena: [
    ['HUN', 'The Huntington Library & Gardens', 0.5, 3],
    ['NSM', 'Norton Simon Museum', 0.5, 3],
    ['ROS', 'Rose Bowl', 0.5, 3],
  ],
  mountWilson: [['MWO', 'Mount Wilson Observatory', 0.5, 3]],
  anaheim: [
    ['DIS', 'Disneyland (Anaheim)', 1, 3],
    ['KNB', "Knott's Berry Farm", 1, 3],
  ],
  orangeCoast: [
    ['HTB', 'Huntington Beach', 0.5, 3],
    ['LAG', 'Laguna Beach', 1, 3],
  ],
  sanDiego: [['SDG', 'San Diego', 1, 3]],
  temecula: [['TEM', 'Temecula wine country', 1, 3]],
  santaClarita: [['SFM', 'Six Flags Magic Mountain', 1, 3]],
  antelopeValley: [['AVP', 'Antelope Valley poppy reserve', 1, 3]],
  desert: [
    ['PSP', 'Palm Springs', 1, 3],
    ['JTN', 'Joshua Tree National Park', 1, 3],
  ],
  bigBear: [['BBL', 'Big Bear Lake', 1, 3]],
  santaBarbara: [
    ['SBA', 'Santa Barbara', 1, 3],
    ['SOL', 'Solvang', 1, 3],
  ],
  ojai: [['OJA', 'Ojai', 1, 3]],
  channelIslands: [['CHI', 'Channel Islands National Park', 1, 3]],
  transport: [
    ['$US', 'Union Station', 0.5, 4],
    ['$PC', 'Pacific Coast Highway drive', 1, 4],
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
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
