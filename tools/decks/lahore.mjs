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
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.81, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  fort: [
    ['BAD', 'Badshahi Mosque', 0.5, 2],
    ['LFT', 'Lahore Fort', 0.5, 2],
    ['SHM', 'Sheesh Mahal', 0.5, 2],
    ['HZB', 'Hazuri Bagh', 0.5, 1],
    ['RAN', 'Samadhi of Ranjit Singh', 0.5, 1],
    ['MIN', 'Minar-e-Pakistan', 0.5, 2],
    ['FFS', 'Fort Road Food Street', 0.5, 1, 'pm'],
    ['QWL', 'Qawwali at a shrine', 0.5, 1, 'pm'],
    ['ROS', 'Roshnai Gate', 0.5, 1],
    ['ALA', 'Allama Iqbal\'s tomb', 0.5, 1],
  ],
  walledCity: [
    ['WZK', 'Wazir Khan Mosque', 0.5, 2],
    ['DLG', 'Delhi Gate', 0.5, 2],
    ['SHB', 'Shahi Hammam', 0.5, 2],
    ['ANB', 'Anarkali Bazaar', 0.5, 2],
    ['SNH', 'Sunehri Mosque', 0.5, 2],
    ['DTD', 'Data Darbar', 0.5, 2],
    ['HVL', 'Haveli Barood Khana', 0.5, 2],
    ['PYE', 'Halwa puri breakfast', 0.5, 1, 'am'],
    ['LSS', 'Lassi', 0.5, 2],
    ['GRA', 'Gurdwara Dera Sahib', 0.5, 2],
    ['KAS', 'Kashmiri Bazaar', 0.5, 2],
    ['PAK', 'Paye breakfast', 0.5, 2],
    ['LJS', 'Lahore Junction station', 0.5, 2],
  ],
  mall: [
    ['LHM', 'Lahore Museum', 0.5, 2],
    ['ZMZ', 'Zamzama gun', 0.5, 2],
    ['NCA', 'National College of Arts', 0.5, 2],
    ['GPO', 'Lahore High Court', 0.5, 2],
    ['BGJ', 'Bagh-e-Jinnah', 0.5, 2],
    ['CAT', 'Cathedral of the Resurrection', 0.5, 2],
    ['PCN', 'Pak Tea House', 0.5, 2],
    ['LBR', 'Liberty Market', 0.5, 1, 'pm'],
    ['FAQ', 'Fakir Khana Museum', 0.5, 2],
    ['JIN', 'Lawrence Garden', 0.5, 2],
    ['PCH', 'Punjab University old campus', 0.5, 2],
    ['GUL', 'Gulberg cafés', 0.5, 2],
  ],
  south: [
    ['SHL', 'Shalimar Gardens', 0.5, 2],
    ['JHG', 'Tomb of Jahangir', 0.5, 2],
    ['NRJ', 'Tomb of Nur Jahan', 0.5, 2],
    ['ANR', 'Tomb of Anarkali', 0.5, 2],
    ['LHE', 'Lahore Airport', 0.5, 2],
    ['CRK', 'A cricket match at Gaddafi', 0.5, 1],
    ['BBQ', 'Karahi and tikka', 0.5, 1, 'pm'],
    ['DHA', 'DHA Phase 6 food street', 0.5, 1],
    ['ZOO', 'Lahore Zoo', 0.5, 1],
    ['EMP', 'Emporium Mall', 0.5, 2],
    ['DBT', 'Daewoo bus terminal', 0.5, 2],
  ],
  dayTrips: [
    ['WAG', 'Wagah border ceremony', 1, 1],
    ['KTS', 'Katas Raj temples', 1, 1],
    ['KWR', 'Khewra Salt Mine', 1, 1],
    ['RHT', 'Rohtas Fort', 1, 1],
    ['HRP', 'Harappa', 1, 1],
    ['NKS', 'Nankana Sahib', 1, 1],
    ['KRT', 'Kartarpur corridor', 1, 1],
    ['HRN', 'Hiran Minar', 1, 1],
    ['CHG', 'Changa Manga forest', 1, 1],
  ],
  north: [
    ['TXL', 'Taxila', 1, 1],
    ['MRE', 'Murree hills', 1, 1],
  ],
  south2: [
    ['MUL', 'Multan', 1, 1],
  ],
  transport: [
    ['$OGL', 'Orange Line metro', 0.5, 2],
    ['$MBS', 'Metro bus', 0.5, 2],
    ['$RKS', 'Rickshaw through the old city', 0.5, 2],
    ['$SHT', 'Rickshaw to Shalimar', 0.5, 2],
    ['$JHG', 'Rickshaw across the Ravi', 0.5, 1],
    ['$AIR', 'Airport ride', 0.5, 2],
    ['$GTR', 'Train south to Sahiwal', 0.5, 1],
    ['$HRN', 'Bus to Sheikhupura', 0.5, 1],
    ['$MTW', 'Coach up the motorway', 0.5, 1],
    ['$NKS', 'Train to Nankana Sahib', 0.5, 1],
    ['$WAG', 'Taxi to Wagah', 0.5, 1],
    ['$ISB', 'Coach to Islamabad', 0.5, 1],
    ['$MUL', 'Train to Multan', 0.5, 1],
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
  // retune: transport lines and new links
  ['$OGL', 'mall'], ['$OGL', 'ANR'], ['$OGL', 'DTD'], ['$MBS', 'walledCity'], ['$MBS', 'mall'], ['$MBS', 'GUL'], ['$RKS', 'fort'],
  ['$RKS', 'walledCity'], ['$SHT', 'walledCity'], ['$SHT', 'SHL'], ['$JHG', 'fort'], ['$JHG', 'JHG'], ['$JHG', 'NRJ'], ['$AIR', 'LHE'],
  ['$AIR', 'mall'], ['$AIR', 'DHA'], 
  ['$GTR', 'DLG'], ['$GTR', 'HRP'], ['$HRN', 'fort'],
  ['$HRN', 'HRN'], ['$HRN', 'CHG'],
  // retune: transport lines and new links
  ['$MTW', 'DBT'], ['$MTW', 'KWR'], ['$MTW', 'KTS'], ['$MTW', 'RHT'], ['$NKS', 'LJS'], ['$NKS', 'NKS'], ['$NKS', 'KRT'],
  ['$WAG', 'LJS'], ['$WAG', 'WAG'],
  // retune: transport lines and new links
  ['$ISB', 'DBT'], ['$ISB', 'TXL'], ['$ISB', 'MRE'], ['$MUL', 'LJS'], ['$MUL', 'MUL'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['WAG', 'KTS'], ['WAG', 'KWR'], ['WAG', 'RHT'], ['WAG', 'HRP'], ['WAG', 'NKS'], ['WAG', 'KRT'], ['WAG', 'HRN'], ['WAG', 'CHG'],
  ['KTS', 'HRP'], ['KTS', 'NKS'], ['KTS', 'KRT'], ['KTS', 'HRN'], ['KTS', 'CHG'], ['KWR', 'HRP'], ['KWR', 'NKS'], ['KWR', 'KRT'],
  ['KWR', 'HRN'], ['KWR', 'CHG'], ['RHT', 'HRP'], ['RHT', 'NKS'], ['RHT', 'KRT'], ['RHT', 'HRN'], ['RHT', 'CHG'], ['HRP', 'KRT'],
  ['HRP', 'HRN'], ['LHE', 'WAG'], ['LHE', 'RHT'], ['LHE', 'KTS'], ['LHE', 'HRP'], ['LHE', 'NKS'], ['LHE', 'KRT'], ['LHE', 'HRN'],
  ['LHE', 'CHG'], ['TXL', 'MRE'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
