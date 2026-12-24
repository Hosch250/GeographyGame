// Darwin destination deck (Grand Tour plan). City deck under Australia. Not balanced yet.
// Day trips leave from the airport (DRW) or the city; the Stuart Highway runs south to Litchfield and Katherine, and the Arnhem Highway east to Kakadu.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'DarwinDeck',
  title: 'Darwin',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 1.10, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  city: [
    ['MIN', 'Mindil Beach Sunset Market', 0.5, 2, 'pm'],
    ['CRO', 'Crocosaurus Cove cage of death', 0.5, 2],
    ['MAG', 'Museum and Art Gallery of the NT', 0.5, 2],
    ['CYC', 'Cyclone Tracy exhibit', 0.5, 2],
    ['WAT', 'Waterfront Precinct lagoon', 0.5, 2],
    ['WWI', 'WWII oil tunnels', 0.5, 2],
    ['MIL', 'Darwin Military Museum', 0.5, 2],
    ['AVI', 'Aviation Heritage Centre', 0.5, 2],
    ['DEC', 'Deckchair Cinema', 0.5, 1, 'pm'],
    ['PAR', 'Parap Saturday market', 0.5, 2, 'am'],
    ['BAR', 'Barramundi', 0.5, 2],
    ['FIS', 'Aquascene fish feeding', 0.5, 2, 'am'],
    ['SUN', 'Harbour sunset cruise', 0.5, 2, 'pm'],
    ['BOT', 'George Brown Botanic Gardens', 0.5, 2],
    ['EAS', 'East Point Reserve wallabies', 0.5, 2],
    ['STO', 'Stokes Hill Wharf', 0.5, 2, 'pm'],
    ['DRW', 'Darwin Airport', 0.5, 2],
    ['BIC', 'Bicentennial Park', 0.5, 2],
    ['SSM', 'Smith Street Mall', 0.5, 2],
    ['CTE', 'Chinese temple', 0.5, 2],
    ['DSC', 'Darwin Ski Club sunset', 0.5, 2],
    ['NIG', 'Nightcliff jetty', 0.5, 2],
    ['CAS', 'Casuarina beach', 0.5, 2],
    ['FBG', 'Fannie Bay Gaol', 0.5, 2],
    ['RFD', 'Royal Flying Doctor centre', 0.5, 2],
    ['CBU', 'Crocodile burger', 0.5, 2],
    ['LEA', 'Leanyer water park', 0.5, 2],
    ['CDP', 'Charles Darwin National Park', 0.5, 2],
  ],
  nearDarwin: [
    ['BER', 'Berry Springs', 0.5, 2],
    ['TWP', 'Territory Wildlife Park', 0.5, 2],
    ['JUM', 'Jumping crocodile cruise', 0.5, 2],
    ['FOG', 'Fogg Dam', 0.5, 1, 'am'],
    ['CRK', 'Crocodylus Park', 0.5, 2],
    ['TIW', 'Tiwi Islands', 1, 2],
    ['HOW', 'Howard Springs', 0.5, 2],
    ['WOW', 'Window on the Wetlands', 0.5, 2],
    ['COR', 'Corroboree billabong cruise', 0.5, 2],
  ],
  litchfield: [
    ['LIT', 'Litchfield National Park', 1, 2],
    ['WAN', 'Wangi Falls', 0.5, 1],
    ['FLO', 'Florence Falls', 0.5, 1],
    ['BUL', 'Buley Rockhole', 0.5, 2],
    ['MTM', 'Magnetic termite mounds', 0.5, 1],
    ['LOS', 'Lost City', 0.5, 1],
    ['TOL', 'Tolmer Falls', 0.5, 1],
    ['CSC', 'The Cascades', 0.5, 1],
  ],
  kakadu: [
    ['KAK', 'Kakadu', 1, 2],
    ['UBI', 'Ubirr rock art at sunset', 0.5, 1, 'pm'],
    ['NOU', 'Nourlangie', 0.5, 2],
    ['YEL', 'Yellow Water cruise', 0.5, 1, 'am'],
    ['JIM', 'Jim Jim Falls', 1, 2],
    ['TWI', 'Twin Falls', 1, 2],
    ['GUN', 'Gunlom infinity pool', 1, 2],
    ['MAU', 'Maguk', 1, 2],
    ['WAR', 'Warradjan cultural centre', 0.5, 2],
    ['CAH', 'Cahills Crossing crocodiles', 0.5, 2],
    ['BOW', 'Bowali visitor centre', 0.5, 2],
    ['MAM', 'Mamukala wetlands', 0.5, 2],
  ],
  furtherAfield: [
    ['KAT', 'Katherine Gorge', 1, 2],
    ['NIT', 'Nitmiluk canoe', 1, 1],
    ['EDI', 'Edith Falls', 1, 1],
    ['MAT', 'Mataranka hot springs', 1, 1],
    ['ARN', 'Arnhem Land', 1, 1],
    ['COB', 'Cobourg Peninsula', 1, 1],
    ['BAT', 'Bathurst Island art', 1, 1],
    ['KIM', 'Kimberley flight', 1, 1],
  ],
  katherineTown: [
    ['KHS', 'Katherine Hot Springs', 0.5, 1],
  ],
  kununurra: [
    ['KNU', 'Kununurra', 0.5, 1],
  ],
  tiwi: [
    ['WUR', 'Wurrumiyanga art centre', 0.5, 1],
  ],
  transport: [
    ['$FER', 'Ferry to the Tiwi Islands', 0.5, 1],
    ['$GHN', 'The Ghan', 0.5, 1],
    ['$CAR', '4x4 rental', 0.5, 1],
    ['$FLT', 'Scenic flight', 0.5, 1],
    ['$KTB', 'Bus to Katherine', 0.5, 1],
    ['$COB', 'Charter flight to Cobourg', 0.5, 1],
  ],
};

export const links = [
  // the city
  ['MIN', 'MAG'], ['MAG', 'CYC'], ['WAT', 'STO'], ['STO', 'WWI'], ['EAS', 'MIL'], ['MIL', 'AVI'], ['DEC', 'MIN'],
  ['PAR', 'DRW'], ['BAR', 'STO'], ['FIS', 'MIN'], ['SUN', 'STO'], ['BOT', 'MAG'], ['EAS', 'BOT'], ['WAT', 'SUN'],
  ['DRW', 'AVI'],
  // near Darwin
  ['BER', 'TWP'], ['FOG', 'JUM'], ['CRK', 'DRW'], ['JUM', 'DRW'], ['TIW', 'STO'], ['BAT', 'TIW'],
  // Litchfield and Kakadu
  ['BER', 'LIT'], ['LIT', 'WAN'], ['LIT', 'FLO'], ['FLO', 'BUL'], ['LIT', 'MTM'], ['LIT', 'LOS'], ['JUM', 'KAK'],
  ['KAK', 'UBI'], ['KAK', 'NOU'], ['KAK', 'YEL'], ['KAK', 'WAR'], ['YEL', 'JIM'], ['JIM', 'TWI'], ['KAK', 'MAU'],
  ['MAU', 'GUN'], ['UBI', 'CAH'], ['CAH', 'ARN'],
  // further afield
  ['KAT', 'NIT'], ['KAT', 'EDI'], ['KAT', 'MAT'], ['GUN', 'KAT'], ['LIT', 'KAT'], ['ARN', 'COB'], ['KIM', 'KAT'],
  // transport
  ['$FER', 'STO'], ['$FER', 'TIW'], ['$GHN', 'DRW'], ['$GHN', 'KAT'], ['$CAR', 'DRW'], ['$CAR', 'LIT'],
  ['$CAR', 'KAK'], ['$CAR', 'KAT'], ['$CAR', 'MAT'], ['$FLT', 'DRW'], ['$FLT', 'KAK'], ['$FLT', 'ARN'],
  ['$FLT', 'KIM'], ['$FLT', 'BAT'],
  // retune: transport lines and new links
  ['$KTB', 'SSM'], ['$KTB', 'KAT'], ['$KTB', 'NIT'], ['$KTB', 'EDI'], ['$COB', 'DRW'], ['$COB', 'COB'],
  // retune: transport lines and new links
  ['KHS', 'KAT'], ['KHS', 'NIT'], ['KHS', 'EDI'], ['KHS', 'MAT'], ['$KTB', 'KHS'], ['KNU', 'KIM'], ['$FLT', 'KNU'],
  ['WUR', 'BAT'], ['WUR', 'TIW'], ['$FER', 'WUR'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['KAT', 'ARN'], ['KAT', 'COB'], ['KAT', 'BAT'], ['KAT', 'KIM'], ['NIT', 'ARN'], ['NIT', 'COB'], ['NIT', 'BAT'], ['NIT', 'KIM'],
  ['EDI', 'ARN'], ['EDI', 'COB'], ['EDI', 'BAT'], ['EDI', 'KIM'], ['MAT', 'ARN'], ['MAT', 'COB'], ['MAT', 'BAT'], ['MAT', 'KIM'],
  ['KIM', 'ARN'], ['KIM', 'COB'], ['KIM', 'BAT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
