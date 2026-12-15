// Los Angeles destination deck (design/destinations-plan.md, expanded). Union Station and the Pacific Coast Highway are
// transport: Metro and Amtrak lines out of Union Station, and the coast road from Long Beach to Santa Barbara.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LosAngelesDeck',
  title: 'Los Angeles',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 5.0 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  elPueblo: [
    ['OLV', 'Olvera Street (El Pueblo)', 0.5, 3],
    ['LTK', 'Little Tokyo', 0.5, 3],
  ],
  artsDistrict: [['ART', 'Arts District', 0.5, 2]],
  bunkerHill: [
    ['GCM', 'Grand Central Market', 0.5, 3],
    ['WDC', 'Walt Disney Concert Hall', 0.5, 2],
    ['BRD', 'The Broad', 0.5, 3],
    ['LBS', 'The Last Bookstore', 0.5, 3],
  ],
  southPark: [['CRY', 'Crypto.com Arena', 0.5, 2, 'pm']],
  dodgers: [['DOD', 'Dodger Stadium', 0.5, 2, 'pm']],
  eastside: [
    ['ECH', 'Echo Park Lake', 0.5, 2],
    ['SIL', 'Silver Lake', 0.5, 2],
  ],
  expoPark: [
    ['CSC', 'California Science Center (Space Shuttle Endeavour)', 0.5, 3],
    ['NHM', 'Natural History Museum', 0.5, 2],
  ],
  watts: [['WAT', 'Watts Towers', 0.5, 2]],
  koreatown: [['KTN', 'Koreatown', 0.5, 2]],
  museumRow: [
    ['LAC', 'LACMA', 0.5, 3],
    ['LBT', 'La Brea Tar Pits', 0.5, 3],
    ['ACM', 'Academy Museum of Motion Pictures', 0.5, 3],
    ['PET', 'Petersen Automotive Museum', 0.5, 2],
  ],
  melrose: [['MEL', 'Melrose Avenue', 0.5, 3]],
  hollywood: [
    ['HWF', 'Hollywood Walk of Fame & TCL Chinese Theatre', 0.5, 3],
    ['RUN', 'Runyon Canyon', 0.5, 2],
    ['HBL', 'Hollywood Bowl', 0.5, 2, 'pm'],
  ],
  griffith: [
    ['GPH', 'Griffith Park & Hollywood Sign hike', 0.5, 3],
    ['GOB', 'Griffith Observatory', 0.5, 2, 'pm'],
  ],
  valley: [
    ['BUR', 'Hollywood Burbank Airport', 0.5, 2],
    ['WBS', 'Warner Bros. Studio Tour', 0.5, 2],
  ],
  universal: [['UNI', 'Universal Studios Hollywood', 1, 2]],
  westside: [
    ['GET', 'Getty Center', 0.5, 2],
    ['ROD', 'Rodeo Drive', 0.5, 2],
  ],
  santaMonica: [
    ['SMP', 'Santa Monica Pier', 0.5, 3],
    ['VEN', 'Venice Beach & Canals', 0.5, 2],
  ],
  malibu: [
    ['GVI', 'Getty Villa', 0.5, 2],
    ['SMM', 'Santa Monica Mountains', 0.5, 2],
    ['MAB', 'Malibu (El Matador Beach)', 0.5, 2],
  ],
  southBay: [
    ['LAX', 'LAX', 0.5, 2],
    ['MBH', 'Manhattan Beach', 0.5, 2],
  ],
  inglewood: [['SOF', 'SoFi Stadium', 0.5, 2]],
  sanPedro: [['POL', 'Port of Los Angeles (San Pedro)', 0.5, 2]],
  longBeach: [['LGB', 'Long Beach (Queen Mary & Aquarium of the Pacific)', 0.5, 3]],
  catalina: [['CAT', 'Catalina Island', 1, 2]],
  pasadena: [
    ['HUN', 'The Huntington Library & Gardens', 0.5, 3],
    ['NSM', 'Norton Simon Museum', 0.5, 2],
    ['ROS', 'Rose Bowl', 0.5, 2],
  ],
  mountWilson: [['MWO', 'Mount Wilson Observatory', 0.5, 3]],
  anaheim: [
    ['DIS', 'Disneyland (Anaheim)', 1, 2],
    ['KNB', "Knott's Berry Farm", 1, 2],
  ],
  orangeCoast: [
    ['HTB', 'Huntington Beach', 0.5, 3],
    ['LAG', 'Laguna Beach', 1, 2],
  ],
  sanDiego: [['SDG', 'San Diego', 1, 2]],
  temecula: [['TEM', 'Temecula wine country', 1, 2]],
  santaClarita: [['SFM', 'Six Flags Magic Mountain', 1, 2]],
  antelopeValley: [['AVP', 'Antelope Valley poppy reserve', 1, 2]],
  desert: [
    ['PSP', 'Palm Springs', 1, 2],
    ['JTN', 'Joshua Tree National Park', 1, 2],
  ],
  bigBear: [['BBL', 'Big Bear Lake', 1, 2]],
  santaBarbara: [
    ['SBA', 'Santa Barbara', 1, 2],
    ['SOL', 'Solvang', 1, 2],
  ],
  ojai: [['OJA', 'Ojai', 1, 2]],
  channelIslands: [['CHI', 'Channel Islands National Park', 1, 2]],
  transport: [
    ['$US', 'Union Station', 0.5, 3],
    ['$PC', 'Pacific Coast Highway drive', 1, 2],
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
