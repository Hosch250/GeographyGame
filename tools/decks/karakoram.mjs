// The Karakoram Highway and Hunza destination deck (Grand Tour plan). Trip deck under Pakistan. Not balanced yet.
// Islamabad (ISB) is the hub; flights to Gilgit and Skardu skip two days of road. The Karakoram Highway climbs the
// Indus past Nanga Parbat to Gilgit, then up the Hunza valley to Karimabad, Attabad Lake, Passu and the Khunjerab Pass.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KarakoramDeck',
  title: 'Karakoram Highway',
  tripDays: 8,
  templateFullDays: 1,
  highlights: ['BLT', 'ATL', 'PSC', 'KHJ', 'FMW', 'EGN'],
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 1.01, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  islamabad: [
    ['ISB', 'Islamabad Airport', 0.5, 2],
    ['FSM', 'Faisal Mosque', 0.5, 2],
    ['PKM', 'Pakistan Monument', 0.5, 2],
    ['DMN', 'Daman-e-Koh', 0.5, 2],
    ['RWB', 'Rawalpindi\'s Raja Bazaar', 0.5, 2],
    ['TXL', 'Taxila', 0.5, 2],
    ['LOK', 'Lok Virsa museum', 0.5, 2],
    ['SAI', 'Saidpur village', 0.5, 2],
    ['MAR', 'Margalla Trail 3', 0.5, 2],
  ],
  gilgit: [
    ['GIL', 'Gilgit', 0.5, 2],
    ['KRG', 'Kargah Buddha', 0.5, 1],
    ['GLB', 'Gilgit bazaar', 0.5, 2],
    ['PLO', 'Polo at Gilgit', 0.5, 1, 'pm'],
    ['JGL', 'Confluence of three ranges', 0.5, 1],
    ['RKV', 'Rakaposhi viewpoint', 0.5, 2],
    ['DAN', 'Danyor suspension bridge', 0.5, 1],
  ],
  hunza: [
    ['KAR', 'Karimabad', 0.5, 2],
    ['BLT', 'Baltit Fort', 0.5, 2],
    ['ATF', 'Altit Fort', 0.5, 2],
    ['EGN', 'Eagle\'s Nest', 0.5, 1, 'am'],
    ['APR', 'Apricot cake and walnuts', 0.5, 2],
    ['ULT', 'Ultar meadow', 0.5, 2],
    ['DUI', 'Duikar sunset', 0.5, 1, 'pm'],
    ['HMC', 'Hunza handicrafts', 0.5, 2],
    ['NGR', 'Nagar valley', 0.5, 2],
    ['GAN', 'Ganish village', 0.5, 2],
    ['HWC', 'Hunza water channel walk', 0.5, 2],
  ],
  upperHunza: [
    ['ATL', 'Attabad Lake', 0.5, 2],
    ['PSC', 'Passu Cones', 0.5, 2],
    ['HSB', 'Hussaini suspension bridge', 0.5, 2],
    ['GLM', 'Gulmit', 0.5, 2],
    ['BTR', 'Batura glacier', 0.5, 2],
    ['SST', 'Sost', 0.5, 2],
    ['PSG', 'Passu glacier', 0.5, 2],
    ['BRL', 'Borith Lake', 0.5, 2],
    ['GCC', 'Gulmit carpet centre', 0.5, 2],
  ],
  skardu: [
    ['SKD', 'Skardu', 0.5, 2],
    ['SHG', 'Shangrila Resort', 0.5, 2],
    ['KRD', 'Kharpocho Fort', 0.5, 1],
    ['KAC', 'Upper Kachura Lake', 0.5, 1],
    ['SRF', 'Sarfaranga cold desert', 0.5, 1],
    ['MAN', 'Manthokha waterfall', 0.5, 1],
    ['SBZ', 'Skardu bazaar', 0.5, 1],
  ],
  dayTrips: [
    ['KHJ', 'Khunjerab Pass', 1, 1],
    ['FMW', 'Fairy Meadows', 1, 1],
    ['NPV', 'Nanga Parbat viewpoint', 1, 1],
    ['DSI', 'Deosai Plains', 1, 1],
    ['HPR', 'Hopar glacier', 1, 1],
    ['SHM', 'Shimshal valley', 1, 1],
    ['NLT', 'Naltar valley', 1, 1],
    ['PHN', 'Phander Lake', 1, 1],
    ['CHN', 'Chilas rock carvings', 1, 1],
    ['SHA', 'Shandur Pass', 1, 1],
    ['RAM', 'Rama meadows', 1, 1],
  ],
  transport: [
    ['$PIA', 'Flight to Gilgit or Skardu', 0.5, 1],
    ['$BOT', 'Boat across Attabad Lake', 0.5, 1],
    ['$KKS', 'Bus up the Karakoram Highway', 0.5, 1],
    ['$GHZ', 'Bus from Gilgit to Hunza', 0.5, 1],
    ['$UHZ', 'Bus into Upper Hunza', 0.5, 1],
    ['$KHJ', 'Jeep to Khunjerab', 0.5, 1],
    ['$SHM', 'Jeep to Shimshal', 0.5, 1],
    ['$NGR', 'Jeep to Nagar and Hopar', 0.5, 1],
    ['$NAL', 'Jeep to Naltar', 0.5, 1],
    ['$PHN', 'Jeep to Phander and Shandur', 0.5, 1],
    
    ['$SKR', 'Road to Skardu', 0.5, 1],
    ['$DSI', 'Jeep to Deosai', 0.5, 1],
  ],
};

export const links = [
  // Islamabad and Gilgit
  ['ISB', 'GIL'], ['ISB', 'SKD'],
  // Gilgit and Hunza
  ['RKV', 'KAR'], ['RKV', 'NGR'], ['GLB', 'KAR'], ['GIL', 'KAR'],
  // Hunza and the upper valley
  ['KAR', 'ATL'], ['ATF', 'ATL'], ['GLM', 'ATL'], ['APR', 'GLM'],
  // Skardu
  ['SKD', 'GIL'],
  // day trips
  ['KHJ', 'SST'], ['KHJ', 'PSC'], ['KHJ', 'BTR'], ['FMW', 'NPV'], ['FMW', 'GIL'], ['FMW', 'CHN'], ['NPV', 'JGL'],
  ['NPV', 'GIL'], ['NPV', 'CHN'], ['DSI', 'SKD'], ['DSI', 'SHG'], ['DSI', 'NPV'], ['HPR', 'NGR'], ['HPR', 'KAR'],
  ['SHM', 'PSC'], ['SHM', 'GLM'], ['NLT', 'GIL'], ['NLT', 'GLB'], ['PHN', 'GIL'], ['PHN', 'NLT'], ['CHN', 'ISB'],
  ['CHN', 'TXL'],
  // transport
  ['$PIA', 'ISB'],
  ['$PIA', 'GIL'], ['$PIA', 'SKD'], 
  ['$BOT', 'ATL'], ['$BOT', 'GLM'], ['$BOT', 'KAR'],
  // retune: transport lines and new links
  ['$KKS', 'RWB'], ['$KKS', 'TXL'], ['$KKS', 'CHN'], ['$KKS', 'GIL'], ['$GHZ', 'GIL'], ['$GHZ', 'RKV'], ['$GHZ', 'KAR'],
  ['$GHZ', 'ATF'], ['$UHZ', 'KAR'], ['$UHZ', 'ATL'], ['$UHZ', 'GLM'], ['$UHZ', 'PSC'], ['$UHZ', 'SST'], ['$KHJ', 'SST'],
  ['$KHJ', 'KHJ'], ['$SHM', 'PSC'], ['$SHM', 'SHM'], ['$NGR', 'KAR'], ['$NGR', 'NGR'], ['$NGR', 'HPR'], ['$NAL', 'GIL'],
  ['$NAL', 'NLT'], ['$PHN', 'GIL'], ['$PHN', 'PHN'], ['$PHN', 'SHA'], 
  ['$SKR', 'GIL'], ['$SKR', 'SKD'], ['$DSI', 'SKD'], ['$DSI', 'DSI'], ['$DSI', 'RAM'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['KHJ', 'NLT'], ['KHJ', 'PHN'], ['KHJ', 'SHA'], ['KHJ', 'FMW'], ['KHJ', 'NPV'], ['KHJ', 'CHN'], ['KHJ', 'RAM'], ['KHJ', 'DSI'],
  ['SHM', 'NLT'], ['SHM', 'PHN'], ['SHM', 'SHA'], ['SHM', 'FMW'], ['SHM', 'NPV'], ['SHM', 'CHN'], ['SHM', 'RAM'], ['SHM', 'DSI'],
  ['HPR', 'NLT'], ['HPR', 'PHN'], ['HPR', 'SHA'], ['HPR', 'FMW'], ['HPR', 'NPV'], ['HPR', 'CHN'], ['HPR', 'RAM'], ['HPR', 'DSI'],
  ['NLT', 'FMW'], ['NLT', 'NPV'], ['NLT', 'CHN'], ['NLT', 'RAM'], ['NLT', 'DSI'], ['PHN', 'FMW'], ['PHN', 'NPV'], ['PHN', 'CHN'],
  ['PHN', 'RAM'], ['PHN', 'DSI'], ['SHA', 'FMW'], ['SHA', 'NPV'], ['SHA', 'CHN'], ['SHA', 'RAM'], ['SHA', 'DSI'], ['DSI', 'FMW'],
  ['DSI', 'NPV'], ['DSI', 'CHN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
