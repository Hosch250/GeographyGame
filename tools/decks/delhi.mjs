// Delhi destination deck (Grand Tour plan). City deck under North India. Not balanced yet.
// Day trips leave from New Delhi or Nizamuddin station, or from the airport (DEL); the Yamuna Expressway goes to Agra.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'DelhiDeck',
  title: 'Delhi',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 14.3 (mean 6.77, 40.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldDelhi: [
    ['RED', 'Red Fort', 0.5, 4, 'am'],
    ['JAM', 'Jama Masjid', 0.5, 4],
    ['CHC', 'Chandni Chowk', 0.5, 4],
    ['PAR', 'Paranthe Wali Gali', 0.5, 4],
    ['KHA', 'Khari Baoli spice market', 0.5, 4],
    ['SIS', 'Gurudwara Sis Ganj', 0.5, 4],
    ['RAJ', 'Raj Ghat', 0.5, 4],
    ['KAR', 'Karim\'s kebabs', 0.5, 3, 'pm'],
    ['CYC', 'Old Delhi cycle-rickshaw', 0.5, 4],
  ],
  newDelhi: [
    ['IGA', 'India Gate at dusk', 0.5, 3, 'pm'],
    ['KTP', 'Kartavya Path', 0.5, 4],
    ['RAS', 'Rashtrapati Bhavan', 0.5, 4],
    ['CON', 'Connaught Place', 0.5, 4],
    ['JAN', 'Jantar Mantar', 0.5, 4],
    ['AGR', 'Agrasen ki Baoli', 0.5, 4],
    ['BAN', 'Gurudwara Bangla Sahib langar', 0.5, 4],
    ['NMU', 'National Museum', 0.5, 4],
    ['GMG', 'Gandhi Smriti', 0.5, 4],
    ['NGA', 'National Gallery of Modern Art', 0.5, 4],
    ['WAR', 'National War Memorial', 0.5, 3, 'pm'],
  ],
  lodiAndNizamuddin: [
    ['HUM', 'Humayun\'s Tomb', 0.5, 3],
    ['LOD', 'Lodi Garden', 0.5, 4, 'am'],
    ['NIZ', 'Nizamuddin qawwali', 0.5, 2, 'pm'],
    ['SUN', 'Sunder Nursery', 0.5, 3],
    ['KHN', 'Khan Market', 0.5, 4],
    ['IHC', 'India Habitat Centre', 0.5, 4],
  ],
  southDelhi: [
    ['QUT', 'Qutub Minar', 0.5, 4],
    ['MEH', 'Mehrauli Archaeological Park', 0.5, 4],
    ['HKV', 'Hauz Khas Village', 0.5, 3, 'pm'],
    ['LOT', 'Lotus Temple', 0.5, 4],
    ['AKS', 'Akshardham', 0.5, 4],
    ['AKW', 'Akshardham water show', 0.5, 3, 'pm'],
    ['DIL', 'Dilli Haat', 0.5, 4],
    ['SAR', 'Sarojini Nagar market', 0.5, 4],
    ['TUG', 'Tughlaqabad Fort', 0.5, 4],
    ['SHA', 'Shahpur Jat', 0.5, 4],
  ],
  foodAndCulture: [
    ['STF', 'Street food walk', 0.5, 4],
    ['CHT', 'Chaat tasting', 0.5, 4],
    ['COO', 'Indian cooking class', 0.5, 4],
    ['DAN', 'Kathak dance show', 0.5, 2, 'pm'],
    ['KIN', 'Kingdom of Dreams show', 0.5, 2, 'pm'],
  ],
  outerDelhi: [
    ['CRA', 'Crafts Museum', 0.5, 4],
    ['MAJ', 'Majnu ka Tilla', 0.5, 4],
    ['DLF', 'Gurgaon\'s Cyber Hub', 0.5, 3, 'pm'],
    ['SUL', 'Sultanpur bird sanctuary', 0.5, 4, 'am'],
    ['NEH', 'Nehru Planetarium', 0.5, 4],
  ],
  dayTrips: [
    ['TAJ', 'Taj Mahal', 1, 4],
    ['FAT', 'Fatehpur Sikri', 1, 4],
    ['JAI', 'Jaipur', 1, 4],
    ['RIS', 'Rishikesh', 1, 4],
    ['HAR', 'Haridwar Ganga aarti', 1, 4],
    ['NEE', 'Neemrana Fort', 1, 4],
    ['VRI', 'Vrindavan and Mathura', 1, 4],
    ['AMR', 'Amritsar\'s Golden Temple', 1, 4],
    ['DEL', 'Indira Gandhi Airport', 0.5, 4],
  ],
  transport: [
    ['$MET', 'Delhi Metro', 0.5, 4],
    ['$AUT', 'Auto-rickshaw', 0.5, 4],
    ['$GTE', 'Gatimaan Express to Agra', 0.5, 4],
    ['$SHA', 'Shatabdi Express', 0.5, 4],
  ],
};

export const links = [
  // Old Delhi
  ['RED', 'CHC'], ['CHC', 'JAM'], ['CHC', 'PAR'], ['CHC', 'KHA'], ['CHC', 'SIS'], ['RED', 'RAJ'], ['JAM', 'KAR'],
  ['CYC', 'CHC'],
  // New Delhi
  ['IGA', 'KTP'], ['KTP', 'RAS'], ['IGA', 'NMU'], ['CON', 'JAN'], ['JAN', 'AGR'], ['CON', 'BAN'], ['NMU', 'GMG'],
  ['NGA', 'IGA'], ['WAR', 'IGA'], ['RAJ', 'IGA'], ['CON', 'CHC'],
  // Lodi, Nizamuddin and South Delhi
  ['HUM', 'SUN'], ['HUM', 'NIZ'], ['LOD', 'KHN'], ['LOD', 'IHC'], ['LOD', 'GMG'], ['HUM', 'IGA'], ['QUT', 'MEH'],
  ['HKV', 'SHA'], ['HKV', 'DIL'], ['LOT', 'AKS'], ['AKS', 'AKW'], ['DIL', 'SAR'], ['TUG', 'QUT'], ['SAR', 'LOD'],
  ['QUT', 'HKV'], ['LOT', 'NIZ'],
  // food, culture and the outskirts
  ['STF', 'CHC'], ['CHT', 'CHC'], ['COO', 'HKV'], ['DAN', 'CON'], ['KIN', 'DLF'], ['CRA', 'IGA'], ['MAJ', 'RED'],
  ['NEH', 'GMG'], ['SUL', 'DLF'],
  // day trips
  ['DEL', 'QUT'], ['DEL', 'DLF'], ['DEL', 'dayTrips'], ['TAJ', 'FAT'], ['FAT', 'JAI'], ['NEE', 'JAI'], ['RIS', 'HAR'],
  ['VRI', 'TAJ'], ['AMR', 'HAR'],
  // transport
  ['$MET', 'CON'], ['$MET', 'CHC'], ['$MET', 'QUT'], ['$MET', 'HKV'], ['$MET', 'DEL'], ['$MET', 'AKS'],
  ['$MET', 'DLF'], ['$MET', 'MAJ'], ['$AUT', 'RED'], ['$AUT', 'HUM'], ['$AUT', 'LOD'], ['$AUT', 'IGA'],
  ['$AUT', 'DIL'], ['$GTE', 'CON'], ['$GTE', 'TAJ'], ['$SHA', 'CON'], ['$SHA', 'AMR'], ['$SHA', 'HAR'],
  ['$SHA', 'JAI'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
