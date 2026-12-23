// Istanbul (1683) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// The Ottoman capital the year the army marched on Vienna: Topkapı and the harem, the imperial mosques of Sinan, the
// Grand Bazaar and the Spice Bazaar, coffeehouses, and caïques on the Bosphorus.
// Sources: Evliya Çelebi, Book of Travels; European ambassadors' accounts.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Istanbul1683Deck',
  title: 'Istanbul',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.20, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1683,
};

export const areas = {
  topkapi: [
    ['TOP', 'Topkapı Palace', 0.5, 3], ['DVN', 'The Imperial Council', 0.5, 2, 'am'], ['HRM', 'The harem', 0.5, 3],
    ['TRS', 'The treasury', 0.5, 3], ['KTC', 'The palace kitchens', 0.5, 3], ['JAN', 'Janissary pay day', 0.5, 2, 'am'],
  ],
  sultanahmet: [
    ['HAS', 'Hagia Sophia mosque', 0.5, 3], ['BLU', 'The Blue Mosque', 0.5, 3], ['HIP', 'The At Meydanı', 0.5, 3],
    ['CIS', 'The Basilica Cistern', 0.5, 3], ['IBP', 'Ibrahim Pasha\'s palace', 0.5, 3],
  ],
  bazaars: [
    ['GBZ', 'The Grand Bazaar', 0.5, 3, 'am'], ['SPB', 'The Spice Bazaar', 0.5, 3, 'am'], ['BDS', 'The Bedesten', 0.5, 3],
    ['HAN', 'The Büyük Valide Han', 0.5, 3], ['SLV', 'The slave market', 0.5, 3], ['GLD', 'Goldsmiths', 0.5, 3],
  ],
  sinan: [
    ['SLM', 'The Süleymaniye', 0.5, 3], ['RUS', 'Rüstem Pasha\'s tiles', 0.5, 3], ['SHZ', 'The Şehzade mosque', 0.5, 3],
    ['FTH', 'The Fatih mosque', 0.5, 3], ['MDR', 'A madrasa', 0.5, 3], ['IMR', 'An imaret soup kitchen', 0.5, 3],
  ],
  pleasures: [
    ['COF', 'A coffeehouse', 0.5, 3, 'pm'], ['KRG', 'Karagöz shadow puppets', 0.5, 3, 'pm'], ['HMM', 'A hammam', 0.5, 3],
    ['WHR', 'Whirling dervishes at Galata', 0.5, 3, 'pm'], ['MHT', 'The mehter band', 0.5, 2], ['TUL', 'A tulip garden', 0.5, 3],
  ],
  galata: [
    ['GLT', 'The Galata Tower', 0.5, 3], ['PER', 'The ambassadors\' Pera', 0.5, 3], ['TPH', 'The Tophane cannon foundry', 0.5, 3],
    ['ARS', 'The arsenal', 0.5, 3], ['HRN', 'The Golden Horn', 0.5, 3],
  ],
  dayTrips: [
    ['USK', 'Üsküdar', 1, 4], ['EYP', 'Eyüp', 1, 2], ['RUM', 'Rumeli Hisarı', 1, 2], ['BLG', 'The Belgrade forest', 1, 2],
    ['PRN', 'The Princes\' Islands', 1, 2], ['SWT', 'The Sweet Waters of Asia', 1, 2], ['EDR', 'Edirne', 1, 3],
    ['YDK', 'Yedikule', 1, 2],
  ],
  transport: [
    ['$CQE', 'A caïque', 0.5, 3], ['$ARB', 'An araba', 0.5, 3], ['$HRS', 'A horse', 0.5, 2],
  ],
};

export const links = [
  ['topkapi', 'sultanahmet'], ['sultanahmet', 'bazaars'], ['bazaars', 'sinan'], ['bazaars', 'pleasures'], ['sinan', 'pleasures'],
  ['sultanahmet', 'pleasures'], ['galata', 'pleasures'], ['topkapi', 'bazaars'],
  ['$CQE', 'galata'], ['$CQE', 'topkapi'], ['$CQE', 'USK'], ['$CQE', 'EYP'], ['$CQE', 'RUM'], ['$CQE', 'PRN'], ['$CQE', 'SWT'],
  ['$ARB', 'sinan'], ['$ARB', 'YDK'], ['$ARB', 'BLG'], ['$ARB', 'sultanahmet'], ['$HRS', 'EDR'], ['$HRS', 'BLG'], ['$HRS', 'bazaars'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
