// Perth destination deck (Grand Tour plan). City deck under Australia. Not balanced yet.
// Day trips leave from Perth station for the train lines, Barrack Street and Fremantle jetties for Rottnest, or Perth Airport (PER).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PerthDeck',
  title: 'Perth',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.75, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  city: [
    ['KPK', 'Kings Park and Botanic Garden', 0.5, 3],
    ['KPS', 'Kings Park at sunset', 0.5, 3, 'pm'],
    ['ELI', 'Elizabeth Quay', 0.5, 3],
    ['BEL', 'Bell Tower', 0.5, 3],
    ['MUS', 'WA Museum Boola Bardip', 0.5, 3],
    ['AGW', 'Art Gallery of WA', 0.5, 3],
    ['NOR', 'Northbridge nightlife', 0.5, 3, 'pm'],
    ['LON', 'London Court', 0.5, 3],
    ['PEM', 'Perth Mint', 0.5, 3],
    ['SWA', 'Swan River cruise', 0.5, 3],
    ['ZOO', 'Perth Zoo', 0.5, 3],
    ['OPT', 'Optus Stadium AFL', 0.5, 3, 'pm'],
    ['MTL', 'Mount Lawley bars', 0.5, 3, 'pm'],
  ],
  beaches: [
    ['COT', 'Cottesloe Beach', 0.5, 3],
    ['CSS', 'Cottesloe sunset', 0.5, 3, 'pm'],
    ['SCA', 'Scarborough Beach', 0.5, 3],
    ['CIT', 'City Beach', 0.5, 3],
    ['HIL', 'Hillarys Boat Harbour and AQWA', 0.5, 3],
    ['TRI', 'Trigg surf', 0.5, 2, 'am'],
  ],
  fremantle: [
    ['FRE', 'Fremantle Markets', 0.5, 3],
    ['PRI', 'Fremantle Prison', 0.5, 3],
    ['ROU', 'Round House', 0.5, 3],
    ['SHI', 'Shipwreck Galleries', 0.5, 3],
    ['CAP', 'Cappuccino Strip', 0.5, 3],
    ['LBC', 'Little Creatures brewery', 0.5, 3, 'pm'],
    ['FIS', 'Fish and chips at Fishing Boat Harbour', 0.5, 3, 'pm'],
  ],
  rottnest: [
    ['ROT', 'Rottnest Island', 1, 3],
    ['QUO', 'Quokka selfie', 0.5, 3],
    ['ROS', 'Rottnest snorkel', 0.5, 3],
    ['ROB', 'Rottnest by bike', 0.5, 3],
  ],
  swanValleyAndTheHills: [
    ['SWV', 'Swan Valley wineries', 1, 3],
    ['CHO', 'Chocolate factory', 0.5, 3],
    ['CAV', 'Caversham Wildlife Park', 0.5, 3],
    ['KAL', 'Kalamunda', 0.5, 3],
    ['JOH', 'John Forrest National Park', 0.5, 3],
  ],
  dayTrips: [
    ['PIN', 'The Pinnacles', 1, 3],
    ['LAN', 'Lancelin sandboarding', 1, 3],
    ['YAN', 'Yanchep koalas', 1, 3],
    ['WAV', 'Wave Rock', 1, 3],
    ['ROC', 'Rockingham dolphins', 1, 3],
    ['PEN', 'Penguin Island', 1, 3],
    ['MAN', 'Mandurah', 1, 3],
    ['BUS', 'Busselton Jetty', 1, 3],
    ['MRV', 'Margaret River', 1, 3],
    ['MRC', 'Margaret River caves', 1, 3],
    ['NAM', 'Nambung', 1, 3],
    ['HUT', 'Hutt Lagoon pink lake', 1, 3],
    ['NIN', 'Ningaloo', 1, 3],
    ['PER', 'Perth Airport', 0.5, 3],
  ],
  transport: [
    ['$TRA', 'Transperth train', 0.5, 3],
    ['$FER', 'Rottnest ferry', 0.5, 3],
    ['$CAT', 'Free CAT bus', 0.5, 3],
    ['$FLT', 'Flight to Exmouth', 0.5, 2],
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
  ['$TRA', 'ELI'], ['$TRA', 'FRE'], ['$TRA', 'MAN'], ['$TRA', 'SCA'], ['$TRA', 'PER'], ['$FER', 'ELI'],
  ['$FER', 'FRE'], ['$FER', 'HIL'], ['$FER', 'ROT'], ['$CAT', 'ELI'], ['$CAT', 'NOR'], ['$CAT', 'BEL'],
  ['$CAT', 'KPK'], ['$FLT', 'PER'], ['$FLT', 'NIN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
