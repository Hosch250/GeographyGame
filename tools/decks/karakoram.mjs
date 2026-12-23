// The Karakoram Highway and Hunza destination deck (Grand Tour plan). Trip deck under Pakistan. Not balanced yet.
// Islamabad (ISB) is the hub; flights to Gilgit and Skardu skip two days of road. The Karakoram Highway climbs the
// Indus past Nanga Parbat to Gilgit, then up the Hunza valley to Karimabad, Attabad Lake, Passu and the Khunjerab Pass.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'KarakoramDeck',
  title: 'Karakoram Highway',
  tripDays: 8,
  templateFullDays: 2,
  highlights: ['BLT', 'ATL', 'PSC', 'KHJ', 'FMW', 'EGN'],
  summary: 'not balanced yet',
};

export const areas = {
  islamabad: [
    ['ISB', 'Islamabad Airport', 0.5, 2],
    ['FSM', 'Faisal Mosque', 0.5, 2],
    ['PKM', 'Pakistan Monument', 0.5, 2],
    ['DMN', 'Daman-e-Koh', 0.5, 2],
    ['RWB', 'Rawalpindi\'s Raja Bazaar', 0.5, 2],
    ['TXL', 'Taxila', 0.5, 2],
  ],
  gilgit: [
    ['GIL', 'Gilgit', 0.5, 2],
    ['KRG', 'Kargah Buddha', 0.5, 2],
    ['GLB', 'Gilgit bazaar', 0.5, 2],
    ['PLO', 'Polo at Gilgit', 0.5, 2, 'pm'],
    ['JGL', 'Confluence of three ranges', 0.5, 2],
    ['RKV', 'Rakaposhi viewpoint', 0.5, 2],
  ],
  hunza: [
    ['KAR', 'Karimabad', 0.5, 2],
    ['BLT', 'Baltit Fort', 0.5, 2],
    ['ATF', 'Altit Fort', 0.5, 2],
    ['EGN', 'Eagle\'s Nest', 0.5, 2, 'am'],
    ['APR', 'Apricot cake and walnuts', 0.5, 2],
    ['ULT', 'Ultar meadow', 0.5, 2],
    ['DUI', 'Duikar sunset', 0.5, 2, 'pm'],
    ['HMC', 'Hunza handicrafts', 0.5, 2],
    ['NGR', 'Nagar valley', 0.5, 2],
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
  ],
  skardu: [
    ['SKD', 'Skardu', 0.5, 2],
    ['SHG', 'Shangrila Resort', 0.5, 2],
    ['KRD', 'Kharpocho Fort', 0.5, 2],
  ],
  dayTrips: [
    ['KHJ', 'Khunjerab Pass', 1, 2],
    ['FMW', 'Fairy Meadows', 1, 2],
    ['NPV', 'Nanga Parbat viewpoint', 1, 2],
    ['DSI', 'Deosai Plains', 1, 2],
    ['HPR', 'Hopar glacier', 1, 2],
    ['SHM', 'Shimshal valley', 1, 2],
    ['NLT', 'Naltar valley', 1, 2],
    ['PHN', 'Phander Lake', 1, 2],
    ['CHN', 'Chilas rock carvings', 1, 2],
  ],
  transport: [
    ['$KKH', 'The Karakoram Highway', 0.5, 2],
    ['$PIA', 'Flight to Gilgit or Skardu', 0.5, 2],
    ['$JEP', 'Jeep', 0.5, 2],
    ['$NAT', 'NATCO bus', 0.5, 2],
    ['$BOT', 'Boat across Attabad Lake', 0.5, 2],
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
  ['$KKH', 'ISB'], ['$KKH', 'TXL'], ['$KKH', 'GIL'], ['$KKH', 'KAR'], ['$KKH', 'PSC'], ['$KKH', 'SST'], ['$PIA', 'ISB'],
  ['$PIA', 'GIL'], ['$PIA', 'SKD'], ['$JEP', 'KAR'], ['$JEP', 'NGR'], ['$JEP', 'SKD'], ['$JEP', 'SHG'], ['$NAT', 'RWB'],
  ['$NAT', 'GIL'], ['$NAT', 'KAR'], ['$NAT', 'SST'], ['$BOT', 'ATL'], ['$BOT', 'GLM'], ['$BOT', 'KAR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
