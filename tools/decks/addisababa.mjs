// Addis Ababa destination deck (Grand Tour plan). City deck under Ethiopia. Not balanced yet.
// Day trips leave from Bole Airport, from the Piazza or from Merkato bus station; flights reach the north and the Danakil.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AddisababaDeck',
  title: 'Addis Ababa',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 0.99, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['AAM', 'Addis Ababa Museum', 0.5, 2],
    ['YEK', 'Yekatit 12 monument', 0.5, 2],
    ['MSQ', 'Meskel Square', 0.5, 2],
    ['SCM', 'Science Museum', 0.5, 2],
    ['NHM', 'Natural History Museum', 0.5, 2],
    ['PAR', 'Parliament and Menelik\'s statue', 0.5, 2],
    ['TAI', 'Taitu Hotel', 0.5, 2],
    ['ZOM', 'Zoma Museum', 0.5, 2],
  ],
  churches: [
    ['HTC', 'Holy Trinity Cathedral', 0.5, 2],
    ['STG', 'St George\'s Cathedral', 0.5, 2],
    ['MED', 'Medhane Alem Cathedral', 0.5, 2],
    ['ENT', 'Entoto Maryam Church', 0.5, 2],
    ['ANW', 'Grand Anwar Mosque', 0.5, 2],
    ['RAG', 'Raguel church, Entoto', 0.5, 2],
    ['KID', 'Kidane Mehret church', 0.5, 2],
  ],
  markets: [
    ['MER', 'Merkato', 0.5, 2],
    ['SHE', 'Shiro Meda weavers', 0.5, 1, 'am'],
    ['PIA', 'Piazza', 0.5, 2],
    ['SHO', 'Shola market', 0.5, 2],
    ['SBH', 'Sabahar silk weavers', 0.5, 2],
    ['CHU', 'Churchill Avenue craft shops', 0.5, 2],
    ['SOL', 'Merkato spice lanes', 0.5, 2],
    ['RCY', 'Merkato recyclers', 0.5, 2],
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
    ['BEY', 'Beyaynetu fasting platter', 0.5, 2],
    ['KAL', 'Kaldi\'s coffee', 0.5, 2],
    ['FEN', 'Fendika cultural centre', 0.5, 2],
    ['SHI', 'Shiro wat lunch', 0.5, 2],
    ['DUL', 'Dulet at a butcher\'s', 0.5, 2],
    ['MAR', 'Mama\'s kitchen class', 0.5, 2],
  ],
  hills: [
    ['ENP', 'Entoto Park', 0.5, 2],
    ['ENR', 'Entoto ridge hike', 0.5, 2, 'am'],
    ['BOL', 'Bole nightlife', 0.5, 2, 'pm'],
    ['GEB', 'Gebeta Lehager park', 0.5, 2],
    ['YKP', 'Yeka hills park', 0.5, 2],
    ['SHG', 'Sheger Park', 0.5, 2],
    ['WEC', 'Mount Wechecha hike', 0.5, 2],
    ['RUN', 'Running with athletes at Entoto', 0.5, 2],
    ['ARK', 'Arat Kilo bookshops', 0.5, 2],
  ],
  debreLibanos: [
    ['DEB', 'Debre Libanos monastery', 1, 1],
    ['POR', 'Portuguese Bridge and gelada baboons', 1, 1],
  ],
  menagesha: [
    ['MEN', 'Menagesha forest', 1, 1],
  ],
  wenchi: [
    ['WEN', 'Wenchi crater lake', 1, 1],
  ],
  southRoad: [
    ['TIY', 'Tiya stelae', 1, 1],
    ['ADA', 'Adadi Mariam rock church', 1, 1],
    ['MEL', 'Melka Kunture', 1, 1],
  ],
  riftLakes: [
    ['LAN', 'Lake Langano', 1, 1],
    ['ABI', 'Abijatta-Shalla flamingos', 1, 1],
    ['HAW', 'Hawassa fish market', 0.5, 2],
  ],
  awash: [
    ['AWA', 'Awash National Park', 1, 1],
  ],
  harar: [
    ['HAR', 'Harar\'s hyena feeding', 1, 1],
    ['HJW', 'Harar Jugol walls', 0.5, 1],
  ],
  lalibela: [
    ['LAL', 'Lalibela rock churches', 1, 1],
    ['LTM', 'Lalibela Saturday market', 0.5, 1],
  ],
  gondar: [
    ['GON', 'Gondar castles', 1, 2],
    ['FAS', 'Fasilides\' Bath', 0.5, 1],
  ],
  simien: [
    ['SIM', 'Simien Mountains', 1, 1],
  ],
  bahirDar: [
    ['BAH', 'Bahir Dar and Lake Tana monasteries', 1, 2],
    ['BLN', 'Blue Nile Falls', 1, 1],
    ['BDT', 'Bahir Dar lakeside', 0.5, 1],
  ],
  axum: [
    ['AXU', 'Axum obelisks', 1, 1],
    ['AXM', 'Queen of Sheba\'s bath', 0.5, 1],
  ],
  danakil: [
    ['DAN', 'Danakil Depression', 1, 2],
    ['ERT', 'Erta Ale lava lake', 1, 1],
  ],
  omoValley: [
    ['OMO', 'Omo Valley', 1, 1],
  ],
  bale: [
    ['BAL', 'Bale Mountains wolves', 1, 1],
  ],
  boleAirport: [
    ['ADD', 'Bole Airport', 0.5, 2],
  ],
  transport: [
    ['$LRT', 'Light rail', 0.5, 2],
    ['$MIN', 'Blue-and-white minibus', 0.5, 2],
    ['$TRN', 'Train to Djibouti', 0.5, 1],
    ['$BSS', 'Bus south to the Rift Valley', 0.5, 2],
    ['$BSW', 'Bus west to Ambo', 0.5, 1],
    ['$BSN', 'Bus north to Fiche', 0.5, 1],
    ['$RID', 'Ride-hailing in the city', 0.5, 1],
    ['$FLN', 'Flight on the northern circuit', 0.5, 2],
    ['$FLM', 'Flight to Mekele', 0.5, 1],
    ['$FLS', 'Flight to the south', 0.5, 1],
    ['$FLH', 'Flight to Dire Dawa', 0.5, 1],
    
    
    ['$BSG', 'Bus Bahir Dar to Gondar', 0.5, 1],
    ['$BNC', 'Northern circuit bus', 0.5, 2],
    ['$BLM', 'Bus from Mekele to the Danakil', 0.5, 1],
    ['$BSH', 'Bus south from Hawassa', 0.5, 1],
  ],
};

export const links = [
  // a hired car and driver from the hotel reaches the day trips within a few hours' drive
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
  ['AWA', 'ADD'], ['GON', 'SIM'], ['GON', 'BAH'],
  // Bole's domestic flights: Lalibela, Gondar, Bahir Dar, Axum, Mekele for the Danakil, Jinka for the Omo, Robe for Bale
  ['ADD', 'LAL'], ['ADD', 'GON'], ['ADD', 'BAH'], ['ADD', 'AXU'], ['ADD', 'DAN'], ['ADD', 'OMO'], ['ADD', 'BAL'],
  // transport
  ['$LRT', 'MER'], ['$LRT', 'STG'], ['$LRT', 'MED'], ['$LRT', 'UNI'], ['$LRT', 'AFU'], ['$LRT', 'PIA'],
  ['$MIN', 'MER'], ['$MIN', 'PIA'], ['$MIN', 'BOL'], ['$MIN', 'ENT'], ['$MIN', 'MEN'], ['$TRN', 'ADD'],
  ['$TRN', 'AWA'], ['$TRN', 'HAR'], 
  // retune: transport lines and new links
  ['GON', 'SIM'], ['$BSS', 'MER'], ['$BSS', 'southRoad'], ['$BSS', 'riftLakes'], ['$BSW', 'MER'], ['$BSW', 'WEN'], ['$BSW', 'MEN'],
  ['$BSN', 'MER'], ['$BSN', 'debreLibanos'], ['$RID', 'BOL'], ['$RID', 'PIA'], ['$RID', 'MED'], ['$RID', 'ADD'], ['$FLN', 'ADD'],
  ['$FLN', 'BAH'], ['$FLN', 'GON'], ['$FLN', 'LAL'], ['$FLN', 'AXU'], ['$FLM', 'ADD'], ['$FLM', 'danakil'], ['$FLS', 'ADD'],
  ['$FLS', 'OMO'], ['$FLS', 'BAL'], ['$FLH', 'ADD'], ['$FLH', 'HAR'], 
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['ADD', 'BOL'], ['ADD', 'GEB'],
  // retune: transport lines and new links
  ['$BSG', 'BDT'], ['$BSG', 'BLN'], ['$BSG', 'FAS'], ['$BNC', 'FAS'], ['$BNC', 'SIM'], ['$BNC', 'AXM'], ['$BNC', 'LTM'],
  ['$BLM', 'AXM'], ['$BLM', 'DAN'], ['$BLM', 'ERT'], ['$BSH', 'HAW'], ['$BSH', 'BAL'], ['$BSH', 'OMO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
