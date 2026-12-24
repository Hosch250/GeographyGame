// Tunisia destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Carthage Airport (TUN) and Djerba are the hubs; SNCFT trains run down the coast, louages reach everywhere else, and a ferry crosses to Djerba.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TunisiaDeck',
  title: 'Tunisia',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.62, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['GAM', 'Gammarth', 0.5, 1, 'pm'],
    ['DBA', 'Dar Ben Abdallah', 0.5, 2],
    ['TBY', 'Tourbet el Bey', 0.5, 2],
    ['GOU', 'La Goulette fish restaurants', 0.5, 1, 'pm'],
  ],
  north: [
    ['BIZ', 'Bizerte', 1, 1],
    ['TAB', 'Tabarka', 1, 1],
    ['AIN', 'Aïn Draham', 1, 1],
    ['BUL', 'Bulla Regia', 1, 1],
    ['DOU', 'Dougga', 1, 1],
    ['ICH', 'Ichkeul lake', 1, 1],
    ['CAP', 'Cap Bon', 1, 1],
    ['KEL', 'Kelibia', 1, 1],
    ['NAB', 'Nabeul pottery', 0.5, 1],
    ['HAM', 'Hammamet', 1, 1],
    ['ZAG', 'Zaghouan water temple', 1, 1],
    ['UTI', 'Utica', 0.5, 1],
    ['HAO', 'El Haouaria caves', 0.5, 1],
  ],
  sahel: [
    ['SOS', 'Sousse', 1, 1],
    ['RIB', 'Ribat of Sousse', 0.5, 1],
    ['MON', 'Monastir', 1, 1],
    ['ELJ', 'El Jem amphitheatre', 1, 1],
    ['MAH', 'Mahdia', 1, 1],
    ['KAI', 'Kairouan', 1, 1],
    ['GMQ', 'Great Mosque of Kairouan', 0.5, 1],
    ['KAR', 'Kairouan carpets', 0.5, 1],
    ['SBE', 'Sbeitla', 1, 1],
    ['SFA', 'Sfax', 1, 1],
    ['KER', 'Kerkennah Islands', 1, 1],
    ['PEK', 'Port El Kantaoui', 0.5, 1],
    ['SCT', 'Sousse catacombs', 0.5, 1],
  ],
  south: [
    ['DJE', 'Djerba', 1, 1],
    ['GHR', 'El Ghriba synagogue', 0.5, 1],
    ['HOU', 'Houmt Souk', 0.5, 1],
    ['ERR', 'Djerbahood street art', 0.5, 1],
    ['MAT', 'Matmata troglodyte homes', 1, 1],
    ['TOU', 'Toujane', 1, 1],
    ['TAT', 'Tataouine', 1, 1],
    ['KSA', 'Ksar Ouled Soltane', 1, 1],
    ['CHE', 'Chenini', 1, 1],
    ['MEE', 'Medenine ksour', 1, 1],
    ['GUE', 'Guellala pottery village', 0.5, 1],
    ['KHD', 'Ksar Hadada', 0.5, 1],
  ],
  desert: [
    ['DOZ', 'Douz', 1, 2],
    ['CAM', 'Camel trek into the Grand Erg', 1, 2],
    ['KSG', 'Ksar Ghilane', 1, 1],
    ['CHO', 'Chott el Djerid', 1, 1],
    ['TOZ', 'Tozeur', 1, 2],
    ['PAL', 'Tozeur palm groves', 0.5, 1],
    ['CHB', 'Chebika', 1, 1],
    ['TAM', 'Tamerza', 1, 1],
    ['MID', 'Midès canyon', 1, 1],
    ['ONG', 'Ong Jemel', 1, 1],
    ['MOS', 'Mos Espa film set', 1, 1],
    ['NEF', 'Nefta', 1, 1],
    ['DSF', 'Douz Sahara Festival', 0.5, 2],
    ['SAB', 'Sabria dunes', 1, 1],
  ],
  transport: [
    ['$TGM', 'TGM light rail', 0.5, 1],
    ['$FER', 'Djerba ferry', 0.5, 2],
    ['$DOM', 'Domestic flight', 0.5, 1],
    ['$LTK', 'Louage Tunis–Kairouan', 1, 2],
    ['$LTT', 'Louage Tunis–Tabarka', 1, 2],
    ['$LSO', 'Louage across the south', 1, 1],
    ['$SNC', 'SNCFT train', 1, 2],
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
  ['$TGM', 'MED'], ['$TGM', 'CAR'], ['$TGM', 'SID'], ['$TGM', 'MAR'],
  ['$FER', 'DJE'], ['$FER', 'KER'], ['$FER', 'SFA'], ['$DOM', 'TUN'], ['$DOM', 'DJE'], ['$DOM', 'TOZ'],
  // retune: transport lines and new links
  
  // retune: transport lines and new links
  ['$LTK', 'tunis'], ['$LTK', 'SOS'], ['$LTK', 'RIB'], ['$LTK', 'MON'], ['$LTK', 'PEK'], ['$LTK', 'SCT'], ['$LTK', 'MAH'],
  ['$LTK', 'ELJ'], ['$LTK', 'KAI'], ['$LTK', 'GMQ'], ['$LTK', 'KAR'], ['$LTT', 'tunis'], ['$LTT', 'BIZ'], ['$LTT', 'TAB'],
  ['$LTT', 'AIN'], ['$LTT', 'BUL'], ['$LTT', 'DOU'], ['$LTT', 'ICH'], ['$LTT', 'UTI'], ['$LSO', 'DOZ'], ['$LSO', 'CAM'],
  ['$LSO', 'DSF'], ['$LSO', 'MAT'], ['$LSO', 'TOU'], ['$LSO', 'MEE'], ['$LSO', 'TAT'], ['$LSO', 'DJE'], ['$LSO', 'HOU'],
  ['$SNC', 'tunis'], ['$SNC', 'BIZ'], ['$SNC', 'NAB'], ['$SNC', 'HAM'], ['$SNC', 'SOS'], ['$SNC', 'MON'], ['$SNC', 'MAH'],
  ['$SNC', 'ELJ'], ['$SNC', 'SFA'], ['$SNC', 'TOZ'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['BIZ', 'CAP'], ['BIZ', 'KEL'], ['BIZ', 'NAB'], ['BIZ', 'HAM'], ['BIZ', 'HAO'], ['TAB', 'CAP'], ['TAB', 'KEL'], ['TAB', 'NAB'],
  ['TAB', 'HAM'], ['TAB', 'HAO'], ['AIN', 'CAP'], ['AIN', 'KEL'], ['AIN', 'NAB'], ['AIN', 'HAM'], ['AIN', 'HAO'], ['BUL', 'CAP'],
  ['BUL', 'KEL'], ['BUL', 'NAB'], ['BUL', 'HAM'], ['BUL', 'HAO'], ['DOU', 'CAP'], ['DOU', 'KEL'], ['DOU', 'NAB'], ['DOU', 'HAM'],
  ['DOU', 'HAO'], ['ICH', 'CAP'], ['ICH', 'KEL'], ['ICH', 'NAB'], ['ICH', 'HAM'], ['ICH', 'HAO'], ['UTI', 'CAP'], ['UTI', 'KEL'],
  ['UTI', 'NAB'], ['UTI', 'HAM'], ['UTI', 'HAO'], ['SBE', 'SOS'], ['SBE', 'RIB'], ['SBE', 'MON'], ['SBE', 'PEK'], ['SBE', 'SCT'],
  ['SBE', 'MAH'], ['SBE', 'ELJ'], ['SBE', 'SFA'], ['SBE', 'KER'], ['SFA', 'SOS'], ['SFA', 'RIB'], ['SFA', 'MON'], ['SFA', 'PEK'],
  ['SFA', 'SCT'], ['KER', 'SOS'], ['KER', 'RIB'], ['KER', 'MON'], ['KER', 'PEK'], ['KER', 'SCT'], ['DJE', 'TAT'], ['DJE', 'KSA'],
  ['DJE', 'CHE'], ['DJE', 'MEE'], ['DJE', 'KHD'], ['DJE', 'MAT'], ['DJE', 'TOU'], ['GHR', 'TAT'], ['GHR', 'KSA'], ['GHR', 'CHE'],
  ['GHR', 'MEE'], ['GHR', 'KHD'], ['GHR', 'MAT'], ['GHR', 'TOU'], ['HOU', 'TAT'], ['HOU', 'KSA'], ['HOU', 'CHE'], ['HOU', 'MEE'],
  ['HOU', 'KHD'], ['HOU', 'MAT'], ['HOU', 'TOU'], ['ERR', 'TAT'], ['ERR', 'KSA'], ['ERR', 'CHE'], ['ERR', 'MEE'], ['ERR', 'KHD'],
  ['ERR', 'MAT'], ['ERR', 'TOU'], ['GUE', 'TAT'], ['GUE', 'KSA'], ['GUE', 'CHE'], ['GUE', 'MEE'], ['GUE', 'KHD'], ['GUE', 'MAT'],
  ['GUE', 'TOU'], ['KSG', 'TOZ'], ['KSG', 'PAL'], ['KSG', 'CHB'], ['KSG', 'TAM'], ['KSG', 'MID'], ['KSG', 'ONG'], ['KSG', 'MOS'],
  ['KSG', 'NEF'], ['SAB', 'TOZ'], ['SAB', 'PAL'], ['SAB', 'CHB'], ['SAB', 'TAM'], ['SAB', 'MID'], ['SAB', 'ONG'], ['SAB', 'MOS'],
  ['SAB', 'NEF'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
