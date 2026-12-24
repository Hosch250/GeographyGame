// North India destination deck: the Golden Triangle (Delhi, Agra, Jaipur), Rajasthan, and the Ganges and Punjab by
// air or train. The Gatimaan Express runs Delhi–Agra; overnight sleeper trains link the far cities.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NorthIndiaDeck',
  title: 'North India',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.81, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldDelhi: [
    ['RED', 'Red Fort', 0.5, 1],
    ['JAM', 'Jama Masjid', 0.5, 1],
    ['CHC', 'Chandni Chowk food walk', 0.5, 1],
    ['KHB', 'Khari Baoli spice market', 0.5, 1],
    ['SGG', 'Sis Ganj Gurudwara', 0.5, 1],
    ['PAR', 'Paranthe Wali Gali', 0.5, 1],
    ['RIK', 'Cycle rickshaw ride', 0.5, 1],
  ],
  newDelhi: [
    ['IND', 'India Gate & Kartavya Path', 0.5, 2],
    ['GUR', 'Gurudwara Bangla Sahib', 0.5, 2],
    ['LOT', 'Lotus Temple', 0.5, 2],
    ['CNP', 'Connaught Place', 0.5, 2],
    ['NMD', 'National Museum', 0.5, 2],
    ['RPB', 'Rashtrapati Bhavan', 0.5, 2],
    ['DHM', 'Dilli Haat', 0.5, 2],
    ['AGS', 'Agrasen ki Baoli', 0.5, 2],
    ['KHM', 'Khan Market', 0.5, 2],
  ],
  nizamuddin: [
    ['HUM', "Humayun's Tomb", 0.5, 1],
    ['NIZ', 'Nizamuddin Dargah qawwali', 0.5, 1, 'pm'],
    ['LOD', 'Lodhi Garden', 0.5, 1],
    ['SND', 'Sunder Nursery', 0.5, 1],
  ],
  akshardham: [['AKS', 'Akshardham', 0.5, 1]],
  south: [
    ['DEL', 'Indira Gandhi International Airport', 0.5, 2],
    ['QUT', 'Qutub Minar', 0.5, 1],
    ['HKV', 'Hauz Khas village', 0.5, 1],
    ['MAP', 'Mehrauli Archaeological Park', 0.5, 1],
    ['CHT', 'Chhatarpur temple', 0.5, 1],
  ],
  agra: [
    ['TAJ', 'Taj Mahal at sunrise', 0.5, 1, 'am'],
    ['AGF', 'Agra Fort', 0.5, 1],
    ['MEH', 'Mehtab Bagh at sunset', 0.5, 1, 'pm'],
    ['ITI', 'Itmad-ud-Daulah ("Baby Taj")', 0.5, 1],
    ['KIN', 'Kinari Bazaar', 0.5, 1],
    ['PET', 'Agra petha', 0.5, 1],
    ['SIK', 'Akbar\'s Tomb, Sikandra', 0.5, 1],
  ],
  fatehpur: [['FAT', 'Fatehpur Sikri', 0.5, 1]],
  bharatpur: [['KEO', 'Keoladeo bird sanctuary', 0.5, 1, 'am']],
  abhaneri: [['ABH', 'Chand Baori stepwell (Abhaneri)', 0.5, 1]],
  jaipur: [
    ['HAW', 'Hawa Mahal', 0.5, 2],
    ['CIT', 'City Palace (Jaipur)', 0.5, 2],
    ['JAN', 'Jantar Mantar', 0.5, 2],
    ['JBZ', 'Johari & Bapu Bazaars', 0.5, 2],
    ['ALH', 'Albert Hall Museum', 0.5, 2],
    ['PMK', 'Panna Meena ka Kund stepwell', 0.5, 2],
    ['GAL', 'Galtaji monkey temple', 0.5, 2],
    ['BIR', 'Birla Mandir', 0.5, 2],
    ['CHK', 'Chokhi Dhani', 0.5, 2],
    ['PTG', 'Patrika Gate', 0.5, 2],
  ],
  amber: [
    ['AMB', 'Amber Fort', 0.5, 1],
    ['NAH', 'Nahargarh Fort at sunset', 0.5, 1, 'pm'],
    ['JGF', 'Jaigarh Fort', 0.5, 1],
    ['JAL', 'Jal Mahal', 0.5, 1],
  ],
  ranthambore: [
    ['RAN', 'Ranthambore tiger safari', 1, 1],
    ['RFO', 'Ranthambore Fort', 0.5, 2],
  ],
  pushkar: [
    ['PUS', 'Pushkar & its holy lake', 1, 1],
    ['AJM', 'Ajmer Sharif Dargah', 0.5, 1],
    ['SAV', 'Savitri temple', 0.5, 1],
    ['CAM', 'Pushkar camel fair', 0.5, 1],
  ],
  jodhpur: [
    ['MGF', 'Mehrangarh Fort', 0.5, 2],
    ['BLU', 'Blue City walk', 0.5, 2],
    ['UMA', 'Umaid Bhawan Palace', 0.5, 1],
    ['JTH', 'Jaswant Thada', 0.5, 1],
    ['BIS', 'Bishnoi village safari', 0.5, 1],
    ['CLK', 'Clock tower market', 0.5, 1],
    ['TOR', 'Toorji ka Jhalra', 0.5, 1],
  ],
  mandore: [['MAN', 'Mandore Gardens', 0.5, 1]],
  jaisalmer: [
    ['JSF', 'Jaisalmer Fort', 0.5, 1],
    ['PAT', 'Patwon ki Haveli', 0.5, 1],
    ['SAM', 'Sam sand dunes camel safari', 0.5, 1, 'pm'],
    ['GAD', 'Gadisar Lake', 0.5, 1],
    ['KUL', 'Kuldhara ghost village', 0.5, 1],
    ['BAB', 'Bada Bagh cenotaphs', 0.5, 1],
    ['NTH', 'Nathmal ki Haveli', 0.5, 1],
  ],
  udaipur: [
    ['UCP', 'City Palace (Udaipur)', 0.5, 1],
    ['PIC', 'Lake Pichola boat ride', 0.5, 1, 'pm'],
    ['JAG', 'Jagdish Temple', 0.5, 1],
    ['BKH', 'Bagore ki Haveli dance', 0.5, 1, 'pm'],
    ['FSN', 'Fateh Sagar Lake', 0.5, 1],
    ['SKB', 'Saheliyon ki Bari', 0.5, 1],
    ['VCM', 'Vintage car museum', 0.5, 1],
  ],
  sajjangarh: [['SAJ', 'Monsoon Palace (Sajjangarh)', 0.5, 1]],
  aravalli: [
    ['KUM', 'Kumbhalgarh Fort', 1, 1],
    ['RNK', 'Ranakpur Jain temple', 1, 1],
  ],
  chittor: [['CHI', 'Chittorgarh Fort', 1, 1]],
  mountAbu: [['ABU', 'Mount Abu & Dilwara temples', 1, 1]],
  bundi: [
    ['BUN', 'Bundi stepwells & palace', 1, 1],
    ['CHS', 'Chitrashala murals', 0.5, 1],
    ['TRG', 'Taragarh Fort', 0.5, 1],
  ],
  varanasi: [
    ['VNS', 'Varanasi ghats & Ganga aarti', 1, 1],
    ['SAR', 'Sarnath', 0.5, 1],
    ['DBG', 'Dawn boat on the Ganges', 0.5, 1, 'am'],
    ['ASS', 'Assi Ghat yoga', 0.5, 1],
    ['SLK', 'Banarasi silk weavers', 0.5, 1],
    ['RAM', 'Ramnagar Fort', 0.5, 1],
  ],
  khajuraho: [
    ['KHA', 'Khajuraho temples', 1, 1],
    ['LSS', 'Light and sound show', 0.5, 1, 'pm'],
    ['RNH', 'Raneh Falls', 0.5, 1],
  ],
  rishikesh: [
    ['RIS', 'Rishikesh', 1, 1],
    ['HAR', 'Haridwar Ganga aarti', 0.5, 1, 'pm'],
    ['LAX', 'Lakshman Jhula', 0.5, 1],
    ['RAF', 'Ganges rafting', 0.5, 1],
    ['BEA', 'Beatles Ashram', 0.5, 1],
  ],
  amritsar: [
    ['GOL', 'Golden Temple (Amritsar)', 1, 1],
    ['WAG', 'Wagah border ceremony', 0.5, 1, 'pm'],
    ['PTM', 'Partition Museum', 0.5, 1],
    ['JBG', 'Jallianwala Bagh', 0.5, 1],
    ['GVD', 'Gobindgarh Fort', 0.5, 1],
    ['AMK', 'Amritsari kulcha', 0.5, 1],
  ],
  transport: [
    ['$GE', 'Gatimaan Express (Delhi–Agra)', 0.5, 1],
    ['$SL', 'Overnight sleeper train', 1, 1],
    ['$SJA', 'Shatabdi to Jaipur and Ajmer', 0.5, 2],
    ['$SHA', 'Shatabdi to Amritsar', 0.5, 2],
    ['$FVA', 'Flight to Varanasi', 0.5, 1],
    ['$DBJ', 'Desert bus Jodhpur–Jaisalmer', 0.5, 2],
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
  // retune: transport lines and new links
  ['$SJA', 'newDelhi'], ['$SJA', 'jaipur'], ['$SJA', 'pushkar'], ['$SHA', 'newDelhi'], ['$SHA', 'amritsar'], ['$FVA', 'DEL'], ['$FVA', 'VNS'],
  ['$DBJ', 'jodhpur'], ['$DBJ', 'jaisalmer'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
