// Alice Springs destination deck (Grand Tour plan). City deck under Australia. Not balanced yet.
// The West MacDonnells run west from town; Uluru and Kings Canyon are a long drive or a flight from Ayers Rock Airport.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AlicespringsDeck',
  title: 'Alice Springs',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.95, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  town: [
    ['ANZ', 'Anzac Hill at sunset', 0.5, 1, 'pm'],
    ['TOD', 'Todd Mall art galleries', 0.5, 2],
    ['ART', 'Araluen Arts Centre', 0.5, 2],
    ['TEL', 'Telegraph Station', 0.5, 2],
    ['RFD', 'Royal Flying Doctor Service', 0.5, 2],
    ['SOA', 'School of the Air', 0.5, 2],
    ['REP', 'Reptile Centre', 0.5, 2],
    ['KAN', 'Kangaroo Sanctuary', 0.5, 1, 'pm'],
    ['DES', 'Alice Springs Desert Park', 0.5, 1, 'am'],
    ['BUS', 'Bush tucker tour', 0.5, 2],
    ['CAM', 'Camel ride', 0.5, 2],
    ['BAL', 'Hot-air balloon at dawn', 0.5, 1, 'am'],
    ['STA', 'Earth Sanctuary stargazing', 0.5, 1, 'pm'],
    ['PUB', 'Outback pub', 0.5, 1, 'pm'],
    ['ASP', 'Alice Springs Airport', 0.5, 2],
    ['OLD', 'Old Hartley Street School', 0.5, 2],
    ['ADE', 'Adelaide House', 0.5, 2],
    ['YUR', 'Yubu Napa gallery', 0.5, 2],
    ['NAT', 'National Road Transport Hall of Fame', 0.5, 2],
    ['TOD2', 'Todd River bed walk', 0.5, 2],
    ['OLI', 'Olive Pink Botanic Garden', 0.5, 2],
    ['GHS', 'Ghan Heritage Museum', 0.5, 2],
    ['CAS', 'Casino night', 0.5, 2],
  ],
  westMacdonnellRanges: [
    ['SIM', 'Simpsons Gap', 0.5, 2],
    ['STD', 'Standley Chasm', 0.5, 1],
    ['ELL', 'Ellery Creek Big Hole', 0.5, 1],
    ['SER', 'Serpentine Gorge', 0.5, 1],
    ['OCH', 'Ochre Pits', 0.5, 1],
    ['ORM', 'Ormiston Gorge', 1, 1],
    ['GLE', 'Glen Helen Gorge', 0.5, 1],
    ['RED', 'Redbank Gorge', 1, 1],
    ['MTS', 'Mount Sonder sunrise', 1, 1],
    ['LAR', 'Larapinta Trail section', 1, 1],
    ['JAY', 'Jay Creek', 0.5, 1],
    ['BIR', 'Birthday Waterhole', 0.5, 1],
  ],
  eastMacdonnellRanges: [
    ['EMI', 'Emily and Jessie Gaps', 0.5, 1],
    ['COR', 'Corroboree Rock', 0.5, 1],
    ['TRE', 'Trephina Gorge', 1, 1],
    ['NDH', 'N\'Dhala Gorge petroglyphs', 1, 1],
    ['ARL', 'Arltunga gold town', 1, 1],
    ['JES', 'Jessie Gap picnic', 0.5, 1],
    ['RUS', 'Ross River Resort', 0.5, 1],
  ],
  south: [
    ['RAI', 'Rainbow Valley', 1, 1],
    ['HER', 'Hermannsburg', 1, 1],
    ['PAL', 'Palm Valley', 1, 1],
    ['FIN', 'Finke Gorge', 1, 1],
    ['CHA', 'Chambers Pillar', 1, 1],
    ['HEN', 'Henbury Meteorite Craters', 1, 1],
    ['STU', 'Stuart\'s Well camel farm', 0.5, 1],
    ['AIC', 'Ewaninga rock carvings', 0.5, 1],
  ],
  uluruAndKataTjuta: [
    ['ULU', 'Uluru base walk', 1, 2],
    ['ULS', 'Uluru at sunset', 0.5, 1, 'pm'],
    ['ULR', 'Uluru at sunrise', 0.5, 1, 'am'],
    ['FOL', 'Field of Light', 0.5, 1, 'pm'],
    ['CUL', 'Cultural Centre', 0.5, 1],
    ['KAT', 'Kata Tjuta, Valley of the Winds', 1, 1],
    ['SDD', 'Sounds of Silence dinner', 0.5, 1, 'pm'],
    ['HEL', 'Helicopter over Uluru', 0.5, 1],
    ['KCN', 'Kings Canyon Rim Walk', 1, 2],
    ['GAR', 'Garden of Eden', 0.5, 2],
    ['MUT', 'Mutitjulu waterhole', 0.5, 1],
    ['CAM2', 'Camel ride at Uluru', 0.5, 1],
    ['MAR', 'Maruku Arts dot-painting class', 0.5, 1],
  ],
  north: [
    ['DEV', 'Devils Marbles', 1, 1],
    ['TEN', 'Tennant Creek', 1, 1],
    ['AYR', 'Ayers Rock Airport', 0.5, 2],
  ],
  transport: [
    ['$SHT', 'Town shuttle', 0.5, 2],
    ['$BIK', 'Bike path to Simpsons Gap', 0.5, 1],
    ['$WMS', 'West MacDonnell shuttle', 0.5, 2],
    ['$EMT', 'East MacDonnell tour', 0.5, 1],
    ['$SST', 'South Stuart Highway coach', 0.5, 1],
    ['$4WD', '4WD to Palm Valley', 0.5, 1],
    ['$UCO', 'Coach to Uluru', 0.5, 1],
    ['$RES', 'Ayers Rock Resort shuttle', 0.5, 1],
    ['$FLT', 'Flight to Ayers Rock', 0.5, 1],
    ['$GHN', 'The Ghan north', 0.5, 1],
  ],
};

export const links = [
  // town
  ['ASP', 'town'], ['ANZ', 'TEL'], ['DES', 'SIM'], ['BAL', 'ASP'],
  // the West MacDonnells
  ['SIM', 'STD'], ['STD', 'ELL'], ['ELL', 'SER'], ['SER', 'OCH'], ['OCH', 'ORM'], ['ORM', 'GLE'], ['GLE', 'RED'],
  ['RED', 'MTS'], ['LAR', 'TEL'],
  // the East MacDonnells
  ['EMI', 'ANZ'], ['EMI', 'COR'], ['COR', 'TRE'], ['TRE', 'NDH'], ['NDH', 'ARL'], ['ARL', 'ASP'], ['NDH', 'ASP'],
  // the south
  ['RAI', 'ASP'], ['HER', 'GLE'], ['HER', 'PAL'], ['PAL', 'FIN'], ['FIN', 'HER'], ['CHA', 'RAI'], ['HEN', 'KCN'],
  // Uluru and Kata Tjuta
  ['uluruAndKataTjuta', 'AYR'], ['KCN', 'GAR'], ['HEN', 'ULU'],
  // the Stuart Highway north
  ['DEV', 'ASP'], ['TEN', 'DEV'],
  // transport
  
  // retune: transport lines and new links
  ['$SHT', 'town'], ['$BIK', 'TEL'], ['$BIK', 'ANZ'], ['$BIK', 'SIM'], ['$BIK', 'JAY'], ['$BIK', 'TOD2'], ['$WMS', 'TOD'],
  ['$WMS', 'westMacdonnellRanges'], ['$EMT', 'TOD'], ['$EMT', 'eastMacdonnellRanges'], ['$SST', 'ASP'], ['$SST', 'STU'], ['$SST', 'AIC'], ['$SST', 'RAI'],
  ['$SST', 'HEN'], ['$4WD', 'TOD'], ['$4WD', 'HER'], ['$4WD', 'PAL'], ['$4WD', 'FIN'], ['$4WD', 'CHA'], ['$UCO', 'TOD'],
  ['$UCO', 'KCN'], ['$UCO', 'GAR'], ['$UCO', 'ULU'], ['$UCO', 'AYR'], ['$RES', 'AYR'], ['$RES', 'uluruAndKataTjuta'], ['$FLT', 'ASP'],
  ['$FLT', 'AYR'], ['$GHN', 'GHS'], ['$GHN', 'TEN'], ['$GHN', 'DEV'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
