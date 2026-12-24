// Uzbekistan destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Tashkent (TAS) is the hub; the Afrosiyob runs to Samarkand and Bukhara, sleeper trains reach Khiva and Nukus, and shared taxis cross into the Fergana Valley.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UzbekistanDeck',
  title: 'Uzbekistan',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.81, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  tashkent: [
    ['TAS', 'Tashkent Airport', 0.5, 2],
    ['CHO', 'Chorsu Bazaar', 0.5, 1],
    ['HAZ', 'Hazrati Imam complex', 0.5, 1],
    ['MET', 'Metro stations', 0.5, 1],
    ['AMR', 'Amir Timur Square', 0.5, 1],
    ['APL', 'Applied Arts Museum', 0.5, 1],
    ['NAV', 'Navoi Theatre', 0.5, 1, 'pm'],
    ['PLO', 'Central Asian Plov Centre', 0.5, 1],
    ['TVT', 'TV Tower', 0.5, 1],
    ['MAG', 'Magic City', 0.5, 1],
    ['CHI', 'Chimgan', 1, 1],
    ['CHR', 'Charvak reservoir', 1, 1],
    ['AMI', 'Amirsoy', 1, 1],
    ['KUK', 'Kukeldash Madrasa', 0.5, 1],
    ['MMQ', 'Minor Mosque', 0.5, 1],
  ],
  samarkand: [
    ['SKD', 'Samarkand Airport', 0.5, 2],
    ['REG', 'Registan', 0.5, 1],
    ['RLS', 'Registan light show', 0.5, 1, 'pm'],
    ['SHZ', 'Shah-i-Zinda', 0.5, 1],
    ['BIB', 'Bibi-Khanym Mosque', 0.5, 2],
    ['GUR', 'Gur-e-Amir', 0.5, 2],
    ['SIY', 'Siyob Bazaar', 0.5, 1],
    ['ULU', 'Ulugh Beg Observatory', 0.5, 1],
    ['AFR', 'Afrasiyab', 0.5, 2],
    ['MEO', 'Meros paper mill', 0.5, 2],
    ['KON', 'Konigil village', 1, 2],
    ['NON', 'Samarkand bread', 0.5, 2],
    ['URG', 'Urgut market', 1, 2],
    ['SHA', 'Shahrisabz', 1, 1],
    ['AKS', 'Ak-Saray Palace', 0.5, 1],
    ['HKM', 'Hazrat Khizr Mosque', 0.5, 2],
    ['IBM', 'Imam al-Bukhari Mausoleum', 0.5, 2],
  ],
  bukhara: [
    ['BHK', 'Bukhara Airport', 0.5, 2],
    ['LYA', 'Lyabi-Hauz', 0.5, 1],
    ['POI', 'Po-i-Kalyan', 0.5, 1],
    ['ARK', 'Ark fortress', 0.5, 1],
    ['CHM', 'Chor Minor', 0.5, 1],
    ['SAM', 'Samanid Mausoleum', 0.5, 1],
    ['TOK', 'Trading domes', 0.5, 1],
    ['MIR', 'Mir-i-Arab Madrasa', 0.5, 1],
    ['HAM', 'Hammam', 0.5, 1],
    ['PUP', 'Puppet theatre', 0.5, 1, 'pm'],
    ['SIT', 'Sitorai Mohi-Hosa', 1, 2],
    ['BAH', 'Bahouddin Naqshband', 1, 2],
    ['NUR', 'Nurata', 1, 1],
    ['YUR', 'Yurt camp at Aydarkul', 1, 1],
    ['CAM', 'Camel ride', 0.5, 1],
    ['BHZ', 'Bolo Hauz Mosque', 0.5, 1],
    ['CAY', 'Chashma-Ayub', 0.5, 1],
  ],
  khivaAndKarakalpakstan: [
    ['UGC', 'Urgench Airport', 0.5, 1],
    ['ICH', 'Itchan Kala', 1, 1],
    ['KAL', 'Kalta Minor', 0.5, 1],
    ['ISL', 'Islam Khodja minaret', 0.5, 1],
    ['TAH', 'Tash-Hauli Palace', 0.5, 1],
    ['DJU', 'Djuma Mosque', 0.5, 1],
    ['SUN', 'Sunset from the walls', 0.5, 1, 'pm'],
    ['ELL', 'Elliq Qala desert fortresses', 1, 1],
    ['NUK', 'Nukus', 1, 1],
    ['SAV', 'Savitsky Museum', 0.5, 1],
    ['MOY', 'Moynaq ship graveyard', 1, 1],
    ['ARA', 'Aral Sea', 1, 1],
    ['MIZ', 'Mizdakhan', 1, 1],
    ['TPK', 'Toprak Kala', 0.5, 1],
  ],
  ferganaValley: [
    ['FER', 'Fergana', 1, 1],
    ['MAR', 'Margilan silk', 1, 1],
    ['RIS', 'Rishtan ceramics', 1, 1],
    ['KOK', 'Kokand Khudayar Khan Palace', 1, 1],
    ['AND', 'Andijan', 1, 1],
    ['NBZ', 'Namangan bazaar', 0.5, 1],
  ],
  transport: [
    ['$AFR', 'Afrosiyob high-speed train', 1, 1],
    ['$SLP', 'Sleeper train', 1, 1],
    ['$SKP', 'Shared taxi over the Kamchik Pass', 1, 2],
    ['$FTN', 'Flight Tashkent–Nukus', 0.5, 1],
    ['$JMY', 'Jeep to Moynaq', 0.5, 1],
  ],
};

export const links = [
  // Tashkent
  ['TAS', 'AMR'], ['AMR', 'NAV'], ['NAV', 'APL'], ['APL', 'AMR'], ['AMR', 'MET'], ['MET', 'CHO'], ['CHO', 'HAZ'],
  ['CHO', 'PLO'], ['PLO', 'TVT'], ['TVT', 'MAG'], ['TAS', 'CHI'], ['CHI', 'CHR'], ['CHR', 'AMI'],
  // Samarkand
  ['CHO', 'SKD'], ['SKD', 'REG'], ['REG', 'RLS'], ['REG', 'BIB'], ['BIB', 'SIY'], ['SIY', 'SHZ'], ['REG', 'GUR'],
  ['SHZ', 'AFR'], ['AFR', 'ULU'], ['NON', 'SIY'], ['AFR', 'MEO'], ['MEO', 'KON'], ['REG', 'URG'], ['GUR', 'SHA'],
  ['SHA', 'AKS'],
  // Bukhara
  ['BHK', 'LYA'], ['LYA', 'TOK'], ['TOK', 'POI'], ['POI', 'ARK'], ['POI', 'MIR'], ['LYA', 'HAM'], ['LYA', 'PUP'],
  ['CHM', 'LYA'], ['SAM', 'ARK'], ['SIT', 'BHK'], ['BAH', 'SIT'], ['YUR', 'NUR'], ['YUR', 'CAM'], ['NUR', 'SKD'],
  ['BHK', 'YUR'],
  // Khiva and Karakalpakstan
  ['BHK', 'UGC'], ['UGC', 'ICH'], ['ICH', 'KAL'], ['KAL', 'ISL'], ['ISL', 'TAH'], ['TAH', 'DJU'], ['DJU', 'ICH'],
  ['ICH', 'SUN'], ['UGC', 'ELL'], ['ELL', 'NUK'], ['NUK', 'SAV'], ['NUK', 'MIZ'], ['NUK', 'MOY'], ['MOY', 'ARA'],
  // the Fergana Valley
  ['CHR', 'KOK'], ['KOK', 'RIS'], ['RIS', 'FER'], ['FER', 'MAR'], ['FER', 'AND'],
  // transport
  ['$AFR', 'TAS'], ['$AFR', 'SKD'], ['$AFR', 'BHK'], ['$AFR', 'ICH'], 
  ['$SLP', 'TAS'],
  ['$SLP', 'BHK'], ['$SLP', 'UGC'], ['$SLP', 'NUK'], 
  // retune: transport lines and new links
  ['$SKP', 'tashkent'], ['$SKP', 'KOK'], ['$FTN', 'TAS'], ['$FTN', 'NUK'], ['$JMY', 'NUK'], ['$JMY', 'MOY'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MOY', 'UGC'], ['MOY', 'ICH'], ['MOY', 'KAL'], ['MOY', 'ISL'], ['MOY', 'TAH'], ['MOY', 'DJU'], ['MOY', 'SUN'], ['ARA', 'UGC'],
  ['ARA', 'ICH'], ['ARA', 'KAL'], ['ARA', 'ISL'], ['ARA', 'TAH'], ['ARA', 'DJU'], ['ARA', 'SUN'], ['CHI', 'TAS'], ['CHI', 'CHO'],
  ['CHI', 'HAZ'], ['CHI', 'MET'], ['CHI', 'AMR'], ['CHI', 'APL'], ['CHI', 'NAV'], ['CHI', 'PLO'], ['CHI', 'TVT'], ['CHI', 'MAG'],
  ['CHI', 'KUK'], ['CHI', 'MMQ'], ['CHR', 'TAS'], ['CHR', 'CHO'], ['CHR', 'HAZ'], ['CHR', 'MET'], ['CHR', 'AMR'], ['CHR', 'APL'],
  ['CHR', 'NAV'], ['CHR', 'PLO'], ['CHR', 'TVT'], ['CHR', 'MAG'], ['CHR', 'KUK'], ['CHR', 'MMQ'], ['AMI', 'TAS'], ['AMI', 'CHO'],
  ['AMI', 'HAZ'], ['AMI', 'MET'], ['AMI', 'AMR'], ['AMI', 'APL'], ['AMI', 'NAV'], ['AMI', 'PLO'], ['AMI', 'TVT'], ['AMI', 'MAG'],
  ['AMI', 'KUK'], ['AMI', 'MMQ'], ['SHA', 'SKD'], ['SHA', 'REG'], ['SHA', 'RLS'], ['SHA', 'SHZ'], ['SHA', 'BIB'], ['SHA', 'GUR'],
  ['SHA', 'SIY'], ['SHA', 'ULU'], ['SHA', 'AFR'], ['SHA', 'MEO'], ['SHA', 'NON'], ['SHA', 'HKM'], ['AKS', 'SKD'], ['AKS', 'REG'],
  ['AKS', 'RLS'], ['AKS', 'SHZ'], ['AKS', 'BIB'], ['AKS', 'GUR'], ['AKS', 'SIY'], ['AKS', 'ULU'], ['AKS', 'AFR'], ['AKS', 'MEO'],
  ['AKS', 'NON'], ['AKS', 'HKM'], ['NUR', 'BHK'], ['NUR', 'LYA'], ['NUR', 'POI'], ['NUR', 'ARK'], ['NUR', 'CHM'], ['NUR', 'SAM'],
  ['NUR', 'TOK'], ['NUR', 'MIR'], ['NUR', 'HAM'], ['NUR', 'PUP'], ['NUR', 'BHZ'], ['NUR', 'CAY'], ['YUR', 'BHK'], ['YUR', 'LYA'],
  ['YUR', 'POI'], ['YUR', 'ARK'], ['YUR', 'CHM'], ['YUR', 'SAM'], ['YUR', 'TOK'], ['YUR', 'MIR'], ['YUR', 'HAM'], ['YUR', 'PUP'],
  ['YUR', 'BHZ'], ['YUR', 'CAY'], ['CAM', 'BHK'], ['CAM', 'LYA'], ['CAM', 'POI'], ['CAM', 'ARK'], ['CAM', 'CHM'], ['CAM', 'SAM'],
  ['CAM', 'TOK'], ['CAM', 'MIR'], ['CAM', 'HAM'], ['CAM', 'PUP'], ['CAM', 'BHZ'], ['CAM', 'CAY'], ['NUK', 'UGC'], ['NUK', 'ICH'],
  ['NUK', 'KAL'], ['NUK', 'ISL'], ['NUK', 'TAH'], ['NUK', 'DJU'], ['NUK', 'SUN'], ['SAV', 'UGC'], ['SAV', 'ICH'], ['SAV', 'KAL'],
  ['SAV', 'ISL'], ['SAV', 'TAH'], ['SAV', 'DJU'], ['SAV', 'SUN'], ['MIZ', 'UGC'], ['MIZ', 'ICH'], ['MIZ', 'KAL'], ['MIZ', 'ISL'],
  ['MIZ', 'TAH'], ['MIZ', 'DJU'], ['MIZ', 'SUN'], ['KOK', 'AND'], ['KOK', 'NBZ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
