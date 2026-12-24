// Tokyo destination deck (design/destinations-plan.md, expanded). The Yamanote Line loop and the Sumida river water bus
// are transport; the Shinkansen is a day trip to Kyoto from Tokyo Station. Morning markets are AM only;
// Golden Gai, Omoide Yokochō and night games at the Tokyo Dome are PM only.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TokyoDeck',
  title: 'Tokyo',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 1.08, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  asakusa: [
    ['SEN', 'Sensō-ji (Asakusa)', 0.5, 2],
    ['SKY', 'Tokyo Skytree', 0.5, 2],
    ['KAP', 'Kappabashi kitchen street', 0.5, 1],
    ['HOP', 'Hoppy Street', 0.5, 1],
    ['HAN', 'Hanayashiki', 0.5, 1],
  ],
  ueno: [
    ['UEP', 'Ueno Park', 0.5, 2],
    ['TNM', 'Tokyo National Museum', 0.5, 1],
    ['YAN', 'Yanaka old town', 0.5, 1],
    ['AME', 'Ameyoko market', 0.5, 1],
    ['ZOO', 'Ueno Zoo', 0.5, 1],
  ],
  akihabara: [
    ['AKB', 'Akihabara', 0.5, 1],
    ['MAI', 'Maid café', 0.5, 1],
  ],
  ryogoku: [
    ['RYO', 'Ryōgoku Kokugikan (sumo)', 0.5, 1],
    ['ETM', 'Edo-Tokyo Museum', 0.5, 1],
    ['SUM', 'Sumo morning practice', 0.5, 1],
  ],
  kiyosumi: [['KIY', 'Kiyosumi Garden', 0.5, 1]],
  suidobashi: [['DOM', 'Tokyo Dome (baseball)', 0.5, 1, 'pm']],
  komagome: [['RIK', 'Rikugien', 0.5, 1]],
  ikebukuro: [['IKE', 'Ikebukuro & Sunshine City', 0.5, 1]],
  marunouchi: [
    ['TKS', 'Tokyo Station', 0.5, 2],
    ['IPG', 'Imperial Palace East Gardens', 0.5, 1],
    ['KIT', 'KITTE rooftop', 0.5, 1],
    ['NIH', 'Nihonbashi', 0.5, 1],
  ],
  ginza: [
    ['TSU', 'Tsukiji Outer Market', 0.5, 1, 'am'],
    ['HAM', 'Hamarikyu Gardens', 0.5, 2],
    ['KAB', 'Kabuki-za', 0.5, 2],
    ['GSX', 'Ginza Six rooftop', 0.5, 2],
    ['DEP', 'Depachika food hall', 0.5, 2],
  ],
  bay: [
    ['ODA', 'Odaiba', 0.5, 1],
    ['MIR', 'Miraikan (science museum)', 0.5, 1],
    ['TLP', 'teamLab Planets', 0.5, 1],
    ['TOY', 'Toyosu tuna auction', 0.5, 1, 'am'],
    ['GUN', 'Life-size Gundam', 0.5, 1],
  ],
  minato: [
    ['ZOJ', 'Zōjō-ji', 0.5, 1],
    ['TTW', 'Tokyo Tower', 0.5, 1],
    ['MAM', 'Mori Art Museum', 0.5, 1],
    ['RPH', 'Roppongi Hills', 0.5, 1],
    ['ATA', 'Atago Shrine', 0.5, 1],
  ],
  aoyama: [['NEZ', 'Nezu Museum', 0.5, 1]],
  ebisu: [
    ['EBI', 'Ebisu & Yebisu Garden Place', 0.5, 1],
    ['NAK', 'Nakameguro canal', 0.5, 1],
  ],
  shibuya: [
    ['SHC', 'Shibuya Crossing', 0.5, 2],
    ['SSK', 'Shibuya Sky', 0.5, 2],
    ['HCH', 'Hachikō statue', 0.5, 2],
    ['NON', 'Nonbei Yokochō', 0.5, 2],
  ],
  shimokita: [['SHI', 'Shimokitazawa', 0.5, 1]],
  harajuku: [
    ['HAR', 'Harajuku & Takeshita Street', 0.5, 2],
    ['MEI', 'Meiji Jingū', 0.5, 1],
    ['YOY', 'Yoyogi Park', 0.5, 1],
    ['OMH', 'Omotesandō Hills', 0.5, 1],
  ],
  shinjuku: [
    ['SJS', 'Shinjuku Station', 0.5, 2],
    ['GOL', 'Golden Gai', 0.5, 1, 'pm'],
    ['OMO', 'Omoide Yokochō', 0.5, 1, 'pm'],
    ['SGY', 'Shinjuku Gyoen', 0.5, 2],
    ['GOD', 'Kabukichō Godzilla', 0.5, 2],
    ['TMG', 'Metropolitan Government observatory', 0.5, 2],
  ],
  mitaka: [['GHI', 'Ghibli Museum', 0.5, 1]],
  setagaya: [['GTK', 'Gōtoku-ji (the beckoning-cat temple)', 0.5, 1]],
  tama: [['PUR', 'Sanrio Puroland', 0.5, 1]],
  airports: [
    ['HND', 'Haneda Airport', 0.5, 1],
    ['NRT', 'Narita Airport', 0.5, 1],
  ],
  resort: [
    ['TDL', 'Tokyo Disneyland', 1, 1],
    ['TDS', 'Tokyo DisneySea', 1, 1],
  ],
  fuji: [
    ['FUJ', 'Mount Fuji & Fuji Five Lakes', 1, 1],
    ['HAK', 'Hakone', 1, 1],
  ],
  izu: [['IZU', 'Izu Peninsula', 1, 1]],
  nikko: [['NIK', 'Nikkō', 1, 1]],
  karuizawa: [['KAR', 'Karuizawa', 1, 1]],
  kusatsu: [['KUS', 'Kusatsu Onsen', 1, 1]],
  chichibu: [['CHI', 'Chichibu', 1, 1]],
  mitake: [['MIT', 'Mount Mitake', 1, 1]],
  boso: [['BOS', 'Nokogiriyama (Bōsō Peninsula)', 1, 2]],
  kyoto: [['KYO', 'Shinkansen to Kyoto', 1, 1]],
  yokohama: [['YOK', 'Yokohama', 0.5, 1]],
  shonan: [
    ['KAM', 'Kamakura (Great Buddha)', 1, 1],
    ['ENO', 'Enoshima', 0.5, 1],
  ],
  kawagoe: [['KWG', 'Kawagoe ("Little Edo")', 0.5, 1]],
  takao: [['TAK', 'Mount Takao', 0.5, 1]],
  transport: [
    ['$YL', 'Yamanote Line', 0.5, 2],
    ['$GIN', 'Ginza Line', 0.5, 2],
    ['$OED', 'Ōedo Line', 0.5, 2],
    ['$YUR', 'Yurikamome', 0.5, 2],
    ['$SR', 'Sumida river bus', 0.5, 2],
    ['$CHU', 'Chūō Line', 0.5, 2],
    ['$ODK', 'Odakyū Line', 0.5, 2],
    ['$KEI', 'Keiō Line', 0.5, 2],
    ['$TKY', 'Tōkyū Tōyoko Line', 0.5, 1],
    ['$NEX', 'Narita Express', 0.5, 2],
    ['$KKY', 'Keikyū Line', 0.5, 2],
    ['$TOB', 'Tōbu to Nikkō', 0.5, 1],
    ['$SEI', 'Tōbu Tōjō and Seibu lines', 0.5, 1],
    ['$ROM', 'Romancecar to Hakone', 0.5, 1],
    ['$KEY', 'Keiyō Line to Disney', 0.5, 1],
    ['$ENO', 'Enoden', 0.5, 1],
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
  
  // retune: transport lines and new links
  ['$YL', 'marunouchi'], ['$YL', 'akihabara'], ['$YL', 'ueno'], ['$YL', 'komagome'], ['$YL', 'ikebukuro'], ['$YL', 'shinjuku'], ['$YL', 'harajuku'],
  ['$YL', 'shibuya'], ['$YL', 'ebisu'], ['$YL', 'ginza'], ['$GIN', 'asakusa'], ['$GIN', 'ueno'], ['$GIN', 'ginza'], ['$GIN', 'aoyama'],
  ['$GIN', 'shibuya'], ['$OED', 'minato'], ['$OED', 'ryogoku'], ['$OED', 'kiyosumi'], ['$OED', 'shinjuku'], ['$OED', 'aoyama'], ['$OED', 'suidobashi'],
  ['$YUR', 'ginza'], ['$YUR', 'bay'], ['$SR', 'asakusa'], ['$SR', 'ginza'], ['$SR', 'bay'], ['$SR', 'ryogoku'], ['$CHU', 'marunouchi'],
  ['$CHU', 'suidobashi'], ['$CHU', 'shinjuku'], ['$CHU', 'mitaka'], ['$ODK', 'shinjuku'], ['$ODK', 'shimokita'], ['$ODK', 'setagaya'], ['$KEI', 'shinjuku'],
  ['$KEI', 'tama'], ['$KEI', 'takao'], ['$TKY', 'shibuya'], ['$TKY', 'ebisu'], ['$TKY', 'yokohama'], ['$NEX', 'NRT'], ['$NEX', 'marunouchi'],
  ['$NEX', 'shinjuku'], ['$NEX', 'shibuya'], ['$KKY', 'HND'], ['$KKY', 'minato'], ['$KKY', 'yokohama'], ['$TOB', 'asakusa'], ['$TOB', 'nikko'],
  ['$SEI', 'ikebukuro'], ['$SEI', 'kawagoe'], ['$SEI', 'chichibu'], ['$ROM', 'shinjuku'], ['$ROM', 'fuji'], ['$KEY', 'marunouchi'], ['$KEY', 'resort'],
  ['$ENO', 'shonan'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
