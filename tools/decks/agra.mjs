// Agra destination deck (Grand Tour plan). City deck under North India. Not balanced yet.
// Day trips leave from Agra Cantt station or the airport; Fatehpur Sikri and Bharatpur are on the Jaipur road, Mathura on the Delhi road.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AgraDeck',
  title: 'Agra',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  tajMahal: [
    ['TAJ', 'Taj Mahal at sunrise', 0.5, 2, 'am'],
    ['TJM', 'Taj Mahal mausoleum interior', 0.5, 2],
    ['TJG', 'Taj gardens and the reflecting pool', 0.5, 2],
    ['TMU', 'Taj Museum', 0.5, 2],
    ['MOS', 'Taj Mahal mosque', 0.5, 2],
    ['MEH', 'Mehtab Bagh sunset view', 0.5, 2, 'pm'],
    ['MOO', 'Taj by moonlight', 0.5, 2, 'pm'],
    ['EGT', 'Taj east gate and Taj Ganj lanes', 0.5, 2],
    ['ROO', 'Rooftop café facing the Taj', 0.5, 2],
  ],
  agraFort: [
    ['FRT', 'Agra Fort', 0.5, 2],
    ['DIA', 'Diwan-i-Am and Diwan-i-Khas', 0.5, 2],
    ['MUS', 'Musamman Burj, Shah Jahan\'s prison', 0.5, 2],
    ['JAH', 'Jahangiri Mahal', 0.5, 2],
    ['SHO', 'Agra Fort light and sound show', 0.5, 2, 'pm'],
  ],
  yamunaBank: [
    ['BAB', 'Baby Taj (Itimad-ud-Daulah)', 0.5, 2],
    ['CHI', 'Chini ka Rauza', 0.5, 2],
    ['RAM', 'Ram Bagh garden', 0.5, 2],
    ['BOA', 'Yamuna boat ride', 0.5, 2, 'pm'],
    ['DSH', 'Dussehra Ghat', 0.5, 2],
  ],
  city: [
    ['JMA', 'Jama Masjid', 0.5, 2],
    ['KIN', 'Kinari Bazaar', 0.5, 2],
    ['SAD', 'Sadar Bazaar', 0.5, 2],
    ['PET', 'Petha sweets', 0.5, 2],
    ['MAR', 'Marble inlay workshop', 0.5, 2],
    ['CAR', 'Carpet weavers', 0.5, 2],
    ['MOH', 'Mohabbat the Taj show', 0.5, 2, 'pm'],
    ['MUG', 'Mughlai dinner', 0.5, 2, 'pm'],
    ['BED', 'Bedai and jalebi breakfast', 0.5, 2, 'am'],
    ['DAY', 'Dayal Bagh temple', 0.5, 2],
    ['STJ', 'St John\'s College and the cantonment', 0.5, 2],
    ['CHU', 'Agra cathedral', 0.5, 2],
  ],
  sikandra: [
    ['AKB', 'Akbar\'s Tomb', 0.5, 2],
    ['MIR', 'Mariam\'s Tomb', 0.5, 2],
  ],
  fatehpurSikri: [
    ['FAT', 'Fatehpur Sikri palaces', 0.5, 2],
    ['BUL', 'Buland Darwaza', 0.5, 2],
    ['SAL', 'Salim Chishti\'s tomb', 0.5, 2],
    ['PAN', 'Panch Mahal', 0.5, 2],
    ['HIR', 'Hiran Minar', 0.5, 2],
  ],
  wildlife: [
    ['BEA', 'Agra Bear Rescue Facility', 0.5, 2],
    ['ELE', 'Elephant Conservation Centre', 0.5, 2],
    ['SUR', 'Sur Sarovar bird sanctuary', 0.5, 2, 'am'],
    ['KEO', 'Keoladeo bird park, Bharatpur', 1, 2],
  ],
  dayTrips: [
    ['MAT', 'Mathura, Krishna\'s birthplace', 1, 2],
    ['VRI', 'Vrindavan temples', 1, 2],
    ['HOL', 'Holi in Barsana', 1, 2],
    ['ABH', 'Chand Baori stepwell, Abhaneri', 1, 2],
    ['GWA', 'Gwalior Fort', 1, 2],
    ['ORC', 'Orchha', 1, 2],
    ['DEE', 'Deeg palace', 1, 2],
    ['BAT', 'Bateshwar temples', 1, 2],
    ['AGR', 'Agra Airport', 0.5, 2],
  ],
  transport: [
    ['$TON', 'Tonga horse cart', 0.5, 2],
    ['$AUT', 'Auto-rickshaw', 0.5, 2],
    ['$EVB', 'Electric shuttle to the Taj', 0.5, 2],
    ['$GTE', 'Gatimaan Express', 0.5, 2],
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
