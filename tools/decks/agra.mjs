// Agra destination deck (Grand Tour plan). City deck under North India. Not balanced yet.
// Day trips leave from Agra Cantt station or the airport; Fatehpur Sikri and Bharatpur are on the Jaipur road, Mathura on the Delhi road.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AgraDeck',
  title: 'Agra',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.69, 0.3% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  tajMahal: [
    ['TAJ', 'Taj Mahal at sunrise', 0.5, 3, 'am'],
    ['TJM', 'Taj Mahal mausoleum interior', 0.5, 3],
    ['TJG', 'Taj gardens and the reflecting pool', 0.5, 3],
    ['TMU', 'Taj Museum', 0.5, 3],
    ['MOS', 'Taj Mahal mosque', 0.5, 4],
    ['MEH', 'Mehtab Bagh sunset view', 0.5, 3, 'pm'],
    ['MOO', 'Taj by moonlight', 0.5, 3, 'pm'],
    ['EGT', 'Taj east gate and Taj Ganj lanes', 0.5, 4],
    ['ROO', 'Rooftop café facing the Taj', 0.5, 4],
  ],
  agraFort: [
    ['FRT', 'Agra Fort', 0.5, 4],
    ['DIA', 'Diwan-i-Am and Diwan-i-Khas', 0.5, 3],
    ['MUS', 'Musamman Burj, Shah Jahan\'s prison', 0.5, 3],
    ['JAH', 'Jahangiri Mahal', 0.5, 3],
    ['SHO', 'Agra Fort light and sound show', 0.5, 3, 'pm'],
  ],
  yamunaBank: [
    ['BAB', 'Baby Taj (Itimad-ud-Daulah)', 0.5, 3],
    ['CHI', 'Chini ka Rauza', 0.5, 3],
    ['RAM', 'Ram Bagh garden', 0.5, 3],
    ['BOA', 'Yamuna boat ride', 0.5, 3, 'pm'],
    ['DSH', 'Dussehra Ghat', 0.5, 3],
  ],
  city: [
    ['JMA', 'Jama Masjid', 0.5, 4],
    ['KIN', 'Kinari Bazaar', 0.5, 4],
    ['SAD', 'Sadar Bazaar', 0.5, 4],
    ['PET', 'Petha sweets', 0.5, 4],
    ['MAR', 'Marble inlay workshop', 0.5, 4],
    ['CAR', 'Carpet weavers', 0.5, 4],
    ['MOH', 'Mohabbat the Taj show', 0.5, 3, 'pm'],
    ['MUG', 'Mughlai dinner', 0.5, 3, 'pm'],
    ['BED', 'Bedai and jalebi breakfast', 0.5, 3, 'am'],
    ['DAY', 'Dayal Bagh temple', 0.5, 4],
    ['STJ', 'St John\'s College and the cantonment', 0.5, 4],
    ['CHU', 'Agra cathedral', 0.5, 4],
  ],
  sikandra: [
    ['AKB', 'Akbar\'s Tomb', 0.5, 3],
    ['MIR', 'Mariam\'s Tomb', 0.5, 3],
  ],
  fatehpurSikri: [
    ['FAT', 'Fatehpur Sikri palaces', 0.5, 3],
    ['BUL', 'Buland Darwaza', 0.5, 2],
    ['SAL', 'Salim Chishti\'s tomb', 0.5, 3],
    ['PAN', 'Panch Mahal', 0.5, 3],
    ['HIR', 'Hiran Minar', 0.5, 3],
  ],
  wildlife: [
    ['BEA', 'Agra Bear Rescue Facility', 0.5, 3],
    ['ELE', 'Elephant Conservation Centre', 0.5, 3],
    ['SUR', 'Sur Sarovar bird sanctuary', 0.5, 3, 'am'],
    ['KEO', 'Keoladeo bird park, Bharatpur', 1, 4],
  ],
  dayTrips: [
    ['MAT', 'Mathura, Krishna\'s birthplace', 1, 4],
    ['VRI', 'Vrindavan temples', 1, 4],
    ['HOL', 'Holi in Barsana', 1, 4],
    ['ABH', 'Chand Baori stepwell, Abhaneri', 1, 4],
    ['GWA', 'Gwalior Fort', 1, 4],
    ['ORC', 'Orchha', 1, 4],
    ['DEE', 'Deeg palace', 1, 4],
    ['BAT', 'Bateshwar temples', 1, 4],
    ['AGR', 'Agra Airport', 0.5, 4],
  ],
  transport: [
    ['$TON', 'Tonga horse cart', 0.5, 3],
    ['$AUT', 'Auto-rickshaw', 0.5, 2],
    ['$EVB', 'Electric shuttle to the Taj', 0.5, 3],
    ['$GTE', 'Gatimaan Express', 0.5, 3],
  ],
};

export const links = [
  // the Taj and the river
  ['TAJ', 'MEH'], ['EGT', 'FRT'], ['ROO', 'EGT'], ['MOO', 'MEH'], ['TAJ', 'BAB'], ['MEH', 'CHI'], ['CHI', 'RAM'],
  ['BOA', 'DSH'], ['BOA', 'MEH'], ['DSH', 'FRT'],
  // Agra Fort and the old city
  ['FRT', 'JMA'], ['FRT', 'KIN'], ['SHO', 'MUG'], ['JMA', 'KIN'], ['SAD', 'CHU'], ['EGT', 'MOH'], ['PET', 'SAD'],
  ['MAR', 'EGT'], ['CAR', 'KIN'], ['BED', 'KIN'], ['DAY', 'AKB'], ['STJ', 'SAD'],
  // Sikandra and the Delhi road
  ['AKB', 'SAD'], ['AKB', 'MAT'], ['MIR', 'AKB'], ['SUR', 'AKB'], ['BEA', 'SUR'], ['ELE', 'MAT'], ['MAT', 'VRI'],
  ['VRI', 'HOL'],
  // Fatehpur Sikri and the Jaipur road
  ['FAT', 'ROO'], ['fatehpurSikri', 'KEO'], ['KEO', 'DEE'], ['KEO', 'ABH'], ['BAT', 'AGR'],
  // day trips by train
  ['AGR', 'SAD'], ['GWA', 'AGR'], ['ORC', 'GWA'], ['AGR', 'dayTrips'],
  // transport
  ['$TON', 'TAJ'], ['$TON', 'FRT'], ['$TON', 'KIN'], ['$TON', 'SAD'], ['$AUT', 'BAB'], ['$AUT', 'AKB'],
  ['$AUT', 'MEH'], ['$AUT', 'SAD'], ['$AUT', 'AGR'], ['$EVB', 'EGT'], ['$EVB', 'TAJ'], ['$EVB', 'ROO'],
  ['$GTE', 'AGR'], ['$GTE', 'GWA'], ['$GTE', 'ORC'], ['$GTE', 'MAT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
