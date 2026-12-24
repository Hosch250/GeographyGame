// Hong Kong destination deck (Grand Tour plan). City deck under China. Not balanced yet.
// Day trips leave from the Central piers, the airport (HKG) or the Hung Hom and West Kowloon stations.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'HongkongDeck',
  title: 'Hong Kong',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 1.05, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  centralAndThePeak: [
    ['PEA', 'Victoria Peak', 0.5, 2],
    ['PTR', 'Peak Tram', 0.5, 2],
    ['LAN', 'Lan Kwai Fong nightlife', 0.5, 1, 'pm'],
    ['SOH', 'SoHo and the Mid-Levels escalator', 0.5, 2],
    ['TAI', 'Tai Kwun', 0.5, 2],
    ['PMQ', 'PMQ design studios', 0.5, 2],
    ['MAN', 'Man Mo Temple', 0.5, 2],
    ['HKP', 'Hong Kong Park and the aviary', 0.5, 2],
    ['IFC', 'IFC rooftop', 0.5, 1, 'pm'],
    ['ESC', 'Mid-Levels escalator', 0.5, 2],
  ],
  sheungWanAndTheWest: [
    ['DRY', 'Dried seafood street', 0.5, 1],
    ['KTO', 'Kennedy Town waterfront', 0.5, 1],
    ['HKU', 'HKU and the old campus', 0.5, 1],
  ],
  wanChaiAndCausewayBay: [
    ['WCH', 'Wan Chai markets', 0.5, 1],
    ['CBY', 'Causeway Bay shopping', 0.5, 1],
    ['HVR', 'Happy Valley races', 0.5, 1, 'pm'],
    ['VIC', 'Victoria Park', 0.5, 1],
    ['TIN', 'Tin Hau Temple', 0.5, 1],
    ['BLU', 'Blue House', 0.5, 2],
  ],
  southside: [
    ['ABE', 'Aberdeen sampan ride', 0.5, 1],
    ['OCP', 'Ocean Park', 1, 1],
    ['REP', 'Repulse Bay beach', 0.5, 1],
    ['STA', 'Stanley Market', 0.5, 1],
    ['DRA', 'Dragon\'s Back hike', 0.5, 1, 'am'],
    ['SHE', 'Shek O', 0.5, 1],
  ],
  tsimShaTsui: [
    ['AVE', 'Avenue of Stars', 0.5, 1],
    ['SYM', 'Symphony of Lights', 0.5, 1, 'pm'],
    ['MPL', 'M+ Museum', 0.5, 1],
    ['PAL', 'Hong Kong Palace Museum', 0.5, 1],
    ['PEN', 'Afternoon tea at the Peninsula', 0.5, 1, 'pm'],
    ['CHU', 'Chungking Mansions curry', 0.5, 1],
    ['KPK', 'Kowloon Park', 0.5, 1],
    ['HKM', 'Hong Kong Museum of History', 0.5, 2],
  ],
  mongKokAndYauMaTei: [
    ['TEM', 'Temple Street Night Market', 0.5, 1, 'pm'],
    ['LAD', 'Ladies\' Market', 0.5, 2],
    ['BIR', 'Bird Garden and the Flower Market', 0.5, 1, 'am'],
    ['GOL', 'Goldfish Market', 0.5, 2],
    ['DIM', 'Dim sum breakfast', 0.5, 1, 'am'],
    ['JAD', 'Jade Market', 0.5, 2],
    ['SSP', 'Sham Shui Po markets', 0.5, 2],
  ],
  newKowloon: [
    ['WTS', 'Wong Tai Sin Temple', 0.5, 1],
    ['CHI', 'Chi Lin Nunnery and Nan Lian Garden', 0.5, 2],
    ['WAL', 'Kowloon Walled City Park', 0.5, 1],
    ['LIO', 'Lion Rock hike', 0.5, 2],
  ],
  newTerritories: [
    ['SAI', 'Sai Kung seafood', 0.5, 1],
    ['GEO', 'Sai Kung geopark boat', 0.5, 1],
    ['TFB', 'Ten Thousand Buddhas Monastery', 0.5, 1],
    ['TAO', 'Tai O fishing village', 0.5, 1],
    ['BUD', 'Tian Tan Big Buddha', 0.5, 1],
    ['DIS', 'Hong Kong Disneyland', 1, 1],
    ['MAC', 'MacLehose Trail section', 1, 1],
    ['TLW', 'Tai Long Wan beaches', 1, 1],
    ['LTT', 'Lantau Peak hike', 1, 1],
    ['SZX', 'Shenzhen', 1, 1],
    ['GZH', 'Guangzhou', 1, 1],
    ['TPC', 'Tung Ping Chau', 1, 1],
  ],
  islandsAndBeyond: [
    ['LAM', 'Lamma Island', 1, 1],
    ['CHE', 'Cheung Chau', 1, 1],
    ['MCU', 'Macau', 1, 1],
    ['HKG', 'Hong Kong Airport', 0.5, 2],
    ['MUI', 'Mui Wo', 0.5, 1],
  ],
  transport: [
    ['$STF', 'Star Ferry', 0.5, 1],
    ['$DIN', 'Ding Ding tram', 0.5, 1],
    ['$NGP', 'Ngong Ping 360 cable car', 0.5, 1],
    ['$ISL', 'MTR Island line', 0.5, 2],
    ['$TWL', 'MTR Tsuen Wan line', 0.5, 2],
    ['$KTL', 'MTR Kwun Tong line', 0.5, 2],
    ['$SIL', 'MTR South Island line', 0.5, 2],
    ['$B6', 'Bus 6 to Stanley', 0.5, 2],
    ['$TCL', 'MTR Tung Chung line', 0.5, 2],
    ['$AEL', 'Airport Express', 0.5, 2],
    ['$EAL', 'MTR East Rail line', 0.5, 2],
    ['$XRL', 'High-speed rail to Guangzhou', 0.5, 2],
    ['$SKB', 'Bus to Sai Kung', 0.5, 2],
    ['$OIF', 'Outlying islands ferry', 0.5, 1],
    ['$TJT', 'TurboJET to Macau', 0.5, 1],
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
  ['$DIN', 'CBY'], ['$DIN', 'HVR'], 
  ['$NGP', 'BUD'], ['$NGP', 'HKG'],
  // retune: transport lines and new links
  ['$ISL', 'centralAndThePeak'], ['$ISL', 'sheungWanAndTheWest'], ['$ISL', 'wanChaiAndCausewayBay'], ['$TWL', 'centralAndThePeak'], ['$TWL', 'tsimShaTsui'], ['$TWL', 'mongKokAndYauMaTei'], ['$KTL', 'mongKokAndYauMaTei'],
  ['$KTL', 'newKowloon'], ['$SIL', 'wanChaiAndCausewayBay'], ['$SIL', 'ABE'], ['$SIL', 'OCP'], ['$B6', 'centralAndThePeak'], ['$B6', 'REP'], ['$B6', 'STA'],
  ['$B6', 'SHE'], ['$TCL', 'centralAndThePeak'], ['$TCL', 'DIS'], ['$TCL', 'BUD'], ['$TCL', 'TAO'], ['$TCL', 'LTT'], ['$AEL', 'IFC'],
  ['$AEL', 'HKG'], ['$EAL', 'newKowloon'], ['$EAL', 'TFB'], ['$EAL', 'SZX'], ['$EAL', 'TPC'], ['$XRL', 'tsimShaTsui'], ['$XRL', 'SZX'],
  ['$XRL', 'GZH'], ['$SKB', 'newKowloon'], ['$SKB', 'SAI'], ['$SKB', 'GEO'], ['$SKB', 'TLW'], ['$SKB', 'MAC'], ['$OIF', 'IFC'],
  ['$OIF', 'LAM'], ['$OIF', 'CHE'], ['$OIF', 'MUI'], ['$TJT', 'DRY'], ['$TJT', 'MCU'], ['$TJT', 'HKG'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['IFC', 'MAN'], ['HKP', 'IFC'], ['MAN', 'PEA'], ['IFC', 'PEA'], ['AVE', 'MPL'], ['PTR', 'SOH'], ['LAN', 'TAI'], ['MAN', 'PMQ'],
  ['HKP', 'WCH'], ['CBY', 'HKM'], ['AVE', 'KPK'], ['BUD', 'TFB'], ['DIS', 'HKG'], ['PEA', 'PTR'], ['LAN', 'SOH'], ['PMQ', 'TAI'],
  ['HKP', 'MAN'], ['CBY', 'WCH'], ['AVE', 'SYM'], ['MPL', 'PAL'], ['CHU', 'PEN'], ['KPK', 'TEM'], ['BUD', 'DIS'], ['MAC', 'TFB'],
  ['IFC', 'PTR'], ['AVE', 'HKM'], ['PEA', 'SOH'], ['LAN', 'PMQ'], ['MAN', 'TAI'], ['CBY', 'HVR'], ['MPL', 'SYM'], ['PAL', 'PEN'],
  ['CHU', 'KPK'], ['BIR', 'TEM'], ['LIO', 'MAC'], ['SAI', 'TFB'], ['GEO', 'TAO'], ['BUD', 'HKG'], ['HKP', 'PEA'], ['IFC', 'LAN'],
  ['HVR', 'WCH'], ['ABE', 'OCP'], ['CHU', 'HKM'], ['PTR', 'TAI'], ['PMQ', 'SOH'], ['CBY', 'VIC'], ['TIN', 'WCH'], ['ABE', 'REP'],
  ['DRA', 'STA'], ['AVE', 'PAL'], ['MPL', 'PEN'], ['KPK', 'SYM'], ['LAD', 'TEM'], ['BIR', 'GOL'], ['TAO', 'SAI'], ['TAO', 'TLW'],
  ['TAO', 'MAC'], ['TAO', 'TFB'], ['TAO', 'SZX'], ['TAO', 'GZH'], ['TAO', 'TPC'], ['BUD', 'SAI'], ['BUD', 'GEO'], ['BUD', 'TLW'],
  ['BUD', 'MAC'], ['BUD', 'SZX'], ['BUD', 'GZH'], ['BUD', 'TPC'], ['DIS', 'SAI'], ['DIS', 'GEO'], ['DIS', 'TLW'], ['DIS', 'MAC'],
  ['DIS', 'TFB'], ['DIS', 'SZX'], ['DIS', 'GZH'], ['DIS', 'TPC'], ['LTT', 'SAI'], ['LTT', 'GEO'], ['LTT', 'TLW'], ['LTT', 'MAC'],
  ['LTT', 'TFB'], ['LTT', 'SZX'], ['LTT', 'GZH'], ['LTT', 'TPC'], ['SZX', 'SAI'], ['SZX', 'GEO'], ['SZX', 'TLW'], ['SZX', 'MAC'],
  ['SZX', 'TPC'], ['GZH', 'SAI'], ['GZH', 'GEO'], ['GZH', 'TLW'], ['GZH', 'MAC'], ['GZH', 'TPC'], ['TPC', 'SAI'], ['TPC', 'GEO'],
  ['TPC', 'TLW'], ['TFB', 'TLW'], ['TFB', 'TPC'], ['TFB', 'GEO'], ['MCU', 'LAM'], ['MCU', 'CHE'], ['MCU', 'MUI'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
