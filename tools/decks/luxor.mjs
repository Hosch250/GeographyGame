// Luxor destination deck (Grand Tour plan). City deck under Egypt. Not balanced yet.
// Luxor Airport (LXR) and the station are the hubs; the local ferry joins the banks, and cruises and the Corniche road run south to Aswan.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LuxorDeck',
  title: 'Luxor',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.5 (mean 1.15, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  eastBank: [
    ['KAR', 'Karnak Temple', 0.5, 2, 'am'],
    ['HYP', 'Hypostyle Hall', 0.5, 2],
    ['KSL', 'Karnak sound and light', 0.5, 2, 'pm'],
    ['LUX', 'Luxor Temple', 0.5, 2],
    ['LTN', 'Luxor Temple at night', 0.5, 2, 'pm'],
    ['AVE', 'Avenue of Sphinxes', 0.5, 2],
    ['LMU', 'Luxor Museum', 0.5, 2],
    ['MUM', 'Mummification Museum', 0.5, 2],
    ['SOU', 'Luxor souk', 0.5, 2],
    ['COR', 'Corniche felucca at sunset', 0.5, 2, 'pm'],
    ['WIN', 'Winter Palace terrace', 0.5, 2, 'pm'],
    ['KOS', 'Koshari and falafel', 0.5, 2],
    ['OAM', 'Karnak open-air museum', 0.5, 2],
    ['SAC', 'Karnak sacred lake', 0.5, 2],
    ['ABH', 'Abu Haggag mosque', 0.5, 2],
    ['FUL', 'Ful and taameya breakfast', 0.5, 2],
    ['KKD', 'Karkadeh', 0.5, 2],
    ['SHI', 'Shisha by the Nile', 0.5, 2],
    ['LST', 'Luxor railway station', 0.5, 2],
  ],
  valleyOfTheKings: [
    ['VOK', 'Valley of the Kings', 0.5, 1, 'am'],
    ['TUT', 'Tutankhamun\'s tomb', 0.5, 1],
    ['SET', 'Tomb of Seti I', 0.5, 1],
    ['RAM', 'Tomb of Ramesses VI', 0.5, 1],
    ['TOT', 'Tomb of the sons of Ramesses II', 0.5, 1],
    ['TTH', 'Tomb of Thutmose III', 0.5, 1],
    ['HMB', 'Tomb of Horemheb', 0.5, 1],
  ],
  westBankTemples: [
    ['HAT', 'Temple of Hatshepsut', 0.5, 2],
    ['MED', 'Medinet Habu', 0.5, 2],
    ['THE', 'The Ramesseum', 0.5, 2],
    ['COL', 'Colossi of Memnon', 0.5, 2],
    ['VOQ', 'Valley of the Queens', 0.5, 2],
    ['NEF', 'Tomb of Nefertari', 0.5, 2],
    ['NOB', 'Tombs of the Nobles', 0.5, 2],
    ['DEM', 'Deir el-Medina workers\' village', 0.5, 2],
    ['HOW', 'Howard Carter\'s house', 0.5, 2],
    ['CAR', 'Carter\'s dig house', 0.5, 2],
    ['BAN', 'Banana island', 0.5, 2],
    ['SQU', 'Temple of Seti I at Qurna', 0.5, 2],
    ['ASA', 'Tombs of Asasif', 0.5, 2],
    ['MER', 'Merenptah temple museum', 0.5, 2],
  ],
  westBankLife: [
    ['BAL', 'Hot-air balloon at dawn', 0.5, 1, 'am'],
    ['DON', 'Donkey ride over the hills', 0.5, 2],
    ['ALA', 'Alabaster workshop', 0.5, 2],
    ['VIL', 'Nubian village dinner', 0.5, 1, 'pm'],
    ['HIK', 'Hike over the Theban hills', 0.5, 1, 'am'],
    ['GUR', 'Qurna mudbrick villages', 0.5, 2],
    ['HOR', 'Horse ride on the West Bank', 0.5, 2],
    ['BIK', 'West Bank bicycle ride', 0.5, 1],
  ],
  nile: [
    ['CRU', 'Nile cruise to Aswan', 1, 2],
    ['EDF', 'Edfu Temple', 0.5, 2],
    ['KOM', 'Kom Ombo crocodile temple', 0.5, 2],
    ['ESN', 'Esna lock and temple', 0.5, 2],
    ['DAH', 'Dahabiya sailing day', 1, 1],
  ],
  dayTrips: [
    ['DEN', 'Dendera Temple', 1, 2],
    ['ABY', 'Abydos', 1, 2],
    ['ASW', 'Aswan', 1, 2],
    ['PHI', 'Philae Temple', 1, 2],
    ['ABU', 'Abu Simbel', 1, 2],
    ['HUR', 'Hurghada and the Red Sea', 1, 2],
    ['ELK', 'El Kab', 1, 2],
    ['KHA', 'Kharga Oasis', 1, 2],
    ['LXR', 'Luxor Airport', 0.5, 1],
  ],
  aswan: [
    ['ASK', 'Aswan souk', 0.5, 2],
    ['ELP', 'Nubian village on Elephantine', 0.5, 1],
  ],
  hurghada: [
    ['HDH', 'El Dahar old town', 0.5, 1],
    ['GIF', 'Giftun Island snorkel', 0.5, 1],
  ],
  kharga: [
    ['BAG', 'Bagawat necropolis', 0.5, 1],
  ],
  qena: [
    ['QEN', 'Qena pottery market', 0.5, 1],
    ['OSI', 'The Osireion', 0.5, 1],
  ],
  transport: [
    ['$CRU', 'Nile cruise boat', 0.5, 1],
    ['$DAH', 'Dahabiya from Esna', 0.5, 1],
    ['$CAL', 'Calèche', 0.5, 1],
    ['$FER', 'Public ferry', 0.5, 1],
    ['$TAX', 'West Bank taxi', 0.5, 2],
    ['$BIK', 'West Bank bicycle', 0.5, 2],
    ['$KHA', 'Bus to Kharga', 0.5, 2],
    ['$ABU', 'Convoy to Abu Simbel', 0.5, 1],
    ['$FLT', 'Domestic flight', 0.5, 1],
    ['$ASW', 'Felucca at Aswan', 0.5, 1],
    ['$TRN', 'Train to Aswan', 0.5, 2],
    ['$DEN', 'Train north', 0.5, 1],
    ['$HUR', 'Bus to Hurghada', 0.5, 1],
    ['$AIR', 'Airport taxi', 0.5, 1],
  ],
};

export const links = [
  // the East Bank
  ['KAR', 'HYP'], ['HYP', 'KSL'], ['KAR', 'AVE'], ['AVE', 'LUX'], ['LUX', 'LTN'], ['LUX', 'WIN'], ['WIN', 'COR'],
  ['COR', 'LMU'], ['LMU', 'MUM'], ['MUM', 'LUX'], ['SOU', 'LUX'], ['KOS', 'SOU'], ['LXR', 'KAR'],
  // the Valley of the Kings
  ['VOK', 'TUT'], ['TUT', 'SET'], ['SET', 'RAM'], ['RAM', 'TOT'],
  // the West Bank temples
  ['HAT', 'VOK'], ['HAT', 'NOB'], ['NOB', 'DEM'], ['DEM', 'VOQ'], ['VOQ', 'NEF'], ['DEM', 'MED'], ['MED', 'COL'],
  ['COL', 'THE'], ['THE', 'NOB'], ['HOW', 'CAR'], ['CAR', 'VOK'], ['BAN', 'COL'],
  // West Bank life
  ['LUX', 'COL'], ['BAL', 'COL'], ['DON', 'HAT'], ['HIK', 'VOK'], ['HIK', 'HAT'], ['GUR', 'NOB'], ['ALA', 'COL'],
  ['VIL', 'BAN'], ['HOR', 'COL'],
  // the Nile
  ['ESN', 'EDF'], ['EDF', 'KOM'], ['KOM', 'ASW'], ['ASW', 'PHI'], ['ELK', 'EDF'], ['DAH', 'ESN'],
  // day trips
  ['LUX', 'DEN'], ['DEN', 'ABY'], ['ABU', 'ASW'], ['HUR', 'LXR'], ['KHA', 'ABY'],
  // transport
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['$CRU', 'COR'], ['$CRU', 'CRU'], ['$CRU', 'ESN'],
  ['$CRU', 'EDF'], ['$CRU', 'KOM'], ['$CRU', 'ASW'], ['$DAH', 'ESN'], ['$DAH', 'DAH'], ['$DAH', 'ELK'], 
  // retune: transport lines and new links
  ['ASK', 'ASW'], ['ELP', 'ASW'], ['ELP', 'PHI'], ['ASK', 'PHI'], ['HDH', 'HUR'], ['BAG', 'KHA'], ['ELK', 'EDF'],
  ['ELK', 'ESN'], ['$CAL', 'KAR'], ['$CAL', 'LMU'], ['$CAL', 'LUX'], ['$CAL', 'SOU'], ['$CAL', 'WIN'], ['$CAL', 'LST'],
  ['$FER', 'COR'], ['$FER', 'BAN'], ['$FER', 'VIL'], ['$FER', 'GUR'], ['$TAX', 'GUR'], ['$TAX', 'VOK'], ['$TAX', 'HAT'],
  ['$TAX', 'MED'], ['$TAX', 'COL'], ['$TAX', 'VOQ'], ['$TAX', 'NOB'], ['$BIK', 'COL'], ['$BIK', 'MED'], ['$BIK', 'THE'],
  ['$BIK', 'DEM'], ['$BIK', 'GUR'], ['$BIK', 'ALA'], 
  ['$KHA', 'LST'], ['$KHA', 'BAG'], ['$KHA', 'KHA'], ['$ABU', 'ASK'], ['$ABU', 'ABU'], ['$FLT', 'LXR'], ['$FLT', 'ASK'],
  ['$FLT', 'ABU'], ['$ASW', 'ASK'], ['$ASW', 'ELP'], ['$ASW', 'PHI'],
  // retune: transport lines and new links
  ['QEN', 'DEN'], ['OSI', 'ABY'], ['QEN', 'ABY'], ['GIF', 'HUR'], ['$TRN', 'LST'], ['$TRN', 'ESN'], ['$TRN', 'EDF'],
  ['$TRN', 'KOM'], ['$TRN', 'ASK'], ['$TRN', 'ASW'], ['$DEN', 'LST'], ['$DEN', 'QEN'], ['$DEN', 'DEN'], ['$DEN', 'OSI'],
  ['$DEN', 'ABY'], ['$HUR', 'LST'], ['$HUR', 'HDH'], ['$HUR', 'GIF'], ['$HUR', 'HUR'], ['$AIR', 'LXR'], ['$AIR', 'KAR'],
  ['$AIR', 'LUX'],
  // retune: transport lines and new links
  ['HIK', 'VOK'], ['HIK', 'HAT'], ['GUR', 'NOB'], ['GUR', 'ASA'], ['DON', 'VOK'], ['BAL', 'COL'], ['COR', 'CRU'],
  ['WIN', 'CRU'], ['VOK', 'VOQ'], ['VIL', 'BAN'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['LXR', 'DEN'], ['LXR', 'ABY'], ['LXR', 'PHI'], ['LXR', 'ELK'], ['LXR', 'KHA'], ['LXR', 'ASW'], ['LXR', 'ABU'], ['LXR', 'HUR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
