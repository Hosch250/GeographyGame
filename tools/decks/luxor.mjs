// Luxor destination deck (Grand Tour plan). City deck under Egypt. Not balanced yet.
// Luxor Airport (LXR) and the station are the hubs; the local ferry joins the banks, and cruises and the Corniche road run south to Aswan.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LuxorDeck',
  title: 'Luxor',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 5.4 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  eastBank: [
    ['KAR', 'Karnak Temple', 0.5, 3, 'am'],
    ['HYP', 'Hypostyle Hall', 0.5, 3],
    ['KSL', 'Karnak sound and light', 0.5, 3, 'pm'],
    ['LUX', 'Luxor Temple', 0.5, 3],
    ['LTN', 'Luxor Temple at night', 0.5, 3, 'pm'],
    ['AVE', 'Avenue of Sphinxes', 0.5, 3],
    ['LMU', 'Luxor Museum', 0.5, 3],
    ['MUM', 'Mummification Museum', 0.5, 3],
    ['SOU', 'Luxor souk', 0.5, 3],
    ['COR', 'Corniche felucca at sunset', 0.5, 3, 'pm'],
    ['WIN', 'Winter Palace terrace', 0.5, 3, 'pm'],
    ['KOS', 'Koshari and falafel', 0.5, 3],
  ],
  valleyOfTheKings: [
    ['VOK', 'Valley of the Kings', 0.5, 3, 'am'],
    ['TUT', 'Tutankhamun\'s tomb', 0.5, 3],
    ['SET', 'Tomb of Seti I', 0.5, 3],
    ['RAM', 'Tomb of Ramesses VI', 0.5, 3],
    ['TOT', 'Tomb of the sons of Ramesses II', 0.5, 3],
  ],
  westBankTemples: [
    ['HAT', 'Temple of Hatshepsut', 0.5, 3],
    ['MED', 'Medinet Habu', 0.5, 3],
    ['THE', 'The Ramesseum', 0.5, 3],
    ['COL', 'Colossi of Memnon', 0.5, 3],
    ['VOQ', 'Valley of the Queens', 0.5, 3],
    ['NEF', 'Tomb of Nefertari', 0.5, 3],
    ['NOB', 'Tombs of the Nobles', 0.5, 3],
    ['DEM', 'Deir el-Medina workers\' village', 0.5, 3],
    ['HOW', 'Howard Carter\'s house', 0.5, 3],
    ['CAR', 'Carter\'s dig house', 0.5, 3],
    ['BAN', 'Banana island', 0.5, 3],
  ],
  westBankLife: [
    ['BAL', 'Hot-air balloon at dawn', 0.5, 3, 'am'],
    ['DON', 'Donkey ride over the hills', 0.5, 3],
    ['ALA', 'Alabaster workshop', 0.5, 3],
    ['VIL', 'Nubian village dinner', 0.5, 3, 'pm'],
    ['HIK', 'Hike over the Theban hills', 0.5, 3, 'am'],
    ['GUR', 'Qurna mudbrick villages', 0.5, 3],
    ['HOR', 'Horse ride on the West Bank', 0.5, 3],
  ],
  nile: [
    ['CRU', 'Nile cruise to Aswan', 1, 3],
    ['EDF', 'Edfu Temple', 0.5, 3],
    ['KOM', 'Kom Ombo crocodile temple', 0.5, 3],
    ['ESN', 'Esna lock and temple', 0.5, 3],
    ['DAH', 'Dahabiya sailing day', 1, 3],
  ],
  dayTrips: [
    ['DEN', 'Dendera Temple', 1, 3],
    ['ABY', 'Abydos', 1, 3],
    ['ASW', 'Aswan', 1, 3],
    ['PHI', 'Philae Temple', 1, 3],
    ['ABU', 'Abu Simbel', 1, 3],
    ['HUR', 'Hurghada and the Red Sea', 1, 3],
    ['ELK', 'El Kab', 1, 3],
    ['KHA', 'Kharga Oasis', 1, 3],
    ['LXR', 'Luxor Airport', 0.5, 3],
  ],
  transport: [
    ['$CAL', 'Calèche carriage', 0.5, 3],
    ['$FEL', 'Felucca', 0.5, 3],
    ['$FER', 'Local ferry across the Nile', 0.5, 3],
    ['$SLP', 'Sleeper train to Cairo', 0.5, 3],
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
  ['$CAL', 'KAR'], ['$CAL', 'LUX'], ['$CAL', 'SOU'], ['$CAL', 'WIN'], ['$FEL', 'COR'], ['$FEL', 'BAN'],
  ['$FEL', 'COL'], ['$FER', 'COR'], ['$FER', 'COL'], ['$SLP', 'LUX'], ['$SLP', 'ASW'], ['$SLP', 'EDF'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
