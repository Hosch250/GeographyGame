// Ulaanbaatar destination deck (Grand Tour plan). City deck under Mongolia. Not balanced yet.
// Day trips leave from the Dragon bus station, the train station for the Trans-Mongolian, or Chinggis Khaan Airport (ULN).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UlaanbaatarDeck',
  title: 'Ulaanbaatar',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 4.9 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  city: [
    ['SUK', 'Sükhbaatar Square', 0.5, 4],
    ['GAN', 'Gandan Monastery', 0.5, 3, 'am'],
    ['CHO', 'Choijin Lama Temple Museum', 0.5, 4],
    ['BOG', 'Bogd Khan Winter Palace', 0.5, 4],
    ['NMM', 'National Museum of Mongolia', 0.5, 4],
    ['DIN', 'Central Museum of Mongolian Dinosaurs', 0.5, 4],
    ['ZAN', 'Zanabazar Fine Arts Museum', 0.5, 4],
    ['ZAI', 'Zaisan Memorial', 0.5, 3, 'pm'],
    ['STB', 'State Department Store', 0.5, 4],
    ['NAR', 'Naran Tuul black market', 0.5, 4],
    ['TUM', 'Tumen Ekh folk show and throat singing', 0.5, 3, 'pm'],
    ['KHO', 'Khuushuur', 0.5, 4],
    ['BUU', 'Buuz dumplings', 0.5, 4],
    ['AIR', 'Airag fermented mare\'s milk', 0.5, 4],
    ['HOT', 'Hot pot', 0.5, 3, 'pm'],
    ['NAA', 'Naadam opening ceremony', 0.5, 4],
    ['WRE', 'Naadam wrestling', 0.5, 4],
    ['ARC', 'Naadam archery', 0.5, 4],
    ['HRA', 'Naadam horse race', 0.5, 3, 'am'],
  ],
  nearTheCity: [
    ['CHG', 'Chinggis Khaan Equestrian Statue', 1, 4],
    ['TER', 'Terelj National Park', 1, 4],
    ['TUR', 'Turtle Rock', 0.5, 3],
    ['ARY', 'Aryapala meditation temple', 0.5, 3],
    ['GER', 'Nomad family ger stay', 1, 3],
    ['HOR', 'Horse riding on the steppe', 0.5, 3],
    ['EAG', 'Eagle hunter demonstration', 0.5, 3],
    ['ARH', 'Archery lesson', 0.5, 4],
    ['HUS', 'Hustai wild Przewalski\'s horses', 1, 4],
    ['BKM', 'Bogd Khan Mountain hike', 1, 4],
    ['MAN', 'Manzushir Monastery', 1, 4],
    ['GAB', 'Gun-Galuut reserve', 1, 3],
    ['ELS', 'Elsen Tasarkhai sand dunes', 1, 4],
  ],
  centralMongolia: [
    ['KHA', 'Kharkhorin and Erdene Zuu Monastery', 1, 3],
    ['ORK', 'Orkhon Valley', 1, 3],
    ['ORW', 'Orkhon waterfall', 1, 3],
    ['TSE', 'Tsenkher hot springs', 1, 3],
    ['TUV', 'Tövkhön Monastery', 1, 3],
    ['TTL', 'Terkhiin Tsagaan Lake', 1, 3],
  ],
  gobi: [
    ['KHB', 'Khongoryn Els singing dunes', 1, 3],
    ['FLA', 'Flaming Cliffs', 1, 3],
    ['YOL', 'Yolyn Am ice canyon', 1, 3],
    ['CAM', 'Bactrian camel trek', 1, 3],
    ['TSA', 'Tsagaan Suvarga White Stupa', 1, 3],
    ['BAY', 'Bayanzag dinosaur fossils', 1, 3],
  ],
  northAndWest: [
    ['LAK', 'Lake Khövsgöl', 1, 3],
    ['REI', 'Tsaatan reindeer herders', 1, 3],
    ['ALT', 'Altai eagle festival', 1, 3],
    ['AMA', 'Amarbayasgalant Monastery', 1, 3],
    ['ULN', 'Chinggis Khaan Airport', 0.5, 3],
  ],
  transport: [
    ['$TSB', 'Trans-Mongolian train', 0.5, 3],
    ['$JEE', 'Russian UAZ van', 0.5, 3],
    ['$FLT', 'Domestic flight', 0.5, 3],
    ['$BUS', 'City bus', 0.5, 3],
  ],
};

export const links = [
  // the city
  ['SUK', 'NMM'], ['NMM', 'CHO'], ['CHO', 'SUK'], ['SUK', 'ZAN'], ['ZAN', 'STB'], ['STB', 'GAN'], ['GAN', 'NAR'],
  ['SUK', 'DIN'], ['BOG', 'ZAI'], ['ZAI', 'SUK'], ['TUM', 'SUK'], ['KHO', 'NAR'], ['BUU', 'STB'], ['AIR', 'NAR'],
  ['HOT', 'STB'], ['NAA', 'SUK'], ['WRE', 'NAA'], ['ARC', 'NAA'], ['HRA', 'NAA'],
  // near the city
  ['SUK', 'CHG'], ['CHG', 'TER'], ['TER', 'TUR'], ['TUR', 'ARY'], ['TER', 'GER'], ['GER', 'HOR'], ['HOR', 'ARH'],
  ['EAG', 'GER'], ['ULN', 'HUS'], ['HUS', 'ELS'], ['ZAI', 'BKM'], ['BKM', 'MAN'], ['MAN', 'ULN'], ['GAB', 'CHG'],
  // central Mongolia
  ['ELS', 'KHA'], ['KHA', 'ORK'], ['ORK', 'ORW'], ['ORW', 'TUV'], ['KHA', 'TSE'], ['TSE', 'TTL'],
  // the Gobi
  ['ULN', 'TSA'], ['TSA', 'BAY'], ['BAY', 'FLA'], ['BAY', 'YOL'], ['YOL', 'KHB'], ['KHB', 'CAM'],
  // the north and west
  ['SUK', 'AMA'], ['TTL', 'LAK'], ['LAK', 'REI'],
  // transport
  ['$TSB', 'SUK'], ['$TSB', 'AMA'], ['$JEE', 'SUK'], ['$JEE', 'KHA'], ['$JEE', 'TSA'], ['$JEE', 'TER'],
  ['$JEE', 'LAK'], ['$FLT', 'ULN'], ['$FLT', 'LAK'], ['$FLT', 'ALT'], ['$FLT', 'BAY'], ['$BUS', 'SUK'],
  ['$BUS', 'GAN'], ['$BUS', 'ZAI'], ['$BUS', 'NAR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
