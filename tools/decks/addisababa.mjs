// Addis Ababa destination deck (Grand Tour plan). City deck under Ethiopia. Not balanced yet.
// Day trips leave from Bole Airport, from the Piazza or from Merkato bus station; flights reach the north and the Danakil.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AddisababaDeck',
  title: 'Addis Ababa',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  museumsAndMonuments: [
    ['NMU', 'National Museum and Lucy', 0.5, 2],
    ['ETH', 'Ethnological Museum', 0.5, 2],
    ['UNI', 'Haile Selassie\'s palace at the university', 0.5, 2],
    ['RTM', 'Red Terror Martyrs Memorial', 0.5, 2],
    ['UNP', 'Unity Park', 0.5, 2],
    ['FRI', 'Friendship Park', 0.5, 2],
    ['AFU', 'African Union headquarters', 0.5, 2],
    ['ADW', 'Adwa Victory Memorial', 0.5, 2],
    ['ZOO', 'Lion Zoo', 0.5, 2],
  ],
  churches: [
    ['HTC', 'Holy Trinity Cathedral', 0.5, 2],
    ['STG', 'St George\'s Cathedral', 0.5, 2],
    ['MED', 'Medhane Alem Cathedral', 0.5, 2],
    ['ENT', 'Entoto Maryam Church', 0.5, 2],
  ],
  markets: [
    ['MER', 'Merkato', 0.5, 2],
    ['SHE', 'Shiro Meda weavers', 0.5, 2, 'am'],
    ['PIA', 'Piazza', 0.5, 2],
  ],
  coffeeAndFood: [
    ['CER', 'Coffee ceremony', 0.5, 2],
    ['TOM', 'Tomoca coffee', 0.5, 2],
    ['INJ', 'Injera and wat', 0.5, 2],
    ['KIT', 'Kitfo', 0.5, 2],
    ['TEJ', 'Tej honey wine house', 0.5, 2, 'pm'],
    ['CUL', 'Cultural dinner with traditional dance', 0.5, 2, 'pm'],
    ['AZM', 'Azmari bet music', 0.5, 2, 'pm'],
    ['JAZ', 'Ethio-jazz club', 0.5, 2, 'pm'],
  ],
  hills: [
    ['ENP', 'Entoto Park', 0.5, 2],
    ['ENR', 'Entoto ridge hike', 0.5, 2, 'am'],
    ['BOL', 'Bole nightlife', 0.5, 2, 'pm'],
    ['GEB', 'Gebeta Lehager park', 0.5, 2],
  ],
  dayTrips: [
    ['DEB', 'Debre Libanos monastery', 1, 2],
    ['POR', 'Portuguese Bridge and gelada baboons', 1, 2],
    ['WEN', 'Wenchi crater lake', 1, 2],
    ['MEN', 'Menagesha forest', 1, 2],
    ['TIY', 'Tiya stelae', 1, 2],
    ['ADA', 'Adadi Mariam rock church', 1, 2],
    ['MEL', 'Melka Kunture', 1, 2],
    ['LAN', 'Lake Langano', 1, 2],
    ['ABI', 'Abijatta-Shalla flamingos', 1, 2],
    ['AWA', 'Awash National Park', 1, 2],
    ['HAR', 'Harar\'s hyena feeding', 1, 2],
    ['LAL', 'Lalibela rock churches', 1, 2],
    ['GON', 'Gondar castles', 1, 2],
    ['SIM', 'Simien Mountains', 1, 2],
    ['BAH', 'Bahir Dar and Lake Tana monasteries', 1, 2],
    ['BLN', 'Blue Nile Falls', 1, 2],
    ['AXU', 'Axum obelisks', 1, 2],
    ['DAN', 'Danakil Depression', 1, 2],
    ['ERT', 'Erta Ale lava lake', 1, 2],
    ['OMO', 'Omo Valley', 1, 2],
    ['BAL', 'Bale Mountains wolves', 1, 2],
    ['ADD', 'Bole Airport', 0.5, 2],
  ],
  transport: [
    ['$LRT', 'Light rail', 0.5, 2],
    ['$MIN', 'Blue-and-white minibus', 0.5, 2],
    ['$TRN', 'Train to Djibouti', 0.5, 2],
    ['$FLT', 'Domestic flight', 0.5, 2],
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
