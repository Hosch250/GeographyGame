// Agra destination deck (Grand Tour plan). City deck under North India. Not balanced yet.
// Day trips leave from Agra Cantt station or the airport; Fatehpur Sikri and Bharatpur are on the Jaipur road, Mathura on the Delhi road.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AgraDeck',
  title: 'Agra',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.87, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  tajMahal: [
    ['TAJ', 'Taj Mahal at sunrise', 0.5, 1, 'am'],
    ['TJM', 'Taj Mahal mausoleum interior', 0.5, 2],
    ['TJG', 'Taj gardens and the reflecting pool', 0.5, 2],
    ['TMU', 'Taj Museum', 0.5, 2],
    ['MOS', 'Taj Mahal mosque', 0.5, 2],
    ['MEH', 'Mehtab Bagh sunset view', 0.5, 1, 'pm'],
    ['MOO', 'Taj by moonlight', 0.5, 1, 'pm'],
    ['EGT', 'Taj east gate and Taj Ganj lanes', 0.5, 2],
    ['ROO', 'Rooftop café facing the Taj', 0.5, 2],
    ['TGJ', 'Tajganj lanes', 0.5, 2],
  ],
  agraFort: [
    ['FRT', 'Agra Fort', 0.5, 2],
    ['DIA', 'Diwan-i-Am and Diwan-i-Khas', 0.5, 1],
    ['MUS', 'Musamman Burj, Shah Jahan\'s prison', 0.5, 1],
    ['JAH', 'Jahangiri Mahal', 0.5, 1],
    ['SHO', 'Agra Fort light and sound show', 0.5, 1, 'pm'],
    ['AMS', 'Amar Singh Gate', 0.5, 2],
  ],
  yamunaBank: [
    ['BAB', 'Baby Taj (Itimad-ud-Daulah)', 0.5, 1],
    ['CHI', 'Chini ka Rauza', 0.5, 1],
    ['RAM', 'Ram Bagh garden', 0.5, 1],
    ['BOA', 'Yamuna boat ride', 0.5, 1, 'pm'],
    ['DSH', 'Dussehra Ghat', 0.5, 1],
    ['ZBG', 'Zohra Bagh', 0.5, 1],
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
    ['GUR', 'Guru ka Taal', 0.5, 2],
    ['SHG', 'Shahi Hammam', 0.5, 2],
    ['RAJ', 'Raja ki Mandi market', 0.5, 2],
  ],
  sikandra: [
    ['AKB', 'Akbar\'s Tomb', 0.5, 2],
    ['MIR', 'Mariam\'s Tomb', 0.5, 1],
  ],
  fatehpurSikri: [
    ['FAT', 'Fatehpur Sikri palaces', 0.5, 2],
    ['BUL', 'Buland Darwaza', 0.5, 2],
    ['SAL', 'Salim Chishti\'s tomb', 0.5, 2],
    ['PAN', 'Panch Mahal', 0.5, 2],
    ['HIR', 'Hiran Minar', 0.5, 2],
  ],
  wildlife: [
    ['BEA', 'Agra Bear Rescue Facility', 0.5, 1],
    ['ELE', 'Elephant Conservation Centre', 0.5, 1],
    ['SUR', 'Sur Sarovar bird sanctuary', 0.5, 1, 'am'],
    ['KEO', 'Keoladeo bird park, Bharatpur', 1, 2],
    ['CHM', 'Chambal river safari', 1, 1],
  ],
  dayTrips: [
    ['MAT', 'Mathura, Krishna\'s birthplace', 1, 2],
    ['VRI', 'Vrindavan temples', 1, 1],
    ['HOL', 'Holi in Barsana', 1, 1],
    ['ABH', 'Chand Baori stepwell, Abhaneri', 1, 1],
    ['GWA', 'Gwalior Fort', 1, 1],
    ['ORC', 'Orchha', 1, 1],
    ['DEE', 'Deeg palace', 1, 2],
    ['BAT', 'Bateshwar temples', 1, 1],
    ['AGR', 'Agra Airport', 0.5, 1],
    ['GOV', 'Govardhan hill parikrama', 1, 1],
  ],
  braj: [
    ['VGH', 'Vishram Ghat, Mathura', 0.5, 1],
    ['RRT', 'Radha Rani temple, Barsana', 0.5, 1],
  ],
  bundelkhand: [
    ['JVP', 'Jai Vilas Palace, Gwalior', 0.5, 1],
    ['BCE', 'Orchha cenotaphs', 0.5, 1],
  ],
  bharatpur: [
    ['LHG', 'Lohagarh Fort, Bharatpur', 0.5, 1],
  ],
  transport: [
    ['$TON', 'Tonga ride', 0.5, 2],
    ['$EVB', 'Electric shuttle to the Taj', 0.5, 1],
    ['$AUT', 'Auto rickshaw across the river', 0.5, 2],
    ['$CYR', 'Cycle rickshaw through the bazaars', 0.5, 2],
    ['$CTB', 'City bus to Sikandra', 0.5, 2],
    ['$FSB', 'Bus to Fatehpur Sikri', 0.5, 1],
    ['$BHT', 'Bus to Bharatpur', 0.5, 2],
    ['$WLD', 'Wildlife SOS jeep', 0.5, 1],
    ['$MTB', 'Train to Mathura', 0.5, 1],
    ['$GTE', 'Gatimaan Express south', 0.5, 1],
    ['$JPR', 'Bus to Jaipur road', 0.5, 1],
    ['$CHB', 'Jeep to the Chambal', 0.5, 1],
    ['$AIR', 'Taxi to Agra Airport', 0.5, 2],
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
  // retune: transport lines and new links
  ['$TON', 'tajMahal'], ['$TON', 'agraFort'], ['$EVB', 'EGT'], ['$EVB', 'TAJ'], ['$EVB', 'TGJ'], ['$EVB', 'ROO'], ['$EVB', 'MEH'],
  ['$AUT', 'agraFort'], ['$AUT', 'yamunaBank'], ['$CYR', 'city'], ['$CYR', 'FRT'], ['$CYR', 'AMS'], ['$CTB', 'city'], ['$CTB', 'sikandra'],
  ['$FSB', 'RAJ'], ['$FSB', 'AKB'], ['$FSB', 'fatehpurSikri'], ['$BHT', 'fatehpurSikri'], ['$BHT', 'KEO'], ['$BHT', 'DEE'], ['$WLD', 'BEA'],
  ['$WLD', 'ELE'], ['$WLD', 'SUR'], ['$WLD', 'AKB'], ['$MTB', 'RAJ'], ['$MTB', 'MAT'], ['$MTB', 'VRI'], ['$MTB', 'GOV'],
  ['$GTE', 'RAJ'], ['$GTE', 'GWA'], ['$GTE', 'ORC'], ['$JPR', 'fatehpurSikri'], ['$JPR', 'ABH'], ['$CHB', 'TGJ'], ['$CHB', 'BAT'],
  ['$CHB', 'CHM'], ['$AIR', 'AGR'], ['$AIR', 'city'],
  // retune: transport lines and new links
  ['VGH', 'MAT'], ['VGH', 'VRI'], ['RRT', 'HOL'], ['RRT', 'GOV'], ['$MTB', 'VGH'], ['$MTB', 'RRT'], ['JVP', 'GWA'],
  ['BCE', 'ORC'], ['$GTE', 'JVP'], ['$GTE', 'BCE'], ['LHG', 'KEO'], ['LHG', 'DEE'], ['$BHT', 'LHG'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['CHM', 'MAT'], ['CHM', 'VRI'], ['CHM', 'HOL'], ['CHM', 'GOV'], ['CHM', 'DEE'], ['CHM', 'KEO'], ['CHM', 'ABH'], ['GOV', 'GWA'],
  ['GOV', 'ORC'], ['GOV', 'BAT'], ['HOL', 'GWA'], ['HOL', 'ORC'], ['HOL', 'BAT'], ['DEE', 'GWA'], ['DEE', 'ORC'], ['DEE', 'BAT'],
  ['ABH', 'MAT'], ['ABH', 'VRI'], ['ABH', 'GWA'], ['ABH', 'ORC'], ['ABH', 'BAT'], ['GWA', 'MAT'], ['GWA', 'VRI'], ['GWA', 'KEO'],
  ['ORC', 'MAT'], ['ORC', 'VRI'], ['ORC', 'KEO'], ['VGH', 'RRT'], ['JVP', 'BCE'], ['AGR', 'KEO'], ['AGR', 'CHM'], ['AGR', 'MAT'],
  ['AGR', 'VRI'], ['AGR', 'HOL'], ['AGR', 'ABH'], ['AGR', 'GWA'], ['AGR', 'ORC'], ['AGR', 'DEE'], ['AGR', 'BAT'], ['AGR', 'GOV'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
