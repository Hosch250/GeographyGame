// Chengdu destination deck (Grand Tour plan). City deck under China. Not balanced yet.
// Day trips leave from Chengdu East station, the Xinnanmen bus station or Tianfu Airport (CTU).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ChengduDeck',
  title: 'Chengdu',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.68, 0.2% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  pandas: [
    ['PAN', 'Giant Panda Breeding Base', 0.5, 3, 'am'],
    ['CUB', 'Panda nursery', 0.5, 4],
    ['DUJ', 'Dujiangyan Panda Valley volunteering', 1, 3],
    ['RED', 'Red pandas', 0.5, 4],
  ],
  cityCentre: [
    ['TIA', 'Tianfu Square', 0.5, 4],
    ['CHU', 'Chunxi Road', 0.5, 4],
    ['TAI', 'Taikoo Li', 0.5, 3],
    ['DAC', 'Daci Temple', 0.5, 4],
    ['IFS', 'IFS panda climbing the wall', 0.5, 4],
    ['JIN', 'Jinli Ancient Street', 0.5, 3, 'pm'],
    ['WUH', 'Wuhou Shrine', 0.5, 2],
    ['KUA', 'Kuanzhai Alley', 0.5, 4],
    ['PEO', 'People\'s Park teahouse', 0.5, 4],
    ['EAR', 'Ear cleaning in the teahouse', 0.5, 4],
    ['MAH', 'Mahjong in a park', 0.5, 3, 'am'],
    ['WEN', 'Wenshu Monastery', 0.5, 1],
    ['WEV', 'Wenshu vegetarian lunch', 0.5, 4],
    ['QIN', 'Qingyang Taoist Temple', 0.5, 4],
    ['DUF', 'Du Fu Thatched Cottage', 0.5, 4],
    ['JSM', 'Jinsha Site Museum', 0.5, 4],
    ['SMU', 'Sichuan Museum', 0.5, 4],
    ['LIU', 'Liuyin Street', 0.5, 4],
  ],
  food: [
    ['HOT', 'Sichuan hot pot', 0.5, 4, 'pm'],
    ['MPT', 'Mapo tofu at Chen Mapo', 0.5, 3],
    ['DAN', 'Dandan noodles', 0.5, 3],
    ['CHA', 'Chuanchuan skewers', 0.5, 3, 'pm'],
    ['RAB', 'Rabbit head', 0.5, 3],
    ['COO', 'Sichuan cooking class', 0.5, 3],
    ['SPI', 'Pixian bean paste factory', 0.5, 3],
  ],
  culture: [
    ['OPE', 'Sichuan opera face-changing', 0.5, 4, 'pm'],
    ['SHU', 'Shu brocade museum', 0.5, 3],
    ['ANR', 'Anren ancient town', 1, 3],
    ['LUO', 'Luodai Hakka town', 1, 3],
    ['HLX', 'Huanglongxi water town', 1, 2],
  ],
  dayTrips: [
    ['LSB', 'Leshan Giant Buddha', 1, 4],
    ['EMS', 'Mount Emei', 1, 4],
    ['EMM', 'Emei monkeys', 0.5, 3],
    ['QCS', 'Mount Qingcheng', 1, 3],
    ['DJY', 'Dujiangyan irrigation system', 1, 4],
    ['SIG', 'Siguniang Mountains', 1, 3],
    ['JZG', 'Jiuzhaigou', 1, 3],
    ['HUA', 'Huanglong pools', 1, 3],
    ['DAG', 'Dagu Glacier', 1, 4],
    ['ZIG', 'Zigong lanterns and dinosaurs', 1, 3],
    ['SAN', 'Sanxingdui bronzes', 1, 3],
    ['CTU', 'Tianfu Airport', 0.5, 4],
  ],
  transport: [
    ['$MET', 'Chengdu Metro', 0.5, 3],
    ['$BIK', 'Shared bike', 0.5, 3],
    ['$CRH', 'High-speed rail', 0.5, 3],
    ['$BUS', 'Bus to the mountains', 0.5, 3],
  ],
};

export const links = [
  // the city
  ['TIA', 'CHU'], ['CHU', 'TAI'], ['TAI', 'DAC'], ['IFS', 'CHU'], ['JIN', 'WUH'], ['KUA', 'PEO'], ['PEO', 'EAR'],
  ['PEO', 'MAH'], ['WEN', 'WEV'], ['WEN', 'PAN'], ['QIN', 'KUA'], ['DUF', 'QIN'], ['JSM', 'DUF'], ['SMU', 'TIA'],
  ['LIU', 'KUA'],
  // pandas
  ['PAN', 'CUB'], ['PAN', 'RED'],
  // food and culture
  ['HOT', 'CHU'], ['MPT', 'WEN'], ['DAN', 'JIN'], ['CHA', 'KUA'], ['RAB', 'TAI'], ['COO', 'KUA'], ['SPI', 'WEN'],
  ['OPE', 'KUA'], ['SHU', 'WUH'], ['ANR', 'DUJ'], ['LUO', 'PAN'], ['HLX', 'CTU'],
  // day trips
  ['CTU', 'TIA'], ['CTU', 'dayTrips'], ['LSB', 'EMS'], ['EMS', 'EMM'], ['QCS', 'DJY'], ['DJY', 'DUJ'], ['SIG', 'DJY'],
  ['JZG', 'HUA'], ['DAG', 'SIG'], ['ZIG', 'LSB'], ['SAN', 'PAN'],
  // transport
  ['$MET', 'TIA'], ['$MET', 'CHU'], ['$MET', 'PAN'], ['$MET', 'WEN'], ['$MET', 'JIN'], ['$MET', 'CTU'],
  ['$MET', 'TAI'], ['$BIK', 'KUA'], ['$BIK', 'PEO'], ['$BIK', 'WUH'], ['$BIK', 'DUF'], ['$CRH', 'LSB'],
  ['$CRH', 'EMS'], ['$CRH', 'DJY'], ['$CRH', 'QCS'], ['$CRH', 'ZIG'], ['$BUS', 'JZG'], ['$BUS', 'SIG'],
  ['$BUS', 'DAG'], ['$BUS', 'HUA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
