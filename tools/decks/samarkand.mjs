// Samarkand destination deck (Grand Tour plan). City deck under Uzbekistan. Not balanced yet.
// Day trips leave from Samarkand station for the Afrosiyob to Bukhara and Tashkent, the shared-taxi stands by Siyob Bazaar, or Samarkand Airport (SKD).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SamarkandDeck',
  title: 'Samarkand',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.68, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  registan: [
    ['REG', 'Registan', 0.5, 3],
    ['RLN', 'Registan light show', 0.5, 1, 'pm'],
    ['ULU', 'Ulugh Beg Madrasa', 0.5, 2],
    ['SHE', 'Sher-Dor Madrasa', 0.5, 2],
    ['TIL', 'Tilya-Kori Madrasa', 0.5, 2],
    ['MIN', 'Climb a Registan minaret', 0.5, 3, 'am'],
  ],
  oldCity: [
    ['BIB', 'Bibi-Khanym Mosque', 0.5, 2],
    ['SIY', 'Siyob Bazaar', 0.5, 1, 'am'],
    ['BRE', 'Samarkand bread', 0.5, 2],
    ['SHA', 'Shah-i-Zinda necropolis', 0.5, 2],
    ['GUR', 'Gur-e-Amir, Tamerlane\'s tomb', 0.5, 3],
    ['RUK', 'Rukhobod Mausoleum', 0.5, 2],
    ['AKS', 'Ak-Saray', 0.5, 2],
    ['HAZ', 'Hazrat Khizr Mosque', 0.5, 2],
    ['JEW', 'Jewish quarter', 0.5, 2],
  ],
  afrosiyobAndTheNorth: [
    ['AFR', 'Afrosiyob museum and the murals', 0.5, 2],
    ['OBS', 'Ulugh Beg Observatory', 0.5, 2],
    ['DAN', 'Tomb of the prophet Daniel', 0.5, 2],
    ['IMA', 'Imam al-Bukhari complex', 0.5, 2],
  ],
  craftsAndFood: [
    ['PAP', 'Meros paper mill at Konigil', 0.5, 3],
    ['SIL', 'Silk carpet factory', 0.5, 2],
    ['SUZ', 'Suzani embroidery', 0.5, 2],
    ['PLO', 'Plov centre', 0.5, 3],
    ['SAM', 'Samsa', 0.5, 2],
    ['SHH', 'Shashlik', 0.5, 1, 'pm'],
    ['TEA', 'Chaikhana', 0.5, 2],
    ['WIN', 'Khovrenko wine tasting', 0.5, 2, 'pm'],
    ['NAT', 'National dress show', 0.5, 2, 'pm'],
    ['ELM', 'El Merosi theatre', 0.5, 2, 'pm'],
    ['ETE', 'Eternal City reconstructed town', 0.5, 3],
  ],
  dayTrips: [
    ['SHS', 'Shahrisabz, Ak-Saray Palace', 1, 1],
    ['URG', 'Urgut bazaar', 1, 3],
    ['AMA', 'Amankutan', 1, 3],
    ['AYD', 'Aydarkul lake yurt camp', 1, 3],
    ['NUR', 'Nuratau mountains homestay', 1, 3],
    ['SEN', 'Sentob village', 1, 3],
    ['PAN', 'Penjikent, Tajikistan', 1, 3],
    ['SEV', 'Seven Lakes, Tajikistan', 1, 3],
    ['BUK', 'Bukhara', 1, 3],
    ['POI', 'Po-i-Kalyan, Bukhara', 0.5, 3],
    ['ARK', 'Ark of Bukhara', 0.5, 3],
    ['LYA', 'Lyab-i Hauz', 0.5, 3, 'pm'],
    ['KHI', 'Khiva\'s Itchan Kala', 1, 3],
    ['TAS', 'Tashkent', 1, 3],
    ['TMT', 'Tashkent Metro', 0.5, 3],
    ['CHO', 'Chorsu Bazaar', 0.5, 3],
    ['CHI', 'Chimgan mountains', 1, 3],
    ['FER', 'Fergana Valley', 1, 3],
    ['RIS', 'Rishtan ceramics', 1, 3],
    ['MAR', 'Margilan silk', 1, 3],
    ['SKD', 'Samarkand Airport', 0.5, 3],
  ],
  transport: [
    ['$AFR', 'Afrosiyob high-speed train', 0.5, 2],
    ['$SHA', 'Shared taxi', 0.5, 2],
    ['$MIN', 'Marshrutka', 0.5, 2],
    ['$FLT', 'Flight to Khiva', 0.5, 3],
  ],
};

export const links = [
  // the Registan
  ['REG', 'RLN'], ['REG', 'ULU'], ['REG', 'SHE'], ['REG', 'TIL'], ['REG', 'MIN'],
  // the old city
  ['REG', 'BIB'], ['BIB', 'SIY'], ['SIY', 'BRE'], ['SIY', 'HAZ'], ['HAZ', 'SHA'], ['SHA', 'BIB'], ['REG', 'GUR'],
  ['GUR', 'RUK'], ['GUR', 'AKS'], ['SIY', 'JEW'],
  // Afrosiyob and the north
  ['HAZ', 'AFR'], ['AFR', 'OBS'], ['AFR', 'DAN'], ['IMA', 'SKD'],
  // crafts and food
  ['PAP', 'DAN'], ['SIL', 'GUR'], ['SUZ', 'SIY'], ['PLO', 'REG'], ['SAM', 'SIY'], ['SHH', 'GUR'], ['TEA', 'SIY'],
  ['WIN', 'AKS'], ['NAT', 'REG'], ['ELM', 'REG'], ['ETE', 'AFR'],
  // day trips
  ['GUR', 'SHS'], ['SHS', 'AMA'], ['REG', 'URG'], ['URG', 'PAN'], ['PAN', 'SEV'], ['SKD', 'AYD'], ['AYD', 'NUR'],
  ['NUR', 'SEN'], ['BUK', 'POI'], ['POI', 'ARK'], ['POI', 'LYA'], ['AYD', 'BUK'], ['TAS', 'TMT'], ['TMT', 'CHO'],
  ['TAS', 'CHI'], ['TAS', 'FER'], ['FER', 'RIS'], ['FER', 'MAR'],
  // transport
  ['$AFR', 'REG'], ['$AFR', 'BUK'], ['$AFR', 'TAS'], ['$AFR', 'KHI'], ['$SHA', 'SIY'], ['$SHA', 'URG'],
  ['$SHA', 'SHS'], ['$SHA', 'PAN'], ['$SHA', 'AYD'], ['$SHA', 'FER'], ['$MIN', 'REG'], ['$MIN', 'SIY'],
  ['$MIN', 'AFR'], ['$MIN', 'DAN'], ['$FLT', 'SKD'], ['$FLT', 'KHI'], ['$FLT', 'TAS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
