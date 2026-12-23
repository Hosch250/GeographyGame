// Egypt destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Cairo (CAI), Luxor (LXR) and Aswan (ASW) are the airports; the sleeper train runs up the Nile and Nile cruises link Luxor to Aswan.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'EgyptDeck',
  title: 'Egypt',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.72, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  cairo: [
    ['CAI', 'Cairo Airport', 0.5, 3],
    ['GIZ', 'Pyramids of Giza', 0.5, 2, 'am'],
    ['SPH', 'The Sphinx', 0.5, 3],
    ['GEM', 'Grand Egyptian Museum', 0.5, 3],
    ['EGM', 'Egyptian Museum, Tahrir', 0.5, 3],
    ['NMC', 'National Museum of Egyptian Civilization', 0.5, 3],
    ['KHA', 'Khan el-Khalili', 0.5, 2, 'pm'],
    ['CIT', 'Citadel and the Muhammad Ali Mosque', 0.5, 3],
    ['COP', 'Coptic Cairo', 0.5, 3],
    ['ISL', 'Islamic Cairo and Al-Azhar', 0.5, 3],
    ['SUF', 'Tanoura Sufi dance', 0.5, 2, 'pm'],
    ['NIL', 'Nile felucca at sunset', 0.5, 2, 'pm'],
    ['KOS', 'Koshari', 0.5, 3],
    ['CAM', 'Camel ride by the pyramids', 0.5, 3],
  ],
  aroundCairo: [
    ['SAQ', 'Saqqara and the Step Pyramid', 1, 2],
    ['DAH', 'Dahshur\'s Bent and Red Pyramids', 1, 2],
    ['MEM', 'Memphis', 0.5, 2],
    ['FAY', 'Fayoum and Wadi El Rayan', 1, 2],
    ['WHV', 'Wadi Al-Hitan whale fossils', 1, 2],
  ],
  alexandriaAndTheCoast: [
    ['ALX', 'Alexandria\'s Bibliotheca', 1, 2],
    ['QAI', 'Qaitbay Citadel', 0.5, 2],
    ['CAT', 'Catacombs of Kom el Shoqafa', 0.5, 2],
    ['ALM', 'El Alamein', 1, 2],
    ['SID', 'Siwa Oasis', 1, 2],
  ],
  luxor: [
    ['LXR', 'Luxor Airport', 0.5, 3],
    ['KAR', 'Karnak', 0.5, 2, 'am'],
    ['LUX', 'Luxor Temple at night', 0.5, 2, 'pm'],
    ['VOK', 'Valley of the Kings', 0.5, 2, 'am'],
    ['HAT', 'Temple of Hatshepsut', 0.5, 2],
    ['MED', 'Medinet Habu', 0.5, 2],
    ['BAL', 'Luxor balloon', 0.5, 2, 'am'],
    ['DEN', 'Dendera', 1, 2],
    ['ABY', 'Abydos', 1, 2],
  ],
  nileCruise: [
    ['CRU', 'Nile cruise day', 1, 2],
    ['ESN', 'Esna', 0.5, 2],
    ['EDF', 'Edfu', 0.5, 2],
    ['KOM', 'Kom Ombo', 0.5, 2],
    ['DAB', 'Dahabiya sailing', 1, 2],
  ],
  aswanAndNubia: [
    ['ASW', 'Aswan Airport', 0.5, 3],
    ['PHI', 'Philae Temple', 0.5, 2],
    ['HDM', 'High Dam', 0.5, 2],
    ['UOB', 'Unfinished Obelisk', 0.5, 2],
    ['NUB', 'Nubian village', 0.5, 2],
    ['ELE', 'Elephantine Island', 0.5, 2],
    ['KIT', 'Kitchener\'s Island', 0.5, 2],
    ['ABS', 'Abu Simbel', 1, 3],
    ['ABL', 'Abu Simbel sound and light', 0.5, 2, 'pm'],
  ],
  westernDesert: [
    ['WHD', 'White Desert camping', 1, 2],
    ['BLD', 'Black Desert', 1, 2],
    ['BAH', 'Bahariya Oasis', 1, 2],
    ['DAK', 'Dakhla Oasis', 1, 2],
  ],
  redSeaAndSinai: [
    ['HRG', 'Hurghada', 1, 3],
    ['GIF', 'Giftun Island snorkel', 1, 3],
    ['MAR', 'Marsa Alam dugongs', 1, 3],
    ['SSH', 'Sharm el-Sheikh', 1, 3],
    ['RAS', 'Ras Mohammed diving', 1, 3],
    ['DBH', 'Dahab\'s Blue Hole', 1, 3],
    ['SIN', 'Mount Sinai at sunrise', 1, 3],
    ['STC', 'St Catherine\'s Monastery', 0.5, 3],
    ['COL', 'Coloured Canyon', 1, 3],
    ['ELG', 'El Gouna', 1, 3],
  ],
  transport: [
    ['$SLP', 'Sleeper train', 0.5, 2],
    ['$FEL', 'Felucca', 0.5, 2],
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$MIC', 'Microbus', 0.5, 2],
    ['$FER', 'Red Sea ferry', 0.5, 2],
  ],
};

export const links = [
  // Cairo
  ['CAI', 'GIZ'], ['GIZ', 'SPH'], ['SPH', 'GEM'], ['GIZ', 'CAM'], ['EGM', 'NIL'], ['EGM', 'KHA'], ['KHA', 'ISL'],
  ['ISL', 'CIT'], ['ISL', 'SUF'], ['COP', 'NMC'], ['NMC', 'CIT'], ['KOS', 'EGM'], ['CAI', 'KHA'], ['SAQ', 'MEM'],
  ['MEM', 'DAH'], ['SAQ', 'GIZ'], ['FAY', 'WHV'], ['FAY', 'GIZ'],
  // Alexandria and the deserts
  ['ALX', 'QAI'], ['ALX', 'CAT'], ['ALX', 'ALM'], ['ALM', 'SID'], ['ALX', 'CAI'], ['BAH', 'BLD'], ['BLD', 'WHD'],
  ['WHD', 'DAK'], ['BAH', 'GIZ'], ['SID', 'BAH'],
  // Luxor and the Nile
  ['LXR', 'KAR'], ['KAR', 'LUX'], ['LUX', 'VOK'], ['VOK', 'HAT'], ['HAT', 'MED'], ['BAL', 'VOK'], ['DEN', 'LUX'],
  ['ABY', 'DEN'], ['LUX', 'CRU'], ['CRU', 'ESN'], ['ESN', 'EDF'], ['EDF', 'KOM'], ['KOM', 'ASW'], ['DAB', 'ESN'],
  ['DAK', 'LXR'],
  // Aswan and Nubia
  ['ASW', 'PHI'], ['PHI', 'HDM'], ['ASW', 'UOB'], ['ASW', 'NUB'], ['NUB', 'ELE'], ['ELE', 'KIT'], ['ABS', 'ABL'],
  ['ABS', 'ASW'],
  // the Red Sea and Sinai
  ['HRG', 'GIF'], ['HRG', 'ELG'], ['MAR', 'HRG'], ['HRG', 'LXR'], ['SSH', 'RAS'], ['SSH', 'DBH'], ['DBH', 'SIN'],
  ['SIN', 'STC'], ['DBH', 'COL'], ['SSH', 'CAI'],
  // transport
  ['$SLP', 'CAI'], ['$SLP', 'LXR'], ['$SLP', 'ASW'], ['$SLP', 'ALX'], ['$FEL', 'NIL'], ['$FEL', 'ELE'],
  ['$FEL', 'KIT'], ['$FEL', 'NUB'], ['$FLT', 'CAI'], ['$FLT', 'LXR'], ['$FLT', 'ASW'], ['$FLT', 'ABS'],
  ['$FLT', 'HRG'], ['$FLT', 'SSH'], ['$MIC', 'CAI'], ['$MIC', 'FAY'], ['$MIC', 'SID'], ['$MIC', 'BAH'],
  ['$MIC', 'HRG'], ['$FER', 'HRG'], ['$FER', 'SSH'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
