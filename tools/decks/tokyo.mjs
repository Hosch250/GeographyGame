// Tokyo destination deck (design/destinations-plan.md, expanded). The Yamanote Line loop and the Sumida river water bus
// are transport; the Shinkansen is a day trip to Kyoto from Tokyo Station. Morning markets are AM only;
// Golden Gai, Omoide Yokochō and night games at the Tokyo Dome are PM only.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TokyoDeck',
  title: 'Tokyo',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.78, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  asakusa: [
    ['SEN', 'Sensō-ji (Asakusa)', 0.5, 3],
    ['SKY', 'Tokyo Skytree', 0.5, 3],
  ],
  ueno: [
    ['UEP', 'Ueno Park', 0.5, 3],
    ['TNM', 'Tokyo National Museum', 0.5, 3],
    ['YAN', 'Yanaka old town', 0.5, 3],
  ],
  akihabara: [['AKB', 'Akihabara', 0.5, 3]],
  ryogoku: [['RYO', 'Ryōgoku Kokugikan (sumo)', 0.5, 3]],
  kiyosumi: [['KIY', 'Kiyosumi Garden', 0.5, 3]],
  suidobashi: [['DOM', 'Tokyo Dome (baseball)', 0.5, 3, 'pm']],
  komagome: [['RIK', 'Rikugien', 0.5, 3]],
  ikebukuro: [['IKE', 'Ikebukuro & Sunshine City', 0.5, 3]],
  marunouchi: [
    ['TKS', 'Tokyo Station', 0.5, 3],
    ['IPG', 'Imperial Palace East Gardens', 0.5, 3],
  ],
  ginza: [
    ['TSU', 'Tsukiji Outer Market', 0.5, 3, 'am'],
    ['HAM', 'Hamarikyu Gardens', 0.5, 3],
    ['KAB', 'Kabuki-za', 0.5, 3],
  ],
  bay: [
    ['ODA', 'Odaiba', 0.5, 3],
    ['MIR', 'Miraikan (science museum)', 0.5, 3],
    ['TLP', 'teamLab Planets', 0.5, 3],
    ['TOY', 'Toyosu tuna auction', 0.5, 3, 'am'],
  ],
  minato: [
    ['ZOJ', 'Zōjō-ji', 0.5, 3],
    ['TTW', 'Tokyo Tower', 0.5, 3],
    ['MAM', 'Mori Art Museum', 0.5, 3],
  ],
  aoyama: [['NEZ', 'Nezu Museum', 0.5, 3]],
  ebisu: [
    ['EBI', 'Ebisu & Yebisu Garden Place', 0.5, 3],
    ['NAK', 'Nakameguro canal', 0.5, 3],
  ],
  shibuya: [
    ['SHC', 'Shibuya Crossing', 0.5, 3],
    ['SSK', 'Shibuya Sky', 0.5, 3],
  ],
  shimokita: [['SHI', 'Shimokitazawa', 0.5, 3]],
  harajuku: [
    ['HAR', 'Harajuku & Takeshita Street', 0.5, 3],
    ['MEI', 'Meiji Jingū', 0.5, 3],
    ['YOY', 'Yoyogi Park', 0.5, 3],
  ],
  shinjuku: [
    ['SJS', 'Shinjuku Station', 0.5, 4],
    ['GOL', 'Golden Gai', 0.5, 3, 'pm'],
    ['OMO', 'Omoide Yokochō', 0.5, 3, 'pm'],
    ['SGY', 'Shinjuku Gyoen', 0.5, 3],
  ],
  mitaka: [['GHI', 'Ghibli Museum', 0.5, 3]],
  setagaya: [['GTK', 'Gōtoku-ji (the beckoning-cat temple)', 0.5, 3]],
  tama: [['PUR', 'Sanrio Puroland', 0.5, 3]],
  airports: [
    ['HND', 'Haneda Airport', 0.5, 3],
    ['NRT', 'Narita Airport', 0.5, 3],
  ],
  resort: [
    ['TDL', 'Tokyo Disneyland', 1, 3],
    ['TDS', 'Tokyo DisneySea', 1, 3],
  ],
  fuji: [
    ['FUJ', 'Mount Fuji & Fuji Five Lakes', 1, 3],
    ['HAK', 'Hakone', 1, 3],
  ],
  izu: [['IZU', 'Izu Peninsula', 1, 3]],
  nikko: [['NIK', 'Nikkō', 1, 3]],
  karuizawa: [['KAR', 'Karuizawa', 1, 3]],
  kusatsu: [['KUS', 'Kusatsu Onsen', 1, 3]],
  chichibu: [['CHI', 'Chichibu', 1, 3]],
  mitake: [['MIT', 'Mount Mitake', 1, 3]],
  boso: [['BOS', 'Nokogiriyama (Bōsō Peninsula)', 1, 3]],
  kyoto: [['KYO', 'Shinkansen to Kyoto', 1, 3]],
  yokohama: [['YOK', 'Yokohama', 0.5, 3]],
  shonan: [
    ['KAM', 'Kamakura (Great Buddha)', 1, 3],
    ['ENO', 'Enoshima', 0.5, 3],
  ],
  kawagoe: [['KWG', 'Kawagoe ("Little Edo")', 0.5, 3]],
  takao: [['TAK', 'Mount Takao', 0.5, 3]],
  transport: [
    ['$YL', 'Yamanote Line loop', 0.5, 3],
    ['$SR', 'Sumida river water bus', 0.5, 3],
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
