// Uzbekistan destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Tashkent (TAS) is the hub; the Afrosiyob runs to Samarkand and Bukhara, sleeper trains reach Khiva and Nukus, and shared taxis cross into the Fergana Valley.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'UzbekistanDeck',
  title: 'Uzbekistan',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.75, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  tashkent: [
    ['TAS', 'Tashkent Airport', 0.5, 2],
    ['CHO', 'Chorsu Bazaar', 0.5, 2],
    ['HAZ', 'Hazrati Imam complex', 0.5, 2],
    ['MET', 'Metro stations', 0.5, 2],
    ['AMR', 'Amir Timur Square', 0.5, 2],
    ['APL', 'Applied Arts Museum', 0.5, 2],
    ['NAV', 'Navoi Theatre', 0.5, 2, 'pm'],
    ['PLO', 'Central Asian Plov Centre', 0.5, 2],
    ['TVT', 'TV Tower', 0.5, 2],
    ['MAG', 'Magic City', 0.5, 2],
    ['CHI', 'Chimgan', 1, 2],
    ['CHR', 'Charvak reservoir', 1, 2],
    ['AMI', 'Amirsoy', 1, 2],
  ],
  samarkand: [
    ['SKD', 'Samarkand Airport', 0.5, 2],
    ['REG', 'Registan', 0.5, 2],
    ['RLS', 'Registan light show', 0.5, 2, 'pm'],
    ['SHZ', 'Shah-i-Zinda', 0.5, 2],
    ['BIB', 'Bibi-Khanym Mosque', 0.5, 2],
    ['GUR', 'Gur-e-Amir', 0.5, 2],
    ['SIY', 'Siyob Bazaar', 0.5, 2],
    ['ULU', 'Ulugh Beg Observatory', 0.5, 2],
    ['AFR', 'Afrasiyab', 0.5, 2],
    ['MEO', 'Meros paper mill', 0.5, 2],
    ['KON', 'Konigil village', 1, 2],
    ['NON', 'Samarkand bread', 0.5, 2],
    ['URG', 'Urgut market', 1, 2],
    ['SHA', 'Shahrisabz', 1, 2],
    ['AKS', 'Ak-Saray Palace', 0.5, 2],
  ],
  bukhara: [
    ['BHK', 'Bukhara Airport', 0.5, 2],
    ['LYA', 'Lyabi-Hauz', 0.5, 2],
    ['POI', 'Po-i-Kalyan', 0.5, 2],
    ['ARK', 'Ark fortress', 0.5, 2],
    ['CHM', 'Chor Minor', 0.5, 2],
    ['SAM', 'Samanid Mausoleum', 0.5, 2],
    ['TOK', 'Trading domes', 0.5, 2],
    ['MIR', 'Mir-i-Arab Madrasa', 0.5, 2],
    ['HAM', 'Hammam', 0.5, 2],
    ['PUP', 'Puppet theatre', 0.5, 2, 'pm'],
    ['SIT', 'Sitorai Mohi-Hosa', 1, 2],
    ['BAH', 'Bahouddin Naqshband', 1, 2],
    ['NUR', 'Nurata', 1, 2],
    ['YUR', 'Yurt camp at Aydarkul', 1, 2],
    ['CAM', 'Camel ride', 0.5, 2],
  ],
  khivaAndKarakalpakstan: [
    ['UGC', 'Urgench Airport', 0.5, 2],
    ['ICH', 'Itchan Kala', 1, 2],
    ['KAL', 'Kalta Minor', 0.5, 2],
    ['ISL', 'Islam Khodja minaret', 0.5, 2],
    ['TAH', 'Tash-Hauli Palace', 0.5, 2],
    ['DJU', 'Djuma Mosque', 0.5, 2],
    ['SUN', 'Sunset from the walls', 0.5, 2, 'pm'],
    ['ELL', 'Elliq Qala desert fortresses', 1, 2],
    ['NUK', 'Nukus', 1, 2],
    ['SAV', 'Savitsky Museum', 0.5, 2],
    ['MOY', 'Moynaq ship graveyard', 1, 2],
    ['ARA', 'Aral Sea', 1, 2],
    ['MIZ', 'Mizdakhan', 1, 2],
  ],
  ferganaValley: [
    ['FER', 'Fergana', 1, 2],
    ['MAR', 'Margilan silk', 1, 2],
    ['RIS', 'Rishtan ceramics', 1, 2],
    ['KOK', 'Kokand Khudayar Khan Palace', 1, 2],
    ['AND', 'Andijan', 1, 2],
  ],
  transport: [
    ['$AFR', 'Afrosiyob high-speed train', 1, 2],
    ['$SHA', 'Shared taxi', 1, 2],
    ['$SLP', 'Sleeper train', 1, 2],
    ['$DOM', 'Domestic flight', 0.5, 2],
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
  ['$AFR', 'TAS'], ['$AFR', 'SKD'], ['$AFR', 'BHK'], ['$AFR', 'ICH'], ['$SHA', 'TAS'], ['$SHA', 'KOK'],
  ['$SHA', 'FER'], ['$SHA', 'SKD'], ['$SHA', 'SHA'], ['$SHA', 'BHK'], ['$SHA', 'UGC'], ['$SLP', 'TAS'],
  ['$SLP', 'BHK'], ['$SLP', 'UGC'], ['$SLP', 'NUK'], ['$DOM', 'TAS'], ['$DOM', 'SKD'], ['$DOM', 'BHK'],
  ['$DOM', 'UGC'], ['$DOM', 'NUK'], ['$DOM', 'FER'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['BHK', 'UGC'], ['SHA', 'SKD'], ['BHK', 'NUR'], ['SKD', 'ULU'], ['SKD', 'URG'], ['BHK', 'LYA'], ['REG', 'SKD'], ['BHK', 'POI'],
  ['CHO', 'TAS'], ['RLS', 'SKD'], ['BHK', 'CHM'], ['NUK', 'UGC'], ['CHR', 'TAS'], ['SHZ', 'SKD'], ['BIB', 'GUR'], ['AFR', 'SIY'],
  ['MEO', 'NON'], ['KON', 'SHA'], ['BHK', 'SAM'], ['ARK', 'TOK'], ['MIR', 'PUP'], ['HAM', 'SIT'], ['BAH', 'NUR'], ['CAM', 'YUR'],
  ['AFR', 'AKS'], ['ICH', 'UGC'], ['TAS', 'TVT'], ['REG', 'RLS'], ['SHZ', 'SIY'], ['BIB', 'SKD'], ['GUR', 'ULU'], ['MEO', 'URG'],
  ['KON', 'NON'], ['AKS', 'SHA'], ['BHK', 'TOK'], ['LYA', 'POI'], ['ARK', 'CHM'], ['SAM', 'SIT'], ['MIR', 'NUR'], ['HAM', 'PUP'],
  ['BAH', 'YUR'], ['HAZ', 'TAS'], ['BHK', 'CAM'], ['ICH', 'NUK'], ['KAL', 'UGC'], ['CHO', 'MET'], ['AMR', 'TAS'], ['APL', 'NAV'],
  ['MAG', 'PLO'], ['CHI', 'CHR'], ['REG', 'SHZ'], ['RLS', 'SIY'], ['BIB', 'ULU'], ['GUR', 'SKD'], ['AFR', 'MEO'], ['KON', 'URG'],
  ['NON', 'SHA'], ['LYA', 'SAM'], ['POI', 'TOK'], ['ARK', 'MIR'], ['CHM', 'HAM'], ['PUP', 'SIT'], ['BAH', 'CAM'], ['NUR', 'YUR'],
  ['ISL', 'UGC'], ['DJU', 'TAH'], ['ELL', 'SUN'], ['NUK', 'SAV'], ['ARA', 'MOY'], ['AMI', 'TAS'], ['AKS', 'SKD'], ['ICH', 'MIZ'],
  ['CHO', 'HAZ'], ['MET', 'NAV'], ['AMR', 'APL'], ['PLO', 'TVT'], ['CHI', 'MAG'], ['AMI', 'CHR'], ['REG', 'SIY'], ['RLS', 'SHZ'],
  ['BIB', 'MEO'], ['GUR', 'KON'], ['ULU', 'URG'], ['AFR', 'NON'], ['BHK', 'MIR'], ['LYA', 'TOK'], ['POI', 'SAM'], ['ARK', 'HAM'],
  ['CHM', 'PUP'], ['SIT', 'YUR'], ['CAM', 'NUR'], ['KAL', 'TAH'], ['ISL', 'SUN'], ['DJU', 'UGC'], ['ELL', 'NUK'], ['MOY', 'SAV'],
  ['ARA', 'MIZ'], ['REG', 'SHA'], ['AKS', 'RLS'], ['ARK', 'BAH'], ['CHO', 'NAV'], ['HAZ', 'MET'], ['AMR', 'PLO'], ['APL', 'TAS'],
  ['MAG', 'TVT'], ['AMI', 'CHI'], ['SHZ', 'ULU'], ['BIB', 'SIY'], ['GUR', 'MEO'], ['AFR', 'SKD'], ['NON', 'URG'], ['AKS', 'KON'],
  ['BHK', 'HAM'], ['LYA', 'MIR'], ['POI', 'PUP'], ['CHM', 'SAM'], ['TOK', 'YUR'], ['BAH', 'SIT'], ['ICH', 'KAL'], ['ISL', 'TAH'],
  ['DJU', 'SUN'], ['ELL', 'UGC'], ['MOY', 'NUK'], ['ARA', 'SAV'], ['CHO', 'CHR'], ['RLS', 'SHA'], ['LYA', 'NUR'], ['ARK', 'CAM'],
  ['KAL', 'MIZ'], ['HAZ', 'NAV'], ['MET', 'TAS'], ['AMR', 'TVT'], ['APL', 'PLO'], ['CHR', 'MAG'], ['REG', 'ULU'], ['SHZ', 'URG'],
  ['BIB', 'KON'], ['GUR', 'SIY'], ['AFR', 'SHA'], ['MEO', 'SKD'], ['AKS', 'NON'], ['BHK', 'PUP'], ['POI', 'SIT'], ['CHM', 'TOK'],
  ['SAM', 'YUR'], ['HAM', 'MIR'], ['ICH', 'ISL'], ['TAH', 'UGC'], ['DJU', 'ELL'], ['NUK', 'SUN'], ['MIZ', 'SAV'], ['AMR', 'CHI'],
  ['AMI', 'CHO'], ['ARK', 'NUR'], ['BAH', 'BHK'], ['CAM', 'LYA'], ['ICH', 'MOY'], ['ARA', 'UGC'], ['HAZ', 'PLO'], ['MET', 'TVT'],
  ['APL', 'MAG'], ['NAV', 'TAS'], ['REG', 'URG'], ['RLS', 'ULU'], ['BIB', 'SHZ'], ['GUR', 'NON'], ['SIY', 'SKD'], ['AFR', 'KON'],
  ['MEO', 'SHA'], ['POI', 'YUR'], ['CHM', 'MIR'], ['SAM', 'TOK'], ['HAM', 'NUR'], ['BAH', 'PUP'], ['CAM', 'SIT'], ['KAL', 'SUN'],
  ['ISL', 'NUK'], ['DJU', 'SAV'], ['ELL', 'TAH'], ['MIZ', 'MOY'], ['AMR', 'CHR'], ['APL', 'CHI'], ['AMI', 'HAZ'], ['AKS', 'REG'],
  ['ARA', 'ICH'], ['CHO', 'PLO'], ['NAV', 'TVT'], ['MAG', 'TAS'], ['CHI', 'MET'], ['RLS', 'URG'], ['BIB', 'NON'], ['GUR', 'SHZ'],
  ['SIY', 'ULU'], ['KON', 'SKD'], ['AKS', 'MEO'], ['BHK', 'SIT'], ['LYA', 'PUP'], ['ARK', 'POI'], ['CHM', 'NUR'], ['MIR', 'SAM'],
  ['HAM', 'TOK'], ['KAL', 'NUK'], ['ISL', 'SAV'], ['DJU', 'MOY'], ['SUN', 'UGC'], ['ELL', 'MIZ'], ['ARA', 'TAH'], ['$SHA', 'SHA'],
  ['APL', 'CHR'], ['AMI', 'MET'], ['AFR', 'REG'], ['BHK', 'YUR'], ['BAH', 'LYA'], ['CAM', 'POI'], ['CHO', 'TVT'], ['HAZ', 'MAG'],
  ['AMR', 'NAV'], ['PLO', 'TAS'], ['CHR', 'KOK'], ['BIB', 'RLS'], ['GUR', 'URG'], ['AFR', 'SHZ'], ['MEO', 'SIY'], ['KON', 'ULU'],
  ['ARK', 'SAM'], ['CHM', 'SIT'], ['MIR', 'TOK'], ['HAM', 'YUR'], ['NUR', 'PUP'], ['ICH', 'TAH'], ['KAL', 'SAV'], ['ISL', 'MOY'],
  ['DJU', 'NUK'], ['ARA', 'SUN'], ['MIZ', 'UGC'], ['$SHA', 'FER'], ['$DOM', 'SKD'], ['CHI', 'TAS'], ['AMI', 'AMR'], ['BIB', 'SHA'],
  ['NON', 'REG'], ['AKS', 'SHZ'], ['BAH', 'POI'], ['CAM', 'CHM'], ['ELL', 'ICH'], ['CHO', 'MAG'], ['HAZ', 'TVT'], ['MET', 'PLO'],
  ['CHI', 'NAV'], ['AMI', 'APL'], ['GUR', 'RLS'], ['SIY', 'URG'], ['AFR', 'ULU'], ['KON', 'MEO'], ['LYA', 'SIT'], ['ARK', 'BHK'],
  ['MIR', 'YUR'], ['HAM', 'SAM'], ['PUP', 'TOK'], ['KAL', 'MOY'], ['ISL', 'MIZ'], ['SUN', 'TAH'], ['ELL', 'SAV'], ['ARA', 'DJU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
