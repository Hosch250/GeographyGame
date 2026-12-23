// Hong Kong destination deck (Grand Tour plan). City deck under China. Not balanced yet.
// Day trips leave from the Central piers, the airport (HKG) or the Hung Hom and West Kowloon stations.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HongkongDeck',
  title: 'Hong Kong',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.75, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  centralAndThePeak: [
    ['PEA', 'Victoria Peak', 0.5, 3],
    ['PTR', 'Peak Tram', 0.5, 3],
    ['LAN', 'Lan Kwai Fong nightlife', 0.5, 2, 'pm'],
    ['SOH', 'SoHo and the Mid-Levels escalator', 0.5, 3],
    ['TAI', 'Tai Kwun', 0.5, 2],
    ['PMQ', 'PMQ design studios', 0.5, 3],
    ['MAN', 'Man Mo Temple', 0.5, 3],
    ['HKP', 'Hong Kong Park and the aviary', 0.5, 3],
    ['IFC', 'IFC rooftop', 0.5, 2, 'pm'],
  ],
  sheungWanAndTheWest: [
    ['DRY', 'Dried seafood street', 0.5, 2],
    ['KTO', 'Kennedy Town waterfront', 0.5, 2],
    ['HKU', 'HKU and the old campus', 0.5, 2],
  ],
  wanChaiAndCausewayBay: [
    ['WCH', 'Wan Chai markets', 0.5, 3],
    ['CBY', 'Causeway Bay shopping', 0.5, 3],
    ['HVR', 'Happy Valley races', 0.5, 2, 'pm'],
    ['VIC', 'Victoria Park', 0.5, 2],
    ['TIN', 'Tin Hau Temple', 0.5, 2],
    ['BLU', 'Blue House', 0.5, 3],
  ],
  southside: [
    ['ABE', 'Aberdeen sampan ride', 0.5, 3],
    ['OCP', 'Ocean Park', 1, 3],
    ['REP', 'Repulse Bay beach', 0.5, 3],
    ['STA', 'Stanley Market', 0.5, 3],
    ['DRA', 'Dragon\'s Back hike', 0.5, 2, 'am'],
    ['SHE', 'Shek O', 0.5, 3],
  ],
  tsimShaTsui: [
    ['AVE', 'Avenue of Stars', 0.5, 3],
    ['SYM', 'Symphony of Lights', 0.5, 2, 'pm'],
    ['MPL', 'M+ Museum', 0.5, 3],
    ['PAL', 'Hong Kong Palace Museum', 0.5, 3],
    ['PEN', 'Afternoon tea at the Peninsula', 0.5, 2, 'pm'],
    ['CHU', 'Chungking Mansions curry', 0.5, 3],
    ['KPK', 'Kowloon Park', 0.5, 3],
    ['HKM', 'Hong Kong Museum of History', 0.5, 3],
  ],
  mongKokAndYauMaTei: [
    ['TEM', 'Temple Street Night Market', 0.5, 2, 'pm'],
    ['LAD', 'Ladies\' Market', 0.5, 2],
    ['BIR', 'Bird Garden and the Flower Market', 0.5, 2, 'am'],
    ['GOL', 'Goldfish Market', 0.5, 2],
    ['DIM', 'Dim sum breakfast', 0.5, 2, 'am'],
    ['JAD', 'Jade Market', 0.5, 3],
  ],
  newKowloon: [
    ['WTS', 'Wong Tai Sin Temple', 0.5, 3],
    ['CHI', 'Chi Lin Nunnery and Nan Lian Garden', 0.5, 2],
    ['WAL', 'Kowloon Walled City Park', 0.5, 2],
    ['LIO', 'Lion Rock hike', 0.5, 3],
  ],
  newTerritories: [
    ['SAI', 'Sai Kung seafood', 0.5, 3],
    ['GEO', 'Sai Kung geopark boat', 0.5, 3],
    ['TFB', 'Ten Thousand Buddhas Monastery', 0.5, 3],
    ['TAO', 'Tai O fishing village', 0.5, 3],
    ['BUD', 'Tian Tan Big Buddha', 0.5, 3],
    ['DIS', 'Hong Kong Disneyland', 1, 3],
    ['MAC', 'MacLehose Trail section', 1, 3],
  ],
  islandsAndBeyond: [
    ['LAM', 'Lamma Island', 1, 3],
    ['CHE', 'Cheung Chau', 1, 3],
    ['MCU', 'Macau', 1, 3],
    ['HKG', 'Hong Kong Airport', 0.5, 3],
  ],
  transport: [
    ['$STF', 'Star Ferry', 0.5, 2],
    ['$DIN', 'Ding Ding tram', 0.5, 3],
    ['$MTR', 'MTR', 0.5, 3],
    ['$NGP', 'Ngong Ping 360 cable car', 0.5, 2],
    ['$TUR', 'TurboJET ferry', 0.5, 3],
  ],
};

export const links = [
  // Central and the Peak
  ['PEA', 'PTR'], ['PTR', 'HKP'], ['HKP', 'IFC'], ['IFC', 'LAN'], ['LAN', 'SOH'], ['SOH', 'TAI'], ['TAI', 'PMQ'],
  ['PMQ', 'MAN'], ['MAN', 'DRY'], ['DRY', 'KTO'], ['KTO', 'HKU'],
  // Wan Chai, Causeway Bay and the south side
  ['WCH', 'BLU'], ['WCH', 'HKP'], ['CBY', 'VIC'], ['VIC', 'TIN'], ['HVR', 'CBY'], ['WCH', 'CBY'], ['ABE', 'OCP'],
  ['OCP', 'REP'], ['REP', 'STA'], ['STA', 'DRA'], ['DRA', 'SHE'], ['PEA', 'ABE'],
  // Kowloon
  ['CBY', 'HKM'], ['KPK', 'TEM'], ['LIO', 'BIR'], ['AVE', 'SYM'], ['AVE', 'PEN'], ['PEN', 'CHU'], ['CHU', 'KPK'],
  ['KPK', 'HKM'], ['MPL', 'PAL'], ['MPL', 'KPK'], ['TEM', 'JAD'], ['TEM', 'LAD'], ['LAD', 'GOL'], ['GOL', 'BIR'],
  ['DIM', 'TEM'], ['WTS', 'CHI'], ['CHI', 'WAL'], ['WTS', 'LIO'], ['WAL', 'LIO'],
  // the New Territories and the islands
  ['SAI', 'GEO'], ['MAC', 'LIO'], ['MAC', 'SAI'], ['HKG', 'MPL'], ['TFB', 'LIO'], ['TAO', 'BUD'], ['BUD', 'HKG'],
  ['DIS', 'HKG'], ['MAC', 'SAI'], ['LAM', 'CHE'], ['MCU', 'HKG'],
  // transport
  ['$STF', 'IFC'], ['$STF', 'AVE'], ['$STF', 'WCH'], ['$DIN', 'KTO'], ['$DIN', 'MAN'], ['$DIN', 'WCH'],
  ['$DIN', 'CBY'], ['$DIN', 'HVR'], ['$MTR', 'IFC'], ['$MTR', 'CBY'], ['$MTR', 'AVE'], ['$MTR', 'TEM'],
  ['$MTR', 'WTS'], ['$MTR', 'TFB'], ['$MTR', 'DIS'], ['$MTR', 'HKG'], ['$NGP', 'BUD'], ['$NGP', 'HKG'],
  ['$TUR', 'IFC'], ['$TUR', 'MCU'], ['$TUR', 'LAM'], ['$TUR', 'CHE'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['IFC', 'MAN'], ['HKP', 'IFC'], ['MAN', 'PEA'], ['IFC', 'PEA'], ['AVE', 'MPL'], ['PTR', 'SOH'], ['LAN', 'TAI'], ['MAN', 'PMQ'],
  ['HKP', 'WCH'], ['CBY', 'HKM'], ['AVE', 'KPK'], ['BUD', 'TFB'], ['DIS', 'HKG'], ['$MTR', 'IFC'], ['PEA', 'PTR'], ['LAN', 'SOH'],
  ['PMQ', 'TAI'], ['HKP', 'MAN'], ['CBY', 'WCH'], ['AVE', 'SYM'], ['MPL', 'PAL'], ['CHU', 'PEN'], ['KPK', 'TEM'], ['BUD', 'DIS'],
  ['MAC', 'TFB'], ['$MTR', 'HKG'], ['IFC', 'PTR'], ['AVE', 'HKM'], ['PEA', 'SOH'], ['LAN', 'PMQ'], ['MAN', 'TAI'], ['CBY', 'HVR'],
  ['MPL', 'SYM'], ['PAL', 'PEN'], ['CHU', 'KPK'], ['BIR', 'TEM'], ['LIO', 'MAC'], ['SAI', 'TFB'], ['GEO', 'TAO'], ['BUD', 'HKG'],
  ['$MTR', 'DIS'], ['HKP', 'PEA'], ['IFC', 'LAN'], ['HVR', 'WCH'], ['ABE', 'OCP'], ['CHU', 'HKM'], ['PTR', 'TAI'], ['PMQ', 'SOH'],
  ['CBY', 'VIC'], ['TIN', 'WCH'], ['ABE', 'REP'], ['DRA', 'STA'], ['AVE', 'PAL'], ['MPL', 'PEN'], ['KPK', 'SYM'], ['LAD', 'TEM'],
  ['BIR', 'GOL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
