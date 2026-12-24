// Samarkand destination deck (Grand Tour plan). City deck under Uzbekistan. Not balanced yet.
// Day trips leave from Samarkand station for the Afrosiyob to Bukhara and Tashkent, the shared-taxi stands by Siyob Bazaar, or Samarkand Airport (SKD).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SamarkandDeck',
  title: 'Samarkand',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 1.05, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  registan: [
    ['REG', 'Registan', 0.5, 2],
    ['RLN', 'Registan light show', 0.5, 1, 'pm'],
    ['ULU', 'Ulugh Beg Madrasa', 0.5, 1],
    ['SHE', 'Sher-Dor Madrasa', 0.5, 1],
    ['TIL', 'Tilya-Kori Madrasa', 0.5, 1],
    ['MIN', 'Climb a Registan minaret', 0.5, 1, 'am'],
    ['RSH', 'Registan craft shops', 0.5, 1],
  ],
  oldCity: [
    ['BIB', 'Bibi-Khanym Mosque', 0.5, 2],
    ['SIY', 'Siyob Bazaar', 0.5, 2, 'am'],
    ['BRE', 'Samarkand bread', 0.5, 2],
    ['SHA', 'Shah-i-Zinda necropolis', 0.5, 2],
    ['GUR', 'Gur-e-Amir, Tamerlane\'s tomb', 0.5, 2],
    ['RUK', 'Rukhobod Mausoleum', 0.5, 2],
    ['AKS', 'Ak-Saray', 0.5, 2],
    ['HAZ', 'Hazrat Khizr Mosque', 0.5, 2],
    ['JEW', 'Jewish quarter', 0.5, 2],
    ['TSK', 'Tashkent Street', 0.5, 2],
    ['BKM', 'Bibi-Khanym Mausoleum', 0.5, 2],
    ['CHR', 'Chorsu gallery', 0.5, 2],
    ['ATS', 'Amir Temur statue', 0.5, 2],
    ['RUS', 'Russian quarter boulevards', 0.5, 2],
    ['HAD', 'Hoja Abdu Darun', 0.5, 2],
    ['ISH', 'Ishratkhana mausoleum', 0.5, 2],
    ['MAT', 'Al-Maturidi mausoleum', 0.5, 2],
  ],
  afrosiyobAndTheNorth: [
    ['AFR', 'Afrosiyob museum and the murals', 0.5, 2],
    ['OBS', 'Ulugh Beg Observatory', 0.5, 1],
    ['DAN', 'Tomb of the prophet Daniel', 0.5, 1],
    ['IMA', 'Imam al-Bukhari complex', 0.5, 2],
  ],
  craftsAndFood: [
    ['PAP', 'Meros paper mill at Konigil', 0.5, 2],
    ['SIL', 'Silk carpet factory', 0.5, 2],
    ['SUZ', 'Suzani embroidery', 0.5, 2],
    ['PLO', 'Plov centre', 0.5, 2],
    ['SAM', 'Samsa', 0.5, 2],
    ['SHH', 'Shashlik', 0.5, 2, 'pm'],
    ['TEA', 'Chaikhana', 0.5, 2],
    ['WIN', 'Khovrenko wine tasting', 0.5, 2, 'pm'],
    ['NAT', 'National dress show', 0.5, 2, 'pm'],
    ['ELM', 'El Merosi theatre', 0.5, 2, 'pm'],
    ['ETE', 'Eternal City reconstructed town', 0.5, 2],
    ['LAG', 'Lagman', 0.5, 2],
    ['DRY', 'Dried fruit stalls', 0.5, 2],
    ['CER', 'Ceramics workshop', 0.5, 2],
    ['COO', 'Uzbek cooking class', 0.5, 2],
    ['HAL', 'Halva', 0.5, 2],
  ],
  dayTrips: [
    ['SHS', 'Shahrisabz, Ak-Saray Palace', 1, 2],
    ['URG', 'Urgut bazaar', 1, 2],
    ['AMA', 'Amankutan', 1, 2],
    ['AYD', 'Aydarkul lake yurt camp', 1, 2],
    ['NUR', 'Nuratau mountains homestay', 1, 2],
    ['SEN', 'Sentob village', 1, 2],
    ['PAN', 'Penjikent, Tajikistan', 1, 2],
    ['SEV', 'Seven Lakes, Tajikistan', 1, 2],
    ['BUK', 'Bukhara', 1, 2],
    ['POI', 'Po-i-Kalyan, Bukhara', 0.5, 1],
    ['ARK', 'Ark of Bukhara', 0.5, 2],
    ['LYA', 'Lyab-i Hauz', 0.5, 1, 'pm'],
    ['KHI', 'Khiva\'s Itchan Kala', 1, 1],
    ['TAS', 'Tashkent', 1, 2],
    ['TMT', 'Tashkent Metro', 0.5, 2],
    ['CHO', 'Chorsu Bazaar', 0.5, 1],
    ['CHI', 'Chimgan mountains', 1, 2],
    ['FER', 'Fergana Valley', 1, 2],
    ['RIS', 'Rishtan ceramics', 1, 2],
    ['MAR', 'Margilan silk', 1, 2],
    ['SKD', 'Samarkand Airport', 0.5, 2],
    ['CHM', 'Chor Minor, Bukhara', 0.5, 2],
    ['SMD', 'Samanid mausoleum, Bukhara', 0.5, 1],
    ['KHM', 'Khast Imam, Tashkent', 0.5, 1],
  ],
  shahrisabz: [
    ['DTL', 'Dorut Tilovat, Shahrisabz', 0.5, 1],
    ['TKP', 'Takhtakaracha pass', 0.5, 1],
  ],
  urgut: [
    ['CCH', 'Chor-Chinor garden, Urgut', 0.5, 1],
  ],
  nuratau: [
    ['NFT', 'Nurata fortress and spring', 0.5, 1],
    ['ASR', 'Asraf village', 0.5, 1],
  ],
  tajikistan: [
    ['PJB', 'Penjikent bazaar', 0.5, 1],
    ['MRG', 'Marguzor lake', 0.5, 1],
  ],
  fergana: [
    ['KKP', 'Khudayar Khan palace, Kokand', 0.5, 1],
    ['YDG', 'Yodgorlik silk factory, Margilan', 0.5, 1],
  ],
  transport: [
    ['$AFR', 'Afrosiyob high-speed train', 0.5, 1],
    ['$SHA', 'Shared taxi', 0.5, 2],
    ['$MIN', 'Marshrutka', 0.5, 1],
    ['$FLT', 'Flight to Khiva', 0.5, 1],
    ['$NUB', 'Shared taxi to Nurata', 0.5, 1],
    ['$FGT', 'Train to the Fergana Valley', 0.5, 1],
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
  // retune: transport lines and new links
  ['DTL', 'SHS'], ['DTL', 'AMA'], ['CCH', 'URG'], ['CCH', 'AMA'], ['NFT', 'NUR'], ['NFT', 'SEN'], ['NFT', 'AYD'],
  ['PJB', 'PAN'], ['PJB', 'SEV'], ['KKP', 'FER'], ['KKP', 'RIS'], ['KKP', 'MAR'], ['$NUB', 'SIY'], ['$NUB', 'NFT'],
  ['$NUB', 'NUR'], ['$NUB', 'AYD'], ['$FGT', 'TMT'], ['$FGT', 'KKP'], ['$FGT', 'FER'], ['$FGT', 'MAR'],
  // retune: transport lines and new links
  ['YDG', 'MAR'], ['YDG', 'RIS'], ['YDG', 'FER'], ['$FGT', 'YDG'], ['ASR', 'SEN'], ['ASR', 'NUR'], ['MRG', 'SEV'],
  ['MRG', 'PAN'], ['PJB', 'MRG'], ['TKP', 'AMA'], ['TKP', 'SHS'], ['$SHA', 'TKP'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['BUK', 'TAS'], ['BUK', 'TMT'], ['BUK', 'CHO'], ['BUK', 'CHI'], ['BUK', 'KHM'], ['BUK', 'FER'], ['BUK', 'RIS'], ['BUK', 'MAR'],
  ['BUK', 'KHI'], ['POI', 'TAS'], ['POI', 'TMT'], ['POI', 'CHO'], ['POI', 'CHI'], ['POI', 'KHM'], ['POI', 'FER'], ['POI', 'RIS'],
  ['POI', 'MAR'], ['POI', 'KHI'], ['ARK', 'TAS'], ['ARK', 'TMT'], ['ARK', 'CHO'], ['ARK', 'CHI'], ['ARK', 'KHM'], ['ARK', 'FER'],
  ['ARK', 'RIS'], ['ARK', 'MAR'], ['ARK', 'KHI'], ['LYA', 'TAS'], ['LYA', 'TMT'], ['LYA', 'CHO'], ['LYA', 'CHI'], ['LYA', 'KHM'],
  ['LYA', 'FER'], ['LYA', 'RIS'], ['LYA', 'MAR'], ['LYA', 'KHI'], ['CHM', 'TAS'], ['CHM', 'TMT'], ['CHM', 'CHO'], ['CHM', 'CHI'],
  ['CHM', 'KHM'], ['CHM', 'FER'], ['CHM', 'RIS'], ['CHM', 'MAR'], ['CHM', 'KHI'], ['SMD', 'TAS'], ['SMD', 'TMT'], ['SMD', 'CHO'],
  ['SMD', 'CHI'], ['SMD', 'KHM'], ['SMD', 'FER'], ['SMD', 'RIS'], ['SMD', 'MAR'], ['SMD', 'KHI'], ['KHI', 'TAS'], ['KHI', 'TMT'],
  ['KHI', 'CHO'], ['KHI', 'CHI'], ['KHI', 'KHM'], ['KHI', 'FER'], ['KHI', 'RIS'], ['KHI', 'MAR'], ['KHI', 'SHS'], ['KHI', 'URG'],
  ['KHI', 'AMA'], ['KHI', 'AYD'], ['KHI', 'NUR'], ['KHI', 'SEN'], ['KHI', 'PAN'], ['KHI', 'SEV'], ['SHS', 'TAS'], ['SHS', 'TMT'],
  ['SHS', 'CHO'], ['SHS', 'CHI'], ['SHS', 'KHM'], ['SHS', 'FER'], ['SHS', 'RIS'], ['SHS', 'MAR'], ['URG', 'TAS'], ['URG', 'TMT'],
  ['URG', 'CHO'], ['URG', 'CHI'], ['URG', 'KHM'], ['URG', 'FER'], ['URG', 'RIS'], ['URG', 'MAR'], ['AMA', 'TAS'], ['AMA', 'TMT'],
  ['AMA', 'CHO'], ['AMA', 'CHI'], ['AMA', 'KHM'], ['AMA', 'FER'], ['AMA', 'RIS'], ['AMA', 'MAR'], ['PAN', 'TAS'], ['PAN', 'TMT'],
  ['PAN', 'CHO'], ['PAN', 'CHI'], ['PAN', 'KHM'], ['PAN', 'FER'], ['PAN', 'RIS'], ['PAN', 'MAR'], ['SEV', 'TAS'], ['SEV', 'TMT'],
  ['SEV', 'CHO'], ['SEV', 'CHI'], ['SEV', 'KHM'], ['SEV', 'FER'], ['SEV', 'RIS'], ['SEV', 'MAR'], ['FER', 'AYD'], ['FER', 'NUR'],
  ['FER', 'SEN'], ['RIS', 'AYD'], ['RIS', 'NUR'], ['RIS', 'SEN'], ['MAR', 'AYD'], ['MAR', 'NUR'], ['MAR', 'SEN'], ['POI', 'SHS'],
  ['POI', 'URG'], ['POI', 'AMA'], ['POI', 'AYD'], ['POI', 'NUR'], ['POI', 'SEN'], ['POI', 'PAN'], ['POI', 'SEV'], ['ARK', 'SHS'],
  ['ARK', 'URG'], ['ARK', 'AMA'], ['ARK', 'AYD'], ['ARK', 'NUR'], ['ARK', 'SEN'], ['ARK', 'PAN'], ['ARK', 'SEV'], ['LYA', 'SHS'],
  ['LYA', 'URG'], ['LYA', 'AMA'], ['LYA', 'AYD'], ['LYA', 'NUR'], ['LYA', 'SEN'], ['LYA', 'PAN'], ['LYA', 'SEV'], ['CHM', 'SHS'],
  ['CHM', 'URG'], ['CHM', 'AMA'], ['CHM', 'AYD'], ['CHM', 'NUR'], ['CHM', 'SEN'], ['CHM', 'PAN'], ['CHM', 'SEV'], ['SMD', 'SHS'],
  ['SMD', 'URG'], ['SMD', 'AMA'], ['SMD', 'AYD'], ['SMD', 'NUR'], ['SMD', 'SEN'], ['SMD', 'PAN'], ['SMD', 'SEV'], ['TMT', 'AYD'],
  ['TMT', 'NUR'], ['TMT', 'SEN'], ['TMT', 'FER'], ['TMT', 'RIS'], ['TMT', 'MAR'], ['CHO', 'AYD'], ['CHO', 'NUR'], ['CHO', 'SEN'],
  ['CHO', 'FER'], ['CHO', 'RIS'], ['CHO', 'MAR'], ['KHM', 'AYD'], ['KHM', 'NUR'], ['KHM', 'SEN'], ['KHM', 'FER'], ['KHM', 'RIS'],
  ['KHM', 'MAR'], ['SKD', 'SHS'], ['SKD', 'URG'], ['SKD', 'AMA'], ['SKD', 'AYD'], ['SKD', 'NUR'], ['SKD', 'SEN'], ['SKD', 'PAN'],
  ['SKD', 'SEV'], ['SKD', 'BUK'], ['SKD', 'TAS'], ['SKD', 'CHI'], ['SKD', 'FER'], ['SKD', 'RIS'], ['SKD', 'MAR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
