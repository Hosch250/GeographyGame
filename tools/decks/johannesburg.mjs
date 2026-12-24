// Johannesburg destination deck (Grand Tour plan). City deck under South Africa. Not balanced yet.
// Day trips leave from O.R. Tambo (JNB) or the Gautrain at Sandton and Park Station; Kruger is a short flight.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'JohannesburgDeck',
  title: 'Johannesburg',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.94, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  innerCity: [
    ['CAR', 'Carlton Centre Top of Africa', 0.5, 2],
    ['MAB', 'Maboneng', 0.5, 2],
    ['ARC', 'Arts on Main Sunday market', 0.5, 1, 'am'],
    ['CON', 'Constitution Hill', 0.5, 2],
    ['NEW', 'Newtown and the Market Theatre', 0.5, 1, 'pm'],
    ['MAR', 'Mary Fitzgerald Square', 0.5, 2],
    ['BRA', 'Braamfontein\'s Neighbourgoods Market', 0.5, 1, 'am'],
    ['NEL', 'Nelson Mandela Bridge', 0.5, 2],
    ['GAN', 'Gandhi Square', 0.5, 2],
    ['STR', 'Street art walk', 0.5, 2],
    ['JAG', 'Johannesburg Art Gallery', 0.5, 2],
    ['DRF', 'Drill Hall', 0.5, 2],
  ],
  soweto: [
    ['SOW', 'Soweto', 0.5, 2],
    ['VIL', 'Vilakazi Street', 0.5, 1],
    ['MAN', 'Mandela House', 0.5, 2],
    ['HPM', 'Hector Pieterson Memorial', 0.5, 2],
    ['ORL', 'Orlando Towers bungy', 0.5, 2],
    ['KAS', 'Kasi bike tour', 0.5, 2],
    ['SHB', 'Shebeen night', 0.5, 1, 'pm'],
    ['KOT', 'Kota sandwich', 0.5, 2],
    ['REG', 'Regina Mundi church', 0.5, 1],
  ],
  history: [
    ['APA', 'Apartheid Museum', 0.5, 1],
    ['LIL', 'Liliesleaf Farm', 0.5, 1],
    ['ORI', 'Origins Centre', 0.5, 1],
  ],
  northernSuburbs: [
    ['SAX', 'Sandton', 0.5, 2],
    ['NMS', 'Nelson Mandela Square', 0.5, 2],
    ['ROS', 'Rosebank art galleries', 0.5, 2],
    ['PAR', 'Parkhurst restaurants', 0.5, 1, 'pm'],
    ['MEL', 'Melville bars', 0.5, 1, 'pm'],
    ['ZOO', 'Johannesburg Zoo', 0.5, 1],
    ['BOT', 'Emmarentia Botanical Garden', 0.5, 2],
    ['WES', 'Westcliff ridge', 0.5, 1, 'pm'],
    ['GOL', 'Gold Reef City', 1, 2],
    ['LIO', 'Lion & Safari Park', 0.5, 2],
    ['KEN', 'Keyes Art Mile', 0.5, 2],
  ],
  foodAndSport: [
    ['BRI', 'Braai', 0.5, 1, 'pm'],
    ['PAP', 'Pap and chakalaka', 0.5, 1],
    ['SOC', 'FNB Stadium football', 0.5, 1, 'pm'],
    ['RUG', 'Ellis Park rugby', 0.5, 1, 'pm'],
  ],
  pretoria: [
    ['UNB', 'Union Buildings', 0.5, 2],
    ['VOO', 'Voortrekker Monument', 0.5, 1],
    ['FRP', 'Freedom Park', 0.5, 1],
    ['CHU', 'Church Square', 0.5, 1],
    ['JAC', 'Jacaranda season', 0.5, 1],
    ['MOT', 'Melrose House', 0.5, 1],
  ],
  dayTrips: [
    ['CRA', 'Cradle of Humankind', 1, 2],
    ['STE', 'Sterkfontein Caves', 0.5, 2],
    ['MAG', 'Magaliesberg balloon', 0.5, 1, 'am'],
    ['HAR', 'Hartbeespoort cableway', 0.5, 2],
    ['PIL', 'Pilanesberg', 1, 2],
    ['SUN', 'Sun City', 1, 1],
    ['CUL', 'Cullinan diamond mine', 1, 2],
    ['DIN', 'Dinokeng', 1, 2],
    ['KRU', 'Kruger', 1, 1],
    ['PAN', 'Panorama Route', 1, 1],
    ['JNB', 'O.R. Tambo Airport', 0.5, 2],
    ['MPU', 'Mapungubwe', 1, 1],
    ['DRA', 'Drakensberg', 1, 1],
    ['CLA', 'Clarens', 1, 1],
  ],
  transport: [
    ['$GAU', 'Gautrain north-south', 0.5, 2],
    ['$GAE', 'Gautrain to the airport', 0.5, 1],
    ['$REA', 'Rea Vaya bus', 0.5, 2],
    ['$TAX', 'Minibus taxi', 0.5, 2],
    ['$UBR', 'Ride share north', 0.5, 2],
    ['$STD', 'Matchday shuttle', 0.5, 1],
    ['$WCT', 'Road to the Cradle', 0.5, 1],
    ['$SNC', 'Shuttle to Sun City', 0.5, 1],
    ['$PTN', 'Road north-east of Pretoria', 0.5, 1],
    ['$FLT', 'Flight to Kruger', 0.5, 1],
    ['$N4', 'Coach down the N4', 0.5, 1],
    ['$N1', 'Coach up the N1', 0.5, 1],
    ['$N3', 'Coach to the Free State and the Berg', 0.5, 1],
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
  
  // retune: transport lines and new links
  ['$GAU', 'SAX'], ['$GAU', 'ROS'], ['$GAU', 'CAR'], ['$GAU', 'pretoria'], ['$GAE', 'JNB'], ['$GAE', 'SAX'], ['$REA', 'innerCity'],
  ['$REA', 'soweto'], ['$REA', 'GOL'], ['$REA', 'APA'], ['$TAX', 'innerCity'], ['$TAX', 'MEL'], ['$TAX', 'BRA'], ['$UBR', 'northernSuburbs'],
  ['$UBR', 'LIL'], ['$UBR', 'ORI'], ['$UBR', 'history'], ['$STD', 'NEW'], ['$STD', 'foodAndSport'], ['$WCT', 'SAX'], ['$WCT', 'CRA'],
  ['$WCT', 'STE'], ['$WCT', 'MAG'], ['$WCT', 'HAR'], ['$WCT', 'LIO'], ['$SNC', 'SAX'], ['$SNC', 'SUN'], ['$SNC', 'PIL'],
  ['$PTN', 'UNB'], ['$PTN', 'CUL'], ['$PTN', 'DIN'], ['$FLT', 'JNB'], ['$FLT', 'KRU'], ['$N4', 'CAR'], ['$N4', 'PAN'],
  ['$N4', 'KRU'], ['$N1', 'CHU'], ['$N1', 'MPU'], ['$N3', 'CAR'], ['$N3', 'CLA'], ['$N3', 'DRA'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MPU', 'PAN'], ['MPU', 'KRU'], ['MPU', 'DRA'], ['MPU', 'CLA'], ['MPU', 'SUN'], ['MPU', 'PIL'], ['MPU', 'MAG'], ['MPU', 'HAR'],
  ['MPU', 'CRA'], ['MPU', 'STE'], ['DRA', 'KRU'], ['DRA', 'PAN'], ['DRA', 'PIL'], ['DRA', 'SUN'], ['DRA', 'DIN'], ['DRA', 'CUL'],
  ['DRA', 'MAG'], ['CLA', 'KRU'], ['CLA', 'PAN'], ['CLA', 'PIL'], ['CLA', 'SUN'], ['CLA', 'DIN'], ['CLA', 'CUL'], ['CLA', 'MAG'],
  ['KRU', 'CRA'], ['KRU', 'STE'], ['KRU', 'MAG'], ['KRU', 'HAR'], ['KRU', 'PIL'], ['KRU', 'SUN'], ['PAN', 'CRA'], ['PAN', 'STE'],
  ['PAN', 'MAG'], ['PAN', 'HAR'], ['PAN', 'PIL'], ['PAN', 'SUN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
