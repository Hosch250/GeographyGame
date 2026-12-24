// Georgia destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Tbilisi (TBS) is the hub; marshrutkas fill the gaps, the Stadler train runs to Batumi, and flights reach Mestia.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'GeorgiaDeck',
  title: 'Georgia',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.77, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  tbilisi: [
    ['TBS', 'Tbilisi Airport', 0.5, 2],
    ['OLD', 'Old Tbilisi', 0.5, 2],
    ['NAR', 'Narikala Fortress', 0.5, 2],
    ['CAB', 'Narikala cable car', 0.5, 2],
    ['ABA', 'Abanotubani sulfur baths', 0.5, 2],
    ['RUS', 'Rustaveli Avenue', 0.5, 2],
    ['BRI', 'Bridge of Peace', 0.5, 1, 'pm'],
    ['MTA', 'Mtatsminda Park', 0.5, 1, 'pm'],
    ['HOL', 'Holy Trinity Cathedral', 0.5, 2],
    ['FAB', 'Fabrika', 0.5, 1, 'pm'],
    ['DRY', 'Dry Bridge Market', 0.5, 2],
    ['KHA', 'Khinkali dinner', 0.5, 2],
    ['SUP', 'Supra feast', 0.5, 1, 'pm'],
    ['KHC', 'Khachapuri', 0.5, 2],
    ['GNM', 'Georgian National Museum', 0.5, 2],
    ['CHR', 'Chronicles of Georgia', 0.5, 2],
    ['MTK', 'Mtskheta', 1, 2],
    ['JVA', 'Jvari Monastery', 0.5, 2],
    ['SVE', 'Svetitskhoveli', 0.5, 2],
  ],
  kakheti: [
    ['SIG', 'Sighnaghi', 1, 1],
    ['BOD', 'Bodbe Monastery', 0.5, 1],
    ['TEL', 'Telavi', 1, 1],
    ['ALA', 'Alaverdi', 0.5, 1],
    ['QVE', 'Qvevri winery', 0.5, 1],
    ['KIN', 'Kindzmarauli cellars', 0.5, 1],
    ['GRE', 'Gremi', 0.5, 1],
    ['DAV', 'David Gareja', 1, 1],
    ['TUS', 'Tusheti', 1, 1],
    ['OMA', 'Omalo', 1, 1],
    ['LAG', 'Lagodekhi', 1, 1],
  ],
  greaterCaucasus: [
    ['KAZ', 'Kazbegi', 1, 2],
    ['GER', 'Gergeti Trinity Church', 0.5, 2],
    ['ANA', 'Ananuri', 0.5, 2],
    ['GUD', 'Gudauri', 1, 2],
    ['FRI', 'Friendship Monument', 0.5, 2],
    ['TRU', 'Truso Valley', 1, 2],
    ['JUT', 'Juta', 1, 2],
    ['SVA', 'Svaneti', 1, 2],
    ['MES', 'Mestia', 1, 2],
    ['USH', 'Ushguli', 1, 2],
    ['TOW', 'Svan towers', 0.5, 2],
    ['CHA', 'Chalaadi Glacier', 1, 2],
    ['KOR', 'Koruldi Lakes', 1, 2],
    ['KHE', 'Khevsureti', 1, 2],
    ['SHA', 'Shatili', 1, 2],
  ],
  west: [
    ['KUT', 'Kutaisi', 1, 2],
    ['GEL', 'Gelati Monastery', 0.5, 2],
    ['BAG', 'Bagrati Cathedral', 0.5, 2],
    ['PRO', 'Prometheus Cave', 1, 2],
    ['MAR', 'Martvili Canyon', 1, 1],
    ['OKA', 'Okatse Canyon', 1, 1],
    ['KAT', 'Katskhi Pillar', 0.5, 1],
    ['TSK', 'Tskaltubo spa', 1, 2],
    ['BAT', 'Batumi', 1, 2],
    ['ALI', 'Ali and Nino statue', 0.5, 1, 'pm'],
    ['BOT', 'Batumi Botanical Garden', 0.5, 1],
    ['MAK', 'Makhuntseti waterfall', 0.5, 1],
    ['ADJ', 'Adjarian khachapuri', 0.5, 2],
    ['GON', 'Gonio Fortress', 0.5, 1],
  ],
  south: [
    ['VAR', 'Vardzia', 1, 1],
    ['RAB', 'Rabati Castle', 1, 1],
    ['BOR', 'Borjomi', 1, 1],
    ['BOJ', 'Borjomi-Kharagauli', 1, 1],
    ['GOR', 'Gori', 1, 1],
    ['UPL', 'Uplistsikhe', 1, 1],
  ],
  transport: [
    ['$TRN', 'Stadler train', 1, 1],
    ['$MET', 'Tbilisi Metro', 0.5, 1],
    ['$DOM', 'Mestia flight', 0.5, 1],
    ['$TAX', 'Bolt taxi', 0.5, 2],
    ['$MKZ', 'Marshrutka to Kazbegi', 0.5, 2],
    ['$MSG', 'Marshrutka to Sighnaghi', 0.5, 2],
    ['$MKB', 'Marshrutka Kutaisi–Borjomi', 0.5, 1],
  ],
};

export const links = [
  // Tbilisi
  ['TBS', 'OLD'], ['OLD', 'NAR'], ['NAR', 'CAB'], ['CAB', 'RUS'], ['OLD', 'ABA'], ['OLD', 'BRI'], ['BRI', 'RUS'],
  ['RUS', 'MTA'], ['HOL', 'OLD'], ['FAB', 'DRY'], ['DRY', 'RUS'], ['KHA', 'OLD'], ['SUP', 'ABA'], ['KHC', 'OLD'],
  ['GNM', 'RUS'], ['CHR', 'HOL'], ['MTK', 'JVA'], ['MTK', 'SVE'], ['MTK', 'TBS'],
  // Kakheti
  ['SIG', 'BOD'], ['SIG', 'TEL'], ['TEL', 'ALA'], ['TEL', 'QVE'], ['QVE', 'KIN'], ['TEL', 'GRE'], ['DAV', 'SIG'],
  ['TUS', 'OMA'], ['OMA', 'TEL'], ['LAG', 'SIG'], ['SIG', 'TBS'],
  // the Greater Caucasus
  ['KAZ', 'GER'], ['ANA', 'GUD'], ['GUD', 'FRI'], ['FRI', 'KAZ'], ['KAZ', 'TRU'], ['KAZ', 'JUT'], ['ANA', 'MTK'],
  ['SVA', 'MES'], ['MES', 'USH'], ['MES', 'TOW'], ['MES', 'CHA'], ['MES', 'KOR'], ['KHE', 'SHA'], ['ANA', 'KHE'],
  // the west and the south
  ['KUT', 'GEL'], ['KUT', 'BAG'], ['KUT', 'PRO'], ['PRO', 'MAR'], ['MAR', 'OKA'], ['KAT', 'KUT'], ['TSK', 'PRO'],
  ['BAT', 'ALI'], ['BAT', 'BOT'], ['BOT', 'MAK'], ['BAT', 'ADJ'], ['BAT', 'GON'], ['KUT', 'BAT'], ['MES', 'KUT'],
  ['VAR', 'RAB'], ['RAB', 'BOR'], ['BOR', 'BOJ'], ['BOR', 'GOR'], ['GOR', 'UPL'], ['GOR', 'MTK'], ['BOR', 'KUT'],
  // transport
  ['$TRN', 'TBS'], ['$TRN', 'GOR'], ['$TRN', 'KUT'], ['$TRN', 'BAT'], ['$TRN', 'BOR'], ['$MET', 'TBS'],
  ['$MET', 'RUS'], ['$MET', 'DRY'], ['$MET', 'OLD'], ['$DOM', 'TBS'], ['$DOM', 'MES'], ['$DOM', 'KUT'],
  ['$TAX', 'OLD'], ['$TAX', 'RUS'], ['$TAX', 'FAB'], ['$TAX', 'MTA'],
  // retune: transport lines and new links
  ['$MKZ', 'tbilisi'], ['$MKZ', 'KAZ'], ['$MKZ', 'GER'], ['$MKZ', 'ANA'], ['$MKZ', 'GUD'], ['$MKZ', 'FRI'], ['$MKZ', 'TRU'],
  ['$MKZ', 'JUT'], ['$MSG', 'tbilisi'], ['$MSG', 'SIG'], ['$MSG', 'BOD'], ['$MSG', 'TEL'], ['$MSG', 'ALA'], ['$MSG', 'QVE'],
  ['$MSG', 'KIN'], ['$MSG', 'GRE'], ['$MKB', 'KUT'], ['$MKB', 'GEL'], ['$MKB', 'BAG'], ['$MKB', 'PRO'], ['$MKB', 'TSK'],
  ['$MKB', 'BOR'], ['$MKB', 'BOJ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
