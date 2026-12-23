// Cairo destination deck. The overnight sleeper from Ramses and Giza stations reaches Luxor and Aswan as a full-day
// transport; the Metro links downtown, Coptic Cairo, Zamalek's Opera and Heliopolis. Sinai is cut to one day.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CairoDeck',
  title: 'Cairo',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.77, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  downtown: [
    ['TAH', 'Tahrir Square', 0.5, 4],
    ['EGM', 'Egyptian Museum (Tahrir)', 0.5, 4],
  ],
  zamalek: [
    ['CTW', 'Cairo Tower', 0.5, 4],
    ['OPR', 'Cairo Opera House', 0.5, 3, 'pm'],
    ['FEL', 'Felucca on the Nile at sunset', 0.5, 3, 'pm'],
  ],
  islamic: [
    ['KHA', 'Khan el-Khalili bazaar', 0.5, 4],
    ['AZH', 'Al-Azhar Mosque', 0.5, 4],
    ['MUI', 'Al-Muizz Street', 0.5, 4],
    ['TAN', 'Tanoura show (Wekalet El Ghouri)', 0.5, 3, 'pm'],
  ],
  azharPark: [['AZP', 'Al-Azhar Park', 0.5, 4]],
  citadel: [
    ['CIT', 'Citadel & Muhammad Ali Mosque', 0.5, 4],
    ['SHN', "Sultan Hassan & Al-Rifa'i Mosques", 0.5, 4],
    ['IBN', 'Ibn Tulun Mosque & Gayer-Anderson Museum', 0.5, 4],
  ],
  cityOfDead: [['CTD', 'City of the Dead', 0.5, 3]],
  mokattam: [['GAR', 'Garbage City & the Cave Church', 0.5, 3]],
  coptic: [
    ['COP', 'Coptic Cairo & the Hanging Church', 0.5, 4],
    ['BEN', 'Ben Ezra Synagogue', 0.5, 4],
    ['NMC', 'National Museum of Egyptian Civilization (royal mummies)', 0.5, 4],
  ],
  giza: [
    ['PYR', 'Pyramids of Giza', 0.5, 4],
    ['SPH', 'Great Sphinx', 0.5, 3],
    ['GEM', 'Grand Egyptian Museum', 0.5, 4],
    ['SLS', 'Pyramids sound & light show', 0.5, 3, 'pm'],
    ['CML', 'Camel ride on the Giza plateau', 0.5, 3, 'am'],
  ],
  saqqara: [
    ['SAQ', 'Saqqara step pyramid', 0.5, 4],
    ['MEM', 'Memphis', 0.5, 3],
    ['DAH', 'Dahshur Bent & Red Pyramids', 0.5, 4],
  ],
  meidum: [['MED', 'Meidum pyramid', 1, 3]],
  heliopolis: [
    ['CAI', 'Cairo International Airport', 0.5, 4],
    ['HEL', 'Heliopolis & Baron Empain Palace', 0.5, 4],
  ],
  fayoum: [
    ['FAY', 'Fayoum & Wadi el-Hitan (whale valley)', 1, 4],
    ['WRY', 'Wadi Rayan waterfalls', 1, 3],
  ],
  bahariya: [['BAH', 'White Desert & Bahariya', 1, 3]],
  wadiNatrun: [['WNT', 'Wadi Natrun monasteries', 1, 3]],
  alexandria: [['ALX', 'Alexandria (Bibliotheca, Qaitbay)', 1, 4]],
  alamein: [['ELA', 'El Alamein', 1, 4]],
  sokhna: [['SKH', 'Ain Sokhna Red Sea beaches', 1, 3]],
  suez: [['SUZ', 'Suez Canal (Ismailia)', 1, 3]],
  sinai: [['SIN', 'Mount Sinai & St Catherine', 1, 3]],
  luxor: [['LXR', 'Luxor (Karnak & Valley of the Kings)', 1, 3]],
  aswan: [
    ['ASW', 'Aswan & Philae', 1, 4],
    ['ABS', 'Abu Simbel', 1, 4],
  ],
  transport: [
    ['$NS', 'Overnight sleeper train to Luxor & Aswan', 1, 4],
    ['$MT', 'Cairo Metro', 0.5, 4],
  ],
};

export const links = [
  // downtown, Zamalek and Islamic Cairo
  ['TAH', 'OPR'], ['EGM', 'FEL'], ['EGM', 'CTW'], ['TAH', 'AZH'], ['AZP', 'AZH'], ['AZP', 'CIT'], ['MUI', 'SHN'],
  ['CTD', 'CIT'], ['CTD', 'AZP'], ['GAR', 'CIT'], ['NMC', 'CIT'], ['IBN', 'COP'],
  // Giza and the pyramid fields
  ['EGM', 'GEM'], ['PYR', 'SAQ'], ['CML', 'DAH'], ['MED', 'DAH'], ['FAY', 'PYR'], ['FAY', 'MED'], ['BAH', 'PYR'],
  ['WNT', 'GEM'], ['WNT', 'ALX'], ['ALX', 'TAH'], ['ELA', 'ALX'],
  // the east and flights
  ['SUZ', 'HEL'], ['SKH', 'HEL'], ['SIN', 'SUZ'], ['CAI', 'LXR'], ['CAI', 'ASW'], ['CAI', 'ABS'], ['CAI', 'SIN'],
  ['$NS', 'downtown'], ['$NS', 'GEM'], ['$NS', 'LXR'], ['$NS', 'ASW'],
  ['$MT', 'TAH'], ['$MT', 'COP'], ['$MT', 'HEL'], ['$MT', 'OPR'],
  // desert roads from Giza and the airport side
  ['ALX', 'GEM'], ['ELA', 'PYR'], ['FAY', 'GEM'], ['WRY', 'PYR'], ['SKH', 'CAI'], ['SUZ', 'CAI'], ['SIN', 'HEL'],
  ['LXR', 'HEL'],
  // neighbouring districts by taxi and on foot
  ['downtown', 'zamalek'], ['TAH', 'KHA'], ['EGM', 'KHA'], ['SHN', 'AZH'], ['coptic', 'IBN'], ['PYR', 'saqqara'],
  ['CML', 'SAQ'], ['HEL', 'AZH'], ['FEL', 'COP'],
  // tours from Giza hotels and from downtown
  ['MED', 'SAQ'], ['WRY', 'GEM'], ['BAH', 'GEM'], ['WNT', 'PYR'], ['ELA', 'GEM'], ['ASW', 'HEL'], ['ABS', 'HEL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
