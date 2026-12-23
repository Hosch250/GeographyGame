// Varanasi destination deck (Grand Tour plan). City deck under North India. Not balanced yet.
// Day trips leave from Varanasi Junction for the Vande Bharat and the trains to Bodh Gaya, the Cantt bus stand, or Varanasi Airport (VNS).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'VaranasiDeck',
  title: 'Varanasi',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.56, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  ghats: [
    ['DAS', 'Dashashwamedh Ghat', 0.5, 2],
    ['AAR', 'Ganga aarti', 0.5, 3, 'pm'],
    ['SUN', 'Sunrise boat ride', 0.5, 4, 'am'],
    ['MAN', 'Manikarnika burning ghat', 0.5, 2],
    ['HAR', 'Harishchandra Ghat', 0.5, 3],
    ['ASI', 'Assi Ghat', 0.5, 1],
    ['SUB', 'Subah-e-Banaras at Assi', 0.5, 3, 'am'],
    ['KED', 'Kedar Ghat', 0.5, 3],
    ['DAR', 'Darbhanga Ghat', 0.5, 3],
    ['PAN', 'Panchganga Ghat', 0.5, 2],
    ['MMG', 'Man Mandir Ghat observatory', 0.5, 3],
    ['CHE', 'Chet Singh Ghat', 0.5, 3],
    ['TUL', 'Tulsi Ghat', 0.5, 3],
    ['WAL', 'Ghat walk end to end', 0.5, 3],
    ['DIY', 'Floating a diya', 0.5, 3, 'pm'],
  ],
  oldCity: [
    ['KVT', 'Kashi Vishwanath Temple', 0.5, 2, 'am'],
    ['COR', 'Kashi Vishwanath Corridor', 0.5, 3],
    ['GAL', 'Old city galis', 0.5, 2],
    ['BLU', 'Blue Lassi', 0.5, 3],
    ['KAC', 'Kachori sabzi breakfast', 0.5, 3, 'am'],
    ['PAA', 'Banarasi paan', 0.5, 3],
    ['THA', 'Thandai', 0.5, 3],
    ['CHT', 'Kashi chaat', 0.5, 3, 'pm'],
    ['SIL', 'Silk weavers', 0.5, 3],
    ['MUS', 'Classical music concert', 0.5, 3, 'pm'],
    ['YOG', 'Yoga on the ghats', 0.5, 3, 'am'],
    ['AYU', 'Ayurvedic massage', 0.5, 3],
    ['AST', 'Astrologer', 0.5, 3],
  ],
  temples: [
    ['DUR', 'Durga Temple', 0.5, 3],
    ['SAN', 'Sankat Mochan Hanuman Temple', 0.5, 3],
    ['TUM', 'Tulsi Manas Temple', 0.5, 3],
    ['BHI', 'Bharat Mata Temple', 0.5, 3],
    ['KAL', 'Kaal Bhairav Temple', 0.5, 3],
    ['NEP', 'Nepali Temple', 0.5, 3],
    ['ALM', 'Alamgir Mosque', 0.5, 3],
  ],
  banarasHinduUniversity: [
    ['BHU', 'BHU campus', 0.5, 3],
    ['VTM', 'New Vishwanath Temple at BHU', 0.5, 3],
    ['BKB', 'Bharat Kala Bhavan', 0.5, 3],
  ],
  acrossTheRiver: [
    ['RAM', 'Ramnagar Fort', 0.5, 3],
    ['SAD', 'Sand bank camel ride', 0.5, 2],
    ['KTE', 'Kite flying on the sands', 0.5, 4, 'pm'],
  ],
  sarnath: [
    ['SAR', 'Dhamek Stupa, Sarnath', 0.5, 3],
    ['SAM', 'Sarnath Museum and the Lion Capital', 0.5, 4],
    ['MGK', 'Mulagandha Kuti Vihar', 0.5, 4],
    ['DEE', 'Deer park', 0.5, 3],
    ['THI', 'Thai temple and the standing Buddha', 0.5, 2],
  ],
  dayTrips: [
    ['CHU', 'Chunar Fort', 1, 3],
    ['BOD', 'Bodh Gaya', 1, 3],
    ['PRA', 'Prayagraj Sangam', 1, 3],
    ['KHA', 'Khajuraho', 1, 3],
    ['VIN', 'Vindhyachal', 1, 3],
    ['RAJ', 'Rajdari and Devdari waterfalls', 1, 3],
    ['VNS', 'Varanasi Airport', 0.5, 3],
  ],
  transport: [
    ['$BOA', 'Rowing boat on the Ganges', 0.5, 3],
    ['$CYC', 'Cycle-rickshaw', 0.5, 3],
    ['$ETK', 'E-rickshaw', 0.5, 3],
    ['$VBE', 'Vande Bharat Express', 0.5, 3],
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
  ['$BOA', 'DAS'], ['$BOA', 'ASI'], ['$BOA', 'MAN'], ['$BOA', 'PAN'], ['$BOA', 'SAD'], ['$BOA', 'RAM'],
  ['$CYC', 'DAS'], ['$CYC', 'GAL'], ['$CYC', 'BHU'], ['$CYC', 'KAL'], ['$ETK', 'DAS'], ['$ETK', 'ASI'],
  ['$ETK', 'BHU'], ['$ETK', 'SAR'], ['$ETK', 'VNS'], ['$VBE', 'BHI'], ['$VBE', 'PRA'], ['$VBE', 'BOD'],
  ['$VBE', 'KHA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
