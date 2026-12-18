// Canada destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// Vancouver (YVR), Calgary (YYC), Toronto (YYZ) and Montreal (YUL) are the hubs; VIA Rail and domestic flights join the regions.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CanadaDeck',
  title: 'Canada',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 0.9 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  vancouverAndBc: [
    ['YVR', 'Vancouver Airport', 0.5, 3],
    ['STA', 'Stanley Park seawall', 0.5, 3],
    ['GRI', 'Granville Island', 0.5, 2, 'am'],
    ['CAP', 'Capilano Suspension Bridge', 0.5, 3],
    ['GRS', 'Grouse Mountain', 0.5, 3],
    ['WHI', 'Whistler', 1, 3],
    ['SSG', 'Sea to Sky Gondola', 0.5, 3],
    ['VIC', 'Victoria', 1, 3],
    ['BUT', 'Butchart Gardens', 1, 3],
    ['TOF', 'Tofino storm watching', 1, 3],
    ['ORC', 'Orca watching', 1, 3],
    ['OKA', 'Okanagan wineries', 1, 3],
    ['HGW', 'Haida Gwaii', 1, 3],
  ],
  rockies: [
    ['YYC', 'Calgary Airport', 0.5, 3],
    ['STP', 'Calgary Stampede', 1, 2],
    ['BAN', 'Banff', 1, 3],
    ['LLO', 'Lake Louise', 0.5, 2, 'am'],
    ['MOR', 'Moraine Lake', 0.5, 2, 'am'],
    ['ICE', 'Icefields Parkway', 1, 2],
    ['COL', 'Columbia Icefield', 1, 2],
    ['JAS', 'Jasper', 1, 3],
    ['MAL', 'Maligne Lake', 1, 2],
    ['EML', 'Emerald Lake, Yoho', 1, 2],
    ['DRU', 'Drumheller dinosaurs', 1, 2],
  ],
  prairiesAndTheNorth: [
    ['CHU', 'Churchill polar bears', 1, 2],
    ['BEL', 'Churchill belugas', 1, 2],
    ['WIN', 'Winnipeg\'s Forks', 1, 2],
    ['YEL', 'Yellowknife northern lights', 1, 2],
    ['DAW', 'Dawson City', 1, 2],
    ['KLU', 'Kluane', 1, 2],
    ['NAH', 'Nahanni', 1, 2],
  ],
  torontoAndOntario: [
    ['YYZ', 'Toronto Pearson Airport', 0.5, 3],
    ['CNT', 'CN Tower', 0.5, 3],
    ['STL', 'St Lawrence Market', 0.5, 2, 'am'],
    ['DIS', 'Distillery District', 0.5, 3],
    ['ROM', 'Royal Ontario Museum', 0.5, 3],
    ['HOC', 'Hockey Hall of Fame', 0.5, 3],
    ['NIA', 'Niagara Falls', 1, 3],
    ['NOL', 'Niagara-on-the-Lake', 1, 3],
    ['OTT', 'Ottawa\'s Parliament Hill', 1, 3],
    ['RID', 'Rideau Canal', 1, 3],
    ['ALG', 'Algonquin Park canoe', 1, 3],
    ['THO', 'Thousand Islands', 1, 3],
    ['TOB', 'Tobermory', 1, 3],
  ],
  quebec: [
    ['YUL', 'Montreal Airport', 0.5, 3],
    ['OMT', 'Old Montreal', 0.5, 2],
    ['MTR', 'Mount Royal', 0.5, 3],
    ['BAG', 'Montreal bagels and poutine', 0.5, 3],
    ['QUE', 'Quebec City\'s old town', 1, 3],
    ['FRO', 'Château Frontenac', 0.5, 3],
    ['MOT', 'Montmorency Falls', 0.5, 3],
    ['CAR', 'Winter Carnival', 1, 3],
    ['TRE', 'Mont-Tremblant', 1, 2],
    ['TAD', 'Tadoussac whales', 1, 2],
    ['GAS', 'Gaspé and Percé Rock', 1, 3],
  ],
  atlantic: [
    ['HFX', 'Halifax', 1, 2],
    ['PEG', 'Peggy\'s Cove', 1, 2],
    ['CAB', 'Cabot Trail', 1, 2],
    ['FUN', 'Bay of Fundy tides', 1, 2],
    ['PEI', 'Prince Edward Island', 1, 2],
    ['GRO', 'Gros Morne', 1, 2],
    ['STJ', 'St John\'s', 1, 2],
    ['ICB', 'Iceberg Alley', 1, 2],
  ],
  experiences: [
    ['HCK', 'Hockey game', 0.5, 2, 'pm'],
    ['MAP', 'Sugar shack', 0.5, 2],
  ],
  transport: [
    ['$VIA', 'VIA Rail', 0.5, 2],
    ['$RMR', 'Rocky Mountaineer', 0.5, 2],
    ['$BCF', 'BC Ferries', 0.5, 2],
    ['$FLP', 'Floatplane', 0.5, 2],
    ['$FLT', 'Domestic flight', 0.5, 2],
  ],
};

export const links = [
  // British Columbia
  ['YVR', 'STA'], ['YVR', 'GRI'], ['STA', 'CAP'], ['CAP', 'GRS'], ['GRS', 'SSG'], ['SSG', 'WHI'], ['VIC', 'BUT'],
  ['VIC', 'ORC'], ['TOF', 'VIC'], ['OKA', 'YVR'], ['HGW', 'YVR'], ['OKA', 'BAN'],
  // the Rockies and the prairies
  ['YYC', 'STP'], ['YYC', 'BAN'], ['BAN', 'LLO'], ['LLO', 'MOR'], ['LLO', 'EML'], ['LLO', 'ICE'], ['ICE', 'COL'],
  ['COL', 'JAS'], ['JAS', 'MAL'], ['DRU', 'YYC'], ['WIN', 'YYC'], ['CHU', 'BEL'], ['WIN', 'CHU'], ['YEL', 'NAH'],
  ['DAW', 'KLU'], ['KLU', 'YVR'], ['NAH', 'JAS'],
  // Ontario and Quebec
  ['YYZ', 'CNT'], ['CNT', 'HOC'], ['HOC', 'STL'], ['STL', 'DIS'], ['ROM', 'CNT'], ['NIA', 'NOL'], ['NIA', 'YYZ'],
  ['OTT', 'RID'], ['OTT', 'YUL'], ['ALG', 'OTT'], ['THO', 'OTT'], ['TOB', 'YYZ'], ['ALG', 'TOB'], ['WIN', 'YYZ'],
  ['YUL', 'OMT'], ['OMT', 'MTR'], ['MTR', 'BAG'], ['QUE', 'FRO'], ['FRO', 'MOT'], ['CAR', 'QUE'], ['TRE', 'YUL'],
  ['TAD', 'QUE'], ['GAS', 'TAD'], ['QUE', 'YUL'], ['HCK', 'YUL'], ['HCK', 'YYZ'], ['MAP', 'QUE'],
  // the Atlantic
  ['HFX', 'PEG'], ['HFX', 'CAB'], ['HFX', 'FUN'], ['PEI', 'CAB'], ['GRO', 'STJ'], ['STJ', 'ICB'], ['FUN', 'GAS'],
  ['PEI', 'GAS'], ['GRO', 'CAB'],
  // transport
  ['$VIA', 'YVR'], ['$VIA', 'JAS'], ['$VIA', 'WIN'], ['$VIA', 'YYZ'], ['$VIA', 'OTT'], ['$VIA', 'YUL'],
  ['$VIA', 'QUE'], ['$VIA', 'HFX'], ['$VIA', 'CHU'], ['$RMR', 'YVR'], ['$RMR', 'BAN'], ['$RMR', 'JAS'],
  ['$RMR', 'LLO'], ['$BCF', 'YVR'], ['$BCF', 'VIC'], ['$BCF', 'HGW'], ['$BCF', 'TOF'], ['$FLP', 'YVR'],
  ['$FLP', 'VIC'], ['$FLP', 'TOF'], ['$FLP', 'WHI'], ['$FLT', 'YVR'], ['$FLT', 'YYC'], ['$FLT', 'YYZ'],
  ['$FLT', 'YUL'], ['$FLT', 'HFX'], ['$FLT', 'YEL'], ['$FLT', 'DAW'], ['$FLT', 'STJ'], ['$FLT', 'WIN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
