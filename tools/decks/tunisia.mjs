// Tunisia destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Carthage Airport (TUN) and Djerba are the hubs; SNCFT trains run down the coast, louages reach everywhere else, and a ferry crosses to Djerba.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TunisiaDeck',
  title: 'Tunisia',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.74, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  tunis: [
    ['TUN', 'Carthage Airport', 0.5, 3],
    ['MED', 'Tunis medina', 0.5, 3],
    ['ZIT', 'Zitouna Mosque', 0.5, 3],
    ['SOU', 'Souks', 0.5, 3],
    ['BAR', 'Bardo Museum', 0.5, 3],
    ['CAR', 'Carthage', 1, 3],
    ['ANT', 'Antonine Baths', 0.5, 3],
    ['SID', 'Sidi Bou Said', 0.5, 3],
    ['CDN', 'Café des Nattes', 0.5, 3],
    ['MAR', 'La Marsa', 0.5, 3],
    ['BRI', 'Brik and mint tea', 0.5, 3],
    ['GAM', 'Gammarth', 0.5, 2, 'pm'],
  ],
  north: [
    ['BIZ', 'Bizerte', 1, 3],
    ['TAB', 'Tabarka', 1, 3],
    ['AIN', 'Aïn Draham', 1, 3],
    ['BUL', 'Bulla Regia', 1, 3],
    ['DOU', 'Dougga', 1, 3],
    ['ICH', 'Ichkeul lake', 1, 3],
    ['CAP', 'Cap Bon', 1, 3],
    ['KEL', 'Kelibia', 1, 3],
    ['NAB', 'Nabeul pottery', 0.5, 3],
    ['HAM', 'Hammamet', 1, 3],
    ['ZAG', 'Zaghouan water temple', 1, 3],
  ],
  sahel: [
    ['SOS', 'Sousse', 1, 3],
    ['RIB', 'Ribat of Sousse', 0.5, 3],
    ['MON', 'Monastir', 1, 3],
    ['ELJ', 'El Jem amphitheatre', 1, 3],
    ['MAH', 'Mahdia', 1, 3],
    ['KAI', 'Kairouan', 1, 3],
    ['GMQ', 'Great Mosque of Kairouan', 0.5, 3],
    ['KAR', 'Kairouan carpets', 0.5, 3],
    ['SBE', 'Sbeitla', 1, 3],
    ['SFA', 'Sfax', 1, 3],
    ['KER', 'Kerkennah Islands', 1, 3],
  ],
  south: [
    ['DJE', 'Djerba', 1, 3],
    ['GHR', 'El Ghriba synagogue', 0.5, 3],
    ['HOU', 'Houmt Souk', 0.5, 3],
    ['ERR', 'Djerbahood street art', 0.5, 3],
    ['MAT', 'Matmata troglodyte homes', 1, 3],
    ['TOU', 'Toujane', 1, 3],
    ['TAT', 'Tataouine', 1, 3],
    ['KSA', 'Ksar Ouled Soltane', 1, 3],
    ['CHE', 'Chenini', 1, 3],
    ['MEE', 'Medenine ksour', 1, 3],
  ],
  desert: [
    ['DOZ', 'Douz', 1, 3],
    ['CAM', 'Camel trek into the Grand Erg', 1, 3],
    ['KSG', 'Ksar Ghilane', 1, 3],
    ['CHO', 'Chott el Djerid', 1, 3],
    ['TOZ', 'Tozeur', 1, 3],
    ['PAL', 'Tozeur palm groves', 0.5, 3],
    ['CHB', 'Chebika', 1, 3],
    ['TAM', 'Tamerza', 1, 3],
    ['MID', 'Midès canyon', 1, 3],
    ['ONG', 'Ong Jemel', 1, 3],
    ['MOS', 'Mos Espa film set', 1, 3],
    ['NEF', 'Nefta', 1, 3],
  ],
  transport: [
    ['$LOU', 'Louage', 1, 2],
    ['$TRN', 'SNCFT train', 1, 2],
    ['$TGM', 'TGM light rail', 0.5, 2],
    ['$FER', 'Djerba ferry', 0.5, 2],
    ['$DOM', 'Domestic flight', 0.5, 2],
  ],
};

export const links = [
  // Tunis
  ['TUN', 'MED'], ['MED', 'ZIT'], ['ZIT', 'SOU'], ['MED', 'BAR'], ['TUN', 'CAR'], ['CAR', 'ANT'], ['CAR', 'SID'],
  ['SID', 'CDN'], ['SID', 'MAR'], ['MAR', 'GAM'], ['BRI', 'MED'],
  // the north
  ['GAM', 'BIZ'], ['BIZ', 'ICH'], ['BIZ', 'TAB'], ['TAB', 'AIN'], ['AIN', 'BUL'], ['BUL', 'DOU'], ['DOU', 'ZAG'],
  ['ZAG', 'HAM'], ['HAM', 'NAB'], ['NAB', 'CAP'], ['CAP', 'KEL'], ['BAR', 'DOU'],
  // the Sahel
  ['HAM', 'SOS'], ['SOS', 'RIB'], ['SOS', 'MON'], ['MON', 'MAH'], ['MAH', 'ELJ'], ['ELJ', 'SFA'], ['SFA', 'KER'],
  ['SOS', 'KAI'], ['KAI', 'GMQ'], ['KAI', 'KAR'], ['KAI', 'SBE'],
  // the south
  ['DJE', 'GHR'], ['DJE', 'HOU'], ['HOU', 'ERR'], ['MAT', 'TOU'], ['TOU', 'MEE'], ['MEE', 'TAT'], ['TAT', 'KSA'],
  ['TAT', 'CHE'], ['MEE', 'DJE'], ['SFA', 'MAT'],
  // the desert
  ['DOZ', 'CAM'], ['DOZ', 'KSG'], ['KSG', 'TAT'], ['DOZ', 'CHO'], ['CHO', 'TOZ'], ['TOZ', 'PAL'], ['TOZ', 'NEF'],
  ['TOZ', 'CHB'], ['CHB', 'TAM'], ['TAM', 'MID'], ['NEF', 'ONG'], ['ONG', 'MOS'], ['SBE', 'TOZ'], ['MAT', 'DOZ'],
  // transport
  ['$LOU', 'MED'], ['$LOU', 'DOU'], ['$LOU', 'SOS'], ['$LOU', 'KAI'], ['$LOU', 'TOZ'], ['$LOU', 'DOZ'],
  ['$LOU', 'TAT'], ['$LOU', 'TAB'], ['$TRN', 'MED'], ['$TRN', 'HAM'], ['$TRN', 'SOS'], ['$TRN', 'ELJ'],
  ['$TRN', 'SFA'], ['$TRN', 'TOZ'], ['$TGM', 'MED'], ['$TGM', 'CAR'], ['$TGM', 'SID'], ['$TGM', 'MAR'],
  ['$FER', 'DJE'], ['$FER', 'KER'], ['$FER', 'SFA'], ['$DOM', 'TUN'], ['$DOM', 'DJE'], ['$DOM', 'TOZ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
