// Delhi destination deck (Grand Tour plan). City deck under North India. Not balanced yet.
// Day trips leave from New Delhi or Nizamuddin station, or from the airport (DEL); the Yamuna Expressway goes to Agra.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'DelhiDeck',
  title: 'Delhi',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.85, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldDelhi: [
    ['RED', 'Red Fort', 0.5, 1, 'am'],
    ['JAM', 'Jama Masjid', 0.5, 2],
    ['CHC', 'Chandni Chowk', 0.5, 2],
    ['PAR', 'Paranthe Wali Gali', 0.5, 2],
    ['KHA', 'Khari Baoli spice market', 0.5, 2],
    ['SIS', 'Gurudwara Sis Ganj', 0.5, 2],
    ['RAJ', 'Raj Ghat', 0.5, 2],
    ['KAR', 'Karim\'s kebabs', 0.5, 1, 'pm'],
    ['CYC', 'Old Delhi cycle-rickshaw', 0.5, 2],
    ['FTM', 'Fatehpuri Masjid', 0.5, 2],
    ['GHA', 'Ghalib ki Haveli', 0.5, 2],
    ['DAR', 'Daryaganj book market', 0.5, 2],
    ['JAL', 'Old Famous Jalebi Wala', 0.5, 2],
    ['ISB', 'Kashmere Gate bus terminal', 0.5, 2],
  ],
  newDelhi: [
    ['IGA', 'India Gate at dusk', 0.5, 2, 'pm'],
    ['KTP', 'Kartavya Path', 0.5, 2],
    ['RAS', 'Rashtrapati Bhavan', 0.5, 2],
    ['CON', 'Connaught Place', 0.5, 2],
    ['JAN', 'Jantar Mantar', 0.5, 2],
    ['AGR', 'Agrasen ki Baoli', 0.5, 2],
    ['BAN', 'Gurudwara Bangla Sahib langar', 0.5, 2],
    ['NMU', 'National Museum', 0.5, 2],
    ['GMG', 'Gandhi Smriti', 0.5, 2],
    ['NGA', 'National Gallery of Modern Art', 0.5, 2],
    ['WAR', 'National War Memorial', 0.5, 1, 'pm'],
    ['RAK', 'Gurudwara Rakab Ganj', 0.5, 2],
    ['PAL', 'Palika Bazaar', 0.5, 2],
    ['JNP', 'Janpath market', 0.5, 2],
    ['RLM', 'National Rail Museum', 0.5, 2],
    ['NDL', 'New Delhi railway station', 0.5, 2],
    ['BKH', 'Bikaner House', 0.5, 2],
  ],
  lodiAndNizamuddin: [
    ['HUM', 'Humayun\'s Tomb', 0.5, 2],
    ['LOD', 'Lodi Garden', 0.5, 1, 'am'],
    ['NIZ', 'Nizamuddin qawwali', 0.5, 1, 'pm'],
    ['SUN', 'Sunder Nursery', 0.5, 1],
    ['KHN', 'Khan Market', 0.5, 2],
    ['IHC', 'India Habitat Centre', 0.5, 1],
    ['ISA', 'Isa Khan\'s tomb', 0.5, 1],
    ['LCA', 'Lodhi Colony street art', 0.5, 1],
    ['HNZ', 'Hazrat Nizamuddin station', 0.5, 2],
  ],
  southDelhi: [
    ['QUT', 'Qutub Minar', 0.5, 2],
    ['MEH', 'Mehrauli Archaeological Park', 0.5, 2],
    ['HKV', 'Hauz Khas Village', 0.5, 1, 'pm'],
    ['LOT', 'Lotus Temple', 0.5, 2],
    ['AKS', 'Akshardham', 0.5, 2],
    ['AKW', 'Akshardham water show', 0.5, 1, 'pm'],
    ['DIL', 'Dilli Haat', 0.5, 2],
    ['SAR', 'Sarojini Nagar market', 0.5, 2],
    ['TUG', 'Tughlaqabad Fort', 0.5, 2],
    ['SHA', 'Shahpur Jat', 0.5, 2],
    ['CHA', 'Chhatarpur temple', 0.5, 2],
    ['GFS', 'Garden of Five Senses', 0.5, 2],
    ['DEP', 'Hauz Khas Deer Park', 0.5, 2],
    ['ISK', 'ISKCON temple', 0.5, 2],
    ['CHG', 'Champa Gali cafés', 0.5, 2],
  ],
  foodAndCulture: [
    ['STF', 'Street food walk', 0.5, 1],
    ['CHT', 'Chaat tasting', 0.5, 1],
    ['COO', 'Indian cooking class', 0.5, 1],
    ['DAN', 'Kathak dance show', 0.5, 1, 'pm'],
    ['KIN', 'Kingdom of Dreams show', 0.5, 1, 'pm'],
    ['BUT', 'Butter chicken', 0.5, 1],
    ['KUL', 'Kulfi', 0.5, 1],
  ],
  outerDelhi: [
    ['CRA', 'Crafts Museum', 0.5, 1],
    ['MAJ', 'Majnu ka Tilla', 0.5, 1],
    ['DLF', 'Gurgaon\'s Cyber Hub', 0.5, 1, 'pm'],
    ['SUL', 'Sultanpur bird sanctuary', 0.5, 1, 'am'],
    ['NEH', 'Nehru Planetarium', 0.5, 1],
  ],
  dayTrips: [
    ['TAJ', 'Taj Mahal', 1, 2],
    ['FAT', 'Fatehpur Sikri', 1, 1],
    ['JAI', 'Jaipur', 1, 2],
    ['RIS', 'Rishikesh', 1, 1],
    ['HAR', 'Haridwar Ganga aarti', 1, 1],
    ['NEE', 'Neemrana Fort', 1, 1],
    ['VRI', 'Vrindavan and Mathura', 1, 1],
    ['AMR', 'Amritsar\'s Golden Temple', 1, 1],
    ['DEL', 'Indira Gandhi Airport', 0.5, 2],
  ],
  agra: [
    ['AGF', 'Agra Fort', 0.5, 1],
  ],
  neemrana: [
  ],
  haryana: [
    ['KUR', 'Kurukshetra', 1, 1],
  ],
  garhwal: [
    ['MUS', 'Mussoorie', 1, 1],
  ],
  transport: [
    ['$YEL', 'Metro Yellow Line', 0.5, 2],
    ['$VIO', 'Metro Violet Line', 0.5, 1],
    ['$BLU', 'Metro Blue Line', 0.5, 1],
    ['$PNK', 'Metro Pink Line', 0.5, 1],
    ['$AEX', 'Airport Express', 0.5, 1],
    ['$AUT', 'Auto-rickshaw', 0.5, 1],
    ['$CAR', 'Hired car to Agra', 0.5, 1],
    ['$SAM', 'Shatabdi to Amritsar', 0.5, 1],
    ['$SDD', 'Shatabdi to Haridwar', 0.5, 1],
    ['$AJS', 'Shatabdi to Jaipur', 0.5, 1],
    ['$UKB', 'Bus to the hills', 0.5, 1],
    ['$PJB', 'Bus to Amritsar', 0.5, 1],
    ['$FLT', 'Domestic flight', 0.5, 1],
    ['$AGT', 'Train to Agra', 0.5, 1],
    ['$RJB', 'Rajasthan bus', 0.5, 1],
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
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['$YEL', 'ISB'], ['$YEL', 'CHC'], ['$YEL', 'NDL'], ['$YEL', 'CON'], ['$YEL', 'KTP'], ['$YEL', 'DIL'], ['$YEL', 'HKV'],
  ['$YEL', 'QUT'], ['$YEL', 'CHA'], ['$YEL', 'DLF'], ['$VIO', 'RED'], ['$VIO', 'JAM'], ['$VIO', 'DAR'], ['$VIO', 'JNP'],
  ['$VIO', 'KTP'], ['$VIO', 'KHN'], ['$VIO', 'LOT'], ['$BLU', 'CON'], ['$BLU', 'CRA'], ['$BLU', 'AKS'], ['$BLU', 'AKW'],
  ['$PNK', 'SAR'], ['$PNK', 'DIL'], ['$PNK', 'HNZ'], ['$AEX', 'NDL'], ['$AEX', 'DEL'], ['$AUT', 'CON'], ['$AUT', 'AGR'],
  ['$AUT', 'BAN'], ['$AUT', 'IGA'], ['$AUT', 'HUM'], ['$AUT', 'LOD'], 
  ['$CAR', 'CON'], ['$CAR', 'VRI'], ['$CAR', 'TAJ'], ['$CAR', 'FAT'], ['$SAM', 'NDL'], ['$SAM', 'AMR'], ['$SDD', 'NDL'],
  ['$SDD', 'HAR'], ['$SDD', 'RIS'], ['$AJS', 'NDL'], ['$AJS', 'JAI'], 
  ['$UKB', 'ISB'], ['$UKB', 'HAR'], ['$UKB', 'RIS'], ['$PJB', 'ISB'], ['$PJB', 'AMR'], ['$FLT', 'DEL'], ['$FLT', 'AMR'],
  ['$FLT', 'JAI'],
  // retune: transport lines and new links
  ['AGF', 'TAJ'], ['AGF', 'FAT'], ['$AGT', 'HNZ'], ['$AGT', 'VRI'], ['$AGT', 'AGF'], ['$AGT', 'TAJ'],
  // retune: transport lines and new links
  ['$RJB', 'BKH'], ['$RJB', 'NEE'], ['$RJB', 'JAI'],
  // retune: transport lines and new links
  ['$SAM', 'KUR'], ['$SDD', 'MUS'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['AMR', 'TAJ'], ['AMR', 'FAT'], ['AMR', 'VRI'], ['AMR', 'JAI'], ['AMR', 'NEE'], ['RIS', 'JAI'], ['RIS', 'NEE'], ['RIS', 'TAJ'],
  ['RIS', 'FAT'], ['RIS', 'VRI'], ['HAR', 'JAI'], ['HAR', 'NEE'], ['HAR', 'TAJ'], ['HAR', 'FAT'], ['HAR', 'VRI'], ['AGF', 'FAT'],
  ['KUR', 'MUS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
