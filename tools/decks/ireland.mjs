// Ireland destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Dublin (DUB), Shannon (SNN) and Cork (ORK) are the airports; Irish Rail and Bus Éireann join the cities, and a rental car does the coast roads.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'IrelandDeck',
  title: 'Ireland',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.80, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  dublin: [
    ['DUB', 'Dublin Airport', 0.5, 2],
    ['TCD', 'Trinity College and the Book of Kells', 0.5, 1, 'am'],
    ['GUI', 'Guinness Storehouse', 0.5, 1],
    ['TBR', 'Temple Bar trad session', 0.5, 1, 'pm'],
    ['CAS', 'Dublin Castle', 0.5, 1],
    ['KIL', 'Kilmainham Gaol', 0.5, 1],
    ['JAM', 'Jameson Distillery', 0.5, 1],
    ['HOW', 'Howth cliff walk', 0.5, 1],
    ['PHX', 'Phoenix Park', 0.5, 1],
    ['EPI', 'EPIC emigration museum', 0.5, 1],
    ['LMD', 'Little Museum of Dublin', 0.5, 1],
  ],
  east: [
    ['GLE', 'Glendalough', 1, 1],
    ['WIC', 'Wicklow Mountains', 1, 1],
    ['POW', 'Powerscourt', 0.5, 1],
    ['NEW', 'Newgrange', 1, 1],
    ['HIL', 'Hill of Tara', 0.5, 1],
    ['TRI', 'Trim Castle', 0.5, 1],
    ['KIK', 'Kilkenny Castle', 1, 1],
    ['WAT', 'Waterford Crystal', 1, 1],
    ['HOO', 'Hook Lighthouse', 1, 1],
    ['INS', 'Irish National Stud', 0.5, 1],
  ],
  southwest: [
    ['SNN', 'Shannon Airport', 0.5, 2],
    ['ORK', 'Cork Airport', 0.5, 1],
    ['CRK', 'Cork\'s English Market', 0.5, 1, 'am'],
    ['BLA', 'Blarney Stone', 0.5, 2],
    ['COB', 'Cobh and the Titanic Experience', 1, 2],
    ['KIN', 'Kinsale', 1, 1],
    ['JMD', 'Jameson Midleton distillery', 0.5, 2],
    ['ROK', 'Rock of Cashel', 1, 2],
    ['KNP', 'Killarney National Park', 1, 2],
    ['RIN', 'Ring of Kerry', 1, 1],
    ['GAP', 'Gap of Dunloe', 1, 1],
    ['SKE', 'Skellig Michael', 1, 1],
    ['DIN', 'Dingle Peninsula', 1, 1],
    ['SLE', 'Slea Head Drive', 1, 1],
    ['BEA', 'Beara Peninsula', 1, 1],
    ['MIZ', 'Mizen Head', 1, 2],
    ['SPK', 'Spike Island', 0.5, 1],
    ['MUC', 'Muckross House', 0.5, 2],
    ['FOT', 'Fota Wildlife Park', 0.5, 2],
  ],
  west: [
    ['CLI', 'Cliffs of Moher', 1, 2],
    ['BUR', 'The Burren', 1, 1],
    ['BUN', 'Bunratty Castle medieval banquet', 0.5, 1, 'pm'],
    ['DOO', 'Doolin trad music', 0.5, 1, 'pm'],
    ['GAL', 'Galway\'s Latin Quarter', 1, 2],
    ['ARA', 'Aran Islands', 1, 2],
    ['CON', 'Connemara', 1, 2],
    ['KYL', 'Kylemore Abbey', 1, 1],
    ['WES', 'Westport', 1, 2],
    ['CRO', 'Croagh Patrick', 1, 1],
    ['ACH', 'Achill Island', 1, 2],
    ['DGO', 'Dunguaire and Galway Bay oysters', 0.5, 1],
    ['ASF', 'Ashford Castle, Cong', 0.5, 1],
  ],
  northwestAndTheMidlands: [
    ['SLI', 'Sligo and Benbulben', 1, 1],
    ['DON', 'Donegal\'s Slieve League', 1, 1],
    ['GVE', 'Glenveagh National Park', 1, 1],
    ['MAL', 'Malin Head', 1, 1],
    ['CLO', 'Clonmacnoise', 1, 1],
    ['BIR', 'Birr Castle', 1, 1],
  ],
  northernIreland: [
    ['BEL', 'Belfast\'s Titanic Quarter', 1, 1],
    ['MUR', 'Belfast murals', 0.5, 1],
    ['GCW', 'Giant\'s Causeway', 1, 1],
    ['CAR', 'Carrick-a-Rede Rope Bridge', 0.5, 1],
    ['DAR', 'Dark Hedges', 0.5, 1],
    ['BUS', 'Bushmills distillery', 0.5, 1],
    ['DER', 'Derry\'s walls', 1, 1],
    ['MOU', 'Mourne Mountains', 1, 1],
    ['CRG', 'Crumlin Road Gaol', 0.5, 1],
  ],
  experiences: [
    ['PUB', 'Pub with a pint', 0.5, 1, 'pm'],
    ['HUR', 'Hurling match', 0.5, 1],
  ],
  transport: [
    ['$CAR', 'Rental car', 0.5, 1],
    ['$FER', 'Island ferry', 0.5, 1],
    ['$BUS', 'Bus Éireann', 0.5, 1],
    ['$IRC', 'Irish Rail to Cork', 0.5, 2],
    ['$IRG', 'Irish Rail to Galway', 0.5, 2],
    ['$ENT', 'Enterprise to Belfast', 0.5, 2],
    ['$KTC', 'Kerry tour coach', 0.5, 1],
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
  ['$CAR', 'RIN'], ['$CAR', 'DIN'], ['$CAR', 'CON'], ['$CAR', 'CLI'],
  ['$CAR', 'DON'], ['$CAR', 'GCW'], ['$CAR', 'BEA'], ['$FER', 'ARA'], ['$FER', 'SKE'], ['$FER', 'DOO'],
  ['$FER', 'ACH'], ['$BUS', 'DUB'], ['$BUS', 'SNN'], ['$BUS', 'GAL'], ['$BUS', 'CLI'], ['$BUS', 'KNP'],
  ['$BUS', 'DER'],
  // retune: transport lines and new links
  ['$IRC', 'dublin'], ['$IRC', 'ORK'], ['$IRC', 'CRK'], ['$IRC', 'BLA'], ['$IRC', 'COB'], ['$IRC', 'KIN'], ['$IRC', 'JMD'],
  ['$IRC', 'SPK'], ['$IRC', 'FOT'], ['$IRG', 'dublin'], ['$IRG', 'west'], ['$ENT', 'dublin'], ['$ENT', 'northernIreland'], ['$KTC', 'KNP'],
  ['$KTC', 'RIN'], ['$KTC', 'DIN'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['RIN', 'ORK'], ['RIN', 'CRK'], ['RIN', 'BLA'], ['RIN', 'COB'], ['RIN', 'KIN'], ['RIN', 'JMD'], ['RIN', 'SPK'], ['RIN', 'FOT'],
  ['GAP', 'ORK'], ['GAP', 'CRK'], ['GAP', 'BLA'], ['GAP', 'COB'], ['GAP', 'KIN'], ['GAP', 'JMD'], ['GAP', 'SPK'], ['GAP', 'FOT'],
  ['SKE', 'ORK'], ['SKE', 'CRK'], ['SKE', 'BLA'], ['SKE', 'COB'], ['SKE', 'KIN'], ['SKE', 'JMD'], ['SKE', 'SPK'], ['SKE', 'FOT'],
  ['DIN', 'ORK'], ['DIN', 'CRK'], ['DIN', 'BLA'], ['DIN', 'COB'], ['DIN', 'KIN'], ['DIN', 'JMD'], ['DIN', 'SPK'], ['DIN', 'FOT'],
  ['SLE', 'ORK'], ['SLE', 'CRK'], ['SLE', 'BLA'], ['SLE', 'COB'], ['SLE', 'KIN'], ['SLE', 'JMD'], ['SLE', 'SPK'], ['SLE', 'FOT'],
  ['BEA', 'ORK'], ['BEA', 'CRK'], ['BEA', 'BLA'], ['BEA', 'COB'], ['BEA', 'KIN'], ['BEA', 'JMD'], ['BEA', 'SPK'], ['BEA', 'FOT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
