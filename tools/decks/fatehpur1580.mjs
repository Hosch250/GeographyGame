// Fatehpur Sikri (1580) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Akbar's red sandstone capital at its peak, a few years before it was left: the Ibadat Khana debates between faiths,
// the first Jesuit mission, the Panch Mahal and the court of the nine jewels.
// Sources: Abu'l-Fazl, Akbarnama and Ain-i-Akbari; the Jesuit Antoni de Montserrat.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'FatehpurSikri1580Deck',
  title: 'Fatehpur Sikri',
  tripDays: 7,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 3.4 (mean 1.45, 1.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1580,
};

export const areas = {
  court: [
    ['DIA', 'The Diwan-i-Am', 0.5, 2], ['JHR', 'The jharokha darshan', 0.5, 1, 'am'], ['DIK', 'The Diwan-i-Khas', 0.5, 2],
    ['PIL', 'The lotus pillar', 0.5, 2], ['NRT', 'The nine jewels of the court', 0.5, 2], ['BRB', 'Birbal\'s wit', 0.5, 1],
  ],
  palaces: [
    ['PNC', 'The Panch Mahal', 0.5, 2], ['JDB', 'Jodha Bai\'s palace', 0.5, 2], ['BRH', 'Birbal\'s house', 0.5, 2],
    ['MRM', 'Maryam\'s house', 0.5, 2], ['TRK', 'The Turkish Sultana\'s house', 0.5, 2], ['KHW', 'Akbar\'s sleeping chamber', 0.5, 2],
    ['HMM', 'The royal baths', 0.5, 2],
  ],
  pachisi: [
    ['PCH', 'Human pachisi in the courtyard', 0.5, 1, 'pm'], ['ANP', 'The Anup Talao pool', 0.5, 2], ['TNS', 'Tansen singing', 0.5, 1, 'pm'],
    ['ANK', 'The Ankh Michauli', 0.5, 1], ['HKM', 'The hakims\' house', 0.5, 1],
  ],
  ibadatKhana: [
    ['IBK', 'The Ibadat Khana', 0.5, 1], ['JES', 'The Jesuit fathers', 0.5, 2], ['ULM', 'The ulema', 0.5, 2],
    ['JNS', 'Jain monks', 0.5, 2], ['ZRS', 'Zoroastrian priests', 0.5, 1], ['DBT', 'A night debate', 0.5, 1, 'pm'],
  ],
  mosque: [
    ['JAM', 'The Jama Masjid', 0.5, 1], ['BLD', 'The Buland Darwaza', 0.5, 1], ['SLC', 'Salim Chishti\'s tomb', 0.5, 2],
    ['THR', 'Tying a thread for a wish', 0.5, 2], ['FRY', 'Friday prayers', 0.5, 1, 'am'],
    ['SCM', 'The stonecutters\' mosque', 0.5, 2],
  ],
  workshops: [
    ['KRK', 'The karkhanas', 0.5, 2], ['PNT', 'The painting studio', 0.5, 2], ['HMZ', 'The Hamzanama paintings', 0.5, 2],
    ['TRL', 'The translation bureau', 0.5, 2], ['MNT', 'The mint', 0.5, 1], ['CRV', 'The caravanserai', 0.5, 1],
  ],
  dayTrips: [
    ['AGR', 'Agra Fort', 1, 2], ['BHR', 'Bharatpur marshes', 1, 2],
    ['MTH', 'Mathura', 1, 2], ['VRN', 'Vrindavan', 1, 2], ['SKD', 'Sikandra', 1, 2], ['RFT', 'Rupbas sandstone quarries', 1, 2],
  ],
  gates: [
    ['HPL', 'The Hathi Pol', 0.5, 2],
    ['AGT', 'The Agra gate', 0.5, 2],
    ['NBK', 'The Naubat Khana', 0.5, 1],
  ],
  agraTown: [
    ['DLG', 'The Delhi Gate of Agra Fort', 0.5, 1],
  ],
  mathuraTown: [
    ['VSG', 'The Vishram Ghat', 0.5, 1],
  ],
  hrn: [['HRN', 'The Hiran Minar hunt', 0.5, 1]],
  lak: [['LAK', 'The great lake', 0.5, 2]],
  transport: [
    ['$ELE', 'A royal elephant', 0.5, 2], ['$PLQ', 'A palanquin', 0.5, 2], ['$CML', 'A camel', 0.5, 2],
  ],
};

export const links = [
  ['PIL', 'TRK'], ['DIA', 'HMM'], ['NRT', 'ANP'], ['PIL', 'ANK'], ['TRK', 'TNS'], ['PNC', 'PCH'], ['NRT', 'JNS'],
  ['PIL', 'JES'], ['ULM', 'THR'], ['JNS', 'SLC'], ['THR', 'KRK'], ['SLC', 'TRL'], ['JHR', 'HMZ'], ['DIA', 'PNT'],
  ['SCM', 'HRN'], ['$ELE', 'PIL'], ['$ELE', 'AGR'], ['$ELE', 'HRN'], ['$ELE', 'LAK'], ['$PLQ', 'TRK'], ['$PLQ', 'SCM'],
  ['$PLQ', 'SKD'], ['$PLQ', 'MTH'], ['$PLQ', 'VRN'], ['$CML', 'TRL'], ['$CML', 'BHR'], ['$CML', 'RFT'], ['$CML', 'AGR'],
  ['HPL', 'DIK'], ['HPL', 'PCH'], ['NBK', 'HKM'], ['HPL', 'HRN'], ['HPL', 'LAK'], ['AGT', 'AGR'],
  ['AGT', '$ELE'], ['AGT', 'SKD'], ['DLG', 'AGR'], ['DLG', '$PLQ'], ['VSG', 'MTH'], ['VSG', 'VRN'], ['VSG', '$CML'],
  // retune: transport lines and new links
  ['NRT', 'TNS'], ['DIK', 'ANK'], ['DIK', 'ANP'], ['PIL', 'TNS'], ['KHW', 'TNS'], ['DIK', 'TNS'], ['PIL', 'ANP'],
  ['NRT', 'PCH'], ['TRK', 'ANP'], ['KHW', 'ANP'], ['JDB', 'HPL'], ['DIK', 'TRK'],
  // retune: transport lines and new links
  ['RFT', 'SCM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
