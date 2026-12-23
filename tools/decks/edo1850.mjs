// Edo (1850) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The shogun's city, one of the largest in the world, three years before Perry's black ships: the castle and the
// daimyō mansions, Nihonbashi's fish market, kabuki and sumo, the Yoshiwara, and festivals on the Sumida.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Edo1850Deck',
  title: 'Edo',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.16, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1850,
};

export const areas = {
  castle: [
    ['CST', 'Edo Castle', 0.5, 4], ['OTE', 'The Ōte gate', 0.5, 4], ['DMY', 'Daimyō mansions', 0.5, 4],
    ['SNK', 'Sankin-kōtai processions', 0.5, 3, 'am'], ['MOT', 'The moats', 0.5, 4], ['SKR', 'The Sakurada gate', 0.5, 4],
  ],
  nihonbashi: [
    ['NHB', 'The Nihonbashi bridge', 0.5, 4], ['FSH', 'The fish market', 0.5, 3, 'am'], ['MTS', 'Mitsui\'s dry goods store', 0.5, 3],
    ['KRS', 'Rice brokers', 0.5, 4], ['BKS', 'Woodblock print sellers', 0.5, 4], ['SSH', 'A sushi stall', 0.5, 4],
  ],
  asakusa: [
    ['SNS', 'Sensō-ji', 0.5, 3], ['NKM', 'Nakamise shops', 0.5, 3], ['KBK', 'Kabuki at Saruwaka-chō', 0.5, 3, 'pm'],
    ['MSM', 'Misemono sideshows', 0.5, 3], ['YSH', 'The Yoshiwara', 0.5, 3, 'pm'], ['HKS', 'Hokusai\'s neighbourhood', 0.5, 3],
  ],
  sumida: [
    ['RYG', 'Ryōgoku bridge', 0.5, 3], ['HNB', 'The fireworks at Ryōgoku', 0.5, 3, 'pm'], ['SMO', 'Sumo at Ekōin', 0.5, 3],
    ['YKT', 'A yakatabune pleasure boat', 0.5, 3, 'pm'], ['FKG', 'Fukagawa', 0.5, 3], ['TMK', 'Tomioka Hachiman', 0.5, 3],
  ],
  ueno: [
    ['KNE', 'Kan\'ei-ji', 0.5, 4], ['SHN', 'Shinobazu pond', 0.5, 4], ['CHR', 'Cherry blossoms at Ueno', 0.5, 4],
    ['YSM', 'Yushima Seidō', 0.5, 3], ['KND', 'Kanda Myōjin', 0.5, 4],
  ],
  shiba: [
    ['ZJJ', 'Zōjō-ji', 0.5, 3], ['ATG', 'Atago hill', 0.5, 3], ['SNG', 'Sengaku-ji, the 47 rōnin', 0.5, 3],
    ['TKN', 'The Takanawa gate', 0.5, 3], ['BTH', 'A public bathhouse', 0.5, 3, 'pm'], ['TEA', 'A teahouse', 0.5, 3],
  ],
  dayTrips: [
    ['SHG', 'Shinagawa', 1, 3], ['MGR', 'Meguro Fudō', 1, 3], ['OJI', 'Ōji\'s maple valley', 1, 3], ['KMK', 'Kamakura', 1, 3],
    ['ENS', 'Enoshima', 1, 3], ['KWS', 'Kawasaki Daishi', 1, 3], ['NKT', 'Nikkō', 1, 3], ['NRT', 'Narita-san', 1, 4],
  ],
  transport: [
    ['$KAG', 'A kago', 0.5, 3], ['$CHK', 'A chokibune river boat', 0.5, 3], ['$TKD', 'The Tōkaidō', 0.5, 3],
  ],
};

export const links = [
  ['castle', 'nihonbashi'], ['castle', 'shiba'], ['castle', 'ueno'], ['nihonbashi', 'sumida'], ['nihonbashi', 'ueno'],
  ['ueno', 'asakusa'], ['asakusa', 'sumida'], ['nihonbashi', 'shiba'],
  ['$KAG', 'castle'], ['$KAG', 'ueno'], ['$KAG', 'shiba'], ['$KAG', 'MGR'], ['$KAG', 'OJI'], ['$CHK', 'sumida'], ['$CHK', 'asakusa'],
  ['$CHK', 'nihonbashi'], ['$CHK', 'NRT'], ['$TKD', 'SHG'], ['$TKD', 'KWS'], ['$TKD', 'KMK'], ['$TKD', 'ENS'], ['$TKD', 'NKT'],
  ['$TKD', 'nihonbashi'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
