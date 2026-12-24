// Edo (1850) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The shogun's city, one of the largest in the world, three years before Perry's black ships: the castle and the
// daimyō mansions, Nihonbashi's fish market, kabuki and sumo, the Yoshiwara, and festivals on the Sumida.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Edo1850Deck',
  title: 'Edo',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 3.7 (mean 1.35, 2.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1850,
};

export const areas = {
  castle: [
    ['CST', 'Edo Castle', 0.5, 2], ['OTE', 'The Ōte gate', 0.5, 2], ['DMY', 'Daimyō mansions', 0.5, 2],
    ['SNK', 'Sankin-kōtai processions', 0.5, 1, 'am'], ['MOT', 'The moats', 0.5, 2], ['SKR', 'The Sakurada gate', 0.5, 2],
    ['HIE', 'The Sannō shrine', 0.5, 2],
  ],
  nihonbashi: [
    ['NHB', 'The Nihonbashi bridge', 0.5, 2], ['FSH', 'The fish market', 0.5, 1, 'am'], ['MTS', 'Mitsui\'s dry goods store', 0.5, 2],
    ['KRS', 'Rice brokers', 0.5, 2], ['BKS', 'Woodblock print sellers', 0.5, 2], ['SSH', 'A sushi stall', 0.5, 2],
  ],
  asakusa: [
    ['SNS', 'Sensō-ji', 0.5, 1], ['NKM', 'Nakamise shops', 0.5, 1], ['KBK', 'Kabuki at Saruwaka-chō', 0.5, 1, 'pm'],
    ['MSM', 'Misemono sideshows', 0.5, 2], ['YSH', 'The Yoshiwara', 0.5, 1, 'pm'], ['HKS', 'Hokusai\'s neighbourhood', 0.5, 2],
  ],
  sumida: [
    ['RYG', 'Ryōgoku bridge', 0.5, 1], ['HNB', 'The fireworks at Ryōgoku', 0.5, 1, 'pm'], ['SMO', 'Sumo at Ekōin', 0.5, 2],
    ['YKT', 'A yakatabune pleasure boat', 0.5, 1, 'pm'], ['FKG', 'Fukagawa', 0.5, 2], ['TMK', 'Tomioka Hachiman', 0.5, 2],
  ],
  ueno: [
    ['KNE', 'Kan\'ei-ji', 0.5, 2], ['SHN', 'Shinobazu pond', 0.5, 1], ['CHR', 'Cherry blossoms at Ueno', 0.5, 2],
    ['YSM', 'Yushima Seidō', 0.5, 2], ['KND', 'Kanda Myōjin', 0.5, 2],
    ['YST', 'Yushima Tenjin', 0.5, 2],
  ],
  shiba: [
    ['ZJJ', 'Zōjō-ji', 0.5, 1], ['ATG', 'Atago hill', 0.5, 2], ['SNG', 'Sengaku-ji, the 47 rōnin', 0.5, 2],
    ['TKN', 'The Takanawa gate', 0.5, 1], ['BTH', 'A public bathhouse', 0.5, 2, 'pm'], ['TEA', 'A teahouse', 0.5, 1],
  ],
  dayTrips: [
    ['KMK', 'Kamakura', 1, 2],
    ['ENS', 'Enoshima', 1, 2], ['KWS', 'Kawasaki Daishi', 1, 2], ['NKT', 'Nikkō', 1, 2], ['NRT', 'Narita-san', 1, 2],
    ['OYM', 'The Ōyama pilgrimage', 1, 2],
    ['HKN', 'The Hakone checkpoint', 1, 2],
    ['KWG', 'Kawagoe', 1, 2],
  ],
  north: [
    ['KKR', 'Koishikawa Kōrakuen', 0.5, 2],
    ['RKG', 'The Rikugien garden', 0.5, 1],
    ['ITB', 'Itabashi post town', 0.5, 2],
    ['SNJ', 'Senju post town', 0.5, 2],
    ['MKJ', 'The Mukōjima flower garden', 0.5, 2],
  ],
  west: [
    ['NSJ', 'Naitō-Shinjuku', 0.5, 1],
  ],
  bay: [
    ['HMG', 'The Hama palace', 0.5, 1],
    ['TKH', 'Tsukiji Hongan-ji', 0.5, 1],
    ['KBA', 'The Kiba lumberyards', 0.5, 2],
  ],
  kamakuraTown: [
    ['TRG', 'Tsurugaoka Hachiman-gū', 0.5, 1],
  ],
  shg: [['SHG', 'Shinagawa', 0.5, 1]],
  mgr: [['MGR', 'Meguro Fudō', 0.5, 1]],
  oji: [['OJI', 'Ōji\'s maple valley', 0.5, 1]],
  transport: [
    ['$KAG', 'A kago', 0.5, 2], ['$CHK', 'A chokibune river boat', 0.5, 2], ['$TKD', 'The Tōkaidō', 0.5, 2],
  ],
};

export const links = [
  ['SNK', 'BKS'], ['DMY', 'NHB'], ['SNK', 'BTH'], ['HIE', 'ATG'], ['OTE', 'YSM'], ['MOT', 'KND'], ['KRS', 'HNB'],
  ['SSH', 'YKT'], ['MTS', 'YSM'], ['FSH', 'KND'], ['KNE', 'YSH'], ['CHR', 'MSM'], ['HKS', 'SMO'], ['NKM', 'HNB'],
  ['BKS', 'BTH'], ['NHB', 'ATG'], ['$KAG', 'HIE'], ['$KAG', 'KNE'], ['$KAG', 'SNG'], ['$KAG', 'MGR'], ['$KAG', 'OJI'],
  ['$CHK', 'TMK'], ['$CHK', 'KBK'], ['$CHK', 'SSH'], ['$CHK', 'NRT'], ['$TKD', 'SHG'], ['$TKD', 'KWS'], ['$TKD', 'KMK'],
  ['$TKD', 'ENS'], ['$TKD', 'NKT'], ['$TKD', 'NHB'], ['KKR', 'YST'], ['RKG', 'KNE'], ['MKJ', 'KBK'], ['SNJ', 'YSH'],
  ['NSJ', 'HIE'], ['NSJ', 'ATG'], ['KBA', 'TMK'], ['TKH', 'FKG'], ['TKH', 'NHB'], ['HMG', 'BKS'], ['ITB', 'KWG'],
  ['ITB', '$KAG'], ['SNJ', 'NKT'], ['SNJ', 'NRT'], ['SNJ', '$KAG'], ['MKJ', '$CHK'], ['NSJ', 'OYM'], ['NSJ', '$KAG'],
  ['TRG', 'KMK'], ['TRG', 'ENS'], ['HKN', '$TKD'], ['HKN', 'OYM'], ['KWG', '$CHK'], ['KBA', '$CHK'],
  // retune: transport lines and new links
  ['MTS', 'BTH'], ['FSH', 'BTH'], ['NHB', 'BTH'],
  // retune: transport lines and new links
  ['KWS', 'SHG'], ['HKN', 'SHG'], ['OYM', 'SHG'], ['OJI', 'ITB'],
  // retune: transport lines and new links
  ['MGR', 'SNG'],
  // retune: transport lines and new links
  ['SSH', 'BTH'], ['KRS', 'HKS'], ['FKG', 'KBA'], ['KRS', 'SMO'], ['SNK', 'NHB'], ['HKS', 'HNB'], ['KRS', 'RYG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
