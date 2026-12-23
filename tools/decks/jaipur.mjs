// Jaipur destination deck (Grand Tour plan). City deck under North India. Not balanced yet.
// Day trips leave from Jaipur Junction, the Sindhi Camp bus stand or Jaipur Airport (JAA).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'JaipurDeck',
  title: 'Jaipur',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.29, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  pinkCity: [
    ['HAW', 'Hawa Mahal at sunrise', 0.5, 3, 'am'],
    ['CTP', 'City Palace', 0.5, 3],
    ['JAN', 'Jantar Mantar', 0.5, 3],
    ['GOV', 'Govind Dev Ji Temple aarti', 0.5, 3],
    ['BAP', 'Bapu Bazaar', 0.5, 4],
    ['JOH', 'Johari Bazaar jewellery', 0.5, 4],
    ['TRI', 'Tripolia Bazaar', 0.5, 4],
    ['ISA', 'Isarlat tower', 0.5, 3],
    ['TAT', 'Tattoo Café facing Hawa Mahal', 0.5, 3],
    ['LMC', 'Lassiwala and pyaaz kachori', 0.5, 3, 'am'],
  ],
  amber: [
    ['AMB', 'Amber Fort', 0.5, 3, 'am'],
    ['SHE', 'Sheesh Mahal', 0.5, 3],
    ['JAI', 'Jaigarh Fort', 0.5, 3],
    ['PAN', 'Panna Meena ka Kund stepwell', 0.5, 3],
    ['ANO', 'Anokhi Museum of Hand Printing', 0.5, 3],
    ['AMS', 'Amber light and sound show', 0.5, 3, 'pm'],
    ['ELE', 'Elephant sanctuary', 0.5, 3],
  ],
  hillsAndLakes: [
    ['NAH', 'Nahargarh Fort at sunset', 0.5, 3, 'pm'],
    ['JAL', 'Jal Mahal', 0.5, 3],
    ['GAL', 'Galtaji monkey temple', 0.5, 3],
    ['SUN', 'Sun Temple', 0.5, 3],
    ['GAI', 'Gaitore cenotaphs', 0.5, 3],
    ['SIS', 'Sisodia Rani garden', 0.5, 3],
  ],
  newCity: [
    ['ALB', 'Albert Hall Museum', 0.5, 4],
    ['ALN', 'Albert Hall lit at night', 0.5, 3, 'pm'],
    ['BIR', 'Birla Mandir', 0.5, 3],
    ['PAT', 'Patrika Gate', 0.5, 4],
    ['RAJ', 'Raj Mandir cinema', 0.5, 3, 'pm'],
    ['CHK', 'Chokhi Dhani village dinner', 0.5, 3, 'pm'],
    ['MAS', 'Masala Chowk', 0.5, 3],
    ['WOR', 'World Trade Park', 0.5, 3],
    ['MAP', 'Rambagh Palace tea', 0.5, 3, 'pm'],
    ['RJV', 'Jawahar Kala Kendra', 0.5, 3],
  ],
  crafts: [
    ['BLO', 'Block printing in Sanganer', 0.5, 3],
    ['BLU', 'Blue pottery workshop', 0.5, 3],
    ['GEM', 'Gem cutting', 0.5, 3],
    ['KIT', 'Kite flying (Makar Sankranti)', 0.5, 3],
    ['PUP', 'Puppet show', 0.5, 3, 'pm'],
    ['TUR', 'Turban tying', 0.5, 3],
  ],
  wildlife: [
    ['JHA', 'Jhalana leopard safari', 0.5, 3, 'am'],
    ['RAN', 'Ranthambore tiger safari', 1, 3],
    ['SAM', 'Sambhar Salt Lake', 1, 3],
  ],
  abhaneri: [
    ['ABH', 'Chand Baori stepwell, Abhaneri', 0.5, 4],
  ],
  pushkarAndAjmer: [
    ['PUS', 'Pushkar', 1, 4],
    ['AJM', 'Ajmer Sharif Dargah', 1, 4],
  ],
  samode: [
    ['SMD', 'Samode Palace', 1, 4],
  ],
  bhangarh: [
    ['BHA', 'Bhangarh, the haunted fort', 1, 4],
  ],
  shekhawati: [
    ['SHK', 'Shekhawati painted havelis', 1, 4],
  ],
  udaipur: [
    ['UDA', 'Udaipur', 1, 4],
  ],
  jodhpur: [
    ['JOD', 'Jodhpur', 1, 4],
  ],
  bundi: [
    ['BUN', 'Bundi', 1, 4],
  ],
  jaipurAirport: [
    ['JAA', 'Jaipur Airport', 0.5, 4],
  ],
  transport: [
    ['$MET', 'Jaipur Metro', 0.5, 3],
    ['$AUT', 'Auto-rickshaw', 0.5, 3],
    ['$CAM', 'Camel cart', 0.5, 3],
    ['$SHA', 'Shatabdi Express', 0.5, 3],
  ],
};

export const links = [
  // the Pink City
  ['HAW', 'TAT'], ['HAW', 'JOH'], ['CTP', 'JAN'], ['JAN', 'HAW'], ['CTP', 'GOV'], ['TRI', 'ISA'], ['BAP', 'JOH'],
  ['TRI', 'HAW'], ['LMC', 'BAP'],
  // Amber, the hills and the lakes
  ['AMB', 'SHE'], ['AMB', 'JAI'], ['AMB', 'PAN'], ['PAN', 'ANO'], ['AMS', 'AMB'], ['ELE', 'AMB'], ['NAH', 'JAI'],
  ['NAH', 'JAL'], ['JAL', 'AMB'], ['GAL', 'SUN'], ['SIS', 'GAL'], ['GAI', 'JAL'], ['NAH', 'CTP'], ['GAL', 'TRI'],
  // the new city
  ['ALB', 'ALN'], ['ALB', 'BAP'], ['BIR', 'MAP'], ['PAT', 'JAA'], ['RAJ', 'ALB'], ['CHK', 'JAA'], ['MAS', 'ALB'],
  ['WOR', 'BIR'], ['RJV', 'BIR'], ['MAP', 'ALB'],
  // crafts and wildlife
  ['BLO', 'JAA'], ['BLU', 'AMB'], ['GEM', 'JOH'], ['KIT', 'NAH'], ['PUP', 'CHK'], ['TUR', 'CHK'], ['JHA', 'GAL'],
  // day trips
  ['JAA', 'PAT'], ['ABH', 'BHA'], ['SMD', 'SHK'], ['SMD', 'AMB'], ['PUS', 'AJM'], ['AJM', 'JOD'], ['SAM', 'AJM'],
  ['RAN', 'BUN'], ['UDA', 'JOD'], ['BUN', 'AJM'], ['ABH', 'AMB'],
  // transport
  ['$MET', 'BAP'], ['$MET', 'ALB'], ['$MET', 'PAT'], ['$MET', 'RJV'], ['$AUT', 'HAW'], ['$AUT', 'AMB'],
  ['$AUT', 'NAH'], ['$AUT', 'ALB'], ['$AUT', 'BIR'], ['$AUT', 'JAA'], ['$CAM', 'AMB'], ['$CAM', 'PUS'],
  ['$CAM', 'CHK'], ['$SHA', 'JAA'], ['$SHA', 'AJM'], ['$SHA', 'RAN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
