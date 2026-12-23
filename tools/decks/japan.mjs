// Japan destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Narita (NRT), Haneda (HND) and Kansai (KIX) are the hubs; the Shinkansen joins the cities, and a few islands are a flight or ferry away.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'JapanDeck',
  title: 'Japan',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.68, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  tokyo: [
    ['NRT', 'Narita Airport', 0.5, 3],
    ['HND', 'Haneda Airport', 0.5, 3],
    ['SHB', 'Shibuya Crossing', 0.5, 3],
    ['SEN', 'Sensō-ji, Asakusa', 0.5, 3],
    ['MEI', 'Meiji Shrine', 0.5, 3],
    ['SKT', 'Tokyo Skytree', 0.5, 3],
    ['TSU', 'Tsukiji Outer Market', 0.5, 2, 'am'],
    ['SHJ', 'Shinjuku at night', 0.5, 2, 'pm'],
    ['AKI', 'Akihabara', 0.5, 3],
    ['TDL', 'Tokyo Disneyland', 1, 3],
    ['TLB', 'teamLab Planets', 0.5, 3],
  ],
  aroundTokyo: [
    ['FUJ', 'Mount Fuji and the Five Lakes', 1, 2],
    ['HAK', 'Hakone', 1, 2],
    ['KAM', 'Kamakura\'s Great Buddha', 1, 2],
    ['NIK', 'Nikkō', 1, 2],
    ['YOK', 'Yokohama', 1, 2],
  ],
  kyoto: [
    ['FUS', 'Fushimi Inari', 0.5, 2, 'am'],
    ['KIN', 'Kinkaku-ji', 0.5, 2],
    ['KIY', 'Kiyomizu-dera', 0.5, 2],
    ['GIO', 'Gion at dusk', 0.5, 2, 'pm'],
    ['ARA', 'Arashiyama bamboo', 0.5, 2, 'am'],
    ['TEA', 'Tea ceremony', 0.5, 2],
  ],
  kansai: [
    ['KIX', 'Kansai Airport', 0.5, 3],
    ['NAR', 'Nara\'s deer', 1, 3],
    ['OSA', 'Osaka\'s Dōtonbori', 0.5, 2, 'pm'],
    ['OSC', 'Osaka Castle', 0.5, 2],
    ['USJ', 'Universal Studios Japan', 1, 2],
    ['HIM', 'Himeji Castle', 1, 3],
    ['KOY', 'Kōyasan temple stay', 1, 2],
    ['KUM', 'Kumano Kodō', 1, 2],
    ['KOB', 'Kobe beef', 0.5, 2, 'pm'],
  ],
  chubu: [
    ['TAK', 'Takayama', 1, 2],
    ['SHI', 'Shirakawa-gō', 1, 2],
    ['KAN', 'Kanazawa', 1, 3],
    ['ALP', 'Tateyama Kurobe Alpine Route', 1, 2],
    ['MAT', 'Matsumoto Castle', 1, 3],
    ['SNO', 'Jigokudani snow monkeys', 1, 2],
    ['KIS', 'Kiso Valley, Magome to Tsumago', 1, 2],
  ],
  west: [
    ['HIR', 'Hiroshima Peace Park', 1, 2],
    ['MIY', 'Miyajima', 1, 2],
    ['NAO', 'Naoshima art island', 1, 2],
    ['OKY', 'Okayama\'s Kōraku-en', 0.5, 2],
    ['KUR', 'Kurashiki', 1, 2],
    ['IZU', 'Izumo Taisha', 1, 2],
  ],
  kyushuAndOkinawa: [
    ['FUK', 'Fukuoka yatai', 0.5, 2, 'pm'],
    ['NAG', 'Nagasaki', 1, 2],
    ['BEP', 'Beppu hells', 1, 2],
    ['ASO', 'Mount Aso', 1, 2],
    ['YAK', 'Yakushima cedars', 1, 2],
    ['OKI', 'Okinawa beaches', 1, 2],
  ],
  north: [
    ['SAP', 'Sapporo', 1, 2],
    ['SFE', 'Sapporo Snow Festival', 1, 2],
    ['NIS', 'Niseko skiing', 1, 2],
    ['OTA', 'Otaru canal', 1, 2],
    ['FUR', 'Furano lavender', 1, 3],
    ['MAS', 'Matsushima Bay', 1, 3],
    ['GIN', 'Ginzan Onsen', 1, 2],
  ],
  experiences: [
    ['ONS', 'Ryokan and onsen night', 0.5, 2, 'pm'],
    ['SUM', 'Sumo tournament', 0.5, 2],
    ['KAR', 'Karaoke', 0.5, 2, 'pm'],
  ],
  transport: [
    ['$SHI', 'Shinkansen', 0.5, 3],
    ['$JRP', 'JR Pass local train', 0.5, 3],
    ['$FER', 'Ferry', 0.5, 2],
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$NBS', 'Night bus', 0.5, 2],
  ],
};

export const links = [
  // Tokyo
  ['HND', 'SHB'], ['SHB', 'MEI'], ['MEI', 'SHJ'], ['SHJ', 'AKI'], ['AKI', 'SEN'], ['SEN', 'SKT'], ['SKT', 'NRT'],
  ['TSU', 'TLB'], ['TSU', 'AKI'], ['TLB', 'TDL'], ['TDL', 'NRT'], ['KAR', 'SHJ'], ['SUM', 'SKT'],
  // around Tokyo
  ['HND', 'YOK'], ['YOK', 'KAM'], ['KAM', 'HAK'], ['HAK', 'FUJ'], ['SHJ', 'HAK'], ['SEN', 'NIK'], ['ONS', 'HAK'],
  // Kyoto and Kansai
  ['KIY', 'GIO'], ['GIO', 'TEA'], ['KIY', 'FUS'], ['KIN', 'ARA'], ['FUS', 'NAR'], ['NAR', 'OSA'], ['OSA', 'OSC'],
  ['OSA', 'USJ'], ['OSA', 'KIX'], ['KOB', 'OSA'], ['HIM', 'KOB'], ['KOY', 'OSA'], ['KOY', 'KUM'], ['KUM', 'KIX'],
  // Chubu
  ['SHJ', 'MAT'], ['TAK', 'SHI'], ['SHI', 'KAN'], ['KAN', 'ALP'], ['ALP', 'MAT'], ['MAT', 'KIS'], ['KIS', 'TAK'],
  ['SNO', 'MAT'], ['KAN', 'GIO'],
  // the west
  ['HIM', 'OKY'], ['OKY', 'KUR'], ['OKY', 'NAO'], ['HIR', 'MIY'], ['HIR', 'KUR'], ['IZU', 'OKY'],
  // Kyushu
  ['FUK', 'NAG'], ['FUK', 'BEP'], ['BEP', 'ASO'], ['ASO', 'NAG'], ['FUK', 'HIR'],
  // the north
  ['SAP', 'SFE'], ['SAP', 'OTA'], ['SAP', 'NIS'], ['SAP', 'FUR'], ['MAS', 'GIN'], ['MAS', 'NIK'],
  // transport
  ['$SHI', 'SKT'], ['$SHI', 'SHB'], ['$SHI', 'KIY'], ['$SHI', 'OSA'], ['$SHI', 'HIM'], ['$SHI', 'OKY'],
  ['$SHI', 'HIR'], ['$SHI', 'FUK'], ['$SHI', 'KAN'], ['$SHI', 'MAS'], ['$JRP', 'NIK'], ['$JRP', 'NAR'],
  ['$JRP', 'TAK'], ['$JRP', 'MAT'], ['$JRP', 'KUR'], ['$JRP', 'IZU'], ['$JRP', 'OTA'], ['$JRP', 'FUR'],
  ['$FER', 'MIY'], ['$FER', 'NAO'], ['$FER', 'YAK'], ['$FER', 'OKI'], ['$FER', 'BEP'], ['$FLT', 'HND'],
  ['$FLT', 'KIX'], ['$FLT', 'SAP'], ['$FLT', 'FUK'], ['$FLT', 'OKI'], ['$FLT', 'YAK'], ['$FLT', 'NRT'],
  ['$NBS', 'SHJ'], ['$NBS', 'OSA'], ['$NBS', 'KIS'], ['$NBS', 'FUJ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
