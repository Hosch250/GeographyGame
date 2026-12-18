// Tunisia destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Carthage Airport (TUN) and Djerba are the hubs; SNCFT trains run down the coast, louages reach everywhere else, and a ferry crosses to Djerba.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TunisiaDeck',
  title: 'Tunisia',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 4.8 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  tunis: [
    ['TUN', 'Carthage Airport', 0.5, 2],
    ['MED', 'Tunis medina', 0.5, 2],
    ['ZIT', 'Zitouna Mosque', 0.5, 2],
    ['SOU', 'Souks', 0.5, 2],
    ['BAR', 'Bardo Museum', 0.5, 2],
    ['CAR', 'Carthage', 1, 2],
    ['ANT', 'Antonine Baths', 0.5, 2],
    ['SID', 'Sidi Bou Said', 0.5, 2],
    ['CDN', 'Café des Nattes', 0.5, 2],
    ['MAR', 'La Marsa', 0.5, 2],
    ['BRI', 'Brik and mint tea', 0.5, 2],
    ['GAM', 'Gammarth', 0.5, 2, 'pm'],
  ],
  north: [
    ['BIZ', 'Bizerte', 1, 2],
    ['TAB', 'Tabarka', 1, 2],
    ['AIN', 'Aïn Draham', 1, 2],
    ['BUL', 'Bulla Regia', 1, 2],
    ['DOU', 'Dougga', 1, 2],
    ['ICH', 'Ichkeul lake', 1, 2],
    ['CAP', 'Cap Bon', 1, 2],
    ['KEL', 'Kelibia', 1, 2],
    ['NAB', 'Nabeul pottery', 0.5, 2],
    ['HAM', 'Hammamet', 1, 2],
    ['ZAG', 'Zaghouan water temple', 1, 2],
  ],
  sahel: [
    ['SOS', 'Sousse', 1, 2],
    ['RIB', 'Ribat of Sousse', 0.5, 2],
    ['MON', 'Monastir', 1, 2],
    ['ELJ', 'El Jem amphitheatre', 1, 2],
    ['MAH', 'Mahdia', 1, 2],
    ['KAI', 'Kairouan', 1, 2],
    ['GMQ', 'Great Mosque of Kairouan', 0.5, 2],
    ['KAR', 'Kairouan carpets', 0.5, 2],
    ['SBE', 'Sbeitla', 1, 2],
    ['SFA', 'Sfax', 1, 2],
    ['KER', 'Kerkennah Islands', 1, 2],
  ],
  south: [
    ['DJE', 'Djerba', 1, 2],
    ['GHR', 'El Ghriba synagogue', 0.5, 2],
    ['HOU', 'Houmt Souk', 0.5, 2],
    ['ERR', 'Djerbahood street art', 0.5, 2],
    ['MAT', 'Matmata troglodyte homes', 1, 2],
    ['TOU', 'Toujane', 1, 2],
    ['TAT', 'Tataouine', 1, 2],
    ['KSA', 'Ksar Ouled Soltane', 1, 2],
    ['CHE', 'Chenini', 1, 2],
    ['MEE', 'Medenine ksour', 1, 2],
  ],
  desert: [
    ['DOZ', 'Douz', 1, 2],
    ['CAM', 'Camel trek into the Grand Erg', 1, 2],
    ['KSG', 'Ksar Ghilane', 1, 2],
    ['CHO', 'Chott el Djerid', 1, 2],
    ['TOZ', 'Tozeur', 1, 2],
    ['PAL', 'Tozeur palm groves', 0.5, 2],
    ['CHB', 'Chebika', 1, 2],
    ['TAM', 'Tamerza', 1, 2],
    ['MID', 'Midès canyon', 1, 2],
    ['ONG', 'Ong Jemel', 1, 2],
    ['MOS', 'Mos Espa film set', 1, 2],
    ['NEF', 'Nefta', 1, 2],
  ],
  transport: [
    ['$LOU', 'Louage', 1, 2],
    ['$TRN', 'SNCFT train', 1, 2],
    ['$TGM', 'TGM light rail', 0.5, 2],
    ['$FER', 'Djerba ferry', 0.5, 1],
    ['$DOM', 'Domestic flight', 0.5, 1],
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
