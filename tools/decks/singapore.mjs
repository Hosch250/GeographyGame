// Singapore destination deck (Grand Tour plan). City deck under Asia (no country deck). Not balanced yet.
// Day trips leave from the Woodlands checkpoint for Johor Bahru, the Tanah Merah ferry terminal for Batam and Bintan, or Changi Airport (SIN).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SingaporeDeck',
  title: 'Singapore',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.91, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  marinaBay: [
    ['MBS', 'Marina Bay Sands SkyPark', 0.5, 1],
    ['GBB', 'Gardens by the Bay', 0.5, 2],
    ['SUP', 'Supertree Grove light show', 0.5, 1, 'pm'],
    ['CLD', 'Cloud Forest and Flower Dome', 0.5, 2],
    ['MER', 'Merlion Park', 0.5, 2],
    ['ASM', 'ArtScience Museum', 0.5, 2],
    ['SPE', 'Spectra light show', 0.5, 1, 'pm'],
    ['ESP', 'Esplanade', 0.5, 2],
    ['FLY', 'Singapore Flyer', 0.5, 2],
  ],
  civicDistrict: [
    ['NGS', 'National Gallery Singapore', 0.5, 1],
    ['ACM', 'Asian Civilisations Museum', 0.5, 1],
    ['RAF', 'Raffles Hotel and a Singapore Sling', 0.5, 1, 'pm'],
    ['FCH', 'Fort Canning Park', 0.5, 1],
    ['NMS', 'National Museum', 0.5, 1],
    ['CLQ', 'Clarke Quay at night', 0.5, 1, 'pm'],
    ['PER', 'Peranakan Museum', 0.5, 1],
    ['CHJ', 'CHIJMES', 0.5, 1],
  ],
  chinatown: [
    ['BTR', 'Buddha Tooth Relic Temple', 0.5, 1],
    ['MAX', 'Maxwell Food Centre', 0.5, 1],
    ['SMT', 'Sri Mariamman Temple', 0.5, 1],
    ['CHC', 'Chinatown Heritage Centre', 0.5, 1],
    ['KTG', 'Keong Saik and Tiong Bahru', 0.5, 1],
    ['LAU', 'Lau Pa Sat satay street', 0.5, 1, 'pm'],
    ['TBM', 'Tiong Bahru market', 0.5, 1],
  ],
  littleIndiaAndKampongGlam: [
    ['LIN', 'Little India', 0.5, 1],
    ['TEK', 'Tekka Centre', 0.5, 1],
    ['SVK', 'Sri Veeramakaliamman Temple', 0.5, 1],
    ['SUL', 'Sultan Mosque', 0.5, 1],
    ['HAJ', 'Haji Lane', 0.5, 1],
    ['ARA', 'Arab Street', 0.5, 1],
    ['MHC', 'Malay Heritage Centre', 0.5, 1],
  ],
  orchardAndTheGardens: [
    ['ORC', 'Orchard Road', 0.5, 1],
    ['BOT', 'Singapore Botanic Gardens', 0.5, 1, 'am'],
    ['ORG', 'National Orchid Garden', 0.5, 1],
    ['DEM', 'Dempsey Hill', 0.5, 1],
    ['NEW', 'Newton Food Centre', 0.5, 1],
  ],
  sentosa: [
    ['USS', 'Universal Studios Singapore', 1, 2],
    ['SEA', 'S.E.A. Aquarium', 0.5, 1],
    ['SIL', 'Siloso Beach', 0.5, 1],
    ['SKL', 'Skyline Luge', 0.5, 2],
    ['FTS', 'Fort Siloso', 0.5, 1],
    ['WOS', 'Wings of Time show', 0.5, 1, 'pm'],
    ['ACW', 'Adventure Cove Waterpark', 1, 1],
    ['PLW', 'Palawan beach day', 1, 1],
    ['SRH', 'Southern Ridges walk', 0.5, 1],
    ['GIL', 'Gillman Barracks', 0.5, 1],
  ],
  theNorthAndWest: [
    ['ZOO', 'Singapore Zoo', 0.5, 1, 'am'],
    ['NSA', 'Night Safari', 0.5, 1, 'pm'],
    ['RIV', 'River Wonders', 0.5, 1],
    ['BPK', 'Bird Paradise', 0.5, 1],
    ['MCR', 'MacRitchie TreeTop Walk', 0.5, 1],
    ['BTM', 'Bukit Timah Hill', 0.5, 1],
    ['JUR', 'Jurong Lake Gardens', 0.5, 1],
    ['HAW', 'Haw Par Villa', 0.5, 1],
    ['KRA', 'Kranji farms and Sungei Buloh', 1, 1],
  ],
  theEast: [
    ['EAS', 'East Coast Park and chilli crab', 0.5, 1, 'pm'],
    ['JOO', 'Joo Chiat Peranakan houses', 0.5, 1],
    ['CHA', 'Changi Chapel and Museum', 0.5, 1],
    ['UBN', 'Pulau Ubin by bike', 1, 1],
    ['JWL', 'Jewel Changi waterfall', 0.5, 1],
    ['SIN', 'Changi Airport', 0.5, 1],
    ['RIR', 'Cycle the Round Island Route', 1, 1],
  ],
  dayTrips: [
    ['JHB', 'Johor Bahru', 1, 1],
    ['BAT', 'Batam or Bintan by ferry', 1, 1],
    ['MAL', 'Malacca', 1, 1],
    ['LEG', 'Legoland Malaysia', 1, 1],
    ['DES', 'Desaru coast', 1, 1],
  ],
  southernIslands: [
    ['SJI', 'St John\'s and Lazarus islands', 0.5, 1],
  ],
  transport: [
    ['$BUM', 'Bumboat on the Singapore River', 0.5, 1],
    ['$CAB', 'Cable car to Sentosa', 0.5, 1],
    ['$NSL', 'MRT North-South line', 0.5, 2],
    ['$EWL', 'MRT East-West line', 0.5, 2],
    ['$DTL', 'MRT Downtown line', 0.5, 2],
    ['$NEL', 'MRT North-East line', 0.5, 2],
    ['$CCL', 'MRT Circle line', 0.5, 2],
    ['$TEL', 'MRT Thomson-East Coast line', 0.5, 2],
    ['$UBN', 'Bumboat to Pulau Ubin', 0.5, 1],
    ['$SJI', 'Ferry to the Southern Islands', 0.5, 1],
    ['$BAT', 'Ferry to Batam and Bintan', 0.5, 1],
    ['$MAL', 'Coach to Malacca', 0.5, 1],
    ['$DES', 'Ferry to Desaru', 0.5, 1],
    ['$JBB', 'Bus across the Causeway', 0.5, 1],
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
  ['$BUM', 'CLQ'], ['$BUM', 'MER'],
  ['$BUM', 'ESP'], ['$BUM', 'ACM'], ['$CAB', 'KTG'], ['$CAB', 'SKL'], 
  // retune: transport lines and new links
  ['$NSL', 'orchardAndTheGardens'], ['$NSL', 'civicDistrict'], ['$NSL', 'marinaBay'], ['$NSL', 'KRA'], ['$EWL', 'civicDistrict'], ['$EWL', 'littleIndiaAndKampongGlam'], ['$EWL', 'theEast'],
  ['$EWL', 'JUR'], ['$DTL', 'chinatown'], ['$DTL', 'marinaBay'], ['$DTL', 'littleIndiaAndKampongGlam'], ['$DTL', 'BOT'], ['$DTL', 'BTM'], ['$NEL', 'chinatown'],
  ['$NEL', 'littleIndiaAndKampongGlam'], ['$NEL', 'sentosa'], ['$CCL', 'BOT'], ['$CCL', 'civicDistrict'], ['$CCL', 'marinaBay'], ['$CCL', 'sentosa'], ['$TEL', 'orchardAndTheGardens'],
  ['$TEL', 'marinaBay'], ['$TEL', 'theEast'], ['$TEL', 'MCR'], ['$UBN', 'CHA'], ['$UBN', 'UBN'], ['$SJI', 'marinaBay'],
  ['$SJI', 'southernIslands'], ['$BAT', 'sentosa'], ['$BAT', 'BAT'], ['$MAL', 'littleIndiaAndKampongGlam'],
  ['$MAL', 'MAL'], ['$DES', 'theEast'], ['$DES', 'DES'],
  // retune: transport lines and new links
  ['$JBB', 'KRA'], ['$JBB', 'LEG'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['JUR', 'ZOO'], ['JUR', 'NSA'], ['JUR', 'RIV'], ['JUR', 'BPK'], ['JUR', 'MCR'], ['JUR', 'BTM'], ['JUR', 'KRA'], ['HAW', 'ZOO'],
  ['HAW', 'NSA'], ['HAW', 'RIV'], ['HAW', 'BPK'], ['HAW', 'MCR'], ['HAW', 'BTM'], ['HAW', 'KRA'], ['BAT', 'JHB'], ['BAT', 'MAL'],
  ['BAT', 'LEG'], ['BAT', 'DES'], ['MAL', 'LEG'], ['MAL', 'DES'], ['DES', 'LEG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
