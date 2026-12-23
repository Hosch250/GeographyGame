// Fatehpur Sikri (1580) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Akbar's red sandstone capital at its peak, a few years before it was left: the Ibadat Khana debates between faiths,
// the first Jesuit mission, the Panch Mahal and the court of the nine jewels.
// Sources: Abu'l-Fazl, Akbarnama and Ain-i-Akbari; the Jesuit Antoni de Montserrat.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'FatehpurSikri1580Deck',
  title: 'Fatehpur Sikri',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.21, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 1580,
};

export const areas = {
  court: [
    ['DIA', 'The Diwan-i-Am', 0.5, 3], ['JHR', 'The jharokha darshan', 0.5, 3, 'am'], ['DIK', 'The Diwan-i-Khas', 0.5, 3],
    ['PIL', 'The lotus pillar', 0.5, 3], ['NRT', 'The nine jewels of the court', 0.5, 3], ['BRB', 'Birbal\'s wit', 0.5, 3],
  ],
  palaces: [
    ['PNC', 'The Panch Mahal', 0.5, 3], ['JDB', 'Jodha Bai\'s palace', 0.5, 3], ['BRH', 'Birbal\'s house', 0.5, 3],
    ['MRM', 'Maryam\'s house', 0.5, 3], ['TRK', 'The Turkish Sultana\'s house', 0.5, 3], ['KHW', 'Akbar\'s sleeping chamber', 0.5, 3],
  ],
  pachisi: [
    ['PCH', 'Human pachisi in the courtyard', 0.5, 2, 'pm'], ['ANP', 'The Anup Talao pool', 0.5, 3], ['TNS', 'Tansen singing', 0.5, 1, 'pm'],
    ['ANK', 'The Ankh Michauli', 0.5, 3], ['HKM', 'The hakims\' house', 0.5, 3],
  ],
  ibadatKhana: [
    ['IBK', 'The Ibadat Khana', 0.5, 3], ['JES', 'The Jesuit fathers', 0.5, 3], ['ULM', 'The ulema', 0.5, 3],
    ['JNS', 'Jain monks', 0.5, 3], ['ZRS', 'Zoroastrian priests', 0.5, 3], ['DBT', 'A night debate', 0.5, 2, 'pm'],
  ],
  mosque: [
    ['JAM', 'The Jama Masjid', 0.5, 3], ['BLD', 'The Buland Darwaza', 0.5, 3], ['SLC', 'Salim Chishti\'s tomb', 0.5, 3],
    ['THR', 'Tying a thread for a wish', 0.5, 3], ['FRY', 'Friday prayers', 0.5, 2, 'am'],
  ],
  workshops: [
    ['KRK', 'The karkhanas', 0.5, 3], ['PNT', 'The painting studio', 0.5, 2], ['HMZ', 'The Hamzanama paintings', 0.5, 3],
    ['TRL', 'The translation bureau', 0.5, 3], ['MNT', 'The mint', 0.5, 3], ['CRV', 'The caravanserai', 0.5, 3],
  ],
  dayTrips: [
    ['AGR', 'Agra Fort', 1, 2], ['HRN', 'The Hiran Minar hunt', 1, 3], ['LAK', 'The great lake', 1, 2], ['BHR', 'Bharatpur marshes', 1, 2],
    ['MTH', 'Mathura', 1, 2], ['VRN', 'Vrindavan', 1, 2], ['SKD', 'Sikandra', 1, 2], ['RFT', 'Rupbas sandstone quarries', 1, 2],
  ],
  transport: [
    ['$ELE', 'A royal elephant', 0.5, 2], ['$PLQ', 'A palanquin', 0.5, 3], ['$CML', 'A camel', 0.5, 3],
  ],
};

export const links = [
  ['court', 'palaces'], ['court', 'pachisi'], ['palaces', 'pachisi'], ['court', 'ibadatKhana'], ['ibadatKhana', 'mosque'],
  ['mosque', 'workshops'], ['court', 'workshops'], ['HRN', 'mosque'],
  ['$ELE', 'court'], ['$ELE', 'AGR'], ['$ELE', 'HRN'], ['$ELE', 'LAK'], ['$PLQ', 'palaces'], ['$PLQ', 'mosque'], ['$PLQ', 'SKD'],
  ['$PLQ', 'MTH'], ['$PLQ', 'VRN'], ['$CML', 'workshops'], ['$CML', 'BHR'], ['$CML', 'RFT'], ['$CML', 'AGR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
