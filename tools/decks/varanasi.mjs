// Varanasi destination deck (Grand Tour plan). City deck under North India. Not balanced yet.
// Day trips leave from Varanasi Junction for the Vande Bharat and the trains to Bodh Gaya, the Cantt bus stand, or Varanasi Airport (VNS).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'VaranasiDeck',
  title: 'Varanasi',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.83, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  ghats: [
    ['DAS', 'Dashashwamedh Ghat', 0.5, 2],
    ['AAR', 'Ganga aarti', 0.5, 2, 'pm'],
    ['SUN', 'Sunrise boat ride', 0.5, 2, 'am'],
    ['MAN', 'Manikarnika burning ghat', 0.5, 2],
    ['HAR', 'Harishchandra Ghat', 0.5, 2],
    ['ASI', 'Assi Ghat', 0.5, 2],
    ['SUB', 'Subah-e-Banaras at Assi', 0.5, 2, 'am'],
    ['KED', 'Kedar Ghat', 0.5, 2],
    ['DAR', 'Darbhanga Ghat', 0.5, 1],
    ['PAN', 'Panchganga Ghat', 0.5, 2],
    ['MMG', 'Man Mandir Ghat observatory', 0.5, 2],
    ['CHE', 'Chet Singh Ghat', 0.5, 2],
    ['TUL', 'Tulsi Ghat', 0.5, 2],
    ['WAL', 'Ghat walk end to end', 0.5, 2],
    ['DIY', 'Floating a diya', 0.5, 2, 'pm'],
  ],
  oldCity: [
    ['KVT', 'Kashi Vishwanath Temple', 0.5, 2, 'am'],
    ['COR', 'Kashi Vishwanath Corridor', 0.5, 2],
    ['GAL', 'Old city galis', 0.5, 2],
    ['BLU', 'Blue Lassi', 0.5, 2],
    ['KAC', 'Kachori sabzi breakfast', 0.5, 2, 'am'],
    ['PAA', 'Banarasi paan', 0.5, 2],
    ['THA', 'Thandai', 0.5, 2],
    ['CHT', 'Kashi chaat', 0.5, 2, 'pm'],
    ['SIL', 'Silk weavers', 0.5, 2],
    ['MUS', 'Classical music concert', 0.5, 2, 'pm'],
    ['YOG', 'Yoga on the ghats', 0.5, 2, 'am'],
    ['AYU', 'Ayurvedic massage', 0.5, 2],
    ['AST', 'Astrologer', 0.5, 2],
    ['CHK', 'Chowk market', 0.5, 2],
    ['GOD', 'Godowlia market at dusk', 0.5, 2],
    ['VJN', 'Varanasi Junction', 0.5, 2],
  ],
  temples: [
    ['DUR', 'Durga Temple', 0.5, 2],
    ['SAN', 'Sankat Mochan Hanuman Temple', 0.5, 2],
    ['TUM', 'Tulsi Manas Temple', 0.5, 2],
    ['BHI', 'Bharat Mata Temple', 0.5, 2],
    ['KAL', 'Kaal Bhairav Temple', 0.5, 2],
    ['NEP', 'Nepali Temple', 0.5, 2],
    ['ALM', 'Alamgir Mosque', 0.5, 2],
  ],
  banarasHinduUniversity: [
    ['BHU', 'BHU campus', 0.5, 1],
    ['VTM', 'New Vishwanath Temple at BHU', 0.5, 1],
    ['BKB', 'Bharat Kala Bhavan', 0.5, 1],
  ],
  acrossTheRiver: [
    ['RAM', 'Ramnagar Fort', 0.5, 1],
    ['SAD', 'Sand bank camel ride', 0.5, 1],
    ['KTE', 'Kite flying on the sands', 0.5, 1, 'pm'],
  ],
  sarnath: [
    ['SAR', 'Dhamek Stupa, Sarnath', 0.5, 1],
    ['SAM', 'Sarnath Museum and the Lion Capital', 0.5, 1],
    ['MGK', 'Mulagandha Kuti Vihar', 0.5, 1],
    ['DEE', 'Deer park', 0.5, 1],
    ['THI', 'Thai temple and the standing Buddha', 0.5, 1],
    ['TIB', 'Tibetan temple, Sarnath', 0.5, 1],
  ],
  dayTrips: [
    ['CHU', 'Chunar Fort', 1, 1],
    ['BOD', 'Bodh Gaya', 1, 1],
    ['PRA', 'Prayagraj Sangam', 1, 1],
    ['KHA', 'Khajuraho', 1, 1],
    ['VIN', 'Vindhyachal', 1, 1],
    ['RAJ', 'Rajdari and Devdari waterfalls', 1, 1],
    ['VNS', 'Varanasi Airport', 0.5, 1],
    ['KUS', 'Kushinagar', 1, 1],
    ['LUM', 'Lumbini', 1, 1],
    ['AYO', 'Ayodhya', 1, 1],
    ['NAL', 'Nalanda and Rajgir', 1, 1],
    ['SAS', 'Sasaram', 1, 1],
  ],
  khajuraho: [
    ['KHV', 'Khajuraho old village', 0.5, 1],
  ],
  bihar: [
    ['GVP', 'Vishnupad temple, Gaya', 0.5, 1],
    ['RHS', 'Rajgir hot springs', 0.5, 1],
  ],
  prayagraj: [
    ['APF', 'Anand Bhavan', 0.5, 1],
  ],
  east: [
    ['GKP', 'Gorakhpur station', 0.5, 1],
  ],
  ayodhya: [
    ['SGH', 'Saryu ghats', 0.5, 1],
  ],
  mirzapur: [
    ['MZG', 'Mirzapur ghats', 0.5, 1],
  ],
  transport: [
    ['$BOA', 'Boat along the ghats', 0.5, 2],
    ['$CYC', 'Cycle rickshaw', 0.5, 2],
    ['$ETK', 'E-rickshaw', 0.5, 2],
    ['$ART', 'Auto to Sarnath', 0.5, 2],
    ['$AIR', 'Airport taxi', 0.5, 2],
    ['$TKH', 'Overnight train to Khajuraho', 0.5, 2],
    ['$KUS', 'Bus to Kushinagar', 0.5, 2],
    ['$AYO', 'Train to Ayodhya', 0.5, 2],
    ['$MIR', 'Bus to Mirzapur', 0.5, 2],
    ['$TPR', 'Train to Prayagraj', 0.5, 1],
    ['$TGA', 'Train to Gaya', 0.5, 1],
  ],
};

export const links = [
  // the ghats
  ['DAS', 'AAR'], ['DAS', 'MMG'], ['MMG', 'MAN'], ['MAN', 'PAN'], ['DAS', 'CHE'], ['CHE', 'DAR'], ['DAR', 'KED'],
  ['KED', 'HAR'], ['HAR', 'TUL'], ['TUL', 'ASI'], ['ASI', 'SUB'], ['SUN', 'DAS'], ['WAL', 'ASI'], ['DIY', 'DAS'],
  ['YOG', 'ASI'],
  // the old city
  ['DAS', 'GAL'], ['GAL', 'KVT'], ['KVT', 'COR'], ['COR', 'MAN'], ['GAL', 'BLU'], ['GAL', 'KAC'], ['GAL', 'PAA'],
  ['THA', 'GAL'], ['CHT', 'GAL'], ['SIL', 'GAL'], ['MUS', 'ASI'], ['AYU', 'ASI'], ['AST', 'DAS'],
  // the temples
  ['ASI', 'DUR'], ['DUR', 'TUM'], ['TUM', 'SAN'], ['BHI', 'KAL'], ['KAL', 'GAL'], ['NEP', 'MAN'], ['ALM', 'PAN'],
  // Banaras Hindu University
  ['SAN', 'BHU'], ['BHU', 'VTM'], ['BHU', 'BKB'], ['ASI', 'BHU'],
  // across the river
  ['BHU', 'RAM'], ['SAD', 'DAS'], ['SAD', 'KTE'],
  // Sarnath
  ['SAR', 'SAM'], ['SAR', 'MGK'], ['MGK', 'DEE'], ['SAR', 'THI'], ['BHI', 'SAR'],
  // day trips
  ['RAM', 'CHU'], ['CHU', 'VIN'], ['VIN', 'PRA'], ['CHU', 'RAJ'], ['VNS', 'PRA'], ['VNS', 'BHI'],
  // transport
  // retune: transport lines and new links
  ['$BOA', 'ghats'], ['$BOA', 'acrossTheRiver'], ['$CYC', 'ghats'], ['$CYC', 'oldCity'], ['$CYC', 'temples'], ['$ETK', 'ghats'], ['$ETK', 'temples'],
  ['$ETK', 'banarasHinduUniversity'], ['$ART', 'oldCity'], ['$ART', 'sarnath'], ['$AIR', 'VNS'], ['$AIR', 'oldCity'], 
  ['$TKH', 'oldCity'], ['$TKH', 'KHA'], ['$KUS', 'oldCity'],
  ['$KUS', 'KUS'], ['$KUS', 'LUM'], ['$AYO', 'oldCity'], ['$AYO', 'AYO'], ['$MIR', 'banarasHinduUniversity'], ['$MIR', 'CHU'], ['$MIR', 'VIN'],
  ['$MIR', 'RAJ'],
  // retune: transport lines and new links
  ['$TPR', 'VJN'], ['$TPR', 'PRA'], ['$TGA', 'VJN'], ['$TGA', 'SAS'], ['$TGA', 'BOD'], ['$TGA', 'NAL'],
  // retune: transport lines and new links
  ['KHV', 'KHA'], ['$TKH', 'KHV'], ['GVP', 'BOD'], ['RHS', 'NAL'], ['$TGA', 'GVP'], ['$TGA', 'RHS'], ['APF', 'PRA'],
  ['$TPR', 'APF'], ['GKP', 'KUS'], ['GKP', 'LUM'], ['$KUS', 'GKP'], ['SGH', 'AYO'], ['$AYO', 'SGH'], ['MZG', 'CHU'],
  ['MZG', 'VIN'], ['$MIR', 'MZG'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['BOD', 'CHU'], ['BOD', 'VIN'], ['BOD', 'RAJ'], ['BOD', 'PRA'], ['BOD', 'KHA'], ['BOD', 'KUS'], ['BOD', 'LUM'], ['BOD', 'AYO'],
  ['NAL', 'CHU'], ['NAL', 'VIN'], ['NAL', 'RAJ'], ['NAL', 'PRA'], ['NAL', 'KHA'], ['NAL', 'KUS'], ['NAL', 'LUM'], ['NAL', 'AYO'],
  ['SAS', 'CHU'], ['SAS', 'VIN'], ['SAS', 'RAJ'], ['SAS', 'PRA'], ['SAS', 'KHA'], ['SAS', 'KUS'], ['SAS', 'LUM'], ['SAS', 'AYO'],
  ['KUS', 'CHU'], ['KUS', 'VIN'], ['KUS', 'RAJ'], ['KUS', 'PRA'], ['KUS', 'KHA'], ['KUS', 'AYO'], ['LUM', 'CHU'], ['LUM', 'VIN'],
  ['LUM', 'RAJ'], ['LUM', 'PRA'], ['LUM', 'KHA'], ['LUM', 'AYO'], ['KHA', 'CHU'], ['KHA', 'VIN'], ['KHA', 'RAJ'], ['KHA', 'AYO'],
  ['KHA', 'VNS'], ['AYO', 'CHU'], ['AYO', 'VIN'], ['AYO', 'RAJ'], ['PRA', 'RAJ'], ['PRA', 'CHU'], ['VNS', 'CHU'], ['VNS', 'BOD'],
  ['VNS', 'PRA'], ['VNS', 'VIN'], ['VNS', 'RAJ'], ['VNS', 'KUS'], ['VNS', 'LUM'], ['VNS', 'AYO'], ['VNS', 'NAL'], ['VNS', 'SAS'],
  ['GVP', 'RHS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
