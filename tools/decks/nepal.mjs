// Nepal destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Tribhuvan (KTM) is the hub; tourist buses run to Pokhara and Chitwan, mountain flights reach Lukla and Jomsom, and the high trails are on foot.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NepalDeck',
  title: 'Nepal',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.69, 0.3% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  kathmanduValley: [
    ['KTM', 'Tribhuvan Airport', 0.5, 2],
    ['THA', 'Thamel', 0.5, 2],
    ['DUR', 'Kathmandu Durbar Square', 0.5, 1],
    ['SWA', 'Swayambhunath', 0.5, 1],
    ['BOU', 'Boudhanath', 0.5, 2],
    ['PAS', 'Pashupatinath', 0.5, 1],
    ['GAR', 'Garden of Dreams', 0.5, 1],
    ['MOM', 'Momo crawl', 0.5, 1],
    ['DAL', 'Dal bhat', 0.5, 2],
    ['PAT', 'Patan Durbar Square', 1, 1],
    ['BHK', 'Bhaktapur', 1, 1],
    ['JUJ', 'Juju dhau curd', 0.5, 1],
    ['CHA', 'Changu Narayan', 1, 1],
    ['NAG', 'Nagarkot sunrise', 1, 1],
    ['KIR', 'Kirtipur', 0.5, 1],
    ['SHI', 'Shivapuri', 1, 1],
    ['MTF', 'Everest mountain flight', 0.5, 1, 'am'],
    ['IND', 'Indra Jatra', 1, 1],
    ['KOP', 'Kopan Monastery', 0.5, 1],
    ['ASA', 'Asan Tole market', 0.5, 1, 'am'],
    ['CHC', 'Chandragiri cable car', 0.5, 1],
    ['NMB', 'Namobuddha', 1, 1],
  ],
  pokharaAndAnnapurna: [
    ['PKR', 'Pokhara', 1, 1],
    ['PHE', 'Phewa Lake boat', 0.5, 1],
    ['PEA', 'World Peace Pagoda', 0.5, 1],
    ['SAR', 'Sarangkot sunrise', 0.5, 1, 'am'],
    ['PAR', 'Paragliding', 0.5, 1],
    ['DAV', 'Davis Falls', 0.5, 1],
    ['ZIP', 'Zip-flyer', 0.5, 1],
    ['BEG', 'Begnas Lake', 1, 1],
    ['POO', 'Poon Hill', 1, 1],
    ['GHA', 'Ghandruk', 1, 1],
    ['ABC', 'Annapurna Base Camp', 1, 1],
    ['ANC', 'Annapurna Circuit', 1, 1],
    ['THO', 'Thorong La', 1, 1],
    ['MUK', 'Muktinath', 1, 1],
    ['JOM', 'Jomsom', 1, 1],
    ['MUS', 'Upper Mustang', 1, 1],
    ['LOM', 'Lo Manthang', 1, 1],
    ['BAN', 'Bandipur', 1, 1],
    ['IMM', 'International Mountain Museum', 0.5, 1],
    ['GUP', 'Gupteshwor cave', 0.5, 1],
    ['MHT', 'Mardi Himal trek', 1, 1],
    ['TAT', 'Tatopani hot springs', 0.5, 1],
  ],
  everestAndTheEast: [
    ['LUA', 'Lukla', 1, 1],
    ['NAM', 'Namche Bazaar', 1, 1],
    ['TEN', 'Tengboche Monastery', 1, 1],
    ['EBC', 'Everest Base Camp', 1, 1],
    ['KAL', 'Kala Patthar', 1, 1],
    ['GOK', 'Gokyo Lakes', 1, 1],
    ['ILA', 'Ilam tea gardens', 1, 1],
    ['KAN', 'Kanchenjunga', 1, 1],
    ['ADB', 'Ama Dablam base camp', 1, 1],
  ],
  langtangAndTheWest: [
    ['LAN', 'Langtang Valley', 1, 1],
    ['GOS', 'Gosaikunda', 1, 1],
    ['MAN', 'Manaslu Circuit', 1, 1],
    ['RAR', 'Rara Lake', 1, 1],
    ['BAR', 'Bardia', 1, 1],
    ['HEL', 'Helambu trek', 1, 1],
  ],
  terai: [
    ['CHI', 'Chitwan', 1, 1],
    ['RHI', 'Rhino safari', 1, 1],
    ['CAN', 'Canoe on the Rapti', 0.5, 1],
    ['THR', 'Tharu village', 0.5, 1],
    ['LUM', 'Lumbini', 1, 1],
    ['MAY', 'Maya Devi Temple', 0.5, 1],
    ['JAN', 'Janakpur', 1, 1],
    ['KOS', 'Koshi Tappu bird reserve', 0.5, 1],
  ],
  transport: [
    ['$TOU', 'Tourist bus', 1, 1],
    ['$RAF', 'Trishuli rafting', 1, 1],
    ['$FLU', 'Flight to Lukla', 0.5, 1],
    ['$FPO', 'Flight to Pokhara', 0.5, 1],
    ['$FNP', 'Flight to Nepalgunj', 0.5, 1],
    ['$JBJ', 'Jeep Beni–Jomsom', 1, 1],
    ['$JSY', 'Jeep to Syabrubesi', 1, 2],
    ['$NBJ', 'Night bus to Janakpur', 1, 1],
    ['$FBH', 'Flight to Bhadrapur', 0.5, 1],
    ['$POR', 'Porter in the Khumbu', 1, 1],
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
  ['$TOU', 'THA'], ['$TOU', 'PKR'], ['$TOU', 'CHI'], ['$TOU', 'LUM'], ['$TOU', 'BAN'],
  ['$RAF', 'BAN'],
  ['$RAF', 'CHI'],
  // retune: transport lines and new links
  ['$FLU', 'KTM'], ['$FLU', 'LUA'], ['$FPO', 'KTM'], ['$FPO', 'PKR'], ['$FNP', 'KTM'], ['$FNP', 'BAR'], ['$JBJ', 'PKR'],
  ['$JBJ', 'JOM'], ['$JBJ', 'MUS'], 
  // retune: transport lines and new links
  ['$JSY', 'kathmanduValley'], ['$JSY', 'LAN'], ['$JSY', 'GOS'], ['$JSY', 'HEL'], ['$NBJ', 'kathmanduValley'], ['$NBJ', 'JAN'], ['$FBH', 'KTM'],
  ['$FBH', 'ILA'],
  // retune: transport lines and new links
  ['$POR', 'LUA'], ['$POR', 'NAM'], ['$POR', 'TEN'], ['$POR', 'EBC'], ['$POR', 'KAL'], ['$POR', 'GOK'], ['$POR', 'ADB'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['JOM', 'PKR'], ['JOM', 'PHE'], ['JOM', 'PEA'], ['JOM', 'SAR'], ['JOM', 'PAR'], ['JOM', 'DAV'], ['JOM', 'ZIP'], ['JOM', 'BEG'],
  ['JOM', 'IMM'], ['JOM', 'GUP'], ['MUK', 'PKR'], ['MUK', 'PHE'], ['MUK', 'PEA'], ['MUK', 'SAR'], ['MUK', 'PAR'], ['MUK', 'DAV'],
  ['MUK', 'ZIP'], ['MUK', 'BEG'], ['MUK', 'IMM'], ['MUK', 'GUP'], ['MUS', 'PKR'], ['MUS', 'PHE'], ['MUS', 'PEA'], ['MUS', 'SAR'],
  ['MUS', 'PAR'], ['MUS', 'DAV'], ['MUS', 'ZIP'], ['MUS', 'BEG'], ['MUS', 'IMM'], ['MUS', 'GUP'], ['LOM', 'PKR'], ['LOM', 'PHE'],
  ['LOM', 'PEA'], ['LOM', 'SAR'], ['LOM', 'PAR'], ['LOM', 'DAV'], ['LOM', 'ZIP'], ['LOM', 'BEG'], ['LOM', 'IMM'], ['LOM', 'GUP'],
  ['PKR', 'ANC'], ['PKR', 'THO'], ['PKR', 'TAT'], ['PHE', 'ANC'], ['PHE', 'THO'], ['PHE', 'TAT'], ['PEA', 'ANC'], ['PEA', 'THO'],
  ['PEA', 'TAT'], ['SAR', 'ANC'], ['SAR', 'THO'], ['SAR', 'TAT'], ['PAR', 'ANC'], ['PAR', 'THO'], ['PAR', 'TAT'], ['DAV', 'ANC'],
  ['DAV', 'THO'], ['DAV', 'TAT'], ['ZIP', 'ANC'], ['ZIP', 'THO'], ['ZIP', 'TAT'], ['BEG', 'ANC'], ['BEG', 'THO'], ['BEG', 'TAT'],
  ['IMM', 'ANC'], ['IMM', 'THO'], ['IMM', 'TAT'], ['GUP', 'ANC'], ['GUP', 'THO'], ['GUP', 'TAT'], ['BAN', 'ANC'], ['BAN', 'THO'],
  ['BAN', 'MUK'], ['BAN', 'JOM'], ['BAN', 'MUS'], ['BAN', 'LOM'], ['BAN', 'TAT'], ['POO', 'MUK'], ['POO', 'JOM'], ['POO', 'MUS'],
  ['POO', 'LOM'], ['POO', 'THO'], ['GHA', 'MUK'], ['GHA', 'JOM'], ['GHA', 'MUS'], ['GHA', 'LOM'], ['GHA', 'THO'], ['ABC', 'MUK'],
  ['ABC', 'JOM'], ['ABC', 'MUS'], ['ABC', 'LOM'], ['ABC', 'THO'], ['MHT', 'MUK'], ['MHT', 'JOM'], ['MHT', 'MUS'], ['MHT', 'LOM'],
  ['MHT', 'THO'], ['BAN', 'POO'], ['BAN', 'GHA'], ['BAN', 'ABC'], ['BAN', 'MHT'], ['LUA', 'ILA'], ['LUA', 'KAN'], ['NAM', 'ILA'],
  ['NAM', 'KAN'], ['TEN', 'ILA'], ['TEN', 'KAN'], ['EBC', 'ILA'], ['EBC', 'KAN'], ['KAL', 'ILA'], ['KAL', 'KAN'], ['GOK', 'ILA'],
  ['GOK', 'KAN'], ['ADB', 'ILA'], ['ADB', 'KAN'], ['LAN', 'RAR'], ['LAN', 'BAR'], ['GOS', 'RAR'], ['GOS', 'BAR'], ['HEL', 'RAR'],
  ['HEL', 'BAR'], ['MAN', 'RAR'], ['MAN', 'BAR'], ['CHI', 'LUM'], ['CHI', 'MAY'], ['CHI', 'JAN'], ['CHI', 'KOS'], ['RHI', 'LUM'],
  ['RHI', 'MAY'], ['RHI', 'JAN'], ['RHI', 'KOS'], ['CAN', 'LUM'], ['CAN', 'MAY'], ['CAN', 'JAN'], ['CAN', 'KOS'], ['THR', 'LUM'],
  ['THR', 'MAY'], ['THR', 'JAN'], ['THR', 'KOS'], ['LUM', 'JAN'], ['LUM', 'KOS'], ['MAY', 'JAN'], ['MAY', 'KOS'], ['NAG', 'CHC'],
  ['NAG', 'KIR'], ['NAG', 'SHI'], ['NAG', 'KOP'], ['NMB', 'CHC'], ['NMB', 'KIR'], ['NMB', 'SHI'], ['NMB', 'KOP'], ['CHA', 'CHC'],
  ['CHA', 'KIR'], ['CHA', 'SHI'], ['CHA', 'KOP'], ['BHK', 'CHC'], ['BHK', 'KIR'], ['BHK', 'SHI'], ['BHK', 'KOP'], ['CHC', 'SHI'],
  ['CHC', 'KOP'], ['KIR', 'SHI'], ['KIR', 'KOP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
