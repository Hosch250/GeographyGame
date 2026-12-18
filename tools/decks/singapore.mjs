// Singapore destination deck (Grand Tour plan). City deck under Asia (no country deck). Not balanced yet.
// Day trips leave from the Woodlands checkpoint for Johor Bahru, the Tanah Merah ferry terminal for Batam and Bintan, or Changi Airport (SIN).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SingaporeDeck',
  title: 'Singapore',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 2.3 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  marinaBay: [
    ['MBS', 'Marina Bay Sands SkyPark', 0.5, 4],
    ['GBB', 'Gardens by the Bay', 0.5, 4],
    ['SUP', 'Supertree Grove light show', 0.5, 3, 'pm'],
    ['CLD', 'Cloud Forest and Flower Dome', 0.5, 4],
    ['MER', 'Merlion Park', 0.5, 4],
    ['ASM', 'ArtScience Museum', 0.5, 4],
    ['SPE', 'Spectra light show', 0.5, 3, 'pm'],
    ['ESP', 'Esplanade', 0.5, 4],
    ['FLY', 'Singapore Flyer', 0.5, 4],
  ],
  civicDistrict: [
    ['NGS', 'National Gallery Singapore', 0.5, 4],
    ['ACM', 'Asian Civilisations Museum', 0.5, 4],
    ['RAF', 'Raffles Hotel and a Singapore Sling', 0.5, 3, 'pm'],
    ['FCH', 'Fort Canning Park', 0.5, 4],
    ['NMS', 'National Museum', 0.5, 4],
    ['CLQ', 'Clarke Quay at night', 0.5, 3, 'pm'],
  ],
  chinatown: [
    ['BTR', 'Buddha Tooth Relic Temple', 0.5, 4],
    ['MAX', 'Maxwell Food Centre', 0.5, 4],
    ['SMT', 'Sri Mariamman Temple', 0.5, 4],
    ['CHC', 'Chinatown Heritage Centre', 0.5, 4],
    ['KTG', 'Keong Saik and Tiong Bahru', 0.5, 4],
    ['LAU', 'Lau Pa Sat satay street', 0.5, 3, 'pm'],
  ],
  littleIndiaAndKampongGlam: [
    ['LIN', 'Little India', 0.5, 4],
    ['TEK', 'Tekka Centre', 0.5, 4],
    ['SVK', 'Sri Veeramakaliamman Temple', 0.5, 4],
    ['SUL', 'Sultan Mosque', 0.5, 4],
    ['HAJ', 'Haji Lane', 0.5, 4],
    ['ARA', 'Arab Street', 0.5, 4],
  ],
  orchardAndTheGardens: [
    ['ORC', 'Orchard Road', 0.5, 4],
    ['BOT', 'Singapore Botanic Gardens', 0.5, 3, 'am'],
    ['ORG', 'National Orchid Garden', 0.5, 4],
    ['DEM', 'Dempsey Hill', 0.5, 4],
  ],
  sentosa: [
    ['USS', 'Universal Studios Singapore', 1, 4],
    ['SEA', 'S.E.A. Aquarium', 0.5, 4],
    ['SIL', 'Siloso Beach', 0.5, 4],
    ['SKL', 'Skyline Luge', 0.5, 4],
    ['FTS', 'Fort Siloso', 0.5, 4],
    ['WOS', 'Wings of Time show', 0.5, 3, 'pm'],
  ],
  theNorthAndWest: [
    ['ZOO', 'Singapore Zoo', 0.5, 3, 'am'],
    ['NSA', 'Night Safari', 0.5, 3, 'pm'],
    ['RIV', 'River Wonders', 0.5, 4],
    ['BPK', 'Bird Paradise', 0.5, 4],
    ['MCR', 'MacRitchie TreeTop Walk', 0.5, 3],
    ['BTM', 'Bukit Timah Hill', 0.5, 4],
    ['JUR', 'Jurong Lake Gardens', 0.5, 4],
    ['HAW', 'Haw Par Villa', 0.5, 4],
  ],
  theEast: [
    ['EAS', 'East Coast Park and chilli crab', 0.5, 3, 'pm'],
    ['JOO', 'Joo Chiat Peranakan houses', 0.5, 4],
    ['CHA', 'Changi Chapel and Museum', 0.5, 4],
    ['UBN', 'Pulau Ubin by bike', 1, 4],
    ['JWL', 'Jewel Changi waterfall', 0.5, 4],
    ['SIN', 'Changi Airport', 0.5, 4],
  ],
  dayTrips: [
    ['JHB', 'Johor Bahru', 1, 4],
    ['BAT', 'Batam or Bintan by ferry', 1, 4],
  ],
  transport: [
    ['$MRT', 'MRT', 0.5, 4],
    ['$BUM', 'Bumboat on the Singapore River', 0.5, 4],
    ['$CAB', 'Cable car to Sentosa', 0.5, 4],
    ['$FER', 'Ferry from Changi Point', 0.5, 4],
  ],
};

export const links = [
  // Marina Bay
  ['MBS', 'GBB'], ['GBB', 'SUP'], ['GBB', 'CLD'], ['MBS', 'ASM'], ['ASM', 'MER'], ['MER', 'ESP'], ['ESP', 'FLY'],
  ['FLY', 'GBB'], ['SPE', 'MBS'],
  // the Civic District
  ['ESP', 'NGS'], ['NGS', 'ACM'], ['ACM', 'CLQ'], ['CLQ', 'FCH'], ['FCH', 'NMS'], ['NGS', 'RAF'], ['RAF', 'ESP'],
  // Chinatown
  ['CLQ', 'CHC'], ['CHC', 'BTR'], ['BTR', 'MAX'], ['MAX', 'SMT'], ['SMT', 'CHC'], ['MAX', 'KTG'], ['LAU', 'MER'],
  ['LAU', 'MAX'],
  // Little India and Kampong Glam
  ['LIN', 'TEK'], ['TEK', 'SVK'], ['SUL', 'HAJ'], ['HAJ', 'ARA'], ['ARA', 'SUL'], ['RAF', 'SUL'], ['NMS', 'LIN'],
  ['SVK', 'SUL'],
  // Orchard and the gardens
  ['ORC', 'BOT'], ['BOT', 'ORG'], ['BOT', 'DEM'], ['ORC', 'NMS'],
  // Sentosa
  ['USS', 'SEA'], ['SIL', 'SKL'], ['SKL', 'FTS'], ['WOS', 'SIL'], ['SEA', 'SIL'], ['KTG', 'USS'],
  // the north and west
  ['ZOO', 'NSA'], ['NSA', 'RIV'], ['RIV', 'ZOO'], ['BPK', 'ZOO'], ['MCR', 'BTM'], ['BTM', 'BOT'], ['JUR', 'HAW'],
  // the east
  ['EAS', 'JOO'], ['JOO', 'ARA'], ['CHA', 'SIN'], ['SIN', 'JWL'], ['CHA', 'UBN'], ['EAS', 'SIN'],
  // day trips
  ['BPK', 'JHB'], ['SIN', 'BAT'],
  // transport
  ['$MRT', 'MBS'], ['$MRT', 'CLQ'], ['$MRT', 'CHC'], ['$MRT', 'LIN'], ['$MRT', 'ORC'], ['$MRT', 'BOT'],
  ['$MRT', 'JUR'], ['$MRT', 'EAS'], ['$MRT', 'SIN'], ['$MRT', 'KTG'], ['$BUM', 'CLQ'], ['$BUM', 'MER'],
  ['$BUM', 'ESP'], ['$BUM', 'ACM'], ['$CAB', 'KTG'], ['$CAB', 'SKL'], ['$FER', 'UBN'], ['$FER', 'SIN'],
  ['$FER', 'BAT'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['ESP', 'MER'], ['ESP', 'MBS'], ['$MRT', 'MBS'], ['GBB', 'MER'], ['CLD', 'ESP'], ['$MRT', 'CLQ'], ['MER', 'SUP'], ['ASM', 'SPE'],
  ['ESP', 'FLY'], ['BPK', 'BTM'], ['$MRT', 'JUR'], ['CHC', 'KTG'], ['$MRT', 'SIN'], ['MBS', 'SUP'], ['GBB', 'SPE'], ['CLD', 'MER'],
  ['ASM', 'ESP'], ['NMS', 'RAF'], ['NSA', 'ZOO'], ['BPK', 'RIV'], ['BTM', 'MCR'], ['HAW', 'JUR'], ['CLD', 'FLY'], ['ACM', 'CLQ'],
  ['KTG', 'LAU'], ['LIN', 'SUL'], ['EAS', 'SIN'], ['MBS', 'MER'], ['GBB', 'SUP'], ['ASM', 'FLY'], ['ESP', 'SPE'], ['NGS', 'RAF'],
  ['CLQ', 'NMS'], ['KTG', 'USS'], ['ARA', 'LIN'], ['NSA', 'RIV'], ['BPK', 'ZOO'], ['BTM', 'JUR'], ['HAW', 'MCR'], ['JOO', 'UBN'],
  ['$MRT', 'CHC'], ['SEA', 'SKL'], ['JOO', 'SIN'], ['MBS', 'SPE'], ['CLD', 'GBB'], ['ASM', 'SUP'], ['ESP', 'NGS'], ['FLY', 'MER'],
  ['ACM', 'RAF'], ['FCH', 'NMS'], ['BTR', 'MAX'], ['CHC', 'SMT'], ['LIN', 'TEK'], ['SUL', 'SVK'], ['ARA', 'HAJ'], ['BOT', 'ORC'],
  ['USS', 'WOS'], ['SIL', 'SKL'], ['RIV', 'ZOO'], ['BPK', 'NSA'], ['BTM', 'HAW'], ['JUR', 'MCR'], ['EAS', 'UBN'], ['CHA', 'JWL'],
  ['$MRT', 'KTG'], ['CLQ', 'NGS'], ['BTR', 'LAU'], ['FTS', 'USS'], ['CHA', 'SIN'], ['GBB', 'MBS'], ['CLD', 'SUP'], ['MER', 'SPE'],
  ['ESP', 'RAF'], ['ACM', 'FCH'], ['NMS', 'ORC'], ['MAX', 'SMT'], ['CHC', 'LAU'], ['LIN', 'SVK'], ['SUL', 'TEK'], ['ARA', 'JOO'],
  ['BOT', 'BTM'], ['SEA', 'SIL'], ['SKL', 'WOS'], ['BPK', 'MCR'], ['JUR', 'ZOO'], ['HAW', 'NSA'], ['EAS', 'JWL'], ['SIN', 'UBN'],
  ['$BUM', 'CLQ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
