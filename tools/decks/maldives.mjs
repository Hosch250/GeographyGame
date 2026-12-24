// Maldives destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Velana Airport (MLE) is the gateway; speedboats run the Malé atolls, seaplanes reach Ari, Baa and the south, and domestic flights the far atolls.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MaldivesDeck',
  title: 'Maldives',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.78, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  male: [
    ['MLE', 'Velana Airport', 0.5, 2],
    ['FIS', 'Malé fish market', 0.5, 1, 'am'],
    ['OLD', 'Old Friday Mosque', 0.5, 2],
    ['ISM', 'Islamic Centre', 0.5, 2],
    ['SUL', 'Sultan Park', 0.5, 2],
    ['TSU', 'Tsunami Monument', 0.5, 2],
    ['ART', 'Artificial Beach', 0.5, 2],
    ['HUL', 'Hulhumalé', 0.5, 2],
    ['MAF', 'Maafushi', 1, 2],
    ['GUL', 'Gulhi', 1, 2],
    ['THU', 'Thulusdhoo surf', 1, 2],
    ['HIM', 'Himmafushi', 1, 2],
    ['MAS', 'Mas huni breakfast', 0.5, 2],
    ['SHO', 'Short eats at a teashop', 0.5, 2],
    ['NMU', 'National Museum', 0.5, 2],
  ],
  northAndSouthMaleAtolls: [
    ['BAN', 'Banana Reef', 0.5, 1],
    ['MAN', 'Manta Point', 0.5, 1],
    ['HPR', 'HP Reef', 0.5, 1],
    ['COK', 'Cokes surf break', 0.5, 1],
    ['SAN', 'Sandbank picnic', 0.5, 2],
    ['RES', 'Resort island', 1, 1],
    ['OWV', 'Overwater villa', 1, 1],
    ['UND', 'Underwater restaurant', 0.5, 1, 'pm'],
    ['SPA', 'Overwater spa', 0.5, 1],
    ['KDS', 'Kandooma surf break', 0.5, 1],
  ],
  ariAtoll: [
    ['ARI', 'Ari Atoll', 1, 2],
    ['WSH', 'Whale shark search, South Ari', 1, 1],
    ['MAY', 'Maaya Thila night dive', 0.5, 1, 'pm'],
    ['FIH', 'Fish Head', 0.5, 1],
    ['RAN', 'Rangali', 1, 1],
    ['DHI', 'Dhigurah', 1, 1],
    ['DHA', 'Dhangethi', 1, 1],
    ['UKU', 'Ukulhas', 1, 1],
    ['RAS', 'Rasdhoo', 1, 2],
    ['HAM', 'Hammerhead dawn dive', 0.5, 1, 'am'],
    ['KUD', 'Kudarah Thila dive', 0.5, 1],
  ],
  baaAndTheNorth: [
    ['BAA', 'Baa Atoll', 1, 1],
    ['HAN', 'Hanifaru Bay mantas', 1, 1],
    ['DHR', 'Dharavandhoo', 1, 1],
    ['RAA', 'Raa Atoll', 1, 1],
    ['NOO', 'Noonu', 1, 1],
    ['LHA', 'Lhaviyani', 1, 1],
    ['NAV', 'Navaido shipwreck', 0.5, 1],
    ['HAA', 'Haa Alif', 1, 1],
    ['UTH', 'Utheemu Ganduvaru', 1, 1],
  ],
  centralAndSouth: [
    ['VAA', 'Vaavu', 1, 1],
    ['FOT', 'Fotteyo Kandu', 0.5, 1],
    ['ALI', 'Alimatha night sharks', 0.5, 1, 'pm'],
    ['FEL', 'Felidhoo', 1, 1],
    ['MEE', 'Meemu', 1, 1],
    ['LAA', 'Laamu', 1, 1],
    ['YIN', 'Yin Yang surf', 1, 1],
    ['THA', 'Thaa Atoll', 1, 1],
    ['HUV', 'Huvadhoo Atoll', 1, 1],
    ['FUV', 'Fuvahmulah tiger sharks', 1, 1],
    ['ADD', 'Addu Atoll', 1, 1],
    ['BRI', 'British Loyalty wreck', 0.5, 1],
    ['EYE', 'Eydhigali Kilhi wetlands', 0.5, 1],
    ['KHM', 'Kudahuvadhoo mound', 0.5, 1],
    ['GAN', 'Gan wartime sites, Addu', 0.5, 1],
  ],
  islandLife: [
    ['BIO', 'Bioluminescent beach', 0.5, 1, 'pm'],
    ['DOL', 'Dolphin cruise', 0.5, 1, 'pm'],
    ['TUR', 'Turtle snorkel', 0.5, 1],
    ['NIG', 'Night fishing', 0.5, 1, 'pm'],
    ['BOD', 'Boduberu drums', 0.5, 1, 'pm'],
    ['LIV', 'Liveaboard', 1, 1],
    ['KIT', 'Kitesurf lagoon', 0.5, 1],
    ['CAS', 'Castaway dinner', 0.5, 1, 'pm'],
    ['CKC', 'Island cooking class', 0.5, 1],
  ],
  transport: [
    ['$SPE', 'Speedboat', 0.5, 1],
    ['$FER', 'Public ferry', 1, 1],
    ['$DHO', 'Dhoni', 0.5, 1],
    ['$SBA', 'Seaplane to Baa', 0.5, 1],
    ['$SAR', 'Seaplane to Ari', 0.5, 1],
    ['$FAD', 'Flight to Addu', 0.5, 1],
    ['$FHA', 'Flight to Hanimaadhoo', 0.5, 1],
    ['$FKL', 'Flight to Kadhdhoo', 0.5, 1],
  ],
};

export const links = [
  // Malé and the local islands
  ['MLE', 'HUL'], ['HUL', 'ART'], ['ART', 'TSU'], ['TSU', 'SUL'], ['SUL', 'OLD'], ['OLD', 'ISM'], ['ISM', 'FIS'],
  ['FIS', 'MAS'], ['SHO', 'FIS'], ['MLE', 'HIM'], ['HIM', 'THU'], ['THU', 'GUL'], ['GUL', 'MAF'], ['MLE', 'FIS'],
  // the Malé atolls
  ['MAF', 'BAN'], ['BAN', 'HPR'], ['HPR', 'COK'], ['COK', 'THU'], ['MAN', 'BAN'], ['SAN', 'MAF'], ['RES', 'OWV'],
  ['OWV', 'UND'], ['OWV', 'SPA'], ['RES', 'BAN'],
  // Ari Atoll
  ['ARI', 'WSH'], ['WSH', 'DHI'], ['DHI', 'DHA'], ['ARI', 'MAY'], ['MAY', 'FIH'], ['ARI', 'RAN'], ['RAN', 'UND'],
  ['UKU', 'RAS'], ['RAS', 'HAM'], ['ARI', 'UKU'], ['RAS', 'HIM'],
  // Baa and the north
  ['DHR', 'UKU'], ['BAA', 'HAN'], ['BAA', 'DHR'], ['RAA', 'BAA'], ['NOO', 'RAA'], ['LHA', 'NAV'], ['LHA', 'BAA'],
  ['HAA', 'UTH'], ['NOO', 'HAA'],
  // the centre and the south
  ['VAA', 'FOT'], ['FOT', 'ALI'], ['ALI', 'FEL'], ['FEL', 'MEE'], ['LAA', 'YIN'], ['THA', 'LAA'], ['HUV', 'FUV'],
  ['FUV', 'ADD'], ['ADD', 'BRI'], ['ADD', 'EYE'], ['MAF', 'FEL'],
  // island life
  ['BIO', 'MAF'], ['DOL', 'MAF'], ['TUR', 'GUL'], ['NIG', 'FEL'], ['BOD', 'SUL'], ['LIV', 'ARI'], ['KIT', 'HUL'],
  ['CAS', 'SAN'],
  // transport
  ['$SPE', 'MLE'], ['$SPE', 'MAF'], ['$SPE', 'GUL'], ['$SPE', 'THU'],
  ['$SPE', 'HIM'], ['$SPE', 'RES'], ['$SPE', 'RAS'], ['$FER', 'MLE'], ['$FER', 'MAF'], ['$FER', 'GUL'],
  ['$FER', 'FEL'], ['$FER', 'UKU'], ['$FER', 'DHI'], ['$DHO', 'MAF'], ['$DHO', 'BAN'], ['$DHO', 'MAN'],
  ['$DHO', 'SAN'], ['$DHO', 'HPR'], 
  // retune: transport lines and new links
  ['$SBA', 'MLE'], ['$SBA', 'BAA'], ['$SAR', 'MLE'], ['$SAR', 'ARI'], ['$FAD', 'MLE'], ['$FAD', 'ADD'], ['$FHA', 'MLE'],
  ['$FHA', 'HAA'], ['$FKL', 'MLE'], ['$FKL', 'LAA'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['VAA', 'LAA'], ['VAA', 'YIN'], ['VAA', 'THA'], ['FOT', 'LAA'], ['FOT', 'YIN'], ['FOT', 'THA'], ['ALI', 'LAA'], ['ALI', 'YIN'],
  ['ALI', 'THA'], ['FEL', 'LAA'], ['FEL', 'YIN'], ['FEL', 'THA'], ['MEE', 'LAA'], ['MEE', 'YIN'], ['MEE', 'THA'], ['KHM', 'LAA'],
  ['KHM', 'YIN'], ['KHM', 'THA'], ['VAA', 'HUV'], ['VAA', 'FUV'], ['VAA', 'ADD'], ['VAA', 'BRI'], ['VAA', 'EYE'], ['VAA', 'GAN'],
  ['FOT', 'HUV'], ['FOT', 'FUV'], ['FOT', 'ADD'], ['FOT', 'BRI'], ['FOT', 'EYE'], ['FOT', 'GAN'], ['ALI', 'HUV'], ['ALI', 'FUV'],
  ['ALI', 'ADD'], ['ALI', 'BRI'], ['ALI', 'EYE'], ['ALI', 'GAN'], ['FEL', 'HUV'], ['FEL', 'FUV'], ['FEL', 'ADD'], ['FEL', 'BRI'],
  ['FEL', 'EYE'], ['FEL', 'GAN'], ['MEE', 'HUV'], ['MEE', 'FUV'], ['MEE', 'ADD'], ['MEE', 'BRI'], ['MEE', 'EYE'], ['MEE', 'GAN'],
  ['KHM', 'HUV'], ['KHM', 'FUV'], ['KHM', 'ADD'], ['KHM', 'BRI'], ['KHM', 'EYE'], ['KHM', 'GAN'], ['LAA', 'HUV'], ['LAA', 'FUV'],
  ['LAA', 'ADD'], ['LAA', 'BRI'], ['LAA', 'EYE'], ['LAA', 'GAN'], ['YIN', 'HUV'], ['YIN', 'FUV'], ['YIN', 'ADD'], ['YIN', 'BRI'],
  ['YIN', 'EYE'], ['YIN', 'GAN'], ['THA', 'HUV'], ['THA', 'FUV'], ['THA', 'ADD'], ['THA', 'BRI'], ['THA', 'EYE'], ['THA', 'GAN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
