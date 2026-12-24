// Nairobi destination deck (design/destinations-plan.md, expanded). The Madaraka Express is transport (its Emali stop
// is the way to Amboseli, Mtito Andei to Tsavo, and it ends in Mombasa). Fly-in safaris leave from Wilson Airport;
// the Rift Valley trips leave by the Limuru road past Karura and by the Magadi road past the Ngong Hills.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NairobiDeck',
  title: 'Nairobi',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 1.03, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  cbd: [
    ['KIC', 'Kenyatta International Convention Centre rooftop', 0.5, 2],
    ['CMK', 'City Market', 0.5, 2],
    ['NGA', 'Nairobi Gallery', 0.5, 2],
    ['NAR', 'Kenya National Archives', 0.5, 2],
    ['JAM', 'Jamia Mosque', 0.5, 2],
    ['NCH', 'Nyama choma lunch', 0.5, 2],
    ['THO', 'Thorn Tree Café', 0.5, 2],
    ['KRK', 'Kariakor market', 0.5, 2],
  ],
  uhuru: [
    ['UHU', 'Uhuru Park', 0.5, 1],
    ['CPN', 'Central Park', 0.5, 1],
  ],
  maasaiMarket: [['MAS', 'Maasai Market', 0.5, 1]],
  museumHill: [
    ['NMU', 'Nairobi National Museum', 0.5, 1],
    ['SNK', 'Nairobi Snake Park', 0.5, 1],
    ['NTH', 'Kenya National Theatre', 0.5, 1, 'pm'],
    ['NBG', 'National Museum botanic garden', 0.5, 1],
  ],
  arboretum: [['ARB', 'Nairobi Arboretum', 0.5, 1]],
  railways: [
    ['RWM', 'Nairobi Railway Museum', 0.5, 1],
    ['GOD', 'GoDown Arts Centre', 0.5, 1],
  ],
  stadium: [['NYS', 'Nyayo Stadium', 0.5, 1]],
  jkia: [['JKI', 'Jomo Kenyatta International Airport', 0.5, 1]],
  park: [
    ['NNP', 'Nairobi National Park', 0.5, 1, 'am'],
    ['NSW', 'Nairobi Safari Walk', 0.5, 1],
    ['SHE', 'Sheldrick elephant orphanage', 0.5, 1, 'am'],
  ],
  kitengela: [['KIT', 'Kitengela Glass', 0.5, 1]],
  wilson: [['WIL', 'Wilson Airport (bush flights)', 0.5, 2]],
  langata: [
    ['BOM', 'Bomas of Kenya (cultural dances)', 0.5, 2],
    ['CAR', 'Carnivore restaurant', 0.5, 1, 'pm'],
    ['UGM', 'Uhuru Gardens memorial', 0.5, 1],
  ],
  karen: [
    ['KBM', 'Karen Blixen Museum', 0.5, 2],
    ['GIR', 'Giraffe Centre', 0.5, 2],
    ['KAZ', 'Kazuri Beads workshop', 0.5, 2],
    ['TCG', 'Karen Blixen Coffee Garden', 0.5, 2],
    ['HUB', 'The Hub Karen market', 0.5, 2],
    ['MTB', 'Matbronze foundry', 0.5, 2],
  ],
  ngongRoad: [
    ['NRF', 'Ngong Road Forest', 0.5, 2],
    ['KIB', 'Kibera walking tour', 0.5, 1],
    ['TOI', 'Toi market', 0.5, 1],
    ['NRC', 'Ngong Racecourse', 0.5, 1],
  ],
  ngong: [
    ['NGH', 'Ngong Hills hike', 0.5, 2],
    ['OLO', 'Oloolua Nature Trail', 0.5, 1],
  ],
  gigiri: [
    ['KAR', 'Karura Forest', 0.5, 1],
    ['VIL', 'Village Market', 0.5, 1],
    ['UNG', 'UN complex tour', 0.5, 1],
  ],
  kiambu: [
    ['TEA', 'Kiambu tea farm tour', 0.5, 1],
    ['PLC', 'Paradise Lost caves', 0.5, 1],
  ],
  thika: [['FFT', 'Fourteen Falls (Thika)', 0.5, 1]],
  donyoSabuk: [['ODS', 'Ol Donyo Sabuk National Park', 1, 1]],
  mara: [['MMA', 'Maasai Mara (fly-in)', 1, 1]],
  samburu: [['SAM', 'Samburu (fly-in)', 1, 1]],
  amboseli: [['AMB', 'Amboseli (Kilimanjaro views)', 1, 1]],
  tsavo: [['TSA', 'Tsavo West', 1, 2]],
  coast: [
    ['MOM', 'Mombasa Old Town & Fort Jesus', 1, 1],
    ['DIA', 'Diani Beach', 1, 1],
  ],
  laikipia: [
    ['OLP', 'Ol Pejeta Conservancy (the last northern white rhinos)', 1, 1],
    ['ABE', 'Aberdare National Park', 1, 1],
  ],
  riftEscarpment: [['KER', 'Kereita Forest zipline', 1, 1]],
  naivasha: [
    ['NAI', 'Lake Naivasha & Crescent Island', 1, 1],
    ['HGT', "Hell's Gate (cycling safari)", 1, 1],
    ['LON', 'Mount Longonot hike', 1, 1],
  ],
  nakuru: [
    ['NAK', 'Lake Nakuru (flamingos, rhinos)', 1, 1],
    ['ELM', 'Lake Elementaita', 1, 1],
  ],
  magadi: [
    ['MAG', 'Lake Magadi', 1, 1],
    ['OLR', 'Olorgesailie prehistoric site', 1, 1],
  ],
  transport: [
    ['$BOD', 'Boda boda in town', 0.5, 2],
    ['$MNG', 'Matatu along Ngong Road', 0.5, 2],
    ['$MLA', 'Matatu to Langata', 0.5, 2],
    ['$MWS', 'Matatu to Westlands and Gigiri', 0.5, 2],
    ['$MKI', 'Matatu to Kiambu', 0.5, 1],
    ['$MTH', 'Matatu up Thika Road', 0.5, 2],
    ['$CMR', 'Commuter train to the airport', 0.5, 1],
    ['$KIT', 'Matatu to Kitengela', 0.5, 2],
    ['$MAG', 'Magadi road', 0.5, 1],
    ['$SG', 'Madaraka Express', 0.5, 1],
    ['$NAI', 'Matatu to Naivasha', 0.5, 2],
    ['$NAK', 'Bus to Nakuru', 0.5, 2],
    ['$NYE', 'Bus to Nanyuki', 0.5, 2],
    ['$SAF', 'Safari flight from Wilson', 0.5, 1],
  ],
  westlands: [
    ['WES', 'Westlands nightlife', 0.5, 1],
    ['SAR', 'Westlands Indian food', 0.5, 1],
  ],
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
  // retune: transport lines and new links
  ['$BOD', 'cbd'], ['$BOD', 'uhuru'], ['$BOD', 'maasaiMarket'], ['$BOD', 'arboretum'], ['$BOD', 'stadium'], ['$BOD', 'railways'], ['$MNG', 'cbd'],
  ['$MNG', 'ngongRoad'], ['$MNG', 'karen'], ['$MNG', 'ngong'], ['$MLA', 'cbd'], ['$MLA', 'langata'], ['$MLA', 'park'], ['$MLA', 'WIL'],
  ['$MWS', 'cbd'], ['$MWS', 'museumHill'], ['$MWS', 'westlands'], ['$MWS', 'gigiri'], ['$MKI', 'westlands'], ['$MKI', 'kiambu'], ['$MTH', 'cbd'],
  ['$MTH', 'thika'], ['$MTH', 'donyoSabuk'], ['$CMR', 'railways'], ['$CMR', 'jkia'], ['$KIT', 'cbd'], ['$KIT', 'kitengela'], ['$MAG', 'ngong'],
  ['$MAG', 'magadi'], ['$SG', 'park'], ['$SG', 'AMB'], ['$SG', 'TSA'], ['$SG', 'coast'], ['$NAI', 'cbd'], ['$NAI', 'riftEscarpment'],
  ['$NAI', 'naivasha'], ['$NAK', 'cbd'], ['$NAK', 'nakuru'], ['$NYE', 'cbd'], ['$NYE', 'laikipia'], ['$SAF', 'WIL'], ['$SAF', 'MMA'],
  ['$SAF', 'SAM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
