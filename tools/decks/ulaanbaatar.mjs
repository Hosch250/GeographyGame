// Ulaanbaatar destination deck (Grand Tour plan). City deck under Mongolia. Not balanced yet.
// Day trips leave from the Dragon bus station, the train station for the Trans-Mongolian, or Chinggis Khaan Airport (ULN).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UlaanbaatarDeck',
  title: 'Ulaanbaatar',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.3 (mean 0.83, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['VPP', 'Political Persecution Museum', 0.5, 2],
    ['IIM', 'International Intellectual Museum', 0.5, 2],
    ['BEA', 'Beatles monument', 0.5, 2],
    ['SEO', 'Seoul Street bars', 0.5, 2],
    ['CSH', 'Cashmere factory shop', 0.5, 2],
    ['DAS', 'Dashchoilin Monastery', 0.5, 2],
    ['TAS', 'Tasgany Ovoo lookout', 0.5, 2],
    ['KBB', 'Khan Brau beer garden', 0.5, 2],
    ['TSU', 'Tsuivan noodles', 0.5, 2],
    ['MKH', 'Morin khuur concert', 0.5, 2],
    ['THR', 'Throat-singing lesson', 0.5, 2],
    ['MCL', 'Mongolian script calligraphy', 0.5, 2],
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
    ['C13', '13th Century Complex', 0.5, 2],
    ['ZUU', 'Zuunmod town', 0.5, 2],
    ['KHR', 'Khorkhog cooking', 0.5, 2],
    ['WRT', 'Wrestling training', 0.5, 2],
  ],
  centralMongolia: [
    ['KHA', 'Kharkhorin and Erdene Zuu Monastery', 1, 1],
    ['ORK', 'Orkhon Valley', 1, 1],
    ['ORW', 'Orkhon waterfall', 1, 2],
    ['TSE', 'Tsenkher hot springs', 1, 1],
    ['TUV', 'Tövkhön Monastery', 1, 1],
    ['TTL', 'Terkhiin Tsagaan Lake', 1, 1],
    ['KMU', 'Kharkhorin Museum', 0.5, 1],
  ],
  gobi: [
    ['KHB', 'Khongoryn Els singing dunes', 1, 1],
    ['FLA', 'Flaming Cliffs', 1, 1],
    ['YOL', 'Yolyn Am ice canyon', 1, 1],
    ['CAM', 'Bactrian camel trek', 1, 1],
    ['TSA', 'Tsagaan Suvarga White Stupa', 1, 1],
    ['BAY', 'Bayanzag dinosaur fossils', 1, 2],
    ['DAL', 'Dalanzadgad', 0.5, 2],
  ],
  northAndWest: [
    ['LAK', 'Lake Khövsgöl', 1, 1],
    ['REI', 'Tsaatan reindeer herders', 1, 1],
    ['ALT', 'Altai eagle festival', 1, 1],
    ['AMA', 'Amarbayasgalant Monastery', 1, 1],
    ['ULN', 'Chinggis Khaan Airport', 0.5, 2],
    ['KHT', 'Khatgal village', 0.5, 1],
  ],
  transport: [
    ['$FLT', 'Domestic flight', 0.5, 1],
    ['$AIR', 'Airport bus', 0.5, 1],
    ['$TRL', 'Bus to Terelj', 0.5, 1],
    ['$CHG', 'Bus to the Chinggis statue', 0.5, 1],
    ['$ZUU', 'Bus to Zuunmod', 0.5, 1],
    ['$HUS', 'Jeep west to Hustai', 0.5, 1],
    ['$KHA', 'Bus to Kharkhorin', 0.5, 1],
    
    ['$DAL', 'Bus to Dalanzadgad', 0.5, 1],
    ['$GOB', 'Jeep across the Gobi', 0.5, 1],
    ['$TSB', 'Train north to Darkhan', 0.5, 1],
    ['$MUR', 'Bus to Khövsgöl', 0.5, 1],
    ['$REI', 'Jeep to the reindeer herders', 0.5, 1],
    ['$GAB', 'Jeep east to Gun-Galuut', 0.5, 1],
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
  ['$FLT', 'ULN'], ['$FLT', 'LAK'], ['$FLT', 'ALT'], ['$FLT', 'BAY'], 
  // retune: transport lines and new links
  ['$AIR', 'ULN'], ['$AIR', 'SUK'], ['$TRL', 'SUK'], ['$TRL', 'TER'], ['$TRL', 'TUR'], ['$TRL', 'ARY'], ['$TRL', 'HOR'],
  ['$CHG', 'SUK'], ['$CHG', 'CHG'], ['$CHG', 'C13'], ['$ZUU', 'SUK'], ['$ZUU', 'ZUU'], ['$ZUU', 'MAN'], ['$ZUU', 'BKM'],
  ['$HUS', 'SUK'], ['$HUS', 'HUS'], ['$HUS', 'ELS'], ['$KHA', 'SUK'], ['$KHA', 'ELS'], ['$KHA', 'KHA'], ['$KHA', 'KMU'],
  ['$DAL', 'SUK'], ['$DAL', 'DAL'], ['$GOB', 'DAL'], ['$GOB', 'YOL'], ['$GOB', 'KHB'], ['$GOB', 'FLA'], ['$GOB', 'BAY'],
  ['$GOB', 'TSA'], ['$GOB', 'CAM'], ['$TSB', 'SUK'], ['$TSB', 'AMA'], ['$MUR', 'SUK'], ['$MUR', 'LAK'], ['$MUR', 'KHT'],
  ['$REI', 'KHT'], ['$REI', 'REI'], ['$GAB', 'SUK'], ['$GAB', 'GAB'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
