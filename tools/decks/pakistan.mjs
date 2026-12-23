// Pakistan destination deck (Grand Tour plan). Country deck under Asia, above Lahore and the Karakoram Highway. Not
// balanced yet.
// Islamabad (ISB), Lahore (LHE) and Karachi (KHI) are the hubs, joined by flights, the motorway and the railway. Taxila,
// Murree and the Swat Valley lie north of the capital, Peshawar and the Khyber Pass to the west, Multan and the Cholistan
// desert to the south, and Mohenjo-daro and the Makli tombs up the Indus from Karachi. Hunza is a flight to Gilgit away.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PakistanDeck',
  title: 'Pakistan',
  tripDays: 8,
  templateFullDays: 3,
  highlights: ['BAD', 'FSM', 'MOJ', 'HNZ', 'QMZ', 'WAG'],
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.76, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  islamabad: [
    ['ISB', 'Islamabad Airport', 0.5, 3],
    ['FSM', 'Faisal Mosque', 0.5, 3],
    ['PKM', 'Pakistan Monument', 0.5, 3],
    ['DMN', 'Daman-e-Koh', 0.5, 3],
    ['LKV', 'Lok Virsa Museum', 0.5, 3],
    ['SDP', 'Saidpur Village', 0.5, 3],
    ['SHK', 'Shakarparian', 0.5, 3],
    ['RJB', 'Raja Bazaar, Rawalpindi', 0.5, 3],
    ['MRG', 'Margalla Hills trail at dawn', 0.5, 2, 'am'],
    ['CHP', 'Chapli kebabs for dinner', 0.5, 2, 'pm'],
  ],
  lahore: [
    ['LHE', 'Lahore Airport', 0.5, 3],
    ['BAD', 'Badshahi Mosque', 0.5, 3],
    ['LFT', 'Lahore Fort', 0.5, 3],
    ['WZK', 'Wazir Khan Mosque', 0.5, 3],
    ['SHL', 'Shalimar Gardens', 0.5, 3],
    ['DTD', 'Data Darbar', 0.5, 3],
    ['MIN', 'Minar-e-Pakistan', 0.5, 3],
    ['FFS', 'Fort Road Food Street', 0.5, 2, 'pm'],
  ],
  karachi: [
    ['KHI', 'Karachi Airport', 0.5, 3],
    ['QMZ', 'Mazar-e-Quaid', 0.5, 3],
    ['MOH', 'Mohatta Palace', 0.5, 3],
    ['FRR', 'Frere Hall', 0.5, 3],
    ['NMP', 'National Museum of Pakistan', 0.5, 3],
    ['EMP', 'Empress Market', 0.5, 3],
    ['CLF', 'Clifton Beach at sunset', 0.5, 2, 'pm'],
    ['BRN', 'Burns Road food street', 0.5, 2, 'pm'],
  ],
  peshawar: [
    ['PEW', 'Peshawar Airport', 0.5, 3],
    ['QKB', 'Qissa Khwani Bazaar', 0.5, 3],
    ['MHB', 'Mahabat Khan Mosque', 0.5, 2],
    ['SET', 'Sethi House', 0.5, 2],
    ['PSM', 'Peshawar Museum', 0.5, 2],
  ],
  south: [
    ['MLT', 'Shrines of Multan', 0.5, 3],
    ['UCH', 'Uch Sharif', 0.5, 2],
    ['BHW', 'Noor Mahal, Bahawalpur', 0.5, 2],
  ],
  dayTrips: [
    ['TXL', 'Taxila', 1, 3],
    ['MRE', 'Murree and the Galyat', 1, 3],
    ['SWT', 'Swat Valley', 1, 3],
    ['KHY', 'Khyber Pass', 1, 3],
    ['HNZ', 'Hunza Valley', 1, 3],
    ['KWR', 'Khewra Salt Mine', 1, 3],
    ['RHT', 'Rohtas Fort', 1, 3],
    ['WAG', 'Wagah border ceremony', 1, 3],
    ['DRW', 'Derawar Fort', 1, 3],
    ['MOJ', 'Mohenjo-daro', 1, 3],
    ['MKL', 'Makli Necropolis', 1, 3],
  ],
  transport: [
    ['$PIA', 'PIA flight', 0.5, 2],
    ['$TRN', 'Pakistan Railways train', 0.5, 2],
    ['$MWY', 'Motorway coach', 0.5, 2],
    ['$RKS', 'Rickshaw', 0.5, 2],
  ],
};

export const links = [
  // between the cities
  ['ISB', 'LHE'], ['ISB', 'KHI'], ['LHE', 'KHI'], ['ISB', 'PEW'], ['RJB', 'QKB'], ['LHE', 'MLT'], ['KHI', 'MLT'],
  // day trips
  ['TXL', 'ISB'], ['TXL', 'RJB'], ['TXL', 'PEW'], ['MRE', 'ISB'], ['MRE', 'DMN'], ['SWT', 'ISB'], ['SWT', 'PEW'],
  ['KHY', 'PEW'], ['KHY', 'QKB'], ['HNZ', 'ISB'], ['KWR', 'ISB'], ['KWR', 'LHE'], ['KWR', 'RHT'],
  ['RHT', 'ISB'], ['RHT', 'LHE'], ['WAG', 'LHE'], ['WAG', 'SHL'], ['DRW', 'BHW'], ['DRW', 'UCH'], ['MOJ', 'KHI'],
  ['MOJ', 'UCH'], ['MKL', 'KHI'], ['MKL', 'QMZ'], ['MKL', 'MOJ'],
  // transport
  ['$PIA', 'ISB'], ['$PIA', 'LHE'], ['$PIA', 'KHI'], ['$PIA', 'PEW'], ['$PIA', 'MLT'], ['$TRN', 'RJB'], ['$TRN', 'LFT'],
  ['$TRN', 'FRR'], ['$TRN', 'QKB'], ['$TRN', 'MLT'], ['$MWY', 'ISB'], ['$MWY', 'LHE'], ['$MWY', 'PEW'], ['$MWY', 'MLT'],
  ['$RKS', 'RJB'], ['$RKS', 'WZK'], ['$RKS', 'BRN'], ['$RKS', 'QKB'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
