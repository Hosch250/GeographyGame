// Ulaanbaatar destination deck (Grand Tour plan). City deck under Mongolia. Not balanced yet.
// Day trips leave from the Dragon bus station, the train station for the Trans-Mongolian, or Chinggis Khaan Airport (ULN).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UlaanbaatarDeck',
  title: 'Ulaanbaatar',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  city: [
    ['SUK', 'Sükhbaatar Square', 0.5, 2],
    ['GAN', 'Gandan Monastery', 0.5, 2, 'am'],
    ['CHO', 'Choijin Lama Temple Museum', 0.5, 2],
    ['BOG', 'Bogd Khan Winter Palace', 0.5, 2],
    ['NMM', 'National Museum of Mongolia', 0.5, 2],
    ['DIN', 'Central Museum of Mongolian Dinosaurs', 0.5, 2],
    ['ZAN', 'Zanabazar Fine Arts Museum', 0.5, 2],
    ['ZAI', 'Zaisan Memorial', 0.5, 2, 'pm'],
    ['STB', 'State Department Store', 0.5, 2],
    ['NAR', 'Naran Tuul black market', 0.5, 2],
    ['TUM', 'Tumen Ekh folk show and throat singing', 0.5, 2, 'pm'],
    ['KHO', 'Khuushuur', 0.5, 2],
    ['BUU', 'Buuz dumplings', 0.5, 2],
    ['AIR', 'Airag fermented mare\'s milk', 0.5, 2],
    ['HOT', 'Hot pot', 0.5, 2, 'pm'],
    ['NAA', 'Naadam opening ceremony', 0.5, 2],
    ['WRE', 'Naadam wrestling', 0.5, 2],
    ['ARC', 'Naadam archery', 0.5, 2],
    ['HRA', 'Naadam horse race', 0.5, 2, 'am'],
  ],
  nearTheCity: [
    ['CHG', 'Chinggis Khaan Equestrian Statue', 1, 2],
    ['TER', 'Terelj National Park', 1, 2],
    ['TUR', 'Turtle Rock', 0.5, 2],
    ['ARY', 'Aryapala meditation temple', 0.5, 2],
    ['GER', 'Nomad family ger stay', 1, 2],
    ['HOR', 'Horse riding on the steppe', 0.5, 2],
    ['EAG', 'Eagle hunter demonstration', 0.5, 2],
    ['ARH', 'Archery lesson', 0.5, 2],
    ['HUS', 'Hustai wild Przewalski\'s horses', 1, 2],
    ['BKM', 'Bogd Khan Mountain hike', 1, 2],
    ['MAN', 'Manzushir Monastery', 1, 2],
    ['GAB', 'Gun-Galuut reserve', 1, 2],
    ['ELS', 'Elsen Tasarkhai sand dunes', 1, 2],
  ],
  centralMongolia: [
    ['KHA', 'Kharkhorin and Erdene Zuu Monastery', 1, 2],
    ['ORK', 'Orkhon Valley', 1, 2],
    ['ORW', 'Orkhon waterfall', 1, 2],
    ['TSE', 'Tsenkher hot springs', 1, 2],
    ['TUV', 'Tövkhön Monastery', 1, 2],
    ['TTL', 'Terkhiin Tsagaan Lake', 1, 2],
  ],
  gobi: [
    ['KHB', 'Khongoryn Els singing dunes', 1, 2],
    ['FLA', 'Flaming Cliffs', 1, 2],
    ['YOL', 'Yolyn Am ice canyon', 1, 2],
    ['CAM', 'Bactrian camel trek', 1, 2],
    ['TSA', 'Tsagaan Suvarga White Stupa', 1, 2],
    ['BAY', 'Bayanzag dinosaur fossils', 1, 2],
  ],
  northAndWest: [
    ['LAK', 'Lake Khövsgöl', 1, 2],
    ['REI', 'Tsaatan reindeer herders', 1, 2],
    ['ALT', 'Altai eagle festival', 1, 2],
    ['AMA', 'Amarbayasgalant Monastery', 1, 2],
    ['ULN', 'Chinggis Khaan Airport', 0.5, 2],
  ],
  transport: [
    ['$TSB', 'Trans-Mongolian train', 0.5, 2],
    ['$JEE', 'Russian UAZ van', 0.5, 2],
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$BUS', 'City bus', 0.5, 2],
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
