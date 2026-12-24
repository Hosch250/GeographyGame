// Istanbul (1683) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The Ottoman capital the year the army marched on Vienna: Topkapı and the harem, the imperial mosques of Sinan, the
// Grand Bazaar and the Spice Bazaar, coffeehouses, and caïques on the Bosphorus.
// Sources: Evliya Çelebi, Book of Travels; European ambassadors' accounts.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Istanbul1683Deck',
  title: 'Istanbul',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 3.6 (mean 1.46, 1.6% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1683,
};

export const areas = {
  topkapi: [
    ['TOP', 'Topkapı Palace', 0.5, 2], ['DVN', 'The Imperial Council', 0.5, 1, 'am'], ['HRM', 'The harem', 0.5, 2],
    ['TRS', 'The treasury', 0.5, 1], ['KTC', 'The palace kitchens', 0.5, 2], ['JAN', 'Janissary pay day', 0.5, 1, 'am'],
  ],
  sultanahmet: [
    ['HAS', 'Hagia Sophia mosque', 0.5, 2], ['BLU', 'The Blue Mosque', 0.5, 2], ['HIP', 'The At Meydanı', 0.5, 2],
    ['CIS', 'The Basilica Cistern', 0.5, 2], ['IBP', 'Ibrahim Pasha\'s palace', 0.5, 2],
    ['SKM', 'The Sokollu Mehmed Pasha mosque', 0.5, 2],
    ['KAS', 'The Little Hagia Sophia', 0.5, 2],
  ],
  bazaars: [
    ['GBZ', 'The Grand Bazaar', 0.5, 1, 'am'], ['SPB', 'The Spice Bazaar', 0.5, 1, 'am'], ['BDS', 'The Bedesten', 0.5, 2],
    ['HAN', 'The Büyük Valide Han', 0.5, 2], ['SLV', 'The slave market', 0.5, 2], ['GLD', 'Goldsmiths', 0.5, 2],
    ['YNC', 'The Yeni Cami', 0.5, 2],
  ],
  sinan: [
    ['SLM', 'The Süleymaniye', 0.5, 1], ['RUS', 'Rüstem Pasha\'s tiles', 0.5, 2], ['SHZ', 'The Şehzade mosque', 0.5, 2],
    ['FTH', 'The Fatih mosque', 0.5, 2], ['MDR', 'A madrasa', 0.5, 1], ['IMR', 'An imaret soup kitchen', 0.5, 2],
  ],
  pleasures: [
    ['COF', 'A coffeehouse', 0.5, 1, 'pm'], ['KRG', 'Karagöz shadow puppets', 0.5, 1, 'pm'], ['HMM', 'A hammam', 0.5, 2],
    ['WHR', 'Whirling dervishes at Galata', 0.5, 1, 'pm'], ['MHT', 'The mehter band', 0.5, 1], ['TUL', 'A tulip garden', 0.5, 2],
  ],
  galata: [
    ['GLT', 'The Galata Tower', 0.5, 2], ['PER', 'The ambassadors\' Pera', 0.5, 1], ['TPH', 'The Tophane cannon foundry', 0.5, 2],
    ['ARS', 'The arsenal', 0.5, 2], ['HRN', 'The Golden Horn', 0.5, 2],
    ['KAP', 'The Kılıç Ali Pasha mosque', 0.5, 2],
  ],
  dayTrips: [
    ['RUM', 'Rumeli Hisarı', 1, 2], ['BLG', 'The Belgrade forest', 1, 2],
    ['PRN', 'The Princes\' Islands', 1, 2], ['SWT', 'The Sweet Waters of Asia', 1, 2], ['EDR', 'Edirne', 1, 2],
  ],
  westCity: [
    ['KRY', 'The Kariye mosque', 0.5, 1],
    ['EDK', 'The Edirne gate', 0.5, 2],
    ['VAL', 'The Aqueduct of Valens', 0.5, 1],
  ],
  ydk: [['YDK', 'Yedikule', 0.5, 1]],
  eyp: [['EYP', 'Eyüp', 0.5, 1]],
  usk: [['USK', 'Üsküdar', 0.5, 1]],
  transport: [
    ['$CQE', 'A caïque', 0.5, 2], ['$ARB', 'An araba', 0.5, 2], ['$HRS', 'A horse', 0.5, 1],
  ],
};

export const links = [
  ['JAN', 'HAS'], ['DVN', 'CIS'], ['IBP', 'SLV'], ['HIP', 'BDS'], ['YNC', 'RUS'], ['SPB', 'IMR'], ['SLV', 'COF'],
  ['BDS', 'HMM'], ['SHZ', 'KRG'], ['RUS', 'COF'], ['CIS', 'MHT'], ['IBP', 'HMM'], ['GLT', 'WHR'], ['HRN', 'KRG'],
  ['JAN', 'SLV'], ['TOP', 'SPB'], ['$CQE', 'KAP'], ['$CQE', 'TOP'], ['$CQE', 'USK'], ['$CQE', 'EYP'], ['$CQE', 'RUM'],
  ['$CQE', 'PRN'], ['$CQE', 'SWT'], ['$ARB', 'FTH'], ['$ARB', 'YDK'], ['$ARB', 'BLG'], ['$ARB', 'IBP'], ['$HRS', 'EDR'],
  ['$HRS', 'BLG'], ['$HRS', 'YNC'], ['VAL', 'SHZ'], ['KRY', 'FTH'], ['EDK', 'EDR'], ['EDK', '$ARB'], ['EDK', 'BLG'],
  ['YNC', '$CQE'], ['YDK', 'KAS'], ['EYP', 'EDK'],
  // retune: transport lines and new links
  ['HRM', 'TUL'], ['BDS', 'COF'], ['GBZ', 'COF'], ['SPB', 'RUS'], ['TOP', 'TUL'], ['GLD', 'COF'], ['DVN', 'TUL'],
  ['TRS', 'TUL'], ['HAN', 'COF'], ['SLV', 'HMM'], ['KTC', 'TUL'], ['JAN', 'TUL'],
  // retune: transport lines and new links
  ['RUM', 'TPH'], ['PRN', 'USK'], ['SWT', 'USK'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
