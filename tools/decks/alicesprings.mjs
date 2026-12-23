// Alice Springs destination deck (Grand Tour plan). City deck under Australia. Not balanced yet.
// The West MacDonnells run west from town; Uluru and Kings Canyon are a long drive or a flight from Ayers Rock Airport.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AlicespringsDeck',
  title: 'Alice Springs',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.74, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  town: [
    ['ANZ', 'Anzac Hill at sunset', 0.5, 2, 'pm'],
    ['TOD', 'Todd Mall art galleries', 0.5, 2],
    ['ART', 'Araluen Arts Centre', 0.5, 2],
    ['TEL', 'Telegraph Station', 0.5, 2],
    ['RFD', 'Royal Flying Doctor Service', 0.5, 2],
    ['SOA', 'School of the Air', 0.5, 2],
    ['REP', 'Reptile Centre', 0.5, 2],
    ['KAN', 'Kangaroo Sanctuary', 0.5, 2, 'pm'],
    ['DES', 'Alice Springs Desert Park', 0.5, 2, 'am'],
    ['BUS', 'Bush tucker tour', 0.5, 2],
    ['CAM', 'Camel ride', 0.5, 2],
    ['BAL', 'Hot-air balloon at dawn', 0.5, 2, 'am'],
    ['STA', 'Earth Sanctuary stargazing', 0.5, 2, 'pm'],
    ['PUB', 'Outback pub', 0.5, 2, 'pm'],
    ['ASP', 'Alice Springs Airport', 0.5, 2],
  ],
  westMacdonnellRanges: [
    ['SIM', 'Simpsons Gap', 0.5, 2],
    ['STD', 'Standley Chasm', 0.5, 2],
    ['ELL', 'Ellery Creek Big Hole', 0.5, 2],
    ['SER', 'Serpentine Gorge', 0.5, 2],
    ['OCH', 'Ochre Pits', 0.5, 2],
    ['ORM', 'Ormiston Gorge', 1, 2],
    ['GLE', 'Glen Helen Gorge', 0.5, 2],
    ['RED', 'Redbank Gorge', 1, 2],
    ['MTS', 'Mount Sonder sunrise', 1, 2],
    ['LAR', 'Larapinta Trail section', 1, 2],
  ],
  eastMacdonnellRanges: [
    ['EMI', 'Emily and Jessie Gaps', 0.5, 2],
    ['COR', 'Corroboree Rock', 0.5, 1],
    ['TRE', 'Trephina Gorge', 1, 2],
    ['NDH', 'N\'Dhala Gorge petroglyphs', 1, 2],
    ['ARL', 'Arltunga gold town', 1, 2],
  ],
  south: [
    ['RAI', 'Rainbow Valley', 1, 2],
    ['HER', 'Hermannsburg', 1, 2],
    ['PAL', 'Palm Valley', 1, 2],
    ['FIN', 'Finke Gorge', 1, 2],
    ['CHA', 'Chambers Pillar', 1, 2],
    ['HEN', 'Henbury Meteorite Craters', 1, 2],
  ],
  uluruAndKataTjuta: [
    ['ULU', 'Uluru base walk', 1, 2],
    ['ULS', 'Uluru at sunset', 0.5, 2, 'pm'],
    ['ULR', 'Uluru at sunrise', 0.5, 2, 'am'],
    ['FOL', 'Field of Light', 0.5, 2, 'pm'],
    ['CUL', 'Cultural Centre', 0.5, 2],
    ['KAT', 'Kata Tjuta, Valley of the Winds', 1, 2],
    ['SDD', 'Sounds of Silence dinner', 0.5, 2, 'pm'],
    ['HEL', 'Helicopter over Uluru', 0.5, 2],
    ['KCN', 'Kings Canyon Rim Walk', 1, 2],
    ['GAR', 'Garden of Eden', 0.5, 2],
  ],
  north: [
    ['DEV', 'Devils Marbles', 1, 1],
    ['TEN', 'Tennant Creek', 1, 1],
    ['AYR', 'Ayers Rock Airport', 0.5, 2],
  ],
  transport: [
    ['$GHN', 'The Ghan', 0.5, 1],
    ['$CAR', '4x4 rental', 0.5, 2],
    ['$COA', 'Coach to Uluru', 0.5, 2],
    ['$FLT', 'Scenic flight', 0.5, 2],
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
  ['$GHN', 'ASP'], ['$GHN', 'TEN'], ['$GHN', 'DEV'], ['$CAR', 'ASP'], ['$CAR', 'ORM'], ['$CAR', 'KCN'],
  ['$CAR', 'ULU'], ['$CAR', 'PAL'], ['$CAR', 'TRE'], ['$COA', 'ASP'], ['$COA', 'ULU'], ['$COA', 'KCN'],
  ['$COA', 'AYR'], ['$FLT', 'ASP'], ['$FLT', 'AYR'], ['$FLT', 'ULU'], ['$FLT', 'KCN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
