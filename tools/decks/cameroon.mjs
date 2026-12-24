// Cameroon destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Douala (DLA) and Yaoundé (NSI) are the airports; agency buses run everywhere and the Camrail sleeper goes north to Ngaoundéré.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CameroonDeck',
  title: 'Cameroon',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.71, 0.3% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  douala: [
    ['DLA', 'Douala Airport', 0.5, 2],
    ['DOU', 'Doual\'art and public art', 0.5, 2],
    ['MAR', 'Marché des Fleurs', 0.5, 1],
    ['PAL', 'Pagode palace', 0.5, 1],
    ['BON', 'Bonanjo', 0.5, 2],
    ['NDO', 'Ndolé lunch', 0.5, 1],
    ['MAK', 'Makossa club', 0.5, 1, 'pm'],
    ['WOU', 'Wouri estuary', 1, 1],
    ['EKO', 'Ekom-Nkam Falls', 1, 1],
    ['MAN', 'Manengouba twin crater lakes', 1, 1],
  ],
  yaounde: [
    ['NSI', 'Nsimalen Airport', 0.5, 2],
    ['REU', 'Reunification Monument', 0.5, 2],
    ['MUS', 'National Museum', 0.5, 2],
    ['MFO', 'Mont Fébé', 0.5, 2],
    ['BEN', 'Benedictine Museum', 0.5, 2],
    ['MAC', 'Marché Mokolo', 0.5, 2],
    ['MEF', 'Mefou primate sanctuary', 1, 2],
    ['EBO', 'Ebogo', 1, 1],
    ['AKO', 'Mount Akok', 0.5, 2],
  ],
  southwest: [
    ['BUE', 'Buea', 1, 2],
    ['CAM', 'Mount Cameroon', 1, 1],
    ['LIM', 'Limbe', 1, 1],
    ['BOT', 'Limbe Botanic Garden', 0.5, 1],
    ['WIL', 'Limbe Wildlife Centre', 0.5, 1],
    ['BLA', 'Black sand beaches', 0.5, 1],
    ['SEM', 'Seme beach', 1, 1],
    ['KOR', 'Korup', 1, 1],
    ['LOB', 'Lake Barombi Mbo', 1, 1],
    ['TEA', 'Tole tea estate', 0.5, 1],
  ],
  south: [
    ['KRI', 'Kribi', 1, 1],
    ['LOE', 'Lobé Falls', 1, 1],
    ['EBD', 'Ebodjé turtles', 1, 1],
    ['BAG', 'Bagyeli village', 1, 1],
    ['CAP', 'Campo Ma\'an', 1, 1],
    ['GRB', 'Grand Batanga', 0.5, 1],
    ['DJA', 'Dja Faunal Reserve', 1, 1],
    ['LBK', 'Lobéké', 1, 1],
  ],
  grassfields: [
    ['BAF', 'Bafoussam', 1, 1],
    ['FOU', 'Foumban', 1, 1],
    ['SUL', 'Sultan\'s Palace', 0.5, 1],
    ['ART', 'Artisans\' Street', 0.5, 1],
    ['BAN', 'Bandjoun chiefdom', 1, 1],
    ['BAM', 'Bamenda', 1, 1],
    ['RIN', 'Ring Road', 1, 1],
    ['BAU', 'Bafut Palace', 1, 1],
    ['NYO', 'Lake Nyos', 1, 1],
    ['OKU', 'Lake Oku', 1, 1],
    ['DSC', 'Dschang', 1, 1],
    ['NGU', 'Ngondo festival', 1, 2],
  ],
  north: [
    ['NGD', 'Ngaoundéré', 1, 1],
    ['TIS', 'Lake Tison', 0.5, 1],
    ['GAR', 'Garoua', 1, 1],
    ['BEO', 'Bénoué', 1, 1],
    ['RHU', 'Rhumsiki', 1, 1],
    ['MAD', 'Mandara Mountains', 1, 1],
    ['KAP', 'Kapsiki peaks', 1, 1],
    ['MAO', 'Maroua', 1, 1],
    ['WAZ', 'Waza', 1, 1],
  ],
  transport: [
    ['$MOT', 'Moto-taxi', 0.5, 1],
    ['$CAM', 'Camrail sleeper', 1, 1],
    ['$DOM', 'Domestic flight', 0.5, 1],
    ['$BDY', 'Bus Douala–Yaoundé', 1, 2],
    ['$BGF', 'Bus to the Grassfields', 1, 2],
    ['$BBU', 'Bus to Buea', 0.5, 2],
    ['$BKR', 'Bus to Kribi', 1, 2],
  ],
};

export const links = [
  // Douala and the southwest
  ['DLA', 'BON'], ['BON', 'PAL'], ['PAL', 'DOU'], ['DOU', 'MAR'], ['NDO', 'MAR'], ['MAK', 'BON'], ['WOU', 'DLA'],
  ['EKO', 'MAN'], ['MAN', 'DLA'], ['BUE', 'CAM'], ['BUE', 'DLA'], ['BUE', 'LIM'], ['LIM', 'BOT'], ['LIM', 'WIL'],
  ['LIM', 'BLA'], ['BLA', 'SEM'], ['TEA', 'BUE'], ['KOR', 'LOB'], ['LOB', 'BUE'],
  // Yaoundé and the south
  ['NSI', 'REU'], ['REU', 'MUS'], ['MUS', 'MFO'], ['BEN', 'MFO'], ['MAC', 'REU'], ['MEF', 'NSI'], ['EBO', 'MEF'],
  ['AKO', 'MFO'], ['DLA', 'NSI'], ['KRI', 'LOE'], ['KRI', 'GRB'], ['GRB', 'EBD'], ['EBD', 'CAP'], ['KRI', 'BAG'],
  ['KRI', 'DLA'], ['DJA', 'NSI'], ['LBK', 'DJA'],
  // the Grassfields
  ['BAF', 'BAN'], ['BAF', 'FOU'], ['FOU', 'SUL'], ['FOU', 'ART'], ['BAF', 'DSC'], ['DSC', 'MAN'], ['BAM', 'RIN'],
  ['BAM', 'BAU'], ['RIN', 'NYO'], ['RIN', 'OKU'], ['NGU', 'DLA'], ['BAF', 'DLA'], ['BAM', 'BAF'],
  // the north
  ['NGD', 'TIS'], ['NGD', 'GAR'], ['GAR', 'BEO'], ['GAR', 'MAO'], ['MAO', 'WAZ'], ['MAO', 'MAD'], ['MAD', 'RHU'],
  ['RHU', 'KAP'], ['NGD', 'NSI'],
  // transport
  ['$MOT', 'FOU'], ['$MOT', 'RHU'], ['$MOT', 'DSC'], ['$MOT', 'KRI'],
  ['$CAM', 'NSI'], ['$CAM', 'NGD'], ['$CAM', 'DLA'], ['$DOM', 'DLA'], ['$DOM', 'NSI'], ['$DOM', 'GAR'],
  ['$DOM', 'MAO'],
  // retune: transport lines and new links
  ['$BDY', 'douala'], ['$BDY', 'yaounde'], ['$BGF', 'douala'], ['$BGF', 'BAM'], ['$BGF', 'BAU'], ['$BGF', 'RIN'], ['$BBU', 'douala'],
  ['$BBU', 'BUE'], ['$BBU', 'CAM'], ['$BBU', 'LIM'], ['$BBU', 'BOT'], ['$BBU', 'WIL'], ['$BBU', 'BLA'], ['$BBU', 'SEM'],
  ['$BBU', 'TEA'], ['$BKR', 'yaounde'], ['$BKR', 'KRI'], ['$BKR', 'LOE'], ['$BKR', 'GRB'], ['$BKR', 'EBD'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['EKO', 'DLA'], ['EKO', 'DOU'], ['EKO', 'MAR'], ['EKO', 'PAL'], ['EKO', 'BON'], ['EKO', 'NDO'], ['EKO', 'MAK'], ['EKO', 'WOU'],
  ['MAN', 'DLA'], ['MAN', 'DOU'], ['MAN', 'MAR'], ['MAN', 'PAL'], ['MAN', 'BON'], ['MAN', 'NDO'], ['MAN', 'MAK'], ['MAN', 'WOU'],
  ['DJA', 'KRI'], ['DJA', 'LOE'], ['DJA', 'EBD'], ['DJA', 'BAG'], ['DJA', 'CAP'], ['DJA', 'GRB'], ['LBK', 'KRI'], ['LBK', 'LOE'],
  ['LBK', 'EBD'], ['LBK', 'BAG'], ['LBK', 'CAP'], ['LBK', 'GRB'], ['BAF', 'BAM'], ['BAF', 'RIN'], ['BAF', 'BAU'], ['BAF', 'NYO'],
  ['BAF', 'OKU'], ['FOU', 'BAM'], ['FOU', 'RIN'], ['FOU', 'BAU'], ['FOU', 'NYO'], ['FOU', 'OKU'], ['SUL', 'BAM'], ['SUL', 'RIN'],
  ['SUL', 'BAU'], ['SUL', 'NYO'], ['SUL', 'OKU'], ['ART', 'BAM'], ['ART', 'RIN'], ['ART', 'BAU'], ['ART', 'NYO'], ['ART', 'OKU'],
  ['BAN', 'BAM'], ['BAN', 'RIN'], ['BAN', 'BAU'], ['BAN', 'NYO'], ['BAN', 'OKU'], ['DSC', 'BAM'], ['DSC', 'RIN'], ['DSC', 'BAU'],
  ['DSC', 'NYO'], ['DSC', 'OKU'], ['NGD', 'RHU'], ['NGD', 'MAD'], ['NGD', 'KAP'], ['NGD', 'MAO'], ['NGD', 'WAZ'], ['TIS', 'RHU'],
  ['TIS', 'MAD'], ['TIS', 'KAP'], ['TIS', 'MAO'], ['TIS', 'WAZ'], ['KOR', 'BUE'], ['KOR', 'CAM'], ['KOR', 'LIM'], ['KOR', 'BOT'],
  ['KOR', 'WIL'], ['KOR', 'BLA'], ['KOR', 'SEM'], ['KOR', 'TEA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
