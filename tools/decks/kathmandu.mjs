// Kathmandu destination deck (Grand Tour plan). City deck under Nepal. Not balanced yet.
// Day trips leave from Tribhuvan Airport (KTM) or the tourist bus park at Kantipath; Pokhara and Lukla are flights.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KathmanduDeck',
  title: 'Kathmandu',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 1.02, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  durbarSquareAndTheOldCity: [
    ['DUR', 'Kathmandu Durbar Square', 0.5, 2],
    ['KUM', 'Kumari Ghar, the living goddess', 0.5, 1],
    ['HAN', 'Hanuman Dhoka palace', 0.5, 2],
    ['ASA', 'Asan Tole market', 0.5, 1, 'am'],
    ['IND', 'Indra Chowk', 0.5, 1],
    ['FRE', 'Freak Street', 0.5, 1],
    ['KAS', 'Kasthamandap', 0.5, 2],
    ['SEP', 'Seto Machindranath', 0.5, 1],
  ],
  thamel: [
    ['THA', 'Thamel', 0.5, 1, 'pm'],
    ['GOD', 'Garden of Dreams', 0.5, 1],
    ['NAR', 'Narayanhiti Palace Museum', 0.5, 1],
    ['MOM', 'Momo', 0.5, 1],
    ['DAL', 'Dal bhat', 0.5, 1],
    ['NEW', 'Newari feast', 0.5, 1, 'pm'],
    ['LIV', 'Live music in Thamel', 0.5, 1, 'pm'],
  ],
  stupasAndTemples: [
    ['SWA', 'Swayambhunath, the Monkey Temple', 0.5, 1, 'am'],
    ['BOU', 'Boudhanath stupa', 0.5, 1, 'pm'],
    ['BKO', 'Boudha kora at dusk', 0.5, 1, 'pm'],
    ['KOP', 'Kopan Monastery', 0.5, 2],
    ['PAS', 'Pashupatinath', 0.5, 2],
    ['PAA', 'Pashupatinath evening aarti', 0.5, 1, 'pm'],
    ['BUD', 'Budhanilkantha', 0.5, 2],
    ['CHA', 'Changu Narayan', 0.5, 2],
    ['DAK', 'Dakshinkali', 0.5, 2],
  ],
  patan: [
    ['PAT', 'Patan Durbar Square', 0.5, 2],
    ['PMU', 'Patan Museum', 0.5, 1],
    ['GOL', 'Golden Temple, Patan', 0.5, 1],
    ['MET', 'Patan metalworkers', 0.5, 1],
    ['KUB', 'Kumbheshwar Temple', 0.5, 1],
  ],
  bhaktapur: [
    ['BHA', 'Bhaktapur Durbar Square', 0.5, 2],
    ['NYA', 'Nyatapola Temple', 0.5, 1],
    ['POT', 'Pottery Square', 0.5, 1],
    ['JUJ', 'Juju dhau yoghurt', 0.5, 1],
    ['DAT', 'Dattatreya Square', 0.5, 1],
  ],
  valleyRim: [
    ['NAG', 'Nagarkot sunrise over the Himalaya', 0.5, 1, 'am'],
    ['CHN', 'Chandragiri cable car', 0.5, 2],
    ['SHI', 'Shivapuri hike', 1, 2],
    ['DHU', 'Dhulikhel', 1, 2],
    ['NAM', 'Namobuddha', 1, 2],
    ['KIR', 'Kirtipur', 0.5, 2],
    ['BUN', 'Bungamati', 0.5, 2],
    ['KHO', 'Khokana', 0.5, 2],
    ['PHU', 'Phulchowki', 1, 2],
    ['GOK', 'Gokarna forest', 0.5, 2],
    ['CHB', 'Chobhar gorge', 0.5, 2],
  ],
  experiences: [
    ['YOG', 'Yoga and meditation retreat', 1, 1],
    ['SIN', 'Singing bowl session', 0.5, 1],
    ['MOU', 'Everest mountain flight', 0.5, 1, 'am'],
    ['IJF', 'Indra Jatra festival', 0.5, 1],
  ],
  dayTrips: [
    ['POK', 'Pokhara', 1, 2],
    ['PHE', 'Phewa Lake boat', 0.5, 2],
    ['SAR', 'Sarangkot sunrise', 0.5, 1, 'am'],
    ['PAR', 'Paragliding over Pokhara', 0.5, 2],
    ['CHI', 'Chitwan rhino safari', 1, 2],
    ['BAN', 'Bandipur', 1, 2],
    ['LUM', 'Lumbini', 1, 2],
    ['BHO', 'Bhote Koshi rafting', 1, 2],
    ['LAN', 'Langtang', 1, 2],
    ['KTM', 'Tribhuvan Airport', 0.5, 2],
  ],
  transport: [
    ['$WLK', 'Walking the old city', 0.5, 2],
    ['$TAX', 'Taxi to the stupas', 0.5, 1],
    ['$TMP', 'Tempo to Patan', 0.5, 2],
    ['$BBS', 'Bus to Bhaktapur', 0.5, 1],
    ['$MBS', 'Microbus north', 0.5, 1],
    ['$CHN', 'Cable car to Chandragiri', 0.5, 1],
    ['$DHB', 'Bus to Dhulikhel', 0.5, 1],
    ['$TBU', 'Tourist bus to Pokhara', 0.5, 1],
    ['$CHB', 'Bus to Chitwan', 0.5, 1],
    ['$FLT', 'Domestic flight', 0.5, 1],
    ['$LJP', 'Jeep to Langtang', 0.5, 1],
    ['$PHB', 'Bus to Phulchowki', 0.5, 1],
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
  
  
  // retune: transport lines and new links
  ['$WLK', 'durbarSquareAndTheOldCity'], ['$WLK', 'thamel'], ['$TAX', 'THA'], ['$TAX', 'SWA'], ['$TAX', 'BOU'], ['$TAX', 'BKO'], ['$TAX', 'KOP'],
  ['$TAX', 'PAS'], ['$TAX', 'PAA'], ['$TMP', 'DUR'], ['$TMP', 'patan'], ['$TMP', 'BUN'], ['$TMP', 'KHO'], ['$TMP', 'CHB'],
  ['$TMP', 'KIR'], ['$BBS', 'PAS'], ['$BBS', 'bhaktapur'], ['$BBS', 'CHA'], ['$BBS', 'NAG'], ['$MBS', 'THA'], ['$MBS', 'BUD'],
  ['$MBS', 'SHI'], ['$MBS', 'GOK'], ['$CHN', 'KIR'], ['$CHN', 'CHN'], ['$CHN', 'DAK'], ['$DHB', 'BHA'], ['$DHB', 'DHU'],
  ['$DHB', 'NAM'], ['$DHB', 'BHO'], ['$TBU', 'THA'], ['$TBU', 'BAN'], ['$TBU', 'POK'], ['$TBU', 'PHE'], ['$TBU', 'SAR'],
  ['$TBU', 'PAR'], ['$CHB', 'THA'], ['$CHB', 'CHI'], ['$CHB', 'LUM'], ['$FLT', 'KTM'], ['$FLT', 'POK'], ['$FLT', 'LUM'],
  ['$FLT', 'MOU'], ['$LJP', 'BUD'], ['$LJP', 'LAN'], ['$PHB', 'PAT'], ['$PHB', 'PHU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
