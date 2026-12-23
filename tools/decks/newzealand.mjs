// New Zealand destination deck. Two islands joined by the Interislander ferry; the Northern Explorer and TranzAlpine
// trains are transport across the middle of each island. Multi-day walks (Abel Tasman, Routeburn) are cut to one day.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NewZealandDeck',
  title: 'New Zealand',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.75, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  auckland: [
    ['AKL', 'Auckland Airport', 0.5, 3],
    ['SKY', 'Sky Tower', 0.5, 3],
    ['VIA', 'Viaduct Harbour & Wynyard Quarter', 0.5, 3],
    ['AKM', 'Auckland War Memorial Museum & Domain', 0.5, 3],
  ],
  aucklandVolcanoes: [
    ['MTE', 'Maungawhau / Mount Eden', 0.5, 2],
    ['ONE', 'Maungakiekie / One Tree Hill', 0.5, 2],
  ],
  haurakiGulf: [
    ['WAI', 'Waiheke Island wineries', 0.5, 2],
    ['RAN', 'Rangitoto Island volcano walk', 0.5, 2],
  ],
  piha: [['PIH', 'Piha & the Waitākere Ranges', 0.5, 2]],
  northland: [
    ['BOI', 'Bay of Islands', 1, 2],
    ['WAP', 'Waipoua Forest (Tāne Mahuta)', 1, 2],
    ['CRE', 'Cape Reinga & Ninety Mile Beach', 1, 2],
  ],
  coromandel: [['HOT', 'Hot Water Beach & Cathedral Cove', 1, 2]],
  waikato: [
    ['HOB', 'Hobbiton Movie Set', 0.5, 2],
    ['WTO', 'Waitomo glowworm caves', 0.5, 2],
  ],
  rotorua: [
    ['ROT', 'Rotorua & Te Puia geysers', 0.5, 2],
    ['WAO', 'Wai-O-Tapu thermal wonderland', 0.5, 2],
    ['TAM', 'Tamaki Māori Village hāngī', 0.5, 2, 'pm'],
    ['RED', 'Redwoods Treewalk', 0.5, 2],
  ],
  taupo: [
    ['TAU', 'Lake Taupō & Huka Falls', 0.5, 2],
    ['TON', 'Tongariro Alpine Crossing', 1, 2],
  ],
  hawkesBay: [['NAP', "Napier Art Deco & Hawke's Bay wineries", 1, 2]],
  wellington: [
    ['WLG', 'Wellington Airport', 0.5, 3],
    ['TEP', 'Te Papa museum', 0.5, 3],
    ['CAB', 'Wellington Cable Car & Botanic Garden', 0.5, 2],
    ['CUB', 'Cuba Street', 0.5, 2],
  ],
  zealandia: [['ZEA', 'Zealandia ecosanctuary', 0.5, 2]],
  weta: [['WET', 'Wētā Workshop', 0.5, 2]],
  marlborough: [
    ['PIC', 'Picton & the Marlborough Sounds', 0.5, 2],
    ['MBW', 'Marlborough wineries (Blenheim)', 0.5, 2],
  ],
  kaikoura: [['KAI', 'Kaikōura whale watching', 1, 2]],
  abelTasman: [['ABE', 'Abel Tasman Coast Track', 1, 2]],
  christchurch: [
    ['CHC', 'Christchurch Airport', 0.5, 3],
    ['CHB', 'Christchurch Botanic Gardens & Avon punting', 0.5, 3],
    ['ANT', 'International Antarctic Centre', 0.5, 2],
  ],
  akaroa: [['AKA', 'Akaroa & Banks Peninsula', 1, 2]],
  westCoast: [
    ['PUN', 'Punakaiki Pancake Rocks', 0.5, 2],
    ['FRZ', 'Franz Josef Glacier heli-hike', 1, 2],
  ],
  matheson: [['LMA', 'Lake Matheson', 0.5, 2]],
  mtCook: [
    ['AOR', 'Aoraki/Mount Cook Hooker Valley', 1, 2],
    ['TEK', 'Lake Tekapo & Church of the Good Shepherd', 0.5, 2],
    ['DST', 'Mount John stargazing', 0.5, 2, 'pm'],
  ],
  wanaka: [['WAN', 'Wānaka & Roys Peak', 1, 2]],
  queenstown: [
    ['ZQN', 'Queenstown Airport', 0.5, 3],
    ['SKG', 'Skyline gondola & luge', 0.5, 2],
    ['BUN', 'Kawarau Bridge bungy', 0.5, 2],
    ['SHO', 'Shotover Jet', 0.5, 2],
    ['ARR', 'Arrowtown', 0.5, 2],
  ],
  glenorchy: [
    ['GLE', 'Glenorchy & Paradise', 0.5, 2],
    ['ROU', 'Routeburn Track day hike', 1, 2],
  ],
  fiordland: [
    ['MIL', 'Milford Sound cruise', 1, 2],
    ['DOU', 'Doubtful Sound', 1, 2],
    ['TEA', 'Te Anau glowworm caves', 0.5, 2, 'pm'],
  ],
  dunedin: [
    ['DUD', 'Dunedin & Larnach Castle', 0.5, 2],
    ['OTP', 'Otago Peninsula albatrosses & penguins', 0.5, 2, 'pm'],
  ],
  moeraki: [['MOE', 'Moeraki Boulders', 0.5, 2]],
  catlins: [['CAT', 'The Catlins', 1, 2]],
  stewart: [['STW', 'Stewart Island (Rakiura)', 1, 2]],
  transport: [
    ['$NE', 'Northern Explorer train (Auckland–Wellington)', 1, 3],
    ['$IF', 'Interislander ferry (Wellington–Picton)', 0.5, 3],
    ['$TA', 'TranzAlpine train (Christchurch–Greymouth)', 1, 2],
  ],
};

export const links = [
  // Auckland and its gulf
  ['auckland', 'aucklandVolcanoes'], ['haurakiGulf', 'VIA'], ['PIH', 'AKM'],
  // flights
  ['AKL', 'WLG'], ['AKL', 'CHC'], ['AKL', 'ZQN'], ['WLG', 'CHC'], ['WLG', 'ZQN'], ['CHC', 'ZQN'],
  // the north and the middle of the North Island
  ['BOI', 'VIA'], ['WAP', 'BOI'], ['CRE', 'BOI'], ['HOT', 'VIA'], ['HOT', 'HOB'],
  ['HOB', 'SKY'], ['WTO', 'SKY'], ['HOB', 'ROT'], ['WTO', 'ROT'], ['ROT', 'TAU'], ['WAO', 'TAU'], ['NAP', 'TAU'],
  ['$NE', 'auckland'], ['$NE', 'TON'], ['$NE', 'TEP'],
  // Wellington and across Cook Strait
  ['ZEA', 'CAB'], ['ZEA', 'TEP'], ['WET', 'WLG'], ['WET', 'TEP'], ['$IF', 'wellington'], ['$IF', 'marlborough'],
  ['marlborough', 'KAI'], ['marlborough', 'ABE'], ['ABE', 'PUN'], ['KAI', 'CHB'],
  // Canterbury and the West Coast
  ['AKA', 'CHB'], ['$TA', 'christchurch'], ['$TA', 'PUN'], ['PUN', 'FRZ'], ['FRZ', 'LMA'], ['LMA', 'WAN'],
  ['TEK', 'CHC'], ['TEK', 'WAN'], ['WAN', 'ARR'],
  // Queenstown, Fiordland and the south
  ['GLE', 'SKG'], ['MIL', 'ZQN'], ['TEA', 'SKG'], ['DUD', 'ZQN'], ['MOE', 'DUD'], ['MOE', 'CHB'],
  ['CAT', 'DUD'], ['STW', 'CAT'], ['STW', 'TEA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
