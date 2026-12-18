// Perth destination deck (Grand Tour plan). City deck under Australia. Not balanced yet.
// Day trips leave from Perth station for the train lines, Barrack Street and Fremantle jetties for Rottnest, or Perth Airport (PER).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PerthDeck',
  title: 'Perth',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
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
  ],
  beaches: [
    ['COT', 'Cottesloe Beach', 0.5, 2],
    ['CSS', 'Cottesloe sunset', 0.5, 2, 'pm'],
    ['SCA', 'Scarborough Beach', 0.5, 2],
    ['CIT', 'City Beach', 0.5, 2],
    ['HIL', 'Hillarys Boat Harbour and AQWA', 0.5, 2],
    ['TRI', 'Trigg surf', 0.5, 2, 'am'],
  ],
  fremantle: [
    ['FRE', 'Fremantle Markets', 0.5, 2],
    ['PRI', 'Fremantle Prison', 0.5, 2],
    ['ROU', 'Round House', 0.5, 2],
    ['SHI', 'Shipwreck Galleries', 0.5, 2],
    ['CAP', 'Cappuccino Strip', 0.5, 2],
    ['LBC', 'Little Creatures brewery', 0.5, 2, 'pm'],
    ['FIS', 'Fish and chips at Fishing Boat Harbour', 0.5, 2, 'pm'],
  ],
  rottnest: [
    ['ROT', 'Rottnest Island', 1, 2],
    ['QUO', 'Quokka selfie', 0.5, 2],
    ['ROS', 'Rottnest snorkel', 0.5, 2],
    ['ROB', 'Rottnest by bike', 0.5, 2],
  ],
  swanValleyAndTheHills: [
    ['SWV', 'Swan Valley wineries', 1, 2],
    ['CHO', 'Chocolate factory', 0.5, 2],
    ['CAV', 'Caversham Wildlife Park', 0.5, 2],
    ['KAL', 'Kalamunda', 0.5, 2],
    ['JOH', 'John Forrest National Park', 0.5, 2],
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
    ['HUT', 'Hutt Lagoon pink lake', 1, 2],
    ['NIN', 'Ningaloo', 1, 2],
    ['PER', 'Perth Airport', 0.5, 2],
  ],
  transport: [
    ['$TRA', 'Transperth train', 0.5, 2],
    ['$FER', 'Rottnest ferry', 0.5, 2],
    ['$CAT', 'Free CAT bus', 0.5, 2],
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
