// Cairo destination deck. The overnight sleeper from Ramses and Giza stations reaches Luxor and Aswan as a full-day
// transport; the Metro links downtown, Coptic Cairo, Zamalek's Opera and Heliopolis. Sinai is cut to one day.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CairoDeck',
  title: 'Cairo',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.95, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  downtown: [
    ['TAH', 'Tahrir Square', 0.5, 2],
    ['EGM', 'Egyptian Museum (Tahrir)', 0.5, 2],
    ['THC', 'Talaat Harb cafés', 0.5, 2],
    ['RIC', 'Café Riche', 0.5, 2],
    ['ABD', 'Abdeen Palace', 0.5, 2],
    ['KOS', 'Koshari at Abou Tarek', 0.5, 2],
    ['GRO', 'Groppi tea room', 0.5, 2],
    ['FUL', 'Ful and taameya breakfast', 0.5, 2],
  ],
  zamalek: [
    ['CTW', 'Cairo Tower', 0.5, 2],
    ['OPR', 'Cairo Opera House', 0.5, 1, 'pm'],
    ['FEL', 'Felucca on the Nile at sunset', 0.5, 1, 'pm'],
    ['AFP', 'Aisha Fahmy Palace', 0.5, 2],
    ['DIW', 'Diwan bookshop', 0.5, 2],
  ],
  islamic: [
    ['KHA', 'Khan el-Khalili bazaar', 0.5, 2],
    ['AZH', 'Al-Azhar Mosque', 0.5, 2],
    ['MUI', 'Al-Muizz Street', 0.5, 2],
    ['TAN', 'Tanoura show (Wekalet El Ghouri)', 0.5, 1, 'pm'],
    ['BZW', 'Bab Zuweila', 0.5, 1],
    ['HAK', 'Al-Hakim Mosque', 0.5, 1],
    ['SUH', 'Bayt al-Suhaymi', 0.5, 1],
    ['FIS', 'El Fishawy café', 0.5, 1],
    ['MIA', 'Museum of Islamic Art', 0.5, 1],
    ['TEN', 'Street of the Tentmakers', 0.5, 1],
  ],
  azharPark: [['AZP', 'Al-Azhar Park', 0.5, 1]],
  citadel: [
    ['CIT', 'Citadel & Muhammad Ali Mosque', 0.5, 1],
    ['SHN', "Sultan Hassan & Al-Rifa'i Mosques", 0.5, 1],
    ['IBN', 'Ibn Tulun Mosque & Gayer-Anderson Museum', 0.5, 1],
  ],
  cityOfDead: [['CTD', 'City of the Dead', 0.5, 1]],
  mokattam: [['GAR', 'Garbage City & the Cave Church', 0.5, 1]],
  coptic: [
    ['COP', 'Coptic Cairo & the Hanging Church', 0.5, 1],
    ['BEN', 'Ben Ezra Synagogue', 0.5, 1],
    ['NMC', 'National Museum of Egyptian Civilization (royal mummies)', 0.5, 1],
    ['AMR', 'Mosque of Amr ibn al-As', 0.5, 1],
    ['MAN', 'Manial Palace', 0.5, 1],
    ['NIL', 'Nilometer', 0.5, 1],
  ],
  giza: [
    ['PYR', 'Pyramids of Giza', 0.5, 2],
    ['SPH', 'Great Sphinx', 0.5, 1],
    ['GEM', 'Grand Egyptian Museum', 0.5, 2],
    ['SLS', 'Pyramids sound & light show', 0.5, 1, 'pm'],
    ['CML', 'Camel ride on the Giza plateau', 0.5, 1, 'am'],
    ['PVD', 'Dinner with a pyramid view', 0.5, 1],
  ],
  saqqara: [
    ['SAQ', 'Saqqara step pyramid', 0.5, 1],
    ['MEM', 'Memphis', 0.5, 1],
    ['DAH', 'Dahshur Bent & Red Pyramids', 0.5, 1],
  ],
  meidum: [['MED', 'Meidum pyramid', 1, 1]],
  heliopolis: [
    ['CAI', 'Cairo International Airport', 0.5, 1],
    ['HEL', 'Heliopolis & Baron Empain Palace', 0.5, 2],
    ['KOR', 'Korba', 0.5, 1],
  ],
  fayoum: [
    ['FAY', 'Fayoum & Wadi el-Hitan (whale valley)', 1, 1],
    ['WRY', 'Wadi Rayan waterfalls', 1, 1],
  ],
  bahariya: [['BAH', 'White Desert & Bahariya', 1, 1]],
  wadiNatrun: [['WNT', 'Wadi Natrun monasteries', 1, 1]],
  alexandria: [['ALX', 'Alexandria (Bibliotheca, Qaitbay)', 1, 1]],
  alamein: [['ELA', 'El Alamein', 1, 1]],
  sokhna: [['SKH', 'Ain Sokhna Red Sea beaches', 1, 1]],
  suez: [['SUZ', 'Suez Canal (Ismailia)', 1, 1]],
  sinai: [['SIN', 'Mount Sinai & St Catherine', 1, 1]],
  luxor: [['LXR', 'Luxor (Karnak & Valley of the Kings)', 1, 1]],
  aswan: [
    ['ASW', 'Aswan & Philae', 1, 1],
    ['ABS', 'Abu Simbel', 1, 1],
  ],
  transport: [
    ['$M1', 'Metro line 1', 0.5, 2],
    ['$M3', 'Metro line 3', 0.5, 2],
    ['$UBR', 'Ride to Giza', 0.5, 2],
    ['$TUK', 'Tuk-tuk through Islamic Cairo', 0.5, 2],
    ['$WAT', 'Nile water bus', 0.5, 2],
    ['$SAQ', 'Taxi to Saqqara', 0.5, 1],
    ['$FAY', 'Microbus to Fayoum', 0.5, 1],
    ['$BAH', 'Bus to Bahariya', 0.5, 1],
    ['$DSR', 'Bus up the desert road', 0.5, 1],
    ['$TAL', 'Train to Alexandria', 0.5, 1],
    ['$SOK', 'Bus to Ain Sokhna', 0.5, 1],
    ['$SUZ', 'Bus to Ismailia', 0.5, 1],
    ['$SIN', 'Bus to St Catherine', 0.5, 1],
    ['$NS', 'Sleeper train to Luxor and Aswan', 0.5, 1],
    ['$FLT', 'Flight to Upper Egypt', 0.5, 1],
    ['$AIR', 'Airport bus', 0.5, 1],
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
  // desert roads from Giza and the airport side
  ['ALX', 'GEM'], ['ELA', 'PYR'], ['FAY', 'GEM'], ['WRY', 'PYR'], ['SKH', 'CAI'], ['SUZ', 'CAI'], ['SIN', 'HEL'],
  ['LXR', 'HEL'],
  // neighbouring districts by taxi and on foot
  ['downtown', 'zamalek'], ['TAH', 'KHA'], ['EGM', 'KHA'], ['SHN', 'AZH'], ['coptic', 'IBN'], ['PYR', 'saqqara'],
  ['CML', 'SAQ'], ['HEL', 'AZH'], ['FEL', 'COP'],
  // tours from Giza hotels and from downtown
  ['MED', 'SAQ'], ['WRY', 'GEM'], ['BAH', 'GEM'], ['WNT', 'PYR'], ['ELA', 'GEM'], ['ASW', 'HEL'], ['ABS', 'HEL'],
  // retune: transport lines and new links
  ['ALX', 'ELA'], ['$M1', 'downtown'], ['$M1', 'coptic'], ['$M3', 'downtown'], ['$M3', 'zamalek'], ['$M3', 'heliopolis'], ['$UBR', 'downtown'],
  ['$UBR', 'giza'], ['$TUK', 'islamic'], ['$TUK', 'citadel'], ['$TUK', 'cityOfDead'], ['$TUK', 'mokattam'], ['$TUK', 'azharPark'], ['$WAT', 'downtown'],
  ['$WAT', 'zamalek'], ['$WAT', 'coptic'], ['$SAQ', 'giza'], ['$SAQ', 'saqqara'], ['$FAY', 'giza'], ['$FAY', 'fayoum'], ['$FAY', 'MED'],
  ['$BAH', 'giza'], ['$BAH', 'bahariya'], ['$DSR', 'giza'], ['$DSR', 'wadiNatrun'], ['$DSR', 'ALX'], ['$TAL', 'downtown'], ['$TAL', 'ALX'],
  ['$SOK', 'heliopolis'], ['$SOK', 'SKH'], ['$SUZ', 'heliopolis'], ['$SUZ', 'SUZ'], ['$SIN', 'downtown'], ['$SIN', 'SIN'], ['$NS', 'downtown'],
  ['$NS', 'LXR'], ['$NS', 'ASW'], ['$FLT', 'CAI'], ['$FLT', 'LXR'], ['$FLT', 'ASW'], ['$FLT', 'ABS'], ['$AIR', 'CAI'],
  ['$AIR', 'downtown'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
