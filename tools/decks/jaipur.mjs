// Jaipur destination deck (Grand Tour plan). City deck under North India. Not balanced yet.
// Day trips leave from Jaipur Junction, the Sindhi Camp bus stand or Jaipur Airport (JAA).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'JaipurDeck',
  title: 'Jaipur',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.4 (mean 1.07, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  pinkCity: [
    ['HAW', 'Hawa Mahal at sunrise', 0.5, 2, 'am'],
    ['CTP', 'City Palace', 0.5, 2],
    ['JAN', 'Jantar Mantar', 0.5, 2],
    ['GOV', 'Govind Dev Ji Temple aarti', 0.5, 2],
    ['BAP', 'Bapu Bazaar', 0.5, 2],
    ['JOH', 'Johari Bazaar jewellery', 0.5, 2],
    ['TRI', 'Tripolia Bazaar', 0.5, 2],
    ['ISA', 'Isarlat tower', 0.5, 2],
    ['TAT', 'Tattoo Café facing Hawa Mahal', 0.5, 2],
    ['LMC', 'Lassiwala and pyaaz kachori', 0.5, 2, 'am'],
    ['CHP', 'Chandpole Bazaar', 0.5, 2],
    ['KAC', 'Rawat kachori', 0.5, 2],
    ['GHE', 'Ghevar', 0.5, 2],
    ['LMB', 'Laxmi Mishthan Bhandar', 0.5, 2],
  ],
  amber: [
    ['AMB', 'Amber Fort', 0.5, 2, 'am'],
    ['SHE', 'Sheesh Mahal', 0.5, 2],
    ['JAI', 'Jaigarh Fort', 0.5, 2],
    ['PAN', 'Panna Meena ka Kund stepwell', 0.5, 2],
    ['ANO', 'Anokhi Museum of Hand Printing', 0.5, 2],
    ['AMS', 'Amber light and sound show', 0.5, 1, 'pm'],
    ['ELE', 'Elephant sanctuary', 0.5, 2],
    ['JST', 'Jagat Shiromani temple', 0.5, 2],
  ],
  hillsAndLakes: [
    ['NAH', 'Nahargarh Fort at sunset', 0.5, 2, 'pm'],
    ['JAL', 'Jal Mahal', 0.5, 2],
    ['GAL', 'Galtaji monkey temple', 0.5, 2],
    ['SUN', 'Sun Temple', 0.5, 2],
    ['GAI', 'Gaitore cenotaphs', 0.5, 2],
    ['SIS', 'Sisodia Rani garden', 0.5, 2],
    ['NBP', 'Nahargarh Biological Park', 0.5, 2],
    ['KVG', 'Kanak Vrindavan garden', 0.5, 2],
    ['WAX', 'Wax museum at Nahargarh', 0.5, 2],
  ],
  newCity: [
    ['ALB', 'Albert Hall Museum', 0.5, 2],
    ['ALN', 'Albert Hall lit at night', 0.5, 2, 'pm'],
    ['BIR', 'Birla Mandir', 0.5, 2],
    ['PAT', 'Patrika Gate', 0.5, 2],
    ['RAJ', 'Raj Mandir cinema', 0.5, 2, 'pm'],
    ['CHK', 'Chokhi Dhani village dinner', 0.5, 2, 'pm'],
    ['MAS', 'Masala Chowk', 0.5, 2],
    ['WOR', 'World Trade Park', 0.5, 2],
    ['MAP', 'Rambagh Palace tea', 0.5, 2, 'pm'],
    ['RJV', 'Jawahar Kala Kendra', 0.5, 2],
    ['STC', 'Statue Circle', 0.5, 2],
    ['CPK', 'Central Park', 0.5, 2],
    ['AJJ', 'Amar Jawan Jyoti', 0.5, 2],
    ['JPS', 'Jaipur Junction station', 0.5, 2],
    ['SCB', 'Sindhi Camp bus stand', 0.5, 2],
  ],
  crafts: [
    ['BLO', 'Block printing in Sanganer', 0.5, 2],
    ['BLU', 'Blue pottery workshop', 0.5, 2],
    ['GEM', 'Gem cutting', 0.5, 2],
    ['KIT', 'Kite flying (Makar Sankranti)', 0.5, 2],
    ['PUP', 'Puppet show', 0.5, 1, 'pm'],
    ['TUR', 'Turban tying', 0.5, 2],
    ['SAN', 'Sanganer paper-making', 0.5, 2],
    ['BAG', 'Bagru block printers', 0.5, 2],
  ],
  wildlife: [
    ['JHA', 'Jhalana leopard safari', 0.5, 1, 'am'],
    ['RAN', 'Ranthambore tiger safari', 1, 1],
    ['SAM', 'Sambhar Salt Lake', 1, 1],
  ],
  abhaneri: [
    ['ABH', 'Chand Baori stepwell, Abhaneri', 0.5, 1],
  ],
  pushkarAndAjmer: [
    ['PUS', 'Pushkar', 1, 1],
    ['AJM', 'Ajmer Sharif Dargah', 1, 2],
    ['PGH', 'Pushkar ghats', 0.5, 2],
    ['ANA', 'Ana Sagar lake', 0.5, 2],
    ['ADJ', 'Adhai Din Ka Jhonpra', 0.5, 1],
  ],
  samode: [
    ['SMD', 'Samode Palace', 1, 1],
    ['SBG', 'Samode Bagh', 0.5, 1],
  ],
  bhangarh: [
    ['BHA', 'Bhangarh, the haunted fort', 1, 1],
    ['ALW', 'Alwar City Palace', 0.5, 1],
  ],
  shekhawati: [
    ['SHK', 'Shekhawati painted havelis', 1, 1],
    ['MDW', 'Mandawa havelis', 0.5, 1],
  ],
  udaipur: [
    ['UDA', 'Udaipur', 1, 1],
    ['LPB', 'Lake Pichola boat', 0.5, 1],
    ['CPU', 'City Palace, Udaipur', 0.5, 1],
  ],
  jodhpur: [
    ['JOD', 'Jodhpur', 1, 2],
    ['JCT', 'Jodhpur clock tower market', 0.5, 1],
    ['MGF', 'Mehrangarh Fort', 0.5, 1],
  ],
  bundi: [
    ['BUN', 'Bundi', 1, 1],
    ['RKB', 'Raniji ki Baori', 0.5, 1],
  ],
  jaipurAirport: [
    ['JAA', 'Jaipur Airport', 0.5, 1],
  ],
  ranthambore: [
    ['RFT', 'Ranthambore Fort', 0.5, 1],
  ],
  sambharLake: [
    ['DEV', 'Devyani tank, Sambhar', 0.5, 1],
  ],
  transport: [
    ['$JHA', 'Jeep to Jhalana', 0.5, 1],
    ['$ABH', 'Bus to Abhaneri and Bhangarh', 0.5, 1],
    ['$MET', 'Jaipur Metro', 0.5, 1],
    ['$AUT', 'Auto-rickshaw', 0.5, 1],
    ['$AMB', 'Bus to Amber', 0.5, 1],
    ['$HIL', 'Tuk-tuk to the hills', 0.5, 1],
    ['$SNG', 'Bus to Sanganer', 0.5, 1],
    ['$AIR', 'Airport taxi', 0.5, 1],
    ['$RAN', 'Train to Sawai Madhopur', 0.5, 2],
    ['$AJM', 'Train to Ajmer', 0.5, 2],
    ['$SAM', 'Bus to Sambhar', 0.5, 1],
    ['$SHK', 'Bus to Shekhawati', 0.5, 2],
    ['$UDA', 'Train to Udaipur', 0.5, 1],
    ['$JOD', 'Train to Jodhpur', 0.5, 1],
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
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['$JHA', 'STC'],
  ['$JHA', 'JHA'], ['$JHA', 'JAA'], ['$ABH', 'TRI'], ['$ABH', 'ABH'], ['$ABH', 'BHA'], 
  // retune: transport lines and new links
  ['RFT', 'RAN'], ['DEV', 'SAM'], ['SBG', 'SMD'], ['MDW', 'SHK'], ['LPB', 'UDA'], ['JCT', 'JOD'], ['RKB', 'BUN'],
  ['$MET', 'CHP'], ['$MET', 'SCB'], ['$MET', 'JPS'], ['$AUT', 'HAW'], ['$AUT', 'CTP'], ['$AUT', 'JAN'], ['$AUT', 'JOH'],
  ['$AUT', 'ALB'], ['$AMB', 'HAW'], ['$AMB', 'JAL'], ['$AMB', 'AMB'], ['$AMB', 'PAN'], ['$AMB', 'ANO'], ['$HIL', 'CHP'],
  ['$HIL', 'NAH'], ['$HIL', 'GAI'], ['$HIL', 'GAL'], ['$SNG', 'STC'], ['$SNG', 'SAN'], ['$SNG', 'BAG'], ['$SNG', 'CHK'],
  ['$AIR', 'JAA'], ['$AIR', 'STC'], ['$AIR', 'WOR'], ['$RAN', 'JPS'], ['$RAN', 'RFT'], ['$RAN', 'RAN'], ['$RAN', 'RKB'],
  ['$RAN', 'BUN'], ['$AJM', 'JPS'], ['$AJM', 'ANA'], ['$AJM', 'AJM'], ['$AJM', 'PGH'], ['$AJM', 'PUS'], ['$SAM', 'SCB'],
  ['$SAM', 'DEV'], ['$SAM', 'SAM'], ['$SHK', 'SCB'], ['$SHK', 'SBG'], ['$SHK', 'SMD'], ['$SHK', 'MDW'], ['$SHK', 'SHK'],
  ['$UDA', 'JPS'], ['$UDA', 'LPB'], ['$UDA', 'UDA'], ['$JOD', 'JPS'], ['$JOD', 'JCT'], ['$JOD', 'JOD'],
  // retune: transport lines and new links
  ['ALB', 'BAP'], ['ALB', 'JOH'], ['RAJ', 'BAP'], ['RAJ', 'CHP'], ['GAI', 'JAL'], ['JAL', 'ANO'], ['NAH', 'JAI'],
  ['NAH', 'TAT'], ['GAL', 'SUN'], ['STC', 'CPK'], ['BIR', 'MAS'], ['MAS', 'ALB'],
  // retune: transport lines and new links
  ['ADJ', 'AJM'], ['CPU', 'UDA'], ['$UDA', 'CPU'], ['MGF', 'JOD'], ['$JOD', 'MGF'], ['ALW', 'BHA'], ['$ABH', 'ALW'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['JHA', 'RAN'], ['JHA', 'SAM'], ['RAN', 'SAM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
