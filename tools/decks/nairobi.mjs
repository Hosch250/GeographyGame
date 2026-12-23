// Nairobi destination deck (design/destinations-plan.md, expanded). The Madaraka Express is transport (its Emali stop
// is the way to Amboseli, Mtito Andei to Tsavo, and it ends in Mombasa). Fly-in safaris leave from Wilson Airport;
// the Rift Valley trips leave by the Limuru road past Karura and by the Magadi road past the Ngong Hills.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NairobiDeck',
  title: 'Nairobi',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.75, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  cbd: [
    ['KIC', 'Kenyatta International Convention Centre rooftop', 0.5, 4],
    ['CMK', 'City Market', 0.5, 3],
    ['NGA', 'Nairobi Gallery', 0.5, 3],
  ],
  uhuru: [['UHU', 'Uhuru Park', 0.5, 3]],
  maasaiMarket: [['MAS', 'Maasai Market', 0.5, 3]],
  museumHill: [
    ['NMU', 'Nairobi National Museum', 0.5, 3],
    ['SNK', 'Nairobi Snake Park', 0.5, 3],
    ['NTH', 'Kenya National Theatre', 0.5, 3, 'pm'],
  ],
  arboretum: [['ARB', 'Nairobi Arboretum', 0.5, 3]],
  railways: [['RWM', 'Nairobi Railway Museum', 0.5, 3]],
  stadium: [['NYS', 'Nyayo Stadium', 0.5, 3]],
  jkia: [['JKI', 'Jomo Kenyatta International Airport', 0.5, 3]],
  park: [
    ['NNP', 'Nairobi National Park', 0.5, 3, 'am'],
    ['NSW', 'Nairobi Safari Walk', 0.5, 3],
    ['SHE', 'Sheldrick elephant orphanage', 0.5, 3, 'am'],
  ],
  kitengela: [['KIT', 'Kitengela Glass', 0.5, 3]],
  wilson: [['WIL', 'Wilson Airport (bush flights)', 0.5, 4]],
  langata: [
    ['BOM', 'Bomas of Kenya (cultural dances)', 0.5, 3],
    ['CAR', 'Carnivore restaurant', 0.5, 3, 'pm'],
  ],
  karen: [
    ['KBM', 'Karen Blixen Museum', 0.5, 4],
    ['GIR', 'Giraffe Centre', 0.5, 4],
    ['KAZ', 'Kazuri Beads workshop', 0.5, 4],
  ],
  ngongRoad: [['NRF', 'Ngong Road Forest', 0.5, 3]],
  ngong: [
    ['NGH', 'Ngong Hills hike', 0.5, 4],
    ['OLO', 'Oloolua Nature Trail', 0.5, 3],
  ],
  gigiri: [
    ['KAR', 'Karura Forest', 0.5, 4],
    ['VIL', 'Village Market', 0.5, 3],
  ],
  kiambu: [
    ['TEA', 'Kiambu tea farm tour', 0.5, 4],
    ['PLC', 'Paradise Lost caves', 0.5, 3],
  ],
  thika: [['FFT', 'Fourteen Falls (Thika)', 0.5, 3]],
  donyoSabuk: [['ODS', 'Ol Donyo Sabuk National Park', 1, 3]],
  mara: [['MMA', 'Maasai Mara (fly-in)', 1, 3]],
  samburu: [['SAM', 'Samburu (fly-in)', 1, 3]],
  amboseli: [['AMB', 'Amboseli (Kilimanjaro views)', 1, 3]],
  tsavo: [['TSA', 'Tsavo West', 1, 3]],
  coast: [
    ['MOM', 'Mombasa Old Town & Fort Jesus', 1, 3],
    ['DIA', 'Diani Beach', 1, 3],
  ],
  laikipia: [
    ['OLP', 'Ol Pejeta Conservancy (the last northern white rhinos)', 1, 3],
    ['ABE', 'Aberdare National Park', 1, 3],
  ],
  riftEscarpment: [['KER', 'Kereita Forest zipline', 1, 3]],
  naivasha: [
    ['NAI', 'Lake Naivasha & Crescent Island', 1, 4],
    ['HGT', "Hell's Gate (cycling safari)", 1, 3],
    ['LON', 'Mount Longonot hike', 1, 3],
  ],
  nakuru: [
    ['NAK', 'Lake Nakuru (flamingos, rhinos)', 1, 3],
    ['ELM', 'Lake Elementaita', 1, 3],
  ],
  magadi: [
    ['MAG', 'Lake Magadi', 1, 3],
    ['OLR', 'Olorgesailie prehistoric site', 1, 3],
  ],
  transport: [['$SG', 'Madaraka Express to Mombasa', 1, 4]],
};

export const links = [
  // the city
  ['MAS', 'CMK'], ['UHU', 'KIC'], ['UHU', 'NMU'], ['NTH', 'KIC'], ['ARB', 'NMU'], ['RWM', 'CMK'], ['NYS', 'RWM'],
  ['NYS', 'WIL'], ['JKI', 'NYS'], ['JKI', 'NNP'], ['WIL', 'NNP'], ['langata', 'NNP'], ['BOM', 'karen'],
  ['CAR', 'WIL'], ['GIR', 'NNP'], ['KIT', 'NNP'], ['NRF', 'karen'], ['NRF', 'KIC'], ['NGH', 'karen'],
  ['OLO', 'KBM'], ['KAR', 'NMU'], ['VIL', 'ARB'], ['kiambu', 'KAR'], ['FFT', 'KAR'], ['ODS', 'FFT'],
  // fly-in safaris and flights to the coast
  ['WIL', 'MMA'], ['WIL', 'AMB'], ['WIL', 'OLP'], ['WIL', 'SAM'], ['WIL', 'DIA'], ['JKI', 'MOM'],
  // the Rift Valley and the north
  ['naivasha', 'TEA'], ['KER', 'TEA'], ['KER', 'NAI'], ['ELM', 'NAI'], ['magadi', 'NGH'], ['FFT', 'ABE'],
  ['OLP', 'SAM'],
  // the Madaraka Express
  ['$SG', 'RWM'], ['$SG', 'JKI'], ['$SG', 'AMB'], ['$SG', 'TSA'], ['$SG', 'MOM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
