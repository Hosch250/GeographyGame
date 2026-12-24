// New Zealand destination deck. Two islands joined by the Interislander ferry; the Northern Explorer and TranzAlpine
// trains are transport across the middle of each island. Multi-day walks (Abel Tasman, Routeburn) are cut to one day.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NewZealandDeck',
  title: 'New Zealand',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.80, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  auckland: [
    ['AKL', 'Auckland Airport', 0.5, 2],
    ['SKY', 'Sky Tower', 0.5, 2],
    ['VIA', 'Viaduct Harbour & Wynyard Quarter', 0.5, 2],
    ['AKM', 'Auckland War Memorial Museum & Domain', 0.5, 2],
    ['PON', 'Ponsonby food', 0.5, 2],
    ['DEV', 'Devonport ferry and Mount Victoria', 0.5, 2],
    ['AAG', 'Auckland Art Gallery', 0.5, 2],
    ['KEL', 'Kelly Tarlton\'s Sea Life', 0.5, 2],
    ['MIS', 'Mission Bay', 0.5, 2],
    ['KRD', 'Karangahape Road', 0.5, 2],
  ],
  aucklandVolcanoes: [
    ['MTE', 'Maungawhau / Mount Eden', 0.5, 2],
    ['ONE', 'Maungakiekie / One Tree Hill', 0.5, 2],
    ['NHT', 'North Head tunnels, Devonport', 0.5, 2],
  ],
  haurakiGulf: [
    ['WAI', 'Waiheke Island wineries', 0.5, 1],
    ['RAN', 'Rangitoto Island volcano walk', 0.5, 1],
    ['TIR', 'Tiritiri Matangi', 0.5, 1],
  ],
  piha: [
    ['PIH', 'Piha & the Waitākere Ranges', 0.5, 1],
    ['KRH', 'Karekare', 0.5, 1],
    ['MUR', 'Muriwai gannet colony', 0.5, 1],
  ],
  northland: [
    ['BOI', 'Bay of Islands', 1, 1],
    ['WAP', 'Waipoua Forest (Tāne Mahuta)', 1, 1],
    ['CRE', 'Cape Reinga & Ninety Mile Beach', 1, 1],
    ['WTG', 'Waitangi Treaty Grounds', 0.5, 1],
    ['RUS', 'Russell', 0.5, 1],
    ['KER', 'Kerikeri Stone Store', 0.5, 1],
  ],
  coromandel: [
    ['HOT', 'Hot Water Beach & Cathedral Cove', 1, 1],
    ['COR', 'Coromandel town & Driving Creek', 0.5, 1],
  ],
  waikato: [
    ['HOB', 'Hobbiton Movie Set', 0.5, 1],
    ['WTO', 'Waitomo glowworm caves', 0.5, 1],
    ['RAG', 'Raglan surf', 0.5, 1],
    ['HAM', 'Hamilton Gardens', 0.5, 1],
  ],
  rotorua: [
    ['ROT', 'Rotorua & Te Puia geysers', 0.5, 1],
    ['WAO', 'Wai-O-Tapu thermal wonderland', 0.5, 1],
    ['TAM', 'Tamaki Māori Village hāngī', 0.5, 1, 'pm'],
    ['RED', 'Redwoods Treewalk', 0.5, 1],
    ['WHK', 'Whakarewarewa living village', 0.5, 1],
    ['KUI', 'Kuirau Park', 0.5, 1],
    ['POL', 'Polynesian Spa', 0.5, 1],
    ['SKR', 'Skyline Rotorua luge', 0.5, 1],
  ],
  taupo: [
    ['TAU', 'Lake Taupō & Huka Falls', 0.5, 1],
    ['TON', 'Tongariro Alpine Crossing', 1, 1],
    ['CRA', 'Craters of the Moon', 0.5, 1],
    ['ORA', 'Orakei Korako', 0.5, 1],
  ],
  hawkesBay: [
    ['NAP', "Napier Art Deco & Hawke's Bay wineries", 1, 1],
    ['TEM', 'Te Mata Peak', 0.5, 1],
  ],
  wellington: [
    ['WLG', 'Wellington Airport', 0.5, 2],
    ['TEP', 'Te Papa museum', 0.5, 1],
    ['CAB', 'Wellington Cable Car & Botanic Garden', 0.5, 1],
    ['CUB', 'Cuba Street', 0.5, 1],
    ['MVL', 'Mount Victoria lookout', 0.5, 1],
    ['PRL', 'Parliament & the Beehive', 0.5, 1],
    ['ORI', 'Oriental Bay', 0.5, 1],
  ],
  zealandia: [['ZEA', 'Zealandia ecosanctuary', 0.5, 1]],
  weta: [['WET', 'Wētā Workshop', 0.5, 1]],
  marlborough: [
    ['PIC', 'Picton & the Marlborough Sounds', 0.5, 1],
    ['MBW', 'Marlborough wineries (Blenheim)', 0.5, 1],
    ['QCT', 'Queen Charlotte Track', 0.5, 1],
  ],
  kaikoura: [['KAI', 'Kaikōura whale watching', 1, 1]],
  abelTasman: [['ABE', 'Abel Tasman Coast Track', 1, 1]],
  christchurch: [
    ['CHC', 'Christchurch Airport', 0.5, 1],
    ['CHB', 'Christchurch Botanic Gardens & Avon punting', 0.5, 1],
    ['ANT', 'International Antarctic Centre', 0.5, 1],
    ['CGO', 'Christchurch Gondola', 0.5, 1],
    ['CMU', 'Canterbury Museum', 0.5, 1],
    ['NWB', 'New Brighton pier', 0.5, 1],
  ],
  akaroa: [['AKA', 'Akaroa & Banks Peninsula', 1, 1]],
  westCoast: [
    ['PUN', 'Punakaiki Pancake Rocks', 0.5, 1],
    ['FRZ', 'Franz Josef Glacier heli-hike', 1, 1],
    ['HOK', 'Hokitika Gorge', 0.5, 1],
  ],
  matheson: [['LMA', 'Lake Matheson', 0.5, 1]],
  mtCook: [
    ['AOR', 'Aoraki/Mount Cook Hooker Valley', 1, 1],
    ['TEK', 'Lake Tekapo & Church of the Good Shepherd', 0.5, 1],
    ['DST', 'Mount John stargazing', 0.5, 1, 'pm'],
    ['TGB', 'Tasman Glacier boat', 0.5, 1],
  ],
  wanaka: [
    ['WAN', 'Wānaka & Roys Peak', 1, 1],
    ['PUZ', 'Puzzling World', 0.5, 1],
    ['WTR', 'That Wānaka Tree', 0.5, 1],
  ],
  queenstown: [
    ['ZQN', 'Queenstown Airport', 0.5, 2],
    ['SKG', 'Skyline gondola & luge', 0.5, 2],
    ['BUN', 'Kawarau Bridge bungy', 0.5, 1],
    ['SHO', 'Shotover Jet', 0.5, 1],
    ['ARR', 'Arrowtown', 0.5, 2],
    ['EAR', 'TSS Earnslaw cruise', 0.5, 1],
    ['GIB', 'Gibbston Valley wineries', 0.5, 1],
    ['QTG', 'Queenstown Gardens', 0.5, 1],
    ['FGB', 'Fergburger', 0.5, 1],
  ],
  glenorchy: [
    ['GLE', 'Glenorchy & Paradise', 0.5, 1],
    ['ROU', 'Routeburn Track day hike', 1, 1],
  ],
  fiordland: [
    ['MIL', 'Milford Sound cruise', 1, 1],
    ['DOU', 'Doubtful Sound', 1, 1],
    ['TEA', 'Te Anau glowworm caves', 0.5, 1, 'pm'],
    ['KEP', 'Kepler Track day hike', 1, 1],
  ],
  dunedin: [
    ['DUD', 'Dunedin & Larnach Castle', 0.5, 1],
    ['OTP', 'Otago Peninsula albatrosses & penguins', 0.5, 1, 'pm'],
    ['BAS', 'Baldwin Street', 0.5, 1],
    ['TUN', 'Tunnel Beach', 0.5, 1],
    ['STC', 'St Clair beach', 0.5, 1],
    ['OTM', 'Otago Museum', 0.5, 1],
  ],
  moeraki: [['MOE', 'Moeraki Boulders', 0.5, 1]],
  catlins: [['CAT', 'The Catlins', 1, 1]],
  stewart: [['STW', 'Stewart Island (Rakiura)', 1, 1]],
  transport: [
    ['$NE', 'Northern Explorer train (Auckland–Wellington)', 1, 2],
    ['$IF', 'Interislander ferry (Wellington–Picton)', 0.5, 2],
    ['$TA', 'TranzAlpine train (Christchurch–Greymouth)', 1, 1],
    ['$ICM', 'InterCity coach to Milford', 0.5, 2],
    ['$FAQ', 'Flight Auckland–Queenstown', 0.5, 1],
    ['$CBI', 'Coach to the Bay of Islands', 0.5, 2],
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
  // retune: transport lines and new links
  ['$ICM', 'queenstown'], ['$ICM', 'fiordland'], ['$FAQ', 'AKL'], ['$FAQ', 'ZQN'], ['$CBI', 'auckland'], ['$CBI', 'northland'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
