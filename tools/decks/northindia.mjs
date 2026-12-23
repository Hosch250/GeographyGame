// North India destination deck: the Golden Triangle (Delhi, Agra, Jaipur), Rajasthan, and the Ganges and Punjab by
// air or train. The Gatimaan Express runs Delhi–Agra; overnight sleeper trains link the far cities.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NorthIndiaDeck',
  title: 'North India',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.76, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldDelhi: [
    ['RED', 'Red Fort', 0.5, 3],
    ['JAM', 'Jama Masjid', 0.5, 2],
    ['CHC', 'Chandni Chowk food walk', 0.5, 3],
  ],
  newDelhi: [
    ['IND', 'India Gate & Kartavya Path', 0.5, 3],
    ['GUR', 'Gurudwara Bangla Sahib', 0.5, 3],
    ['LOT', 'Lotus Temple', 0.5, 3],
  ],
  nizamuddin: [
    ['HUM', "Humayun's Tomb", 0.5, 3],
    ['NIZ', 'Nizamuddin Dargah qawwali', 0.5, 2, 'pm'],
  ],
  akshardham: [['AKS', 'Akshardham', 0.5, 2]],
  south: [
    ['DEL', 'Indira Gandhi International Airport', 0.5, 3],
    ['QUT', 'Qutub Minar', 0.5, 2],
  ],
  agra: [
    ['TAJ', 'Taj Mahal at sunrise', 0.5, 2, 'am'],
    ['AGF', 'Agra Fort', 0.5, 3],
    ['MEH', 'Mehtab Bagh at sunset', 0.5, 2, 'pm'],
    ['ITI', 'Itmad-ud-Daulah ("Baby Taj")', 0.5, 2],
  ],
  fatehpur: [['FAT', 'Fatehpur Sikri', 0.5, 2]],
  bharatpur: [['KEO', 'Keoladeo bird sanctuary', 0.5, 2, 'am']],
  abhaneri: [['ABH', 'Chand Baori stepwell (Abhaneri)', 0.5, 2]],
  jaipur: [
    ['HAW', 'Hawa Mahal', 0.5, 3],
    ['CIT', 'City Palace (Jaipur)', 0.5, 3],
    ['JAN', 'Jantar Mantar', 0.5, 3],
    ['JBZ', 'Johari & Bapu Bazaars', 0.5, 3],
  ],
  amber: [
    ['AMB', 'Amber Fort', 0.5, 2],
    ['NAH', 'Nahargarh Fort at sunset', 0.5, 2, 'pm'],
  ],
  ranthambore: [['RAN', 'Ranthambore tiger safari', 1, 3]],
  pushkar: [
    ['PUS', 'Pushkar & its holy lake', 1, 2],
    ['AJM', 'Ajmer Sharif Dargah', 0.5, 2],
  ],
  jodhpur: [
    ['MGF', 'Mehrangarh Fort', 0.5, 3],
    ['BLU', 'Blue City walk', 0.5, 3],
    ['UMA', 'Umaid Bhawan Palace', 0.5, 2],
  ],
  mandore: [['MAN', 'Mandore Gardens', 0.5, 2]],
  jaisalmer: [
    ['JSF', 'Jaisalmer Fort', 0.5, 3],
    ['PAT', 'Patwon ki Haveli', 0.5, 2],
    ['SAM', 'Sam sand dunes camel safari', 0.5, 2, 'pm'],
  ],
  udaipur: [
    ['UCP', 'City Palace (Udaipur)', 0.5, 3],
    ['PIC', 'Lake Pichola boat ride', 0.5, 2, 'pm'],
    ['JAG', 'Jagdish Temple', 0.5, 3],
  ],
  sajjangarh: [['SAJ', 'Monsoon Palace (Sajjangarh)', 0.5, 2]],
  aravalli: [
    ['KUM', 'Kumbhalgarh Fort', 1, 2],
    ['RNK', 'Ranakpur Jain temple', 1, 2],
  ],
  chittor: [['CHI', 'Chittorgarh Fort', 1, 2]],
  mountAbu: [['ABU', 'Mount Abu & Dilwara temples', 1, 2]],
  bundi: [['BUN', 'Bundi stepwells & palace', 1, 3]],
  varanasi: [
    ['VNS', 'Varanasi ghats & Ganga aarti', 1, 3],
    ['SAR', 'Sarnath', 0.5, 2],
  ],
  khajuraho: [['KHA', 'Khajuraho temples', 1, 3]],
  rishikesh: [
    ['RIS', 'Rishikesh', 1, 2],
    ['HAR', 'Haridwar Ganga aarti', 0.5, 2, 'pm'],
  ],
  amritsar: [
    ['GOL', 'Golden Temple (Amritsar)', 1, 3],
    ['WAG', 'Wagah border ceremony', 0.5, 2, 'pm'],
  ],
  transport: [
    ['$GE', 'Gatimaan Express (Delhi–Agra)', 0.5, 2],
    ['$SL', 'Overnight sleeper train', 1, 3],
  ],
};

export const links = [
  // Delhi
  ['RED', 'IND'], ['CHC', 'GUR'], ['nizamuddin', 'IND'], ['nizamuddin', 'LOT'], ['AKS', 'HUM'], ['DEL', 'LOT'],
  ['QUT', 'LOT'],
  // to Agra and Jaipur
  ['$GE', 'nizamuddin'], ['$GE', 'AGF'], ['FAT', 'AGF'], ['FAT', 'KEO'], ['ABH', 'FAT'], ['ABH', 'CIT'],
  ['amber', 'HAW'], ['RAN', 'CIT'], ['RAN', 'KEO'], ['AJM', 'HAW'],
  // Rajasthan
  ['PUS', 'BLU'], ['MAN', 'MGF'], ['JSF', 'BLU'], ['RNK', 'MGF'], ['aravalli', 'JAG'], ['CHI', 'UCP'],
  ['CHI', 'BUN'], ['BUN', 'RAN'], ['ABU', 'SAJ'], ['SAJ', 'UCP'],
  // flights from Delhi
  ['DEL', 'VNS'], ['DEL', 'UCP'], ['DEL', 'MGF'], ['DEL', 'GOL'], ['DEL', 'KHA'], ['DEL', 'AMB'], ['VNS', 'KHA'],
  // trains
  ['HAR', 'RED'],
  ['$SL', 'RED'], ['$SL', 'AGF'], ['$SL', 'CIT'], ['$SL', 'BLU'], ['$SL', 'JSF'], ['$SL', 'JAG'], ['$SL', 'VNS'],
  ['$SL', 'GOL'],
  // more trains and flights
  ['BUN', 'JAG'], ['BUN', 'CIT'], ['KHA', 'AGF'], ['RIS', 'DEL'], ['GOL', 'IND'], ['RAN', 'HAW'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
