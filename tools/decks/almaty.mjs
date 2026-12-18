// Almaty destination deck (Grand Tour plan). City deck under Kazakhstan. Not balanced yet.
// Day trips leave from the airport or from Sayran bus station; the mountain road climbs from Medeu.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AlmatyDeck',
  title: 'Almaty',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  cityCentre: [
    ['PAN', 'Panfilov Park', 0.5, 2],
    ['ZEN', 'Zenkov Cathedral', 0.5, 2],
    ['MIL', 'Museum of Folk Musical Instruments', 0.5, 2],
    ['GRE', 'Green Bazaar', 0.5, 2, 'am'],
    ['CEN', 'Central Mosque', 0.5, 2],
    ['ARB', 'Arbat pedestrian street', 0.5, 2],
    ['REP', 'Republic Square', 0.5, 2],
    ['IND', 'Independence Monument', 0.5, 2],
    ['CSM', 'Central State Museum', 0.5, 2],
    ['KAS', 'Kasteyev State Museum of Arts', 0.5, 2],
    ['ABA', 'Abai Opera', 0.5, 2, 'pm'],
    ['MET', 'Almaty Metro stations', 0.5, 2],
    ['SAT', 'Satpayev metro mosaics', 0.5, 2],
    ['FIR', 'First President\'s Park', 0.5, 2],
    ['BOT', 'Botanical Garden', 0.5, 2],
    ['CFE', 'Café culture', 0.5, 2],
  ],
  foodAndNights: [
    ['BES', 'Beshbarmak', 0.5, 2],
    ['PLO', 'Plov', 0.5, 2],
    ['KUM', 'Kumis and shubat', 0.5, 2],
    ['HOR', 'Horse meat sausage', 0.5, 2],
    ['APP', 'Aport apples', 0.5, 2],
    ['BAR', 'Bar crawl', 0.5, 2, 'pm'],
    ['BAN', 'Arasan Baths', 0.5, 2],
  ],
  mountainsAboveTown: [
    ['KOK', 'Kok-Tobe', 0.5, 2, 'pm'],
    ['MED', 'Medeu skating rink', 0.5, 2],
    ['SHY', 'Shymbulak ski resort', 1, 2],
    ['TAL', 'Talgar Pass', 1, 2],
    ['FUR', 'Furmanov peak hike', 1, 2],
    ['BAL', 'Big Almaty Lake', 1, 2],
    ['OBS', 'Tien Shan Observatory', 0.5, 2],
    ['KIM', 'Kimasarovka gorge', 0.5, 2],
    ['BUT', 'Butakovka waterfall', 0.5, 2],
  ],
  dayTrips: [
    ['CHA', 'Charyn Canyon', 1, 2],
    ['VOC', 'Valley of Castles', 0.5, 2],
    ['KOL', 'Kolsai Lakes', 1, 2],
    ['KAI', 'Kaindy Lake sunken forest', 1, 2],
    ['ALT', 'Altyn-Emel singing dunes', 1, 2],
    ['TAM', 'Tamgaly petroglyphs', 1, 2],
    ['ISS', 'Issyk Lake', 1, 2],
    ['TUR', 'Turgen waterfalls', 1, 2],
    ['ASS', 'Assy Plateau', 1, 2],
    ['BAS', 'Barskoon, Issyk-Kul', 1, 2],
    ['KAP', 'Kapchagay reservoir', 1, 2],
    ['ALA', 'Ala-Archa, Kyrgyzstan', 1, 2],
    ['BIS', 'Bishkek', 1, 2],
    ['TUA', 'Turkistan mausoleum', 1, 2],
    ['AST', 'Astana', 1, 2],
    ['BAI', 'Baiterek Tower', 0.5, 2],
    ['BAY', 'Baikonur launch viewing', 1, 2],
    ['ALM', 'Almaty Airport', 0.5, 2],
  ],
  transport: [
    ['$MET', 'Metro', 0.5, 2],
    ['$GON', 'Kok-Tobe gondola', 0.5, 2],
    ['$TAL', 'Talgo train to Astana', 0.5, 2],
    ['$MIN', 'Marshrutka', 0.5, 2],
  ],
};

export const links = [
  // the city centre
  ['PAN', 'ZEN'], ['PAN', 'MIL'], ['GRE', 'ZEN'], ['GRE', 'CEN'], ['ARB', 'REP'], ['REP', 'IND'], ['CSM', 'REP'],
  ['KAS', 'ABA'], ['ABA', 'ARB'], ['FIR', 'BOT'], ['CFE', 'ARB'], ['MET', 'SAT'],
  // food and nights
  ['BES', 'GRE'], ['PLO', 'GRE'], ['KUM', 'GRE'], ['HOR', 'GRE'], ['APP', 'GRE'], ['BAR', 'ARB'], ['BAN', 'ARB'],
  // the mountains
  ['KOK', 'REP'], ['MED', 'KOK'], ['MED', 'SHY'], ['SHY', 'TAL'], ['MED', 'FUR'], ['BAL', 'OBS'], ['KIM', 'BAL'],
  ['BUT', 'MED'],
  // day trips
  ['ALM', 'REP'], ['ALM', 'GRE'], ['CHA', 'VOC'], ['KOL', 'KAI'], ['KAI', 'CHA'], ['ALT', 'KAP'], ['TAM', 'KAP'],
  ['TUR', 'ISS'], ['ASS', 'TUR'], ['ALM', 'dayTrips'], ['BIS', 'ALA'], ['BAI', 'AST'], ['TUA', 'AST'], ['BAS', 'KOL'],
  // transport
  ['$MET', 'ARB'], ['$MET', 'REP'], ['$MET', 'SAT'], ['$MET', 'MET'], ['$MET', 'ABA'], ['$MET', 'CEN'],
  ['$GON', 'KOK'], ['$GON', 'REP'], ['$GON', 'PAN'], ['$TAL', 'ALM'], ['$TAL', 'AST'], ['$TAL', 'TUA'],
  ['$TAL', 'BIS'], ['$MIN', 'GRE'], ['$MIN', 'MED'], ['$MIN', 'BAL'], ['$MIN', 'CHA'], ['$MIN', 'KAP'],
  ['$MIN', 'ISS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
