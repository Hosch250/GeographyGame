// Canada destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// Vancouver (YVR), Calgary (YYC), Toronto (YYZ) and Montreal (YUL) are the hubs; VIA Rail and domestic flights join the regions.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CanadaDeck',
  title: 'Canada',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.85, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  vancouverAndBc: [
    ['YVR', 'Vancouver Airport', 0.5, 2],
    ['STA', 'Stanley Park seawall', 0.5, 1],
    ['GRI', 'Granville Island', 0.5, 1, 'am'],
    ['CAP', 'Capilano Suspension Bridge', 0.5, 2],
    ['GRS', 'Grouse Mountain', 0.5, 1],
    ['WHI', 'Whistler', 1, 1],
    ['SSG', 'Sea to Sky Gondola', 0.5, 1],
    ['VIC', 'Victoria', 1, 1],
    ['BUT', 'Butchart Gardens', 1, 1],
    ['TOF', 'Tofino storm watching', 1, 1],
    ['ORC', 'Orca watching', 1, 1],
    ['OKA', 'Okanagan wineries', 1, 1],
    ['HGW', 'Haida Gwaii', 1, 1],
  ],
  rockies: [
    ['YYC', 'Calgary Airport', 0.5, 1],
    ['STP', 'Calgary Stampede', 1, 1],
    ['BAN', 'Banff', 1, 2],
    ['LLO', 'Lake Louise', 0.5, 1, 'am'],
    ['MOR', 'Moraine Lake', 0.5, 1, 'am'],
    ['ICE', 'Icefields Parkway', 1, 1],
    ['COL', 'Columbia Icefield', 1, 1],
    ['JAS', 'Jasper', 1, 1],
    ['MAL', 'Maligne Lake', 1, 1],
    ['EML', 'Emerald Lake, Yoho', 1, 1],
    ['DRU', 'Drumheller dinosaurs', 1, 1],
  ],
  prairiesAndTheNorth: [
    ['CHU', 'Churchill polar bears', 1, 1],
    ['BEL', 'Churchill belugas', 1, 1],
    ['WIN', 'Winnipeg\'s Forks', 1, 1],
    ['YEL', 'Yellowknife northern lights', 1, 1],
    ['DAW', 'Dawson City', 1, 1],
    ['KLU', 'Kluane', 1, 1],
    ['NAH', 'Nahanni', 1, 1],
  ],
  torontoAndOntario: [
    ['YYZ', 'Toronto Pearson Airport', 0.5, 2],
    ['CNT', 'CN Tower', 0.5, 2],
    ['STL', 'St Lawrence Market', 0.5, 1, 'am'],
    ['DIS', 'Distillery District', 0.5, 1],
    ['ROM', 'Royal Ontario Museum', 0.5, 1],
    ['HOC', 'Hockey Hall of Fame', 0.5, 1],
    ['NIA', 'Niagara Falls', 1, 1],
    ['NOL', 'Niagara-on-the-Lake', 1, 1],
    ['OTT', 'Ottawa\'s Parliament Hill', 1, 1],
    ['RID', 'Rideau Canal', 1, 2],
    ['ALG', 'Algonquin Park canoe', 1, 1],
    ['THO', 'Thousand Islands', 1, 1],
    ['TOB', 'Tobermory', 1, 1],
  ],
  quebec: [
    ['YUL', 'Montreal Airport', 0.5, 2],
    ['OMT', 'Old Montreal', 0.5, 2],
    ['MTR', 'Mount Royal', 0.5, 2],
    ['BAG', 'Montreal bagels and poutine', 0.5, 2],
    ['QUE', 'Quebec City\'s old town', 1, 2],
    ['FRO', 'Château Frontenac', 0.5, 2],
    ['MOT', 'Montmorency Falls', 0.5, 1],
    ['CAR', 'Winter Carnival', 1, 1],
    ['TRE', 'Mont-Tremblant', 1, 1],
    ['TAD', 'Tadoussac whales', 1, 1],
    ['GAS', 'Gaspé and Percé Rock', 1, 1],
  ],
  atlantic: [
    ['HFX', 'Halifax', 1, 1],
    ['PEG', 'Peggy\'s Cove', 1, 1],
    ['CAB', 'Cabot Trail', 1, 1],
    ['FUN', 'Bay of Fundy tides', 1, 1],
    ['PEI', 'Prince Edward Island', 1, 1],
    ['GRO', 'Gros Morne', 1, 1],
    ['STJ', 'St John\'s', 1, 1],
    ['ICB', 'Iceberg Alley', 1, 1],
  ],
  experiences: [
    ['HCK', 'Hockey game', 0.5, 1, 'pm'],
    ['MAP', 'Sugar shack', 0.5, 1],
  ],
  transport: [
    ['$RMR', 'Rocky Mountaineer', 0.5, 1],
    ['$BCF', 'BC Ferries', 0.5, 1],
    ['$FLP', 'Floatplane', 0.5, 1],
    ['$TCN', 'The Canadian', 1, 2],
    ['$COR', 'Corridor train', 0.5, 2],
    ['$OCE', 'The Ocean', 1, 1],
    ['$FYK', 'Flight to Yellowknife', 0.5, 1],
    ['$FSJ', 'Flight to St John\'s', 0.5, 1],
    ['$TCH', 'Train to Churchill', 1, 1],
    ['$FDC', 'Flight to Dawson City', 0.5, 1],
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
  ['$RMR', 'YVR'], ['$RMR', 'BAN'], ['$RMR', 'JAS'],
  ['$RMR', 'LLO'], ['$BCF', 'YVR'], ['$BCF', 'VIC'], ['$BCF', 'HGW'], ['$BCF', 'TOF'], ['$FLP', 'YVR'],
  ['$FLP', 'VIC'], ['$FLP', 'TOF'], ['$FLP', 'WHI'], 
  // retune: transport lines and new links
  ['$TCN', 'YVR'], ['$TCN', 'STA'], ['$TCN', 'GRI'], ['$TCN', 'CAP'], ['$TCN', 'GRS'], ['$TCN', 'JAS'], ['$TCN', 'MAL'],
  ['$TCN', 'WIN'], ['$TCN', 'YYZ'], ['$TCN', 'CNT'], ['$TCN', 'STL'], ['$TCN', 'DIS'], ['$TCN', 'ROM'], ['$TCN', 'HOC'],
  ['$COR', 'YYZ'], ['$COR', 'CNT'], ['$COR', 'STL'], ['$COR', 'DIS'], ['$COR', 'ROM'], ['$COR', 'HOC'], ['$COR', 'OTT'],
  ['$COR', 'RID'], ['$COR', 'quebec'], ['$OCE', 'YUL'], ['$OCE', 'OMT'], ['$OCE', 'MTR'], ['$OCE', 'BAG'], ['$OCE', 'QUE'],
  ['$OCE', 'FRO'], ['$OCE', 'HFX'], ['$OCE', 'PEG'], ['$FYK', 'YYC'], ['$FYK', 'YEL'], ['$FSJ', 'YYZ'], ['$FSJ', 'STJ'],
  // retune: transport lines and new links
  ['$TCH', 'WIN'], ['$TCH', 'CHU'], ['$TCH', 'BEL'], ['$FDC', 'YVR'], ['$FDC', 'DAW'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['YVR', 'TOF'], ['YVR', 'OKA'], ['YVR', 'HGW'], ['STA', 'TOF'], ['STA', 'OKA'], ['STA', 'HGW'], ['GRI', 'TOF'], ['GRI', 'OKA'],
  ['GRI', 'HGW'], ['CAP', 'TOF'], ['CAP', 'OKA'], ['CAP', 'HGW'], ['GRS', 'TOF'], ['GRS', 'OKA'], ['GRS', 'HGW'], ['VIC', 'WHI'],
  ['VIC', 'SSG'], ['VIC', 'OKA'], ['VIC', 'HGW'], ['BUT', 'WHI'], ['BUT', 'SSG'], ['BUT', 'OKA'], ['BUT', 'HGW'], ['ORC', 'WHI'],
  ['ORC', 'SSG'], ['ORC', 'OKA'], ['ORC', 'HGW'], ['TOF', 'WHI'], ['TOF', 'SSG'], ['TOF', 'OKA'], ['TOF', 'HGW'], ['WHI', 'OKA'],
  ['WHI', 'HGW'], ['SSG', 'OKA'], ['SSG', 'HGW'], ['OKA', 'HGW'], ['YYC', 'JAS'], ['YYC', 'MAL'], ['YYC', 'COL'], ['STP', 'JAS'],
  ['STP', 'MAL'], ['STP', 'COL'], ['DRU', 'JAS'], ['DRU', 'MAL'], ['DRU', 'COL'], ['DRU', 'BAN'], ['DRU', 'LLO'], ['DRU', 'MOR'],
  ['DRU', 'EML'], ['DRU', 'ICE'], ['CHU', 'WIN'], ['CHU', 'YEL'], ['CHU', 'DAW'], ['CHU', 'KLU'], ['CHU', 'NAH'], ['BEL', 'WIN'],
  ['BEL', 'YEL'], ['BEL', 'DAW'], ['BEL', 'KLU'], ['BEL', 'NAH'], ['WIN', 'YEL'], ['WIN', 'DAW'], ['WIN', 'KLU'], ['WIN', 'NAH'],
  ['YEL', 'DAW'], ['YEL', 'KLU'], ['NAH', 'DAW'], ['NAH', 'KLU'], ['YYZ', 'OTT'], ['YYZ', 'RID'], ['YYZ', 'ALG'], ['YYZ', 'THO'],
  ['CNT', 'OTT'], ['CNT', 'RID'], ['CNT', 'ALG'], ['CNT', 'THO'], ['STL', 'OTT'], ['STL', 'RID'], ['STL', 'ALG'], ['STL', 'THO'],
  ['DIS', 'OTT'], ['DIS', 'RID'], ['DIS', 'ALG'], ['DIS', 'THO'], ['ROM', 'OTT'], ['ROM', 'RID'], ['ROM', 'ALG'], ['ROM', 'THO'],
  ['HOC', 'OTT'], ['HOC', 'RID'], ['HOC', 'ALG'], ['HOC', 'THO'], ['NIA', 'OTT'], ['NIA', 'RID'], ['NIA', 'ALG'], ['NIA', 'THO'],
  ['NOL', 'OTT'], ['NOL', 'RID'], ['NOL', 'ALG'], ['NOL', 'THO'], ['OTT', 'TOB'], ['RID', 'TOB'], ['TOB', 'THO'], ['TOB', 'ALG'],
  ['TOB', 'NIA'], ['TOB', 'NOL'], ['YUL', 'TAD'], ['YUL', 'GAS'], ['OMT', 'TAD'], ['OMT', 'GAS'], ['MTR', 'TAD'], ['MTR', 'GAS'],
  ['BAG', 'TAD'], ['BAG', 'GAS'], ['TRE', 'TAD'], ['TRE', 'GAS'], ['QUE', 'GAS'], ['QUE', 'TRE'], ['FRO', 'GAS'], ['FRO', 'TRE'],
  ['MOT', 'GAS'], ['MOT', 'TRE'], ['CAR', 'GAS'], ['CAR', 'TRE'], ['TAD', 'GAS'], ['GRO', 'HFX'], ['GRO', 'PEG'], ['GRO', 'CAB'],
  ['GRO', 'FUN'], ['GRO', 'PEI'], ['STJ', 'HFX'], ['STJ', 'PEG'], ['STJ', 'CAB'], ['STJ', 'FUN'], ['STJ', 'PEI'], ['ICB', 'HFX'],
  ['ICB', 'PEG'], ['ICB', 'CAB'], ['ICB', 'FUN'], ['ICB', 'PEI'], ['HFX', 'CAB'], ['PEG', 'CAB'], ['FUN', 'CAB'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
