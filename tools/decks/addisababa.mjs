// Addis Ababa destination deck (Grand Tour plan). City deck under Ethiopia. Not balanced yet.
// Day trips leave from Bole Airport, from the Piazza or from Merkato bus station; flights reach the north and the Danakil.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AddisababaDeck',
  title: 'Addis Ababa',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 4.7 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  museumsAndMonuments: [
    ['NMU', 'National Museum and Lucy', 0.5, 4],
    ['ETH', 'Ethnological Museum', 0.5, 4],
    ['UNI', 'Haile Selassie\'s palace at the university', 0.5, 4],
    ['RTM', 'Red Terror Martyrs Memorial', 0.5, 4],
    ['UNP', 'Unity Park', 0.5, 4],
    ['FRI', 'Friendship Park', 0.5, 3],
    ['AFU', 'African Union headquarters', 0.5, 4],
    ['ADW', 'Adwa Victory Memorial', 0.5, 4],
    ['ZOO', 'Lion Zoo', 0.5, 3],
  ],
  churches: [
    ['HTC', 'Holy Trinity Cathedral', 0.5, 3],
    ['STG', 'St George\'s Cathedral', 0.5, 3],
    ['MED', 'Medhane Alem Cathedral', 0.5, 3],
    ['ENT', 'Entoto Maryam Church', 0.5, 4],
  ],
  markets: [
    ['MER', 'Merkato', 0.5, 3],
    ['SHE', 'Shiro Meda weavers', 0.5, 3, 'am'],
    ['PIA', 'Piazza', 0.5, 4],
  ],
  coffeeAndFood: [
    ['CER', 'Coffee ceremony', 0.5, 3],
    ['TOM', 'Tomoca coffee', 0.5, 3],
    ['INJ', 'Injera and wat', 0.5, 3],
    ['KIT', 'Kitfo', 0.5, 3],
    ['TEJ', 'Tej honey wine house', 0.5, 3, 'pm'],
    ['CUL', 'Cultural dinner with traditional dance', 0.5, 3, 'pm'],
    ['AZM', 'Azmari bet music', 0.5, 3, 'pm'],
    ['JAZ', 'Ethio-jazz club', 0.5, 3, 'pm'],
  ],
  hills: [
    ['ENP', 'Entoto Park', 0.5, 3],
    ['ENR', 'Entoto ridge hike', 0.5, 3, 'am'],
    ['BOL', 'Bole nightlife', 0.5, 3, 'pm'],
    ['GEB', 'Gebeta Lehager park', 0.5, 3],
  ],
  dayTrips: [
    ['DEB', 'Debre Libanos monastery', 1, 4],
    ['POR', 'Portuguese Bridge and gelada baboons', 1, 4],
    ['WEN', 'Wenchi crater lake', 1, 4],
    ['MEN', 'Menagesha forest', 1, 4],
    ['TIY', 'Tiya stelae', 1, 4],
    ['ADA', 'Adadi Mariam rock church', 1, 4],
    ['MEL', 'Melka Kunture', 1, 4],
    ['LAN', 'Lake Langano', 1, 4],
    ['ABI', 'Abijatta-Shalla flamingos', 1, 4],
    ['AWA', 'Awash National Park', 1, 4],
    ['HAR', 'Harar\'s hyena feeding', 1, 4],
    ['LAL', 'Lalibela rock churches', 1, 4],
    ['GON', 'Gondar castles', 1, 4],
    ['SIM', 'Simien Mountains', 1, 4],
    ['BAH', 'Bahir Dar and Lake Tana monasteries', 1, 4],
    ['BLN', 'Blue Nile Falls', 1, 4],
    ['AXU', 'Axum obelisks', 1, 4],
    ['DAN', 'Danakil Depression', 1, 4],
    ['ERT', 'Erta Ale lava lake', 1, 4],
    ['OMO', 'Omo Valley', 1, 4],
    ['BAL', 'Bale Mountains wolves', 1, 4],
    ['ADD', 'Bole Airport', 0.5, 4],
  ],
  transport: [
    ['$LRT', 'Light rail', 0.5, 3],
    ['$MIN', 'Blue-and-white minibus', 0.5, 3],
    ['$TRN', 'Train to Djibouti', 0.5, 3],
    ['$FLT', 'Domestic flight', 0.5, 4],
  ],
};

export const links = [
  // the city
  ['NMU', 'ETH'], ['NMU', 'STG'], ['UNI', 'ETH'], ['RTM', 'MED'], ['UNP', 'FRI'], ['AFU', 'ADD'], ['ADW', 'PIA'],
  ['ZOO', 'NMU'], ['HTC', 'UNP'], ['HTC', 'AFU'], ['STG', 'PIA'], ['MED', 'ADD'], ['MER', 'ADW'], ['SHE', 'ENT'],
  ['PIA', 'TOM'], ['PIA', 'churches'],
  // coffee, food and nights
  ['CER', 'HTC'], ['TOM', 'STG'], ['INJ', 'MER'], ['KIT', 'BOL'], ['TEJ', 'PIA'], ['CUL', 'BOL'], ['AZM', 'PIA'],
  ['JAZ', 'BOL'],
  // Entoto and the hills
  ['ENT', 'ENP'], ['ENR', 'ENT'], ['BOL', 'ADD'], ['GEB', 'MED'],
  // day trips
  ['DEB', 'ENT'], ['POR', 'DEB'], ['WEN', 'MEN'], ['MEN', 'MER'], ['TIY', 'MER'], ['ADA', 'TIY'], ['MEL', 'ADA'],
  ['LAN', 'ABI'], ['AWA', 'ADD'], ['ADD', 'dayTrips'],
  // transport
  ['$LRT', 'MER'], ['$LRT', 'STG'], ['$LRT', 'MED'], ['$LRT', 'UNI'], ['$LRT', 'AFU'], ['$LRT', 'PIA'],
  ['$MIN', 'MER'], ['$MIN', 'PIA'], ['$MIN', 'BOL'], ['$MIN', 'ENT'], ['$MIN', 'MEN'], ['$TRN', 'ADD'],
  ['$TRN', 'AWA'], ['$TRN', 'HAR'], ['$FLT', 'ADD'], ['$FLT', 'LAL'], ['$FLT', 'GON'], ['$FLT', 'BAH'],
  ['$FLT', 'AXU'], ['$FLT', 'DAN'], ['$FLT', 'OMO'], ['$FLT', 'BAL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
