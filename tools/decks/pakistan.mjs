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
  templateFullDays: 2,
  highlights: ['BAD', 'FSM', 'MOJ', 'HNZ', 'QMZ', 'WAG'],
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.81, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  islamabad: [
    ['ISB', 'Islamabad Airport', 0.5, 2],
    ['FSM', 'Faisal Mosque', 0.5, 2],
    ['PKM', 'Pakistan Monument', 0.5, 2],
    ['DMN', 'Daman-e-Koh', 0.5, 2],
    ['LKV', 'Lok Virsa Museum', 0.5, 2],
    ['SDP', 'Saidpur Village', 0.5, 2],
    ['SHK', 'Shakarparian', 0.5, 2],
    ['RJB', 'Raja Bazaar, Rawalpindi', 0.5, 2],
    ['MRG', 'Margalla Hills trail at dawn', 0.5, 1, 'am'],
    ['CHP', 'Chapli kebabs for dinner', 0.5, 1, 'pm'],
    ['RWL', 'Rawal Lake', 0.5, 2],
    ['PIR', 'Pir Sohawa', 0.5, 2],
    ['GOL', 'Golra Sharif', 0.5, 2],
    ['NHM', 'Natural History Museum', 0.5, 2],
    ['SAD', 'Shah Allah Ditta caves', 0.5, 2],
  ],
  lahore: [
    ['LHE', 'Lahore Airport', 0.5, 2],
    ['BAD', 'Badshahi Mosque', 0.5, 2],
    ['LFT', 'Lahore Fort', 0.5, 2],
    ['WZK', 'Wazir Khan Mosque', 0.5, 2],
    ['SHL', 'Shalimar Gardens', 0.5, 2],
    ['DTD', 'Data Darbar', 0.5, 2],
    ['MIN', 'Minar-e-Pakistan', 0.5, 2],
    ['FFS', 'Fort Road Food Street', 0.5, 1, 'pm'],
    ['LMU', 'Lahore Museum', 0.5, 2],
    ['ANK', 'Anarkali Bazaar', 0.5, 2],
    ['JTM', 'Jahangir\'s Tomb', 0.5, 2],
    ['SHH', 'Shahi Hammam', 0.5, 2],
  ],
  karachi: [
    ['KHI', 'Karachi Airport', 0.5, 2],
    ['QMZ', 'Mazar-e-Quaid', 0.5, 2],
    ['MOH', 'Mohatta Palace', 0.5, 1],
    ['FRR', 'Frere Hall', 0.5, 2],
    ['NMP', 'National Museum of Pakistan', 0.5, 1],
    ['EMP', 'Empress Market', 0.5, 2],
    ['CLF', 'Clifton Beach at sunset', 0.5, 1, 'pm'],
    ['BRN', 'Burns Road food street', 0.5, 1, 'pm'],
    ['TOO', 'Tooba Mosque', 0.5, 1],
    ['MAN', 'Manora Island', 0.5, 2],
    ['CRB', 'Crab boat dinner', 0.5, 1, 'pm'],
    ['PGR', 'Port Grand', 0.5, 1],
  ],
  peshawar: [
    ['PEW', 'Peshawar Airport', 0.5, 2],
    ['QKB', 'Qissa Khwani Bazaar', 0.5, 1],
    ['MHB', 'Mahabat Khan Mosque', 0.5, 1],
    ['SET', 'Sethi House', 0.5, 1],
    ['PSM', 'Peshawar Museum', 0.5, 1],
    ['BHI', 'Bala Hisar', 0.5, 1],
    ['TKB', 'Takht-i-Bahi', 1, 1],
  ],
  south: [
    ['MLT', 'Shrines of Multan', 0.5, 1],
    ['UCH', 'Uch Sharif', 0.5, 1],
    ['BHW', 'Noor Mahal, Bahawalpur', 0.5, 1],
    ['DMH', 'Darbar Mahal, Bahawalpur', 0.5, 1],
  ],
  dayTrips: [
    ['TXL', 'Taxila', 1, 1],
    ['MRE', 'Murree and the Galyat', 1, 1],
    ['SWT', 'Swat Valley', 1, 1],
    ['KHY', 'Khyber Pass', 1, 1],
    ['HNZ', 'Hunza Valley', 1, 1],
    ['KWR', 'Khewra Salt Mine', 1, 1],
    ['RHT', 'Rohtas Fort', 1, 1],
    ['WAG', 'Wagah border ceremony', 1, 1],
    ['DRW', 'Derawar Fort', 1, 1],
    ['MOJ', 'Mohenjo-daro', 1, 1],
    ['MKL', 'Makli Necropolis', 1, 1],
    ['FMN', 'Fairy Meadows and Nanga Parbat', 1, 1],
    ['NRN', 'Naran and Lake Saiful Muluk', 1, 1],
    ['SKD', 'Skardu and Shangrila Lake', 1, 1],
    ['DEO', 'Deosai Plains', 1, 1],
    ['NEE', 'Neelum Valley', 1, 1],
    ['THR', 'Thar desert at Mithi', 1, 1],
    ['RNK', 'Ranikot Fort', 1, 1],
  ],
  transport: [
    ['$ML1', 'Pakistan Railways ML-1', 0.5, 2],
    ['$PTR', 'PIA trunk route', 0.5, 1],
    ['$FSK', 'Flight to Skardu', 0.5, 1],
    ['$M21', 'Coach on the M-2 and M-1', 0.5, 2],
    ['$KKH', 'Karakoram Highway coach', 0.5, 2],
    ['$RMK', 'Rickshaw to Makli', 0.5, 2],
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
  
  // retune: transport lines and new links
  ['$ML1', 'karachi'], ['$ML1', 'south'], ['$ML1', 'lahore'], ['$ML1', 'islamabad'], ['$ML1', 'peshawar'], ['$PTR', 'KHI'], ['$PTR', 'LHE'],
  ['$PTR', 'ISB'], ['$FSK', 'ISB'], ['$FSK', 'SKD'], ['$M21', 'lahore'], ['$M21', 'islamabad'], ['$M21', 'peshawar'], ['$KKH', 'islamabad'],
  ['$KKH', 'MRE'], ['$KKH', 'SWT'], ['$KKH', 'HNZ'], ['$KKH', 'FMN'], ['$KKH', 'NRN'], ['$KKH', 'SKD'], ['$KKH', 'DEO'],
  ['$KKH', 'NEE'], ['$RMK', 'karachi'], ['$RMK', 'MKL'], ['$RMK', 'RNK'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MRE', 'TXL'], ['MRE', 'KWR'], ['MRE', 'RHT'], ['MRE', 'WAG'], ['MRE', 'DRW'], ['MRE', 'KHY'], ['SWT', 'TXL'], ['SWT', 'KWR'],
  ['SWT', 'RHT'], ['SWT', 'WAG'], ['SWT', 'DRW'], ['SWT', 'KHY'], ['HNZ', 'TXL'], ['HNZ', 'KWR'], ['HNZ', 'RHT'], ['HNZ', 'WAG'],
  ['HNZ', 'DRW'], ['HNZ', 'KHY'], ['FMN', 'TXL'], ['FMN', 'KWR'], ['FMN', 'RHT'], ['FMN', 'WAG'], ['FMN', 'DRW'], ['FMN', 'KHY'],
  ['NRN', 'TXL'], ['NRN', 'KWR'], ['NRN', 'RHT'], ['NRN', 'WAG'], ['NRN', 'DRW'], ['NRN', 'KHY'], ['SKD', 'TXL'], ['SKD', 'KWR'],
  ['SKD', 'RHT'], ['SKD', 'WAG'], ['SKD', 'DRW'], ['SKD', 'KHY'], ['DEO', 'TXL'], ['DEO', 'KWR'], ['DEO', 'RHT'], ['DEO', 'WAG'],
  ['DEO', 'DRW'], ['DEO', 'KHY'], ['NEE', 'TXL'], ['NEE', 'KWR'], ['NEE', 'RHT'], ['NEE', 'WAG'], ['NEE', 'DRW'], ['NEE', 'KHY'],
  ['MRE', 'MOJ'], ['MRE', 'MKL'], ['MRE', 'THR'], ['MRE', 'RNK'], ['SWT', 'MOJ'], ['SWT', 'MKL'], ['SWT', 'THR'], ['SWT', 'RNK'],
  ['HNZ', 'MOJ'], ['HNZ', 'MKL'], ['HNZ', 'THR'], ['HNZ', 'RNK'], ['FMN', 'MOJ'], ['FMN', 'MKL'], ['FMN', 'THR'], ['FMN', 'RNK'],
  ['NRN', 'MOJ'], ['NRN', 'MKL'], ['NRN', 'THR'], ['NRN', 'RNK'], ['SKD', 'MOJ'], ['SKD', 'MKL'], ['SKD', 'THR'], ['SKD', 'RNK'],
  ['DEO', 'MOJ'], ['DEO', 'MKL'], ['DEO', 'THR'], ['DEO', 'RNK'], ['NEE', 'MOJ'], ['NEE', 'MKL'], ['NEE', 'THR'], ['NEE', 'RNK'],
  ['TXL', 'MOJ'], ['TXL', 'MKL'], ['TXL', 'THR'], ['TXL', 'RNK'], ['KWR', 'MOJ'], ['KWR', 'MKL'], ['KWR', 'THR'], ['KWR', 'RNK'],
  ['RHT', 'MOJ'], ['RHT', 'MKL'], ['RHT', 'THR'], ['RHT', 'RNK'], ['WAG', 'MOJ'], ['WAG', 'MKL'], ['WAG', 'THR'], ['WAG', 'RNK'],
  ['DRW', 'MOJ'], ['DRW', 'MKL'], ['DRW', 'THR'], ['DRW', 'RNK'], ['KHY', 'MOJ'], ['KHY', 'MKL'], ['KHY', 'THR'], ['KHY', 'RNK'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
