// Tokyo destination deck (design/destinations-plan.md, expanded). The Yamanote Line loop and the Sumida river water bus
// are transport; the Shinkansen is a day trip to Kyoto from Tokyo Station. Morning markets are AM only;
// Golden Gai, Omoide Yokochō and night games at the Tokyo Dome are PM only.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TokyoDeck',
  title: 'Tokyo',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 4.6 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  asakusa: [
    ['SEN', 'Sensō-ji (Asakusa)', 0.5, 2],
    ['SKY', 'Tokyo Skytree', 0.5, 2],
  ],
  ueno: [
    ['UEP', 'Ueno Park', 0.5, 3],
    ['TNM', 'Tokyo National Museum', 0.5, 2],
    ['YAN', 'Yanaka old town', 0.5, 2],
  ],
  akihabara: [['AKB', 'Akihabara', 0.5, 3]],
  ryogoku: [['RYO', 'Ryōgoku Kokugikan (sumo)', 0.5, 2]],
  kiyosumi: [['KIY', 'Kiyosumi Garden', 0.5, 2]],
  suidobashi: [['DOM', 'Tokyo Dome (baseball)', 0.5, 2, 'pm']],
  komagome: [['RIK', 'Rikugien', 0.5, 2]],
  ikebukuro: [['IKE', 'Ikebukuro & Sunshine City', 0.5, 2]],
  marunouchi: [
    ['TKS', 'Tokyo Station', 0.5, 3],
    ['IPG', 'Imperial Palace East Gardens', 0.5, 2],
  ],
  ginza: [
    ['TSU', 'Tsukiji Outer Market', 0.5, 2, 'am'],
    ['HAM', 'Hamarikyu Gardens', 0.5, 3],
    ['KAB', 'Kabuki-za', 0.5, 2],
  ],
  bay: [
    ['ODA', 'Odaiba', 0.5, 3],
    ['MIR', 'Miraikan (science museum)', 0.5, 2],
    ['TLP', 'teamLab Planets', 0.5, 2],
    ['TOY', 'Toyosu tuna auction', 0.5, 2, 'am'],
  ],
  minato: [
    ['ZOJ', 'Zōjō-ji', 0.5, 2],
    ['TTW', 'Tokyo Tower', 0.5, 2],
    ['MAM', 'Mori Art Museum', 0.5, 2],
  ],
  aoyama: [['NEZ', 'Nezu Museum', 0.5, 2]],
  ebisu: [
    ['EBI', 'Ebisu & Yebisu Garden Place', 0.5, 2],
    ['NAK', 'Nakameguro canal', 0.5, 2],
  ],
  shibuya: [
    ['SHC', 'Shibuya Crossing', 0.5, 3],
    ['SSK', 'Shibuya Sky', 0.5, 2],
  ],
  shimokita: [['SHI', 'Shimokitazawa', 0.5, 2]],
  harajuku: [
    ['HAR', 'Harajuku & Takeshita Street', 0.5, 3],
    ['MEI', 'Meiji Jingū', 0.5, 2],
    ['YOY', 'Yoyogi Park', 0.5, 2],
  ],
  shinjuku: [
    ['SJS', 'Shinjuku Station', 0.5, 3],
    ['GOL', 'Golden Gai', 0.5, 2, 'pm'],
    ['OMO', 'Omoide Yokochō', 0.5, 2, 'pm'],
    ['SGY', 'Shinjuku Gyoen', 0.5, 2],
  ],
  mitaka: [['GHI', 'Ghibli Museum', 0.5, 2]],
  setagaya: [['GTK', 'Gōtoku-ji (the beckoning-cat temple)', 0.5, 2]],
  tama: [['PUR', 'Sanrio Puroland', 0.5, 2]],
  airports: [
    ['HND', 'Haneda Airport', 0.5, 2],
    ['NRT', 'Narita Airport', 0.5, 2],
  ],
  resort: [
    ['TDL', 'Tokyo Disneyland', 1, 2],
    ['TDS', 'Tokyo DisneySea', 1, 2],
  ],
  fuji: [
    ['FUJ', 'Mount Fuji & Fuji Five Lakes', 1, 2],
    ['HAK', 'Hakone', 1, 2],
  ],
  izu: [['IZU', 'Izu Peninsula', 1, 2]],
  nikko: [['NIK', 'Nikkō', 1, 2]],
  karuizawa: [['KAR', 'Karuizawa', 1, 2]],
  kusatsu: [['KUS', 'Kusatsu Onsen', 1, 2]],
  chichibu: [['CHI', 'Chichibu', 1, 2]],
  mitake: [['MIT', 'Mount Mitake', 1, 2]],
  boso: [['BOS', 'Nokogiriyama (Bōsō Peninsula)', 1, 2]],
  kyoto: [['KYO', 'Shinkansen to Kyoto', 1, 2]],
  yokohama: [['YOK', 'Yokohama', 0.5, 3]],
  shonan: [
    ['KAM', 'Kamakura (Great Buddha)', 1, 2],
    ['ENO', 'Enoshima', 0.5, 2],
  ],
  kawagoe: [['KWG', 'Kawagoe ("Little Edo")', 0.5, 2]],
  takao: [['TAK', 'Mount Takao', 0.5, 2]],
  transport: [
    ['$YL', 'Yamanote Line loop', 0.5, 3],
    ['$SR', 'Sumida river water bus', 0.5, 2],
  ],
};

export const links = [
  // east
  ['SEN', 'UEP'], ['AKB', 'UEP'], ['AKB', 'TKS'], ['RYO', 'AKB'], ['RYO', 'SKY'], ['KIY', 'RYO'], ['DOM', 'AKB'],
  ['DOM', 'RIK'], ['IKE', 'RIK'], ['IKE', 'KWG'], ['YAN', 'RIK'],
  // centre and the bay
  ['KAB', 'TKS'], ['TSU', 'TOY'], ['HAM', 'ODA'], ['HND', 'ZOJ'], ['HND', 'HAM'], ['NEZ', 'MAM'], ['NEZ', 'HAR'],
  ['NRT', 'UEP'], ['NRT', 'TKS'], ['airports', 'YOK'], ['BOS', 'TKS'],
  // west
  ['shibuya', 'HAR'], ['ebisu', 'SHC'], ['SHI', 'SHC'], ['SJS', 'MEI'], ['GHI', 'SJS'], ['GTK', 'SJS'],
  ['GTK', 'SHI'], ['TAK', 'SJS'], ['PUR', 'SJS'], ['PUR', 'TAK'], ['MIT', 'SJS'], ['MIT', 'TAK'],
  // day trips
  ['resort', 'TKS'], ['FUJ', 'SJS'], ['HAK', 'SJS'], ['IZU', 'HAK'], ['IZU', 'TKS'], ['NIK', 'SEN'],
  ['KYO', 'TKS'], ['KYO', 'YOK'], ['KAR', 'TKS'], ['KUS', 'KAR'], ['KUS', 'UEP'], ['CHI', 'IKE'],
  ['YOK', 'SHC'], ['YOK', 'KAM'], ['ENO', 'SJS'],
  // the Yamanote Line and the river
  ['$YL', 'TKS'], ['$YL', 'SJS'], ['$YL', 'SHC'], ['$YL', 'UEP'], ['$YL', 'AKB'], ['$YL', 'HAR'], ['$YL', 'RIK'],
  ['$YL', 'ZOJ'], ['$YL', 'IKE'], ['$YL', 'EBI'],
  ['$SR', 'SEN'], ['$SR', 'HAM'], ['$SR', 'ODA'], ['$SR', 'KIY'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
