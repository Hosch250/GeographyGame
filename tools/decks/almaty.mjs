// Almaty destination deck (Grand Tour plan). City deck under Kazakhstan. Not balanced yet.
// Day trips leave from the airport or from Sayran bus station; the mountain road climbs from Medeu.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AlmatyDeck',
  title: 'Almaty',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.67, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  cityCentre: [
    ['PAN', 'Panfilov Park', 0.5, 4],
    ['ZEN', 'Zenkov Cathedral', 0.5, 4],
    ['MIL', 'Museum of Folk Musical Instruments', 0.5, 4],
    ['GRE', 'Green Bazaar', 0.5, 4, 'am'],
    ['CEN', 'Central Mosque', 0.5, 4],
    ['ARB', 'Arbat pedestrian street', 0.5, 4],
    ['REP', 'Republic Square', 0.5, 4],
    ['IND', 'Independence Monument', 0.5, 4],
    ['CSM', 'Central State Museum', 0.5, 4],
    ['KAS', 'Kasteyev State Museum of Arts', 0.5, 4],
    ['ABA', 'Abai Opera', 0.5, 4, 'pm'],
    ['MET', 'Almaty Metro stations', 0.5, 3],
    ['SAT', 'Satpayev metro mosaics', 0.5, 4],
    ['FIR', 'First President\'s Park', 0.5, 4],
    ['BOT', 'Botanical Garden', 0.5, 4],
    ['CFE', 'Café culture', 0.5, 4],
  ],
  foodAndNights: [
    ['BES', 'Beshbarmak', 0.5, 3],
    ['PLO', 'Plov', 0.5, 3],
    ['KUM', 'Kumis and shubat', 0.5, 3],
    ['HOR', 'Horse meat sausage', 0.5, 3],
    ['APP', 'Aport apples', 0.5, 3],
    ['BAR', 'Bar crawl', 0.5, 3, 'pm'],
    ['BAN', 'Arasan Baths', 0.5, 3],
  ],
  mountainsAboveTown: [
    ['KOK', 'Kok-Tobe', 0.5, 4, 'pm'],
    ['MED', 'Medeu skating rink', 0.5, 4],
    ['SHY', 'Shymbulak ski resort', 1, 3],
    ['TAL', 'Talgar Pass', 1, 3],
    ['FUR', 'Furmanov peak hike', 1, 4],
    ['BAL', 'Big Almaty Lake', 1, 4],
    ['OBS', 'Tien Shan Observatory', 0.5, 3],
    ['KIM', 'Kimasarovka gorge', 0.5, 3],
    ['BUT', 'Butakovka waterfall', 0.5, 4],
  ],
  dayTrips: [
    ['CHA', 'Charyn Canyon', 1, 4],
    ['VOC', 'Valley of Castles', 0.5, 4],
    ['KOL', 'Kolsai Lakes', 1, 4],
    ['KAI', 'Kaindy Lake sunken forest', 1, 4],
    ['ALT', 'Altyn-Emel singing dunes', 1, 4],
    ['TAM', 'Tamgaly petroglyphs', 1, 3],
    ['ISS', 'Issyk Lake', 1, 4],
    ['TUR', 'Turgen waterfalls', 1, 4],
    ['ASS', 'Assy Plateau', 1, 4],
    ['BAS', 'Barskoon, Issyk-Kul', 1, 4],
    ['KAP', 'Kapchagay reservoir', 1, 4],
    ['ALA', 'Ala-Archa, Kyrgyzstan', 1, 4],
    ['BIS', 'Bishkek', 1, 4],
    ['TUA', 'Turkistan mausoleum', 1, 4],
    ['AST', 'Astana', 1, 4],
    ['BAI', 'Baiterek Tower', 0.5, 4],
    ['BAY', 'Baikonur launch viewing', 1, 4],
    ['ALM', 'Almaty Airport', 0.5, 3],
  ],
  transport: [
    ['$MET', 'Metro', 0.5, 2],
    ['$GON', 'Kok-Tobe gondola', 0.5, 2],
    ['$TAL', 'Talgo train to Astana', 0.5, 3],
    ['$MIN', 'Marshrutka', 0.5, 3],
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
