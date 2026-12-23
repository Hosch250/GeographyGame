// Ireland destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Dublin (DUB), Shannon (SNN) and Cork (ORK) are the airports; Irish Rail and Bus Éireann join the cities, and a rental car does the coast roads.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'IrelandDeck',
  title: 'Ireland',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.76, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  dublin: [
    ['DUB', 'Dublin Airport', 0.5, 3],
    ['TCD', 'Trinity College and the Book of Kells', 0.5, 2, 'am'],
    ['GUI', 'Guinness Storehouse', 0.5, 3],
    ['TBR', 'Temple Bar trad session', 0.5, 2, 'pm'],
    ['CAS', 'Dublin Castle', 0.5, 3],
    ['KIL', 'Kilmainham Gaol', 0.5, 2],
    ['JAM', 'Jameson Distillery', 0.5, 3],
    ['HOW', 'Howth cliff walk', 0.5, 3],
    ['PHX', 'Phoenix Park', 0.5, 2],
    ['EPI', 'EPIC emigration museum', 0.5, 3],
  ],
  east: [
    ['GLE', 'Glendalough', 1, 3],
    ['WIC', 'Wicklow Mountains', 1, 2],
    ['POW', 'Powerscourt', 0.5, 3],
    ['NEW', 'Newgrange', 1, 3],
    ['HIL', 'Hill of Tara', 0.5, 3],
    ['TRI', 'Trim Castle', 0.5, 2],
    ['KIK', 'Kilkenny Castle', 1, 3],
    ['WAT', 'Waterford Crystal', 1, 3],
    ['HOO', 'Hook Lighthouse', 1, 3],
  ],
  southwest: [
    ['SNN', 'Shannon Airport', 0.5, 3],
    ['ORK', 'Cork Airport', 0.5, 3],
    ['CRK', 'Cork\'s English Market', 0.5, 3, 'am'],
    ['BLA', 'Blarney Stone', 0.5, 3],
    ['COB', 'Cobh and the Titanic Experience', 1, 3],
    ['KIN', 'Kinsale', 1, 3],
    ['JMD', 'Jameson Midleton distillery', 0.5, 3],
    ['ROK', 'Rock of Cashel', 1, 3],
    ['KNP', 'Killarney National Park', 1, 3],
    ['RIN', 'Ring of Kerry', 1, 3],
    ['GAP', 'Gap of Dunloe', 1, 3],
    ['SKE', 'Skellig Michael', 1, 3],
    ['DIN', 'Dingle Peninsula', 1, 3],
    ['SLE', 'Slea Head Drive', 1, 3],
    ['BEA', 'Beara Peninsula', 1, 3],
    ['MIZ', 'Mizen Head', 1, 3],
  ],
  west: [
    ['CLI', 'Cliffs of Moher', 1, 3],
    ['BUR', 'The Burren', 1, 3],
    ['BUN', 'Bunratty Castle medieval banquet', 0.5, 2, 'pm'],
    ['DOO', 'Doolin trad music', 0.5, 2, 'pm'],
    ['GAL', 'Galway\'s Latin Quarter', 1, 3],
    ['ARA', 'Aran Islands', 1, 3],
    ['CON', 'Connemara', 1, 3],
    ['KYL', 'Kylemore Abbey', 1, 3],
    ['WES', 'Westport', 1, 3],
    ['CRO', 'Croagh Patrick', 1, 3],
    ['ACH', 'Achill Island', 1, 3],
  ],
  northwestAndTheMidlands: [
    ['SLI', 'Sligo and Benbulben', 1, 2],
    ['DON', 'Donegal\'s Slieve League', 1, 2],
    ['GVE', 'Glenveagh National Park', 1, 2],
    ['MAL', 'Malin Head', 1, 2],
    ['CLO', 'Clonmacnoise', 1, 2],
    ['BIR', 'Birr Castle', 1, 2],
  ],
  northernIreland: [
    ['BEL', 'Belfast\'s Titanic Quarter', 1, 3],
    ['MUR', 'Belfast murals', 0.5, 2],
    ['GCW', 'Giant\'s Causeway', 1, 3],
    ['CAR', 'Carrick-a-Rede Rope Bridge', 0.5, 2],
    ['DAR', 'Dark Hedges', 0.5, 2],
    ['BUS', 'Bushmills distillery', 0.5, 2],
    ['DER', 'Derry\'s walls', 1, 3],
    ['MOU', 'Mourne Mountains', 1, 2],
  ],
  experiences: [
    ['PUB', 'Pub with a pint', 0.5, 2, 'pm'],
    ['HUR', 'Hurling match', 0.5, 2],
  ],
  transport: [
    ['$IRL', 'Irish Rail', 0.5, 2],
    ['$CAR', 'Rental car', 0.5, 2],
    ['$FER', 'Island ferry', 0.5, 2],
    ['$BUS', 'Bus Éireann', 0.5, 2],
  ],
};

export const links = [
  // Dublin and the east
  ['DUB', 'TCD'], ['TCD', 'TBR'], ['TBR', 'CAS'], ['CAS', 'GUI'], ['GUI', 'KIL'], ['KIL', 'PHX'], ['PHX', 'JAM'],
  ['JAM', 'TBR'], ['HOW', 'DUB'], ['EPI', 'TCD'], ['GLE', 'WIC'], ['WIC', 'POW'], ['POW', 'DUB'], ['NEW', 'HIL'],
  ['HIL', 'TRI'], ['NEW', 'DUB'], ['KIK', 'GLE'], ['KIK', 'WAT'], ['WAT', 'HOO'], ['PUB', 'TBR'],
  // the southwest
  ['ORK', 'CRK'], ['CRK', 'BLA'], ['CRK', 'COB'], ['COB', 'JMD'], ['KIN', 'ORK'], ['ROK', 'KIK'], ['ROK', 'CRK'],
  ['KNP', 'GAP'], ['KNP', 'RIN'], ['RIN', 'SKE'], ['RIN', 'DIN'], ['DIN', 'SLE'], ['BEA', 'KNP'], ['MIZ', 'KIN'],
  ['BEA', 'MIZ'], ['CRK', 'KNP'], ['HUR', 'ROK'],
  // the west
  ['SNN', 'BUN'], ['BUN', 'CLI'], ['CLI', 'DOO'], ['DOO', 'BUR'], ['BUR', 'GAL'], ['GAL', 'ARA'], ['GAL', 'CON'],
  ['CON', 'KYL'], ['KYL', 'WES'], ['WES', 'CRO'], ['CRO', 'ACH'], ['DIN', 'SNN'], ['GAL', 'DUB'],
  // the northwest and the midlands
  ['SLI', 'WES'], ['SLI', 'DON'], ['DON', 'GVE'], ['GVE', 'MAL'], ['CLO', 'BIR'], ['CLO', 'GAL'], ['CLO', 'DUB'],
  // Northern Ireland
  ['BEL', 'MUR'], ['BEL', 'CAR'], ['CAR', 'GCW'], ['GCW', 'BUS'], ['GCW', 'DAR'], ['DER', 'MAL'], ['DER', 'GCW'],
  ['MOU', 'BEL'], ['BEL', 'DUB'],
  // transport
  ['$IRL', 'DUB'], ['$IRL', 'CRK'], ['$IRL', 'GAL'], ['$IRL', 'KIK'], ['$IRL', 'WAT'], ['$IRL', 'WES'],
  ['$IRL', 'SLI'], ['$IRL', 'BEL'], ['$CAR', 'RIN'], ['$CAR', 'DIN'], ['$CAR', 'CON'], ['$CAR', 'CLI'],
  ['$CAR', 'DON'], ['$CAR', 'GCW'], ['$CAR', 'BEA'], ['$FER', 'ARA'], ['$FER', 'SKE'], ['$FER', 'DOO'],
  ['$FER', 'ACH'], ['$BUS', 'DUB'], ['$BUS', 'SNN'], ['$BUS', 'GAL'], ['$BUS', 'CLI'], ['$BUS', 'KNP'],
  ['$BUS', 'DER'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
