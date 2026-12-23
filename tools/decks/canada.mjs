// Canada destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// Vancouver (YVR), Calgary (YYC), Toronto (YYZ) and Montreal (YUL) are the hubs; VIA Rail and domestic flights join the regions.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CanadaDeck',
  title: 'Canada',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.75, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  vancouverAndBc: [
    ['YVR', 'Vancouver Airport', 0.5, 1],
    ['STA', 'Stanley Park seawall', 0.5, 2],
    ['GRI', 'Granville Island', 0.5, 1, 'am'],
    ['CAP', 'Capilano Suspension Bridge', 0.5, 1],
    ['GRS', 'Grouse Mountain', 0.5, 2],
    ['WHI', 'Whistler', 1, 1],
    ['SSG', 'Sea to Sky Gondola', 0.5, 1],
    ['VIC', 'Victoria', 1, 1],
    ['BUT', 'Butchart Gardens', 1, 1],
    ['TOF', 'Tofino storm watching', 1, 2],
    ['ORC', 'Orca watching', 1, 2],
    ['OKA', 'Okanagan wineries', 1, 2],
    ['HGW', 'Haida Gwaii', 1, 2],
  ],
  rockies: [
    ['YYC', 'Calgary Airport', 0.5, 1],
    ['STP', 'Calgary Stampede', 1, 2],
    ['BAN', 'Banff', 1, 2],
    ['LLO', 'Lake Louise', 0.5, 1, 'am'],
    ['MOR', 'Moraine Lake', 0.5, 1, 'am'],
    ['ICE', 'Icefields Parkway', 1, 1],
    ['COL', 'Columbia Icefield', 1, 1],
    ['JAS', 'Jasper', 1, 1],
    ['MAL', 'Maligne Lake', 1, 1],
    ['EML', 'Emerald Lake, Yoho', 1, 1],
    ['DRU', 'Drumheller dinosaurs', 1, 2],
  ],
  prairiesAndTheNorth: [
    ['CHU', 'Churchill polar bears', 1, 2],
    ['BEL', 'Churchill belugas', 1, 2],
    ['WIN', 'Winnipeg\'s Forks', 1, 1],
    ['YEL', 'Yellowknife northern lights', 1, 1],
    ['DAW', 'Dawson City', 1, 2],
    ['KLU', 'Kluane', 1, 2],
    ['NAH', 'Nahanni', 1, 2],
  ],
  torontoAndOntario: [
    ['YYZ', 'Toronto Pearson Airport', 0.5, 1],
    ['CNT', 'CN Tower', 0.5, 2],
    ['STL', 'St Lawrence Market', 0.5, 1, 'am'],
    ['DIS', 'Distillery District', 0.5, 2],
    ['ROM', 'Royal Ontario Museum', 0.5, 2],
    ['HOC', 'Hockey Hall of Fame', 0.5, 1],
    ['NIA', 'Niagara Falls', 1, 1],
    ['NOL', 'Niagara-on-the-Lake', 1, 1],
    ['OTT', 'Ottawa\'s Parliament Hill', 1, 1],
    ['RID', 'Rideau Canal', 1, 1],
    ['ALG', 'Algonquin Park canoe', 1, 2],
    ['THO', 'Thousand Islands', 1, 2],
    ['TOB', 'Tobermory', 1, 2],
  ],
  quebec: [
    ['YUL', 'Montreal Airport', 0.5, 2],
    ['OMT', 'Old Montreal', 0.5, 2],
    ['MTR', 'Mount Royal', 0.5, 2],
    ['BAG', 'Montreal bagels and poutine', 0.5, 2],
    ['QUE', 'Quebec City\'s old town', 1, 2],
    ['FRO', 'Château Frontenac', 0.5, 2],
    ['MOT', 'Montmorency Falls', 0.5, 2],
    ['CAR', 'Winter Carnival', 1, 2],
    ['TRE', 'Mont-Tremblant', 1, 1],
    ['TAD', 'Tadoussac whales', 1, 2],
    ['GAS', 'Gaspé and Percé Rock', 1, 2],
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
    ['HCK', 'Hockey game', 0.5, 1, 'pm'],
    ['MAP', 'Sugar shack', 0.5, 1],
  ],
  transport: [
    ['$VIA', 'VIA Rail', 0.5, 2],
    ['$RMR', 'Rocky Mountaineer', 0.5, 1],
    ['$BCF', 'BC Ferries', 0.5, 1],
    ['$FLP', 'Floatplane', 0.5, 1],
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

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['VIC', 'YVR'], ['TOF', 'YVR'], ['OTT', 'YYZ'], ['WHI', 'YVR'], ['OKA', 'YVR'], ['HGW', 'YVR'], ['CNT', 'YYZ'], ['OTT', 'YUL'],
  ['TOF', 'VIC'], ['STL', 'YYZ'], ['STA', 'YVR'], ['BAN', 'JAS'], ['DIS', 'YYZ'], ['QUE', 'YUL'], ['GRI', 'YVR'], ['CAP', 'GRS'],
  ['SSG', 'WHI'], ['BUT', 'VIC'], ['ORC', 'TOF'], ['HGW', 'OKA'], ['JAS', 'YYC'], ['ROM', 'YYZ'], ['HOC', 'NIA'], ['NOL', 'OTT'],
  ['RID', 'THO'], ['ALG', 'TOB'], ['GAS', 'YUL'], ['STA', 'WHI'], ['GRI', 'GRS'], ['CAP', 'YVR'], ['SSG', 'VIC'], ['BUT', 'TOF'],
  ['OKA', 'ORC'], ['BAN', 'YYC'], ['JAS', 'LLO'], ['CNT', 'STL'], ['DIS', 'ROM'], ['HOC', 'YYZ'], ['NIA', 'NOL'], ['OTT', 'RID'],
  ['ALG', 'THO'], ['GAS', 'QUE'], ['GRI', 'HGW'], ['CNT', 'TOB'], ['OMT', 'YUL'], ['STA', 'VIC'], ['CAP', 'WHI'], ['GRS', 'YVR'],
  ['SSG', 'TOF'], ['BUT', 'ORC'], ['STP', 'YYC'], ['BAN', 'LLO'], ['ICE', 'MOR'], ['COL', 'JAS'], ['EML', 'MAL'], ['WIN', 'YYZ'],
  ['STL', 'THO'], ['DIS', 'HOC'], ['ROM', 'TOB'], ['NIA', 'OTT'], ['NOL', 'RID'], ['MTR', 'YUL'], ['BAG', 'QUE'], ['FRO', 'MOT'],
  ['CAR', 'TRE'], ['GAS', 'TAD'], ['GRI', 'OKA'], ['CAP', 'HGW'], ['BAN', 'DRU'], ['ALG', 'YYZ'], ['STA', 'TOF'], ['GRS', 'WHI'],
  ['SSG', 'YVR'], ['BUT', 'OKA'], ['ORC', 'VIC'], ['LLO', 'YYC'], ['MOR', 'STP'], ['ICE', 'JAS'], ['COL', 'MAL'], ['DRU', 'EML'],
  ['CNT', 'DIS'], ['STL', 'TOB'], ['ROM', 'THO'], ['HOC', 'NOL'], ['NIA', 'RID'], ['ALG', 'OTT'], ['OMT', 'QUE'], ['MTR', 'TRE'],
  ['BAG', 'YUL'], ['FRO', 'TAD'], ['CAR', 'MOT'], ['$VIA', 'WIN'], ['$FLT', 'HFX'], ['GRS', 'HGW'], ['BAG', 'GAS'], ['GRI', 'STA'],
  ['CAP', 'SSG'], ['VIC', 'WHI'], ['BUT', 'YVR'], ['OKA', 'TOF'], ['HGW', 'ORC'], ['BAN', 'STP'], ['LLO', 'MOR'], ['ICE', 'YYC'],
  ['COL', 'EML'], ['JAS', 'MAL'], ['CNT', 'ROM'], ['DIS', 'STL'], ['HOC', 'OTT'], ['NIA', 'YYZ'], ['NOL', 'THO'], ['RID', 'TOB'],
  ['OMT', 'TRE'], ['MTR', 'QUE'], ['FRO', 'YUL'], ['MOT', 'TAD'], ['CAR', 'GAS'], ['HFX', 'PEI'], ['FUN', 'STJ'], ['$FLT', 'WIN'],
  ['COL', 'DRU'], ['ALG', 'CNT'], ['$VIA', 'YVR'], ['GRI', 'WHI'], ['CAP', 'STA'], ['GRS', 'SSG'], ['BUT', 'HGW'], ['OKA', 'VIC'],
  ['BAN', 'MOR'], ['LLO', 'STP'], ['ICE', 'MAL'], ['JAS', 'NAH'], ['EML', 'YYC'], ['CHU', 'WIN'], ['DAW', 'YEL'], ['DIS', 'NIA'],
  ['ROM', 'STL'], ['HOC', 'RID'], ['NOL', 'YYZ'], ['OTT', 'THO'], ['OMT', 'TAD'], ['BAG', 'MTR'], ['QUE', 'TRE'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
