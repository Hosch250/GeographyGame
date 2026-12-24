// Perth destination deck (Grand Tour plan). City deck under Australia. Not balanced yet.
// Day trips leave from Perth station for the train lines, Barrack Street and Fremantle jetties for Rottnest, or Perth Airport (PER).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PerthDeck',
  title: 'Perth',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.97, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  city: [
    ['KPK', 'Kings Park and Botanic Garden', 0.5, 2],
    ['KPS', 'Kings Park at sunset', 0.5, 2, 'pm'],
    ['ELI', 'Elizabeth Quay', 0.5, 2],
    ['BEL', 'Bell Tower', 0.5, 2],
    ['MUS', 'WA Museum Boola Bardip', 0.5, 2],
    ['AGW', 'Art Gallery of WA', 0.5, 2],
    ['NOR', 'Northbridge nightlife', 0.5, 2, 'pm'],
    ['LON', 'London Court', 0.5, 2],
    ['PEM', 'Perth Mint', 0.5, 2],
    ['SWA', 'Swan River cruise', 0.5, 2],
    ['ZOO', 'Perth Zoo', 0.5, 2],
    ['OPT', 'Optus Stadium AFL', 0.5, 2, 'pm'],
    ['MTL', 'Mount Lawley bars', 0.5, 2, 'pm'],
    ['STM', 'St Mary\'s Cathedral', 0.5, 2],
    ['HAY', 'Hay Street Mall', 0.5, 2],
    ['YAG', 'Yagan Square', 0.5, 2],
    ['GHG', 'Government House gardens', 0.5, 2],
    ['MAT', 'Matagarup Bridge', 0.5, 2],
    ['LEE', 'Leederville cafés', 0.5, 2],
    ['SUB', 'Subiaco markets', 0.5, 2],
    ['HEI', 'Heirisson Island kangaroos', 0.5, 2],
    ['DNA', 'DNA Tower, Kings Park', 0.5, 2],
    ['CHI', 'Perth Chinatown', 0.5, 2],
    ['PST', 'Perth station', 0.5, 2],
  ],
  beaches: [
    ['COT', 'Cottesloe Beach', 0.5, 2],
    ['CSS', 'Cottesloe sunset', 0.5, 1, 'pm'],
    ['SCA', 'Scarborough Beach', 0.5, 1],
    ['CIT', 'City Beach', 0.5, 2],
    ['HIL', 'Hillarys Boat Harbour and AQWA', 0.5, 2],
    ['TRI', 'Trigg surf', 0.5, 1, 'am'],
    ['AQW', 'AQWA aquarium', 0.5, 1],
    ['MUL', 'Mullaloo beach', 0.5, 1],
  ],
  fremantle: [
    ['FRE', 'Fremantle Markets', 0.5, 2],
    ['PRI', 'Fremantle Prison', 0.5, 2],
    ['ROU', 'Round House', 0.5, 2],
    ['SHI', 'Shipwreck Galleries', 0.5, 2],
    ['CAP', 'Cappuccino Strip', 0.5, 2],
    ['LBC', 'Little Creatures brewery', 0.5, 1, 'pm'],
    ['FIS', 'Fish and chips at Fishing Boat Harbour', 0.5, 1, 'pm'],
    ['MAR', 'WA Maritime Museum', 0.5, 2],
    ['BAT', 'Bathers Beach', 0.5, 2],
    ['ESP', 'Esplanade Park', 0.5, 2],
    ['FAC', 'Fremantle Arts Centre', 0.5, 2],
  ],
  rottnest: [
    ['ROT', 'Rottnest Island', 1, 1],
    ['QUO', 'Quokka selfie', 0.5, 1],
    ['ROS', 'Rottnest snorkel', 0.5, 1],
    ['ROB', 'Rottnest by bike', 0.5, 1],
  ],
  swanValleyAndTheHills: [
    ['SWV', 'Swan Valley wineries', 1, 1],
    ['CHO', 'Chocolate factory', 0.5, 1],
    ['CAV', 'Caversham Wildlife Park', 0.5, 1],
    ['KAL', 'Kalamunda', 0.5, 2],
    ['JOH', 'John Forrest National Park', 0.5, 1],
    ['GUI', 'Guildford antiques', 0.5, 1],
    ['FER', 'Feral Brewing', 0.5, 1],
  ],
  dayTrips: [
    ['PIN', 'The Pinnacles', 1, 2],
    ['LAN', 'Lancelin sandboarding', 1, 2],
    ['YAN', 'Yanchep koalas', 1, 2],
    ['WAV', 'Wave Rock', 1, 2],
    ['ROC', 'Rockingham dolphins', 1, 2],
    ['PEN', 'Penguin Island', 1, 2],
    ['MAN', 'Mandurah', 1, 2],
    ['BUS', 'Busselton Jetty', 1, 2],
    ['MRV', 'Margaret River', 1, 2],
    ['MRC', 'Margaret River caves', 1, 2],
    ['NAM', 'Nambung', 1, 2],
    ['HUT', 'Hutt Lagoon pink lake', 1, 1],
    ['NIN', 'Ningaloo', 1, 1],
    ['PER', 'Perth Airport', 0.5, 1],
  ],
  north: [
    ['CLS', 'Cervantes lobster shack', 0.5, 1],
    ['YLG', 'Yanchep Lagoon', 0.5, 1],
    ['KSW', 'Kalbarri Skywalk', 0.5, 1],
  ],
  south: [
    ['RFS', 'Rockingham foreshore', 0.5, 1],
    ['MDS', 'Mandurah station', 0.5, 1],
  ],
  southWest: [
    ['BFS', 'Busselton foreshore', 0.5, 1],
    ['MRT', 'Margaret River town', 0.5, 1],
  ],
  avon: [
    ['YRK', 'York', 0.5, 1],
  ],
  ningaloo: [
    ['EXM', 'Exmouth town', 0.5, 1],
  ],
  transport: [
    ['$FER', 'Rottnest ferry', 0.5, 1],
    ['$CAT', 'Free CAT bus', 0.5, 1],
    
    ['$FRL', 'Fremantle line', 0.5, 1],
    
    ['$AVB', 'Bus to the Wheatbelt', 0.5, 1],
    ['$PEN', 'Ferry to Penguin Island', 0.5, 1],
    ['$AIR', 'Airport line', 0.5, 1],
    ['$MAL', 'Mandurah line', 0.5, 1],
    ['$JOO', 'Yanchep line', 0.5, 1],
    ['$SWB', 'South West coach', 0.5, 1],
    ['$NTH', 'Coach up the coast', 0.5, 2],
    ['$FLT', 'Domestic flight', 0.5, 1],
  ],
};

export const links = [
  // the city
  ['KPK', 'KPS'], ['KPK', 'AGW'], ['AGW', 'MUS'], ['MUS', 'NOR'], ['NOR', 'MTL'], ['ELI', 'BEL'], ['BEL', 'SWA'],
  ['SWA', 'ELI'], ['ELI', 'LON'], ['LON', 'PEM'], ['PEM', 'AGW'], ['KPK', 'ELI'], ['SWA', 'ZOO'], ['OPT', 'SWA'],
  // the beaches
  ['CIT', 'COT'], ['COT', 'CSS'], ['CIT', 'SCA'], ['SCA', 'TRI'], ['TRI', 'HIL'], ['KPK', 'CIT'],
  // Fremantle
  ['FRE', 'CAP'], ['CAP', 'LBC'], ['LBC', 'FIS'], ['FIS', 'SHI'], ['SHI', 'ROU'], ['ROU', 'PRI'], ['PRI', 'FRE'],
  ['COT', 'FRE'],
  // Rottnest
  ['ROT', 'QUO'], ['ROT', 'ROS'], ['ROT', 'ROB'],
  // the Swan Valley and the hills
  ['SWV', 'CHO'], ['SWV', 'CAV'], ['CAV', 'JOH'], ['JOH', 'KAL'], ['KAL', 'PER'], ['PER', 'SWV'], ['OPT', 'PER'],
  // day trips
  ['HIL', 'YAN'], ['YAN', 'LAN'], ['LAN', 'PIN'], ['PIN', 'NAM'], ['NAM', 'HUT'], ['FRE', 'ROC'], ['ROC', 'PEN'],
  ['ROC', 'MAN'], ['MAN', 'BUS'], ['BUS', 'MRV'], ['MRV', 'MRC'], ['KAL', 'WAV'],
  // transport
  ['$FER', 'ELI'],
  ['$FER', 'FRE'], ['$FER', 'HIL'], ['$FER', 'ROT'], ['$CAT', 'ELI'], ['$CAT', 'NOR'], ['$CAT', 'BEL'],
  ['$CAT', 'KPK'], 
  // retune: transport lines and new links
  ['CLS', 'PIN'], ['CLS', 'NAM'], ['CLS', 'LAN'], ['YLG', 'YAN'], ['KSW', 'HUT'], ['RFS', 'ROC'], ['RFS', 'PEN'],
  ['MDS', 'MAN'], ['BFS', 'BUS'], ['MRT', 'MRV'], ['MRT', 'MRC'], ['YRK', 'WAV'], ['EXM', 'NIN'], 
  ['$FRL', 'PST'],
  ['$FRL', 'COT'], ['$FRL', 'FRE'], 
  ['$AVB', 'PST'], ['$AVB', 'YRK'], ['$AVB', 'WAV'], ['$PEN', 'RFS'], ['$PEN', 'PEN'], 
  ['$AIR', 'PST'], ['$AIR', 'PER'],
  // retune: transport lines and new links
  ['$MAL', 'PST'], ['$MAL', 'ELI'], ['$MAL', 'RFS'], ['$MAL', 'ROC'], ['$MAL', 'MDS'], ['$MAL', 'MAN'], ['$JOO', 'PST'],
  ['$JOO', 'SCA'], ['$JOO', 'YLG'], ['$JOO', 'YAN'], ['$SWB', 'ELI'], ['$SWB', 'BFS'], ['$SWB', 'BUS'], ['$SWB', 'MRT'],
  ['$SWB', 'MRV'], ['$SWB', 'MRC'], ['$NTH', 'PST'], ['$NTH', 'LAN'], ['$NTH', 'CLS'], ['$NTH', 'PIN'], ['$NTH', 'NAM'],
  ['$NTH', 'KSW'], ['$NTH', 'HUT'], ['$FLT', 'PER'], ['$FLT', 'KSW'], ['$FLT', 'EXM'], ['$FLT', 'NIN'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['NIN', 'PIN'], ['NIN', 'LAN'], ['NIN', 'YAN'], ['NIN', 'WAV'], ['NIN', 'ROC'], ['NIN', 'PEN'], ['NIN', 'MAN'], ['NIN', 'BUS'],
  ['NIN', 'MRV'], ['NIN', 'MRC'], ['NIN', 'NAM'], ['HUT', 'PIN'], ['HUT', 'LAN'], ['HUT', 'YAN'], ['HUT', 'WAV'], ['HUT', 'ROC'],
  ['HUT', 'PEN'], ['HUT', 'MAN'], ['HUT', 'BUS'], ['HUT', 'MRV'], ['HUT', 'MRC'], ['HUT', 'NAM'], ['MRV', 'PIN'], ['MRV', 'LAN'],
  ['MRV', 'YAN'], ['MRV', 'NAM'], ['MRV', 'WAV'], ['MRC', 'PIN'], ['MRC', 'LAN'], ['MRC', 'YAN'], ['MRC', 'NAM'], ['MRC', 'WAV'],
  ['BUS', 'PIN'], ['BUS', 'LAN'], ['BUS', 'YAN'], ['BUS', 'NAM'], ['BUS', 'WAV'], ['PER', 'PIN'], ['PER', 'LAN'], ['PER', 'YAN'],
  ['PER', 'WAV'], ['PER', 'ROC'], ['PER', 'PEN'], ['PER', 'MAN'], ['PER', 'BUS'], ['PER', 'MRV'], ['PER', 'MRC'], ['PER', 'NAM'],
  ['PER', 'HUT'], ['PER', 'NIN'], ['PER', 'SWV'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
