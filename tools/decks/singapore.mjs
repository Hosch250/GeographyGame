// Singapore destination deck (Grand Tour plan). City deck under Asia (no country deck). Not balanced yet.
// Day trips leave from the Woodlands checkpoint for Johor Bahru, the Tanah Merah ferry terminal for Batam and Bintan, or Changi Airport (SIN).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SingaporeDeck',
  title: 'Singapore',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.74, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  marinaBay: [
    ['MBS', 'Marina Bay Sands SkyPark', 0.5, 3],
    ['GBB', 'Gardens by the Bay', 0.5, 2],
    ['SUP', 'Supertree Grove light show', 0.5, 2, 'pm'],
    ['CLD', 'Cloud Forest and Flower Dome', 0.5, 2],
    ['MER', 'Merlion Park', 0.5, 3],
    ['ASM', 'ArtScience Museum', 0.5, 2],
    ['SPE', 'Spectra light show', 0.5, 2, 'pm'],
    ['ESP', 'Esplanade', 0.5, 3],
    ['FLY', 'Singapore Flyer', 0.5, 2],
  ],
  civicDistrict: [
    ['NGS', 'National Gallery Singapore', 0.5, 2],
    ['ACM', 'Asian Civilisations Museum', 0.5, 2],
    ['RAF', 'Raffles Hotel and a Singapore Sling', 0.5, 2, 'pm'],
    ['FCH', 'Fort Canning Park', 0.5, 2],
    ['NMS', 'National Museum', 0.5, 2],
    ['CLQ', 'Clarke Quay at night', 0.5, 2, 'pm'],
  ],
  chinatown: [
    ['BTR', 'Buddha Tooth Relic Temple', 0.5, 2],
    ['MAX', 'Maxwell Food Centre', 0.5, 2],
    ['SMT', 'Sri Mariamman Temple', 0.5, 2],
    ['CHC', 'Chinatown Heritage Centre', 0.5, 2],
    ['KTG', 'Keong Saik and Tiong Bahru', 0.5, 3],
    ['LAU', 'Lau Pa Sat satay street', 0.5, 2, 'pm'],
  ],
  littleIndiaAndKampongGlam: [
    ['LIN', 'Little India', 0.5, 2],
    ['TEK', 'Tekka Centre', 0.5, 2],
    ['SVK', 'Sri Veeramakaliamman Temple', 0.5, 2],
    ['SUL', 'Sultan Mosque', 0.5, 2],
    ['HAJ', 'Haji Lane', 0.5, 2],
    ['ARA', 'Arab Street', 0.5, 2],
  ],
  orchardAndTheGardens: [
    ['ORC', 'Orchard Road', 0.5, 2],
    ['BOT', 'Singapore Botanic Gardens', 0.5, 2, 'am'],
    ['ORG', 'National Orchid Garden', 0.5, 2],
    ['DEM', 'Dempsey Hill', 0.5, 2],
  ],
  sentosa: [
    ['USS', 'Universal Studios Singapore', 1, 2],
    ['SEA', 'S.E.A. Aquarium', 0.5, 2],
    ['SIL', 'Siloso Beach', 0.5, 2],
    ['SKL', 'Skyline Luge', 0.5, 2],
    ['FTS', 'Fort Siloso', 0.5, 2],
    ['WOS', 'Wings of Time show', 0.5, 2, 'pm'],
  ],
  theNorthAndWest: [
    ['ZOO', 'Singapore Zoo', 0.5, 2, 'am'],
    ['NSA', 'Night Safari', 0.5, 2, 'pm'],
    ['RIV', 'River Wonders', 0.5, 2],
    ['BPK', 'Bird Paradise', 0.5, 2],
    ['MCR', 'MacRitchie TreeTop Walk', 0.5, 2],
    ['BTM', 'Bukit Timah Hill', 0.5, 2],
    ['JUR', 'Jurong Lake Gardens', 0.5, 2],
    ['HAW', 'Haw Par Villa', 0.5, 2],
  ],
  theEast: [
    ['EAS', 'East Coast Park and chilli crab', 0.5, 2, 'pm'],
    ['JOO', 'Joo Chiat Peranakan houses', 0.5, 2],
    ['CHA', 'Changi Chapel and Museum', 0.5, 2],
    ['UBN', 'Pulau Ubin by bike', 1, 2],
    ['JWL', 'Jewel Changi waterfall', 0.5, 2],
    ['SIN', 'Changi Airport', 0.5, 2],
  ],
  dayTrips: [
    ['JHB', 'Johor Bahru', 1, 2],
    ['BAT', 'Batam or Bintan by ferry', 1, 2],
  ],
  transport: [
    ['$MRT', 'MRT', 0.5, 3],
    ['$BUM', 'Bumboat on the Singapore River', 0.5, 2],
    ['$CAB', 'Cable car to Sentosa', 0.5, 2],
    ['$FER', 'Ferry from Changi Point', 0.5, 2],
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

export const buildDeck = (counts) => makeDeck(areas, links, counts);
