// Nepal destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Tribhuvan (KTM) is the hub; tourist buses run to Pokhara and Chitwan, mountain flights reach Lukla and Jomsom, and the high trails are on foot.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NepalDeck',
  title: 'Nepal',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  kathmanduValley: [
    ['KTM', 'Tribhuvan Airport', 0.5, 2],
    ['THA', 'Thamel', 0.5, 2],
    ['DUR', 'Kathmandu Durbar Square', 0.5, 2],
    ['SWA', 'Swayambhunath', 0.5, 2],
    ['BOU', 'Boudhanath', 0.5, 2],
    ['PAS', 'Pashupatinath', 0.5, 2],
    ['GAR', 'Garden of Dreams', 0.5, 2],
    ['MOM', 'Momo crawl', 0.5, 2],
    ['DAL', 'Dal bhat', 0.5, 2],
    ['PAT', 'Patan Durbar Square', 1, 2],
    ['BHK', 'Bhaktapur', 1, 2],
    ['JUJ', 'Juju dhau curd', 0.5, 2],
    ['CHA', 'Changu Narayan', 1, 2],
    ['NAG', 'Nagarkot sunrise', 1, 2],
    ['KIR', 'Kirtipur', 0.5, 2],
    ['SHI', 'Shivapuri', 1, 2],
    ['MTF', 'Everest mountain flight', 0.5, 2, 'am'],
    ['IND', 'Indra Jatra', 1, 2],
  ],
  pokharaAndAnnapurna: [
    ['PKR', 'Pokhara', 1, 2],
    ['PHE', 'Phewa Lake boat', 0.5, 2],
    ['PEA', 'World Peace Pagoda', 0.5, 2],
    ['SAR', 'Sarangkot sunrise', 0.5, 2, 'am'],
    ['PAR', 'Paragliding', 0.5, 2],
    ['DAV', 'Davis Falls', 0.5, 2],
    ['ZIP', 'Zip-flyer', 0.5, 2],
    ['BEG', 'Begnas Lake', 1, 2],
    ['POO', 'Poon Hill', 1, 2],
    ['GHA', 'Ghandruk', 1, 2],
    ['ABC', 'Annapurna Base Camp', 1, 2],
    ['ANC', 'Annapurna Circuit', 1, 2],
    ['THO', 'Thorong La', 1, 2],
    ['MUK', 'Muktinath', 1, 2],
    ['JOM', 'Jomsom', 1, 2],
    ['MUS', 'Upper Mustang', 1, 2],
    ['LOM', 'Lo Manthang', 1, 2],
    ['BAN', 'Bandipur', 1, 2],
  ],
  everestAndTheEast: [
    ['LUA', 'Lukla', 1, 2],
    ['NAM', 'Namche Bazaar', 1, 2],
    ['TEN', 'Tengboche Monastery', 1, 2],
    ['EBC', 'Everest Base Camp', 1, 2],
    ['KAL', 'Kala Patthar', 1, 2],
    ['GOK', 'Gokyo Lakes', 1, 2],
    ['ILA', 'Ilam tea gardens', 1, 2],
    ['KAN', 'Kanchenjunga', 1, 2],
  ],
  langtangAndTheWest: [
    ['LAN', 'Langtang Valley', 1, 2],
    ['GOS', 'Gosaikunda', 1, 2],
    ['MAN', 'Manaslu Circuit', 1, 2],
    ['RAR', 'Rara Lake', 1, 2],
    ['BAR', 'Bardia', 1, 2],
  ],
  terai: [
    ['CHI', 'Chitwan', 1, 2],
    ['RHI', 'Rhino safari', 1, 2],
    ['CAN', 'Canoe on the Rapti', 0.5, 2],
    ['THR', 'Tharu village', 0.5, 2],
    ['LUM', 'Lumbini', 1, 2],
    ['MAY', 'Maya Devi Temple', 0.5, 2],
    ['JAN', 'Janakpur', 1, 2],
  ],
  transport: [
    ['$MTN', 'Mountain flight', 0.5, 2],
    ['$TOU', 'Tourist bus', 1, 2],
    ['$JEE', 'Shared jeep', 1, 2],
    ['$POR', 'Porter', 1, 2],
    ['$RAF', 'Trishuli rafting', 1, 2],
  ],
};

export const links = [
  // the Kathmandu valley
  ['KTM', 'PAS'], ['PAS', 'BOU'], ['THA', 'GAR'], ['GAR', 'DUR'], ['DUR', 'SWA'], ['THA', 'DUR'], ['MOM', 'THA'],
  ['DAL', 'THA'], ['PAT', 'KIR'], ['PAT', 'DUR'], ['BHK', 'JUJ'], ['BHK', 'CHA'], ['CHA', 'NAG'], ['BHK', 'KTM'],
  ['SHI', 'BOU'], ['MTF', 'KTM'], ['IND', 'DUR'],
  // Pokhara and the Annapurnas
  ['PKR', 'PHE'], ['PHE', 'PEA'], ['PKR', 'SAR'], ['SAR', 'PAR'], ['PKR', 'DAV'], ['PKR', 'ZIP'], ['PKR', 'BEG'],
  ['PKR', 'POO'], ['POO', 'GHA'], ['GHA', 'ABC'], ['ANC', 'THO'], ['THO', 'MUK'], ['MUK', 'JOM'], ['JOM', 'MUS'],
  ['MUS', 'LOM'], ['BAN', 'PKR'], ['ANC', 'BAN'],
  // Everest and the east
  ['BHK', 'LUA'], ['LUA', 'NAM'], ['NAM', 'TEN'], ['TEN', 'EBC'], ['EBC', 'KAL'], ['NAM', 'GOK'], ['ILA', 'KAN'],
  // Langtang and the west
  ['SHI', 'LAN'], ['LAN', 'GOS'], ['MAN', 'ANC'], ['RAR', 'BAR'],
  // the Terai
  ['CHI', 'RHI'], ['CHI', 'CAN'], ['CHI', 'THR'], ['CHI', 'LUM'], ['LUM', 'MAY'], ['CHI', 'BAN'], ['BAR', 'LUM'],
  ['JAN', 'CHI'], ['KTM', 'BAN'],
  // transport
  ['$MTN', 'KTM'], ['$MTN', 'LUA'], ['$MTN', 'JOM'], ['$MTN', 'PKR'], ['$MTN', 'RAR'], ['$MTN', 'BAR'],
  ['$MTN', 'ILA'], ['$TOU', 'THA'], ['$TOU', 'PKR'], ['$TOU', 'CHI'], ['$TOU', 'LUM'], ['$TOU', 'BAN'],
  ['$JEE', 'JOM'], ['$JEE', 'MUS'], ['$JEE', 'LAN'], ['$JEE', 'MAN'], ['$JEE', 'ILA'], ['$JEE', 'JAN'],
  ['$POR', 'LUA'], ['$POR', 'NAM'], ['$POR', 'ABC'], ['$POR', 'ANC'], ['$POR', 'LAN'], ['$RAF', 'BAN'],
  ['$RAF', 'CHI'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
