// Kigali destination deck (Grand Tour plan). City deck under Rwanda. Not balanced yet.
// Day trips leave from Kigali Airport (KGL) or the Nyabugogo bus park; the Volcanoes helicopter leaves KGL.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KigaliDeck',
  title: 'Kigali',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.85, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  city: [
    ['MEM', 'Kigali Genocide Memorial', 0.5, 2],
    ['CAM', 'Campaign Against Genocide Museum', 0.5, 2],
    ['KCC', 'Kigali Convention Centre', 0.5, 2],
    ['KIM', 'Kimironko Market', 0.5, 2, 'am'],
    ['CAP', 'Caplaki craft village', 0.5, 2],
    ['NYA', 'Nyamirambo walking tour', 0.5, 2],
    ['NWC', 'Nyamirambo Women\'s Center', 0.5, 2],
    ['INE', 'Inema Arts Center', 0.5, 2],
    ['NIY', 'Niyo Art Gallery', 0.5, 2],
    ['KAN', 'Kandt House Museum', 0.5, 2],
    ['MAT', 'Mount Kigali', 0.5, 2, 'am'],
    ['REB', 'Rebero hill views', 0.5, 2, 'pm'],
    ['NYR', 'Nyarutarama Lake trail', 0.5, 2],
    ['CAR', 'Car-free day', 0.5, 2, 'am'],
    ['UMU', 'Umuganda community work', 0.5, 2, 'am'],
    ['COF', 'Question Coffee', 0.5, 2],
    ['BRO', 'Brochettes and Primus', 0.5, 2, 'pm'],
    ['ISO', 'Isombe and ugali', 0.5, 2],
    ['MUS', 'Live music night', 0.5, 2, 'pm'],
    ['BAS', 'BK Arena basketball', 0.5, 2, 'pm'],
    ['KGL', 'Kigali Airport', 0.5, 2],
    ['RAM', 'Rwanda Art Museum', 0.5, 2],
    ['GRM', 'Nyamirambo Green Mosque', 0.5, 2],
    ['HEA', 'Heaven restaurant terrace', 0.5, 2],
    ['BEL', 'Belgian peacekeepers memorial', 0.5, 2],
    ['IVK', 'Ivuka Arts', 0.5, 2],
    ['INZ', 'Inzora Rooftop Café', 0.5, 2],
    ['IMI', 'Imigongo art workshop', 0.5, 2],
    ['NYD', 'Nyandungu Eco-Park', 0.5, 2],
    ['KCT', 'Kigali City Tower', 0.5, 2],
    ['NBG', 'Nyabugogo market', 0.5, 2],
    ['KCZ', 'Car-free zone', 0.5, 2],
    ['BBE', 'Banana beer tasting', 0.5, 2],
  ],
  south: [
    ['NYZ', 'Nyanza King\'s Palace and the inyambo cows', 1, 1],
    ['ETH', 'Ethnographic Museum, Huye', 1, 1],
    ['NYU', 'Nyungwe chimpanzees', 1, 1],
    ['CNP', 'Nyungwe canopy walk', 1, 1],
    ['MUR', 'Murambi memorial', 1, 1],
    ['NYM', 'Ntarama and Nyamata churches', 0.5, 1],
    ['TEA', 'Gisakura tea estate', 1, 1],
    ['HUY', 'Huye town', 0.5, 1],
  ],
  lakeKivu: [
    ['GIS', 'Gisenyi beach', 1, 1],
    ['KIB', 'Kibuye islands', 1, 1],
    ['NAP', 'Napoleon\'s Island bats', 1, 1],
    ['CAN', 'Kivu canoe', 1, 1],
    ['HOT', 'Rubavu hot springs', 0.5, 1],
    ['BRA', 'Bralirwa brewery', 0.5, 1],
    ['CNL', 'Congo Nile Trail', 1, 1],
    ['PBM', 'Petite Barrière market', 0.5, 1],
    ['KMC', 'Kibuye church memorial', 0.5, 1],
  ],
  volcanoes: [
    ['GOR', 'Mountain gorilla trek', 1, 1],
    ['GOL', 'Golden monkey trek', 1, 1],
    ['BIS', 'Mount Bisoke crater lake', 1, 2],
    ['KAR', 'Karisimbi', 1, 1],
    ['DFF', 'Dian Fossey\'s grave', 1, 2],
    ['IBY', 'Iby\'Iwacu cultural village', 1, 1],
    ['MUA', 'Musanze caves', 1, 2],
    ['TWN', 'Twin Lakes Burera and Ruhondo', 1, 1],
    ['MUM', 'Musanze market', 0.5, 1],
    ['BUH', 'Buhanga eco-park', 0.5, 2],
    ['RRC', 'Red Rocks cultural centre', 0.5, 1],
  ],
  east: [
    ['AKA', 'Akagera Big Five safari', 1, 1],
    ['AKB', 'Akagera boat on Lake Ihema', 1, 1],
    ['AKN', 'Akagera night drive', 0.5, 1, 'pm'],
    ['MUH', 'Lake Muhazi lunch', 0.5, 1],
  ],
  nyungwe: [
    ['UWI', 'Uwinka visitor centre', 0.5, 1],
  ],
  murambi: [
    ['NYG', 'Nyamagabe town', 0.5, 1],
  ],
  transport: [
    ['$MOT', 'Moto taxi', 0.5, 2],
    ['$VOL', 'Bus to Musanze', 0.5, 2],
    ['$RUB', 'Bus to Rubavu', 0.5, 2],
    ['$KAR', 'Bus to Karongi', 0.5, 2],
    ['$HUY', 'Bus to Huye', 0.5, 2],
    ['$AKA', 'Safari drive to Akagera', 0.5, 2],
    ['$FKA', 'Flight to Kamembe', 0.5, 1],
  ],
};

export const links = [
  // the city
  ['MEM', 'KCC'], ['KCC', 'CAM'], ['CAM', 'KAN'], ['KAN', 'NYA'], ['NYA', 'NWC'], ['NYA', 'MAT'], ['MAT', 'REB'],
  ['KIM', 'CAP'], ['KIM', 'INE'], ['INE', 'NIY'], ['NIY', 'KCC'], ['NYR', 'KIM'], ['KCC', 'KGL'], ['COF', 'KCC'],
  ['BRO', 'NYA'], ['ISO', 'KIM'], ['MUS', 'NYA'], ['BAS', 'KIM'], ['CAR', 'KCC'], ['UMU', 'NYA'], ['REB', 'NYM'],
  // the south
  ['NYM', 'NYZ'], ['NYZ', 'ETH'], ['ETH', 'MUR'], ['MUR', 'NYU'], ['NYU', 'CNP'], ['CNP', 'TEA'],
  // Lake Kivu
  ['TEA', 'KIB'], ['KIB', 'NAP'], ['KIB', 'CAN'], ['KIB', 'CNL'], ['CNL', 'GIS'], ['GIS', 'HOT'], ['GIS', 'BRA'],
  // the volcanoes
  ['MUA', 'GOR'], ['GOR', 'GOL'], ['GOR', 'BIS'], ['BIS', 'DFF'], ['BIS', 'KAR'], ['IBY', 'MUA'], ['TWN', 'MUA'],
  ['GIS', 'MUA'], ['MUA', 'KIM'],
  // the east
  ['AKA', 'AKB'], ['AKA', 'AKN'], ['KGL', 'AKA'],
  // transport
  // retune: transport lines and new links
  ['$MOT', 'city'], ['$MOT', 'MUH'], ['$MOT', 'NYM'], ['$VOL', 'city'], ['$VOL', 'volcanoes'], ['$RUB', 'city'], ['$RUB', 'GIS'],
  ['$RUB', 'HOT'], ['$RUB', 'BRA'], ['$RUB', 'PBM'], ['$KAR', 'city'], ['$KAR', 'KIB'], ['$KAR', 'NAP'], ['$KAR', 'KMC'],
  ['$HUY', 'city'], ['$HUY', 'NYZ'], ['$HUY', 'ETH'], ['$HUY', 'HUY'], 
  ['$AKA', 'city'], ['$AKA', 'east'], 
  ['$FKA', 'KGL'], ['$FKA', 'TEA'],
  // retune: transport lines and new links
  ['UWI', 'NYU'], ['UWI', 'CNP'], ['$HUY', 'UWI'], ['NYG', 'MUR'], ['NYG', 'NYU'], ['$HUY', 'NYG'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['GIS', 'KIB'], ['GIS', 'NAP'], ['GIS', 'KMC'], ['HOT', 'KIB'], ['HOT', 'NAP'], ['HOT', 'KMC'], ['BRA', 'KIB'], ['BRA', 'NAP'],
  ['BRA', 'KMC'], ['PBM', 'KIB'], ['PBM', 'NAP'], ['PBM', 'KMC'], ['NYM', 'NYU'], ['NYM', 'CNP'], ['NYM', 'TEA'], ['NYM', 'MUR'],
  ['NYM', 'ETH'], ['NYM', 'HUY'], ['NYU', 'NYZ'], ['CNP', 'NYZ'], ['TEA', 'NYZ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
