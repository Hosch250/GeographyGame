// Maldives destination deck (Grand Tour plan). Country deck under Asia. Not balanced yet.
// Velana Airport (MLE) is the gateway; speedboats run the Malé atolls, seaplanes reach Ari, Baa and the south, and domestic flights the far atolls.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MaldivesDeck',
  title: 'Maldives',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.71, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  male: [
    ['MLE', 'Velana Airport', 0.5, 2],
    ['FIS', 'Malé fish market', 0.5, 2, 'am'],
    ['OLD', 'Old Friday Mosque', 0.5, 2],
    ['ISM', 'Islamic Centre', 0.5, 2],
    ['SUL', 'Sultan Park', 0.5, 2],
    ['TSU', 'Tsunami Monument', 0.5, 2],
    ['ART', 'Artificial Beach', 0.5, 3],
    ['HUL', 'Hulhumalé', 0.5, 3],
    ['MAF', 'Maafushi', 1, 3],
    ['GUL', 'Gulhi', 1, 3],
    ['THU', 'Thulusdhoo surf', 1, 2],
    ['HIM', 'Himmafushi', 1, 3],
    ['MAS', 'Mas huni breakfast', 0.5, 2],
    ['SHO', 'Short eats at a teashop', 0.5, 2],
  ],
  northAndSouthMaleAtolls: [
    ['BAN', 'Banana Reef', 0.5, 2],
    ['MAN', 'Manta Point', 0.5, 2],
    ['HPR', 'HP Reef', 0.5, 2],
    ['COK', 'Cokes surf break', 0.5, 2],
    ['SAN', 'Sandbank picnic', 0.5, 2],
    ['RES', 'Resort island', 1, 2],
    ['OWV', 'Overwater villa', 1, 2],
    ['UND', 'Underwater restaurant', 0.5, 2, 'pm'],
    ['SPA', 'Overwater spa', 0.5, 2],
  ],
  ariAtoll: [
    ['ARI', 'Ari Atoll', 1, 2],
    ['WSH', 'Whale shark search, South Ari', 1, 2],
    ['MAY', 'Maaya Thila night dive', 0.5, 2, 'pm'],
    ['FIH', 'Fish Head', 0.5, 2],
    ['RAN', 'Rangali', 1, 2],
    ['DHI', 'Dhigurah', 1, 2],
    ['DHA', 'Dhangethi', 1, 2],
    ['UKU', 'Ukulhas', 1, 2],
    ['RAS', 'Rasdhoo', 1, 2],
    ['HAM', 'Hammerhead dawn dive', 0.5, 2, 'am'],
  ],
  baaAndTheNorth: [
    ['BAA', 'Baa Atoll', 1, 2],
    ['HAN', 'Hanifaru Bay mantas', 1, 2],
    ['DHR', 'Dharavandhoo', 1, 2],
    ['RAA', 'Raa Atoll', 1, 2],
    ['NOO', 'Noonu', 1, 2],
    ['LHA', 'Lhaviyani', 1, 2],
    ['NAV', 'Navaido shipwreck', 0.5, 2],
    ['HAA', 'Haa Alif', 1, 2],
    ['UTH', 'Utheemu Ganduvaru', 1, 2],
  ],
  centralAndSouth: [
    ['VAA', 'Vaavu', 1, 2],
    ['FOT', 'Fotteyo Kandu', 0.5, 2],
    ['ALI', 'Alimatha night sharks', 0.5, 2, 'pm'],
    ['FEL', 'Felidhoo', 1, 3],
    ['MEE', 'Meemu', 1, 2],
    ['LAA', 'Laamu', 1, 2],
    ['YIN', 'Yin Yang surf', 1, 2],
    ['THA', 'Thaa Atoll', 1, 2],
    ['HUV', 'Huvadhoo Atoll', 1, 3],
    ['FUV', 'Fuvahmulah tiger sharks', 1, 3],
    ['ADD', 'Addu Atoll', 1, 3],
    ['BRI', 'British Loyalty wreck', 0.5, 2],
    ['EYE', 'Eydhigali Kilhi wetlands', 0.5, 2],
  ],
  islandLife: [
    ['BIO', 'Bioluminescent beach', 0.5, 2, 'pm'],
    ['DOL', 'Dolphin cruise', 0.5, 2, 'pm'],
    ['TUR', 'Turtle snorkel', 0.5, 2],
    ['NIG', 'Night fishing', 0.5, 2, 'pm'],
    ['BOD', 'Boduberu drums', 0.5, 2, 'pm'],
    ['LIV', 'Liveaboard', 1, 2],
    ['KIT', 'Kitesurf lagoon', 0.5, 2],
    ['CAS', 'Castaway dinner', 0.5, 2, 'pm'],
  ],
  transport: [
    ['$SEA', 'Seaplane', 0.5, 2],
    ['$SPE', 'Speedboat', 0.5, 2],
    ['$FER', 'Public ferry', 1, 2],
    ['$DHO', 'Dhoni', 0.5, 2],
    ['$DOM', 'Domestic flight', 0.5, 2],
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
  ['$SEA', 'MLE'], ['$SEA', 'ARI'], ['$SEA', 'RAN'], ['$SEA', 'BAA'], ['$SEA', 'LHA'], ['$SEA', 'RAA'],
  ['$SEA', 'NOO'], ['$SEA', 'VAA'], ['$SPE', 'MLE'], ['$SPE', 'MAF'], ['$SPE', 'GUL'], ['$SPE', 'THU'],
  ['$SPE', 'HIM'], ['$SPE', 'RES'], ['$SPE', 'RAS'], ['$FER', 'MLE'], ['$FER', 'MAF'], ['$FER', 'GUL'],
  ['$FER', 'FEL'], ['$FER', 'UKU'], ['$FER', 'DHI'], ['$DHO', 'MAF'], ['$DHO', 'BAN'], ['$DHO', 'MAN'],
  ['$DHO', 'SAN'], ['$DHO', 'HPR'], ['$DOM', 'MLE'], ['$DOM', 'LAA'], ['$DOM', 'HUV'], ['$DOM', 'FUV'],
  ['$DOM', 'ADD'], ['$DOM', 'HAA'], ['$DOM', 'DHA'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MAF', 'MLE'], ['GUL', 'MAF'], ['MAF', 'THU'], ['HIM', 'MAF'], ['FEL', 'MAF'], ['GUL', 'MLE'], ['HUL', 'MAF'], ['MLE', 'SUL'],
  ['MLE', 'THU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
