// Nepal destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Tribhuvan (KTM) is the hub; tourist buses run to Pokhara and Chitwan, mountain flights reach Lukla and Jomsom, and the high trails are on foot.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NepalDeck',
  title: 'Nepal',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 4.8 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  kathmanduValley: [
    ['KTM', 'Tribhuvan Airport', 0.5, 1],
    ['THA', 'Thamel', 0.5, 1],
    ['DUR', 'Kathmandu Durbar Square', 0.5, 1],
    ['SWA', 'Swayambhunath', 0.5, 1],
    ['BOU', 'Boudhanath', 0.5, 1],
    ['PAS', 'Pashupatinath', 0.5, 1],
    ['GAR', 'Garden of Dreams', 0.5, 1],
    ['MOM', 'Momo crawl', 0.5, 1],
    ['DAL', 'Dal bhat', 0.5, 1],
    ['PAT', 'Patan Durbar Square', 1, 1],
    ['BHK', 'Bhaktapur', 1, 2],
    ['JUJ', 'Juju dhau curd', 0.5, 2],
    ['CHA', 'Changu Narayan', 1, 2],
    ['NAG', 'Nagarkot sunrise', 1, 1],
    ['KIR', 'Kirtipur', 0.5, 1],
    ['SHI', 'Shivapuri', 1, 1],
    ['MTF', 'Everest mountain flight', 0.5, 1, 'am'],
    ['IND', 'Indra Jatra', 1, 2],
  ],
  pokharaAndAnnapurna: [
    ['PKR', 'Pokhara', 1, 1],
    ['PHE', 'Phewa Lake boat', 0.5, 1],
    ['PEA', 'World Peace Pagoda', 0.5, 1],
    ['SAR', 'Sarangkot sunrise', 0.5, 1, 'am'],
    ['PAR', 'Paragliding', 0.5, 1],
    ['DAV', 'Davis Falls', 0.5, 2],
    ['ZIP', 'Zip-flyer', 0.5, 1],
    ['BEG', 'Begnas Lake', 1, 1],
    ['POO', 'Poon Hill', 1, 1],
    ['GHA', 'Ghandruk', 1, 1],
    ['ABC', 'Annapurna Base Camp', 1, 1],
    ['ANC', 'Annapurna Circuit', 1, 2],
    ['THO', 'Thorong La', 1, 1],
    ['MUK', 'Muktinath', 1, 1],
    ['JOM', 'Jomsom', 1, 2],
    ['MUS', 'Upper Mustang', 1, 2],
    ['LOM', 'Lo Manthang', 1, 2],
    ['BAN', 'Bandipur', 1, 2],
  ],
  everestAndTheEast: [
    ['LUA', 'Lukla', 1, 2],
    ['NAM', 'Namche Bazaar', 1, 1],
    ['TEN', 'Tengboche Monastery', 1, 1],
    ['EBC', 'Everest Base Camp', 1, 1],
    ['KAL', 'Kala Patthar', 1, 1],
    ['GOK', 'Gokyo Lakes', 1, 1],
    ['ILA', 'Ilam tea gardens', 1, 2],
    ['KAN', 'Kanchenjunga', 1, 1],
  ],
  langtangAndTheWest: [
    ['LAN', 'Langtang Valley', 1, 1],
    ['GOS', 'Gosaikunda', 1, 1],
    ['MAN', 'Manaslu Circuit', 1, 1],
    ['RAR', 'Rara Lake', 1, 1],
    ['BAR', 'Bardia', 1, 1],
  ],
  terai: [
    ['CHI', 'Chitwan', 1, 2],
    ['RHI', 'Rhino safari', 1, 1],
    ['CAN', 'Canoe on the Rapti', 0.5, 1],
    ['THR', 'Tharu village', 0.5, 1],
    ['LUM', 'Lumbini', 1, 1],
    ['MAY', 'Maya Devi Temple', 0.5, 1],
    ['JAN', 'Janakpur', 1, 1],
  ],
  transport: [
    ['$MTN', 'Mountain flight', 0.5, 1],
    ['$TOU', 'Tourist bus', 1, 1],
    ['$JEE', 'Shared jeep', 1, 1],
    ['$POR', 'Porter', 1, 1],
    ['$RAF', 'Trishuli rafting', 1, 1],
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

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['ANC', 'BAN'], ['BAN', 'PKR'], ['BAN', 'JOM'], ['KTM', 'THA'], ['KTM', 'SHI'], ['ABC', 'PKR'], ['ANC', 'JOM'], ['BAN', 'MUS'],
  ['BHK', 'KTM'], ['DUR', 'THA'], ['BOU', 'SWA'], ['PAS', 'PAT'], ['GAR', 'MOM'], ['DAL', 'JUJ'], ['BHK', 'CHA'], ['NAG', 'SHI'],
  ['KIR', 'MTF'], ['PKR', 'SAR'], ['PHE', 'ZIP'], ['PEA', 'POO'], ['PAR', 'THO'], ['DAV', 'GHA'], ['BEG', 'MUK'], ['ABC', 'ANC'],
  ['JOM', 'MUS'], ['BAN', 'LOM'], ['DUR', 'IND'], ['KTM', 'SWA'], ['BOU', 'THA'], ['PAS', 'SHI'], ['GAR', 'PAT'], ['MOM', 'NAG'],
  ['DAL', 'KIR'], ['BHK', 'JUJ'], ['CHA', 'MTF'], ['PKR', 'ZIP'], ['PHE', 'SAR'], ['PEA', 'THO'], ['PAR', 'POO'], ['DAV', 'MUK'],
  ['BEG', 'GHA'], ['ABC', 'JOM'], ['ANC', 'MUS'], ['BOU', 'IND'], ['DAV', 'LOM'], ['ABC', 'BAN'], ['KTM', 'PAS'], ['DUR', 'SWA'],
  ['GAR', 'THA'], ['MOM', 'PAT'], ['DAL', 'NAG'], ['BHK', 'KIR'], ['JUJ', 'SHI'], ['CHA', 'IND'], ['PKR', 'POO'], ['PHE', 'THO'],
  ['PEA', 'SAR'], ['PAR', 'ZIP'], ['BEG', 'JOM'], ['GHA', 'MUK'], ['ANC', 'LOM'], ['KTM', 'MTF'], ['DAV', 'MUS'], ['BAN', 'PHE'],
  ['DUR', 'PAS'], ['SWA', 'THA'], ['BOU', 'GAR'], ['MOM', 'SHI'], ['DAL', 'PAT'], ['BHK', 'NAG'], ['JUJ', 'KIR'], ['IND', 'MTF'],
  ['PKR', 'THO'], ['PEA', 'ZIP'], ['PAR', 'SAR'], ['BEG', 'POO'], ['GHA', 'JOM'], ['ABC', 'MUK'], ['LOM', 'MUS'], ['BOU', 'CHA'],
  ['ANC', 'PKR'], ['BAN', 'PEA'], ['KTM', 'MOM'], ['DUR', 'GAR'], ['PAS', 'THA'], ['DAL', 'SWA'], ['PAT', 'SHI'], ['BHK', 'MTF'],
  ['JUJ', 'NAG'], ['CHA', 'KIR'], ['PHE', 'POO'], ['SAR', 'ZIP'], ['DAV', 'PAR'], ['BEG', 'THO'], ['GHA', 'MUS'], ['ABC', 'LOM'],
  ['ANC', 'MUK'], ['GAR', 'IND'], ['DAV', 'JOM'], ['BAN', 'SAR'], ['KTM', 'PAT'], ['DUR', 'MOM'], ['BOU', 'PAS'], ['DAL', 'THA'],
  ['BHK', 'SWA'], ['JUJ', 'MTF'], ['CHA', 'NAG'], ['KIR', 'SHI'], ['PHE', 'PKR'], ['PAR', 'PEA'], ['BEG', 'ZIP'], ['POO', 'THO'],
  ['GHA', 'LOM'], ['ABC', 'MUS'], ['JOM', 'MUK'], ['DAL', 'IND'], ['ANC', 'PHE'], ['BAN', 'PAR'], ['KTM', 'NAG'], ['DUR', 'PAT'],
  ['BOU', 'MOM'], ['PAS', 'SWA'], ['GAR', 'JUJ'], ['BHK', 'THA'], ['CHA', 'SHI'], ['IND', 'KIR'], ['PEA', 'PKR'], ['SAR', 'THO'],
  ['DAV', 'ZIP'], ['BEG', 'MUS'], ['GHA', 'POO'], ['JOM', 'LOM'], ['BAN', 'MUK'], ['DUR', 'MTF'], ['ABC', 'PHE'], ['ANC', 'PEA'],
  ['BOU', 'KTM'], ['GAR', 'SWA'], ['MOM', 'THA'], ['DAL', 'PAS'], ['BHK', 'PAT'], ['CHA', 'JUJ'], ['KIR', 'NAG'], ['MTF', 'SHI'],
  ['PAR', 'PKR'], ['DAV', 'SAR'], ['BEG', 'LOM'], ['POO', 'ZIP'], ['GHA', 'THO'], ['MUK', 'MUS'], ['BHK', 'IND'], ['ABC', 'PEA'],
  ['ANC', 'SAR'], ['JOM', 'PKR'], ['BAN', 'DAV'], ['ILA', 'LUA'], ['DUR', 'KTM'], ['BOU', 'DAL'], ['GAR', 'PAS'], ['MOM', 'SWA'],
  ['PAT', 'THA'], ['MTF', 'NAG'], ['IND', 'JUJ'], ['PAR', 'PHE'], ['GHA', 'ZIP'], ['ABC', 'BEG'], ['ANC', 'POO'], ['MUK', 'THO'],
  ['BAN', 'CHI'], ['DUR', 'KIR'], ['BOU', 'SHI'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
