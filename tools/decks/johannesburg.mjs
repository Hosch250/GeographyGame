// Johannesburg destination deck (Grand Tour plan). City deck under South Africa. Not balanced yet.
// Day trips leave from O.R. Tambo (JNB) or the Gautrain at Sandton and Park Station; Kruger is a short flight.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'JohannesburgDeck',
  title: 'Johannesburg',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.72, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  innerCity: [
    ['CAR', 'Carlton Centre Top of Africa', 0.5, 3],
    ['MAB', 'Maboneng', 0.5, 3],
    ['ARC', 'Arts on Main Sunday market', 0.5, 1, 'am'],
    ['CON', 'Constitution Hill', 0.5, 3],
    ['NEW', 'Newtown and the Market Theatre', 0.5, 2, 'pm'],
    ['MAR', 'Mary Fitzgerald Square', 0.5, 3],
    ['BRA', 'Braamfontein\'s Neighbourgoods Market', 0.5, 2, 'am'],
    ['NEL', 'Nelson Mandela Bridge', 0.5, 3],
    ['GAN', 'Gandhi Square', 0.5, 3],
    ['STR', 'Street art walk', 0.5, 3],
    ['JAG', 'Johannesburg Art Gallery', 0.5, 3],
  ],
  soweto: [
    ['SOW', 'Soweto', 0.5, 3],
    ['VIL', 'Vilakazi Street', 0.5, 2],
    ['MAN', 'Mandela House', 0.5, 2],
    ['HPM', 'Hector Pieterson Memorial', 0.5, 2],
    ['ORL', 'Orlando Towers bungy', 0.5, 2],
    ['KAS', 'Kasi bike tour', 0.5, 2],
    ['SHB', 'Shebeen night', 0.5, 2, 'pm'],
    ['KOT', 'Kota sandwich', 0.5, 2],
  ],
  history: [
    ['APA', 'Apartheid Museum', 0.5, 2],
    ['LIL', 'Liliesleaf Farm', 0.5, 2],
    ['ORI', 'Origins Centre', 0.5, 1],
  ],
  northernSuburbs: [
    ['SAX', 'Sandton', 0.5, 3],
    ['NMS', 'Nelson Mandela Square', 0.5, 3],
    ['ROS', 'Rosebank art galleries', 0.5, 3],
    ['PAR', 'Parkhurst restaurants', 0.5, 2, 'pm'],
    ['MEL', 'Melville bars', 0.5, 1, 'pm'],
    ['ZOO', 'Johannesburg Zoo', 0.5, 2],
    ['BOT', 'Emmarentia Botanical Garden', 0.5, 3],
    ['WES', 'Westcliff ridge', 0.5, 2, 'pm'],
    ['GOL', 'Gold Reef City', 1, 3],
    ['LIO', 'Lion & Safari Park', 0.5, 3],
  ],
  foodAndSport: [
    ['BRI', 'Braai', 0.5, 2, 'pm'],
    ['PAP', 'Pap and chakalaka', 0.5, 2],
    ['SOC', 'FNB Stadium football', 0.5, 2, 'pm'],
    ['RUG', 'Ellis Park rugby', 0.5, 2, 'pm'],
  ],
  pretoria: [
    ['UNB', 'Union Buildings', 0.5, 2],
    ['VOO', 'Voortrekker Monument', 0.5, 2],
    ['FRP', 'Freedom Park', 0.5, 2],
    ['CHU', 'Church Square', 0.5, 2],
    ['JAC', 'Jacaranda season', 0.5, 2],
  ],
  dayTrips: [
    ['CRA', 'Cradle of Humankind', 1, 3],
    ['STE', 'Sterkfontein Caves', 0.5, 3],
    ['MAG', 'Magaliesberg balloon', 0.5, 2, 'am'],
    ['HAR', 'Hartbeespoort cableway', 0.5, 3],
    ['PIL', 'Pilanesberg', 1, 3],
    ['SUN', 'Sun City', 1, 3],
    ['CUL', 'Cullinan diamond mine', 1, 3],
    ['DIN', 'Dinokeng', 1, 3],
    ['KRU', 'Kruger', 1, 3],
    ['PAN', 'Panorama Route', 1, 3],
    ['JNB', 'O.R. Tambo Airport', 0.5, 3],
  ],
  transport: [
    ['$GAU', 'Gautrain', 0.5, 2],
    ['$REA', 'Rea Vaya bus', 0.5, 2],
    ['$TAX', 'Minibus taxi', 0.5, 2],
    ['$FLT', 'Flight to Kruger', 0.5, 2],
  ],
};

export const links = [
  // the inner city
  ['CAR', 'GAN'], ['GAN', 'MAB'], ['MAB', 'ARC'], ['MAB', 'STR'], ['CON', 'BRA'], ['BRA', 'NEL'], ['NEL', 'NEW'],
  ['NEW', 'MAR'], ['CAR', 'JAG'], ['JAG', 'NEL'], ['STR', 'CON'], ['GAN', 'NEW'],
  // Soweto
  ['SOW', 'VIL'], ['VIL', 'MAN'], ['VIL', 'HPM'], ['SOW', 'ORL'], ['KAS', 'SOW'], ['SHB', 'VIL'], ['KOT', 'SOW'],
  ['SOC', 'SOW'], ['SOW', 'APA'],
  // history and the south
  ['APA', 'GOL'], ['GOL', 'NEW'], ['ORI', 'BRA'], ['LIL', 'SAX'], ['RUG', 'BRA'],
  // the northern suburbs
  ['SAX', 'NMS'], ['NMS', 'ROS'], ['ROS', 'PAR'], ['PAR', 'MEL'], ['MEL', 'WES'], ['WES', 'ZOO'], ['ZOO', 'BOT'],
  ['BOT', 'MEL'], ['LIO', 'CRA'], ['ROS', 'ZOO'], ['BRI', 'MEL'], ['PAP', 'MAB'],
  // Pretoria
  ['UNB', 'CHU'], ['CHU', 'FRP'], ['FRP', 'VOO'], ['UNB', 'JAC'], ['CUL', 'UNB'], ['DIN', 'CUL'], ['SAX', 'UNB'],
  // day trips
  ['JNB', 'SAX'], ['CRA', 'STE'], ['STE', 'MAG'], ['MAG', 'HAR'], ['HAR', 'PIL'], ['PIL', 'SUN'], ['KRU', 'PAN'],
  ['JNB', 'CUL'],
  // transport
  ['$GAU', 'JNB'], ['$GAU', 'SAX'], ['$GAU', 'ROS'], ['$GAU', 'CAR'], ['$GAU', 'CHU'], ['$REA', 'CAR'],
  ['$REA', 'NEW'], ['$REA', 'BRA'], ['$REA', 'SOW'], ['$REA', 'MAR'], ['$TAX', 'SOW'], ['$TAX', 'GAN'],
  ['$TAX', 'MAB'], ['$TAX', 'ORL'], ['$FLT', 'JNB'], ['$FLT', 'KRU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
