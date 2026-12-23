// Darwin destination deck (Grand Tour plan). City deck under Australia. Not balanced yet.
// Day trips leave from the airport (DRW) or the city; the Stuart Highway runs south to Litchfield and Katherine, and the Arnhem Highway east to Kakadu.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'DarwinDeck',
  title: 'Darwin',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.75, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  city: [
    ['MIN', 'Mindil Beach Sunset Market', 0.5, 3, 'pm'],
    ['CRO', 'Crocosaurus Cove cage of death', 0.5, 3],
    ['MAG', 'Museum and Art Gallery of the NT', 0.5, 3],
    ['CYC', 'Cyclone Tracy exhibit', 0.5, 3],
    ['WAT', 'Waterfront Precinct lagoon', 0.5, 3],
    ['WWI', 'WWII oil tunnels', 0.5, 3],
    ['MIL', 'Darwin Military Museum', 0.5, 3],
    ['AVI', 'Aviation Heritage Centre', 0.5, 3],
    ['DEC', 'Deckchair Cinema', 0.5, 3, 'pm'],
    ['PAR', 'Parap Saturday market', 0.5, 3, 'am'],
    ['BAR', 'Barramundi', 0.5, 3],
    ['FIS', 'Aquascene fish feeding', 0.5, 3, 'am'],
    ['SUN', 'Harbour sunset cruise', 0.5, 3, 'pm'],
    ['BOT', 'George Brown Botanic Gardens', 0.5, 3],
    ['EAS', 'East Point Reserve wallabies', 0.5, 3],
    ['STO', 'Stokes Hill Wharf', 0.5, 3, 'pm'],
    ['DRW', 'Darwin Airport', 0.5, 3],
  ],
  nearDarwin: [
    ['BER', 'Berry Springs', 0.5, 3],
    ['TWP', 'Territory Wildlife Park', 0.5, 2],
    ['JUM', 'Jumping crocodile cruise', 0.5, 3],
    ['FOG', 'Fogg Dam', 0.5, 2, 'am'],
    ['CRK', 'Crocodylus Park', 0.5, 2],
    ['TIW', 'Tiwi Islands', 1, 3],
  ],
  litchfield: [
    ['LIT', 'Litchfield National Park', 1, 3],
    ['WAN', 'Wangi Falls', 0.5, 2],
    ['FLO', 'Florence Falls', 0.5, 2],
    ['BUL', 'Buley Rockhole', 0.5, 2],
    ['MTM', 'Magnetic termite mounds', 0.5, 2],
    ['LOS', 'Lost City', 0.5, 2],
  ],
  kakadu: [
    ['KAK', 'Kakadu', 1, 3],
    ['UBI', 'Ubirr rock art at sunset', 0.5, 2, 'pm'],
    ['NOU', 'Nourlangie', 0.5, 3],
    ['YEL', 'Yellow Water cruise', 0.5, 2, 'am'],
    ['JIM', 'Jim Jim Falls', 1, 3],
    ['TWI', 'Twin Falls', 1, 3],
    ['GUN', 'Gunlom infinity pool', 1, 3],
    ['MAU', 'Maguk', 1, 3],
    ['WAR', 'Warradjan cultural centre', 0.5, 3],
    ['CAH', 'Cahills Crossing crocodiles', 0.5, 3],
  ],
  furtherAfield: [
    ['KAT', 'Katherine Gorge', 1, 3],
    ['NIT', 'Nitmiluk canoe', 1, 3],
    ['EDI', 'Edith Falls', 1, 3],
    ['MAT', 'Mataranka hot springs', 1, 3],
    ['ARN', 'Arnhem Land', 1, 3],
    ['COB', 'Cobourg Peninsula', 1, 3],
    ['BAT', 'Bathurst Island art', 1, 3],
    ['KIM', 'Kimberley flight', 1, 3],
  ],
  transport: [
    ['$FER', 'Ferry to the Tiwi Islands', 0.5, 2],
    ['$GHN', 'The Ghan', 0.5, 2],
    ['$CAR', '4x4 rental', 0.5, 2],
    ['$FLT', 'Scenic flight', 0.5, 2],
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
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
