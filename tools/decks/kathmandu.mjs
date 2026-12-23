// Kathmandu destination deck (Grand Tour plan). City deck under Nepal. Not balanced yet.
// Day trips leave from Tribhuvan Airport (KTM) or the tourist bus park at Kantipath; Pokhara and Lukla are flights.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KathmanduDeck',
  title: 'Kathmandu',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.74, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  durbarSquareAndTheOldCity: [
    ['DUR', 'Kathmandu Durbar Square', 0.5, 2],
    ['KUM', 'Kumari Ghar, the living goddess', 0.5, 2],
    ['HAN', 'Hanuman Dhoka palace', 0.5, 2],
    ['ASA', 'Asan Tole market', 0.5, 2, 'am'],
    ['IND', 'Indra Chowk', 0.5, 2],
    ['FRE', 'Freak Street', 0.5, 2],
    ['KAS', 'Kasthamandap', 0.5, 2],
  ],
  thamel: [
    ['THA', 'Thamel', 0.5, 2, 'pm'],
    ['GOD', 'Garden of Dreams', 0.5, 2],
    ['NAR', 'Narayanhiti Palace Museum', 0.5, 2],
    ['MOM', 'Momo', 0.5, 2],
    ['DAL', 'Dal bhat', 0.5, 2],
    ['NEW', 'Newari feast', 0.5, 2, 'pm'],
    ['LIV', 'Live music in Thamel', 0.5, 2, 'pm'],
  ],
  stupasAndTemples: [
    ['SWA', 'Swayambhunath, the Monkey Temple', 0.5, 2, 'am'],
    ['BOU', 'Boudhanath stupa', 0.5, 2, 'pm'],
    ['BKO', 'Boudha kora at dusk', 0.5, 2, 'pm'],
    ['KOP', 'Kopan Monastery', 0.5, 2],
    ['PAS', 'Pashupatinath', 0.5, 2],
    ['PAA', 'Pashupatinath evening aarti', 0.5, 2, 'pm'],
    ['BUD', 'Budhanilkantha', 0.5, 2],
    ['CHA', 'Changu Narayan', 0.5, 2],
    ['DAK', 'Dakshinkali', 0.5, 2],
  ],
  patan: [
    ['PAT', 'Patan Durbar Square', 0.5, 2],
    ['PMU', 'Patan Museum', 0.5, 2],
    ['GOL', 'Golden Temple, Patan', 0.5, 2],
    ['MET', 'Patan metalworkers', 0.5, 2],
  ],
  bhaktapur: [
    ['BHA', 'Bhaktapur Durbar Square', 0.5, 2],
    ['NYA', 'Nyatapola Temple', 0.5, 2],
    ['POT', 'Pottery Square', 0.5, 2],
    ['JUJ', 'Juju dhau yoghurt', 0.5, 2],
  ],
  valleyRim: [
    ['NAG', 'Nagarkot sunrise over the Himalaya', 0.5, 2, 'am'],
    ['CHN', 'Chandragiri cable car', 0.5, 2],
    ['SHI', 'Shivapuri hike', 1, 2],
    ['DHU', 'Dhulikhel', 1, 3],
    ['NAM', 'Namobuddha', 1, 2],
    ['KIR', 'Kirtipur', 0.5, 2],
    ['BUN', 'Bungamati', 0.5, 2],
    ['KHO', 'Khokana', 0.5, 2],
    ['PHU', 'Phulchowki', 1, 2],
  ],
  experiences: [
    ['YOG', 'Yoga and meditation retreat', 1, 2],
    ['SIN', 'Singing bowl session', 0.5, 2],
    ['MOU', 'Everest mountain flight', 0.5, 2, 'am'],
    ['IJF', 'Indra Jatra festival', 0.5, 2],
  ],
  dayTrips: [
    ['POK', 'Pokhara', 1, 2],
    ['PHE', 'Phewa Lake boat', 0.5, 2],
    ['SAR', 'Sarangkot sunrise', 0.5, 2, 'am'],
    ['PAR', 'Paragliding over Pokhara', 0.5, 2],
    ['CHI', 'Chitwan rhino safari', 1, 2],
    ['BAN', 'Bandipur', 1, 2],
    ['LUM', 'Lumbini', 1, 3],
    ['BHO', 'Bhote Koshi rafting', 1, 3],
    ['LAN', 'Langtang', 1, 3],
    ['KTM', 'Tribhuvan Airport', 0.5, 3],
  ],
  transport: [
    ['$TAX', 'Taxi', 0.5, 2],
    ['$TBU', 'Tourist bus to Pokhara', 0.5, 2],
    ['$FLT', 'Mountain flight to Lukla', 0.5, 2],
    ['$JEE', 'Jeep', 0.5, 2],
  ],
};

export const links = [
  // Durbar Square and the old city
  ['DUR', 'KUM'], ['DUR', 'HAN'], ['DUR', 'KAS'], ['DUR', 'FRE'], ['ASA', 'IND'], ['IND', 'DUR'], ['ASA', 'THA'],
  // Thamel
  ['THA', 'GOD'], ['GOD', 'NAR'], ['THA', 'MOM'], ['THA', 'DAL'], ['THA', 'LIV'], ['NEW', 'ASA'], ['THA', 'SWA'],
  // stupas and temples
  ['SWA', 'KAS'], ['BOU', 'BKO'], ['BOU', 'KOP'], ['BOU', 'PAS'], ['PAS', 'PAA'], ['PAS', 'KTM'], ['BUD', 'SHI'],
  ['CHA', 'BHA'], ['DAK', 'KIR'], ['NAR', 'BUD'], ['SIN', 'BOU'],
  // Patan and the south
  ['PAT', 'PMU'], ['PAT', 'GOL'], ['GOL', 'MET'], ['PAT', 'DUR'], ['KIR', 'BUN'], ['BUN', 'KHO'], ['KHO', 'PAT'],
  ['PHU', 'PAT'],
  // Bhaktapur and the rim
  ['BHA', 'NYA'], ['NYA', 'POT'], ['POT', 'JUJ'], ['BHA', 'KTM'], ['BHA', 'NAG'], ['NAG', 'CHA'], ['BHA', 'DHU'],
  ['DHU', 'NAM'], ['CHN', 'KIR'], ['YOG', 'KOP'],
  // experiences and day trips
  ['MOU', 'KTM'], ['IJF', 'HAN'], ['POK', 'PHE'], ['PHE', 'SAR'], ['SAR', 'PAR'], ['BAN', 'POK'], ['CHI', 'LUM'],
  ['BHO', 'DHU'], ['LAN', 'SHI'],
  // transport
  ['$TAX', 'THA'], ['$TAX', 'DUR'], ['$TAX', 'BOU'], ['$TAX', 'PAS'], ['$TAX', 'PAT'], ['$TAX', 'BHA'],
  ['$TAX', 'KTM'], ['$TBU', 'THA'], ['$TBU', 'BAN'], ['$TBU', 'POK'], ['$TBU', 'CHI'], ['$TBU', 'LUM'],
  ['$FLT', 'KTM'], ['$FLT', 'POK'], ['$FLT', 'LUM'], ['$JEE', 'LAN'], ['$JEE', 'BHO'], ['$JEE', 'NAG'],
  ['$JEE', 'DHU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
