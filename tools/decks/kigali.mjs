// Kigali destination deck (Grand Tour plan). City deck under Rwanda. Not balanced yet.
// Day trips leave from Kigali Airport (KGL) or the Nyabugogo bus park; the Volcanoes helicopter leaves KGL.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KigaliDeck',
  title: 'Kigali',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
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
  ],
  south: [
    ['NYZ', 'Nyanza King\'s Palace and the inyambo cows', 1, 2],
    ['ETH', 'Ethnographic Museum, Huye', 1, 2],
    ['NYU', 'Nyungwe chimpanzees', 1, 2],
    ['CNP', 'Nyungwe canopy walk', 1, 2],
    ['MUR', 'Murambi memorial', 1, 2],
    ['NYM', 'Ntarama and Nyamata churches', 0.5, 2],
    ['TEA', 'Gisakura tea estate', 1, 2],
  ],
  lakeKivu: [
    ['GIS', 'Gisenyi beach', 1, 2],
    ['KIB', 'Kibuye islands', 1, 2],
    ['NAP', 'Napoleon\'s Island bats', 1, 2],
    ['CAN', 'Kivu canoe', 1, 2],
    ['HOT', 'Rubavu hot springs', 0.5, 2],
    ['BRA', 'Bralirwa brewery', 0.5, 2],
    ['CNL', 'Congo Nile Trail', 1, 2],
  ],
  volcanoes: [
    ['GOR', 'Mountain gorilla trek', 1, 2],
    ['GOL', 'Golden monkey trek', 1, 2],
    ['BIS', 'Mount Bisoke crater lake', 1, 2],
    ['KAR', 'Karisimbi', 1, 2],
    ['DFF', 'Dian Fossey\'s grave', 1, 2],
    ['IBY', 'Iby\'Iwacu cultural village', 1, 2],
    ['MUA', 'Musanze caves', 1, 2],
    ['TWN', 'Twin Lakes Burera and Ruhondo', 1, 2],
  ],
  east: [
    ['AKA', 'Akagera Big Five safari', 1, 2],
    ['AKB', 'Akagera boat on Lake Ihema', 1, 2],
    ['AKN', 'Akagera night drive', 0.5, 2, 'pm'],
  ],
  transport: [
    ['$MOT', 'Moto taxi', 0.5, 2],
    ['$BUS', 'City bus', 0.5, 2],
    ['$CST', 'Coaster to the lakes', 0.5, 2],
    ['$FLT', 'Helicopter to Volcanoes', 0.5, 2],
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
  ['$MOT', 'KCC'], ['$MOT', 'NYA'], ['$MOT', 'KIM'], ['$MOT', 'MAT'], ['$MOT', 'MEM'], ['$MOT', 'REB'],
  ['$BUS', 'KCC'], ['$BUS', 'KIM'], ['$BUS', 'NYA'], ['$BUS', 'KGL'], ['$CST', 'NYA'], ['$CST', 'MUA'],
  ['$CST', 'GIS'], ['$CST', 'KIB'], ['$CST', 'NYZ'], ['$CST', 'ETH'], ['$FLT', 'KGL'], ['$FLT', 'MUA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
