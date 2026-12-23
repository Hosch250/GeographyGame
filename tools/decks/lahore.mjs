// Lahore destination deck (Grand Tour plan). City deck under Pakistan. Not balanced yet.
// Allama Iqbal International (LHE) is the hub. The Walled City and the Mughal fort sit in the north by the Ravi;
// the Mall runs south through the British-era city to Gulberg, and the Wagah border lies 25 km east.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LahoreDeck',
  title: 'Lahore',
  tripDays: 8,
  templateFullDays: 1,
  highlights: ['BAD', 'LFT', 'WZK', 'SHL', 'WAG', 'FFS'],
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.36, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  fort: [
    ['BAD', 'Badshahi Mosque', 0.5, 3],
    ['LFT', 'Lahore Fort', 0.5, 3],
    ['SHM', 'Sheesh Mahal', 0.5, 3],
    ['HZB', 'Hazuri Bagh', 0.5, 2],
    ['RAN', 'Samadhi of Ranjit Singh', 0.5, 2],
    ['MIN', 'Minar-e-Pakistan', 0.5, 3],
    ['FFS', 'Fort Road Food Street', 0.5, 1, 'pm'],
    ['QWL', 'Qawwali at a shrine', 0.5, 2, 'pm'],
  ],
  walledCity: [
    ['WZK', 'Wazir Khan Mosque', 0.5, 3],
    ['DLG', 'Delhi Gate', 0.5, 3],
    ['SHB', 'Shahi Hammam', 0.5, 3],
    ['ANB', 'Anarkali Bazaar', 0.5, 3],
    ['SNH', 'Sunehri Mosque', 0.5, 2],
    ['DTD', 'Data Darbar', 0.5, 3],
    ['HVL', 'Haveli Barood Khana', 0.5, 3],
    ['PYE', 'Halwa puri breakfast', 0.5, 2, 'am'],
    ['LSS', 'Lassi', 0.5, 2],
  ],
  mall: [
    ['LHM', 'Lahore Museum', 0.5, 3],
    ['ZMZ', 'Zamzama gun', 0.5, 3],
    ['NCA', 'National College of Arts', 0.5, 3],
    ['GPO', 'Lahore High Court', 0.5, 3],
    ['BGJ', 'Bagh-e-Jinnah', 0.5, 3],
    ['CAT', 'Cathedral of the Resurrection', 0.5, 3],
    ['PCN', 'Pak Tea House', 0.5, 2],
    ['LBR', 'Liberty Market', 0.5, 2, 'pm'],
  ],
  south: [
    ['SHL', 'Shalimar Gardens', 0.5, 3],
    ['JHG', 'Tomb of Jahangir', 0.5, 3],
    ['NRJ', 'Tomb of Nur Jahan', 0.5, 2],
    ['ANR', 'Tomb of Anarkali', 0.5, 3],
    ['LHE', 'Lahore Airport', 0.5, 3],
    ['CRK', 'A cricket match at Gaddafi', 0.5, 3],
    ['BBQ', 'Karahi and tikka', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['WAG', 'Wagah border ceremony', 1, 3],
    ['KTS', 'Katas Raj temples', 1, 3],
    ['KWR', 'Khewra Salt Mine', 1, 3],
    ['RHT', 'Rohtas Fort', 1, 3],
    ['HRP', 'Harappa', 1, 3],
    ['NKS', 'Nankana Sahib', 1, 3],
    ['KRT', 'Kartarpur corridor', 1, 3],
    ['HRN', 'Hiran Minar', 1, 3],
    ['CHG', 'Changa Manga forest', 1, 3],
  ],
  transport: [
    ['$MTR', 'Orange Line metro', 0.5, 2],
    ['$RKS', 'Rickshaw', 0.5, 2],
    ['$BUS', 'Metrobus', 0.5, 2],
    ['$TRN', 'Train from Lahore Junction', 0.5, 1],
  ],
};

export const links = [
  // the old city
  ['BAD', 'WZK'], ['LFT', 'DLG'], ['FFS', 'WZK'], ['DTD', 'QWL'], ['ANB', 'LHM'], ['ANB', 'ZMZ'], ['SHB', 'SHM'],
  ['DTD', 'MIN'],
  // the Mall and the tombs
  ['ANR', 'LHM'], ['ANR', 'GPO'], ['JHG', 'MIN'], ['NRJ', 'BAD'], ['SHL', 'DLG'], ['LBR', 'CRK'], ['BBQ', 'FFS'],
  ['BBQ', 'DLG'], ['LHE', 'SHL'], ['LHE', 'BGJ'], ['CRK', 'BGJ'],
  // day trips
  ['WAG', 'LHE'], ['WAG', 'SHL'], ['KTS', 'KWR'], ['KWR', 'RHT'], ['RHT', 'LHE'], ['KTS', 'LHE'], ['HRP', 'LHM'],
  ['HRP', 'LHE'], ['NKS', 'DTD'], ['NKS', 'LHE'], ['KRT', 'NKS'], ['KRT', 'LHE'], ['HRN', 'JHG'], ['HRN', 'LHE'],
  ['CHG', 'LHE'], ['CHG', 'BGJ'],
  // transport
  ['$MTR', 'ANR'], ['$MTR', 'LHM'], ['$MTR', 'GPO'], ['$MTR', 'DTD'], ['$RKS', 'BAD'], ['$RKS', 'DLG'], ['$RKS', 'LBR'],
  ['$RKS', 'SHL'], ['$RKS', 'JHG'], ['$BUS', 'MIN'], ['$BUS', 'LBR'], ['$BUS', 'GPO'], ['$BUS', 'CRK'], ['$TRN', 'DLG'],
  ['$TRN', 'LHE'], ['$TRN', 'LHM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
