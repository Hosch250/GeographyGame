// Japan destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Narita (NRT), Haneda (HND) and Kansai (KIX) are the hubs; the Shinkansen joins the cities, and a few islands are a flight or ferry away.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'JapanDeck',
  title: 'Japan',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.81, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  tokyo: [
    ['NRT', 'Narita Airport', 0.5, 2],
    ['HND', 'Haneda Airport', 0.5, 2],
    ['SHB', 'Shibuya Crossing', 0.5, 2],
    ['SEN', 'Sensō-ji, Asakusa', 0.5, 2],
    ['MEI', 'Meiji Shrine', 0.5, 2],
    ['SKT', 'Tokyo Skytree', 0.5, 2],
    ['TSU', 'Tsukiji Outer Market', 0.5, 1, 'am'],
    ['SHJ', 'Shinjuku at night', 0.5, 1, 'pm'],
    ['AKI', 'Akihabara', 0.5, 2],
    ['TDL', 'Tokyo Disneyland', 1, 2],
    ['TLB', 'teamLab Planets', 0.5, 2],
    ['UEN', 'Ueno Park museums', 0.5, 2],
    ['GGB', 'Golden Gai bars', 0.5, 1, 'pm'],
  ],
  aroundTokyo: [
    ['FUJ', 'Mount Fuji and the Five Lakes', 1, 1],
    ['HAK', 'Hakone', 1, 1],
    ['KAM', 'Kamakura\'s Great Buddha', 1, 1],
    ['NIK', 'Nikkō', 1, 1],
    ['YOK', 'Yokohama', 1, 1],
  ],
  kyoto: [
    ['FUS', 'Fushimi Inari', 0.5, 1, 'am'],
    ['KIN', 'Kinkaku-ji', 0.5, 1],
    ['KIY', 'Kiyomizu-dera', 0.5, 1],
    ['GIO', 'Gion at dusk', 0.5, 1, 'pm'],
    ['ARA', 'Arashiyama bamboo', 0.5, 1, 'am'],
    ['TEA', 'Tea ceremony', 0.5, 1],
    ['NKM', 'Nishiki Market', 0.5, 1],
  ],
  kansai: [
    ['KIX', 'Kansai Airport', 0.5, 2],
    ['NAR', 'Nara\'s deer', 1, 2],
    ['OSA', 'Osaka\'s Dōtonbori', 0.5, 1, 'pm'],
    ['OSC', 'Osaka Castle', 0.5, 1],
    ['USJ', 'Universal Studios Japan', 1, 1],
    ['HIM', 'Himeji Castle', 1, 2],
    ['KOY', 'Kōyasan temple stay', 1, 2],
    ['KUM', 'Kumano Kodō', 1, 1],
    ['KOB', 'Kobe beef', 0.5, 1, 'pm'],
    ['ARI', 'Arima Onsen', 0.5, 2],
  ],
  chubu: [
    ['TAK', 'Takayama', 1, 1],
    ['SHI', 'Shirakawa-gō', 1, 1],
    ['KAN', 'Kanazawa', 1, 1],
    ['ALP', 'Tateyama Kurobe Alpine Route', 1, 1],
    ['MAT', 'Matsumoto Castle', 1, 2],
    ['SNO', 'Jigokudani snow monkeys', 1, 1],
    ['KIS', 'Kiso Valley, Magome to Tsumago', 1, 2],
    ['KMK', 'Kamikōchi', 1, 1],
  ],
  west: [
    ['HIR', 'Hiroshima Peace Park', 1, 1],
    ['MIY', 'Miyajima', 1, 1],
    ['NAO', 'Naoshima art island', 1, 1],
    ['OKY', 'Okayama\'s Kōraku-en', 0.5, 1],
    ['KUR', 'Kurashiki', 1, 1],
    ['IZU', 'Izumo Taisha', 1, 1],
    ['ONO', 'Onomichi and the Shimanami Kaidō', 1, 1],
  ],
  kyushuAndOkinawa: [
    ['FUK', 'Fukuoka yatai', 0.5, 1, 'pm'],
    ['NAG', 'Nagasaki', 1, 1],
    ['BEP', 'Beppu hells', 1, 1],
    ['ASO', 'Mount Aso', 1, 1],
    ['YAK', 'Yakushima cedars', 1, 1],
    ['OKI', 'Okinawa beaches', 1, 1],
    ['TKG', 'Takachiho Gorge', 0.5, 1],
  ],
  north: [
    ['SAP', 'Sapporo', 1, 1],
    ['SFE', 'Sapporo Snow Festival', 1, 1],
    ['NIS', 'Niseko skiing', 1, 1],
    ['OTA', 'Otaru canal', 1, 1],
    ['FUR', 'Furano lavender', 1, 1],
    ['MAS', 'Matsushima Bay', 1, 1],
    ['GIN', 'Ginzan Onsen', 1, 1],
    ['HMM', 'Hakodate morning market', 0.5, 1, 'am'],
  ],
  experiences: [
    ['ONS', 'Ryokan and onsen night', 0.5, 1, 'pm'],
    ['SUM', 'Sumo tournament', 0.5, 1],
    ['KAR', 'Karaoke', 0.5, 2, 'pm'],
  ],
  transport: [
    ['$JRP', 'JR Pass local train', 0.5, 1],
    ['$FER', 'Ferry', 0.5, 1],
    ['$NBS', 'Night bus', 0.5, 1],
    ['$TSS', 'Tōkaidō–San\'yō Shinkansen', 0.5, 2],
    ['$HKS', 'Hokuriku Shinkansen', 0.5, 2],
    ['$THS', 'Tōhoku Shinkansen', 0.5, 2],
    ['$FHF', 'Domestic flight', 0.5, 1],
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
  ['$JRP', 'NIK'], ['$JRP', 'NAR'],
  ['$JRP', 'TAK'], ['$JRP', 'MAT'], ['$JRP', 'KUR'], ['$JRP', 'IZU'], ['$JRP', 'OTA'], ['$JRP', 'FUR'],
  ['$FER', 'MIY'], ['$FER', 'NAO'], ['$FER', 'YAK'], ['$FER', 'OKI'], ['$FER', 'BEP'], 
  ['$NBS', 'SHJ'], ['$NBS', 'OSA'], ['$NBS', 'KIS'], ['$NBS', 'FUJ'],
  // retune: transport lines and new links
  ['$TSS', 'tokyo'], ['$TSS', 'kyoto'], ['$TSS', 'kansai'], ['$TSS', 'west'], ['$TSS', 'FUK'], ['$TSS', 'NAG'], ['$TSS', 'BEP'],
  ['$TSS', 'ASO'], ['$TSS', 'YAK'], ['$TSS', 'TKG'], ['$HKS', 'tokyo'], ['$HKS', 'chubu'], ['$THS', 'tokyo'], ['$THS', 'north'],
  ['$FHF', 'HND'], ['$FHF', 'FUK'], ['$FHF', 'OKI'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['OKI', 'FUK'], ['OKI', 'NAG'], ['OKI', 'BEP'], ['OKI', 'ASO'], ['OKI', 'YAK'], ['OKI', 'TKG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
