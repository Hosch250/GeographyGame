// Dublin destination deck (Grand Tour plan). City deck under Ireland. Not balanced yet.
// Day trips leave from Heuston or Connolly station, or from Dublin Airport (DUA); the DART runs the coast from Howth to Dalkey.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'DublinDeck',
  title: 'Dublin',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 1.04, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  trinityAndGraftonStreet: [
    ['TCD', 'Trinity College and the Book of Kells', 0.5, 2, 'am'],
    ['LRM', 'The Long Room', 0.5, 2],
    ['GRA', 'Grafton Street buskers', 0.5, 2],
    ['STG', 'St Stephen\'s Green', 0.5, 2],
    ['LIT', 'Little Museum of Dublin', 0.5, 2],
    ['BEW', 'Bewley\'s café', 0.5, 2],
    ['NGI', 'National Gallery of Ireland', 0.5, 2],
    ['NMA', 'National Museum of Archaeology', 0.5, 2],
    ['MER', 'Merrion Square and the Oscar Wilde statue', 0.5, 2],
  ],
  templeBar: [
    ['TBR', 'Temple Bar pubs', 0.5, 1, 'pm'],
    ['TRA', 'Trad music session', 0.5, 1, 'pm'],
    ['HAP', 'Ha\'penny Bridge', 0.5, 1],
    ['FOO', 'Temple Bar food market', 0.5, 1, 'am'],
    ['IFI', 'Irish Film Institute', 0.5, 1],
  ],
  medievalDublin: [
    ['CAS', 'Dublin Castle', 0.5, 2],
    ['CHE', 'Chester Beatty Library', 0.5, 2],
    ['CCC', 'Christ Church Cathedral', 0.5, 2],
    ['DUB', 'Dublinia', 0.5, 2],
    ['SPC', 'St Patrick\'s Cathedral', 0.5, 2],
    ['MAR', 'Marsh\'s Library', 0.5, 1],
  ],
  liberties: [
    ['GUI', 'Guinness Storehouse', 0.5, 2],
    ['GRV', 'Gravity Bar pint', 0.5, 1, 'pm'],
    ['TEE', 'Teeling Distillery', 0.5, 2],
    ['ROE', 'Roe & Co distillery', 0.5, 2],
    ['KIL', 'Kilmainham Gaol', 0.5, 2],
    ['IMM', 'Irish Museum of Modern Art', 0.5, 2],
  ],
  northOfTheLiffey: [
    ['OCS', 'O\'Connell Street and the GPO', 0.5, 2],
    ['EPI', 'EPIC, the Irish Emigration Museum', 0.5, 2],
    ['JAM', 'Jameson Distillery Bow St', 0.5, 2],
    ['JJC', 'James Joyce Centre', 0.5, 2],
    ['WRI', 'Museum of Literature Ireland', 0.5, 2],
    ['ABB', 'Abbey Theatre play', 0.5, 1, 'pm'],
    ['GLA', 'Glasnevin Cemetery', 0.5, 2],
    ['CRO', 'Croke Park and hurling', 0.5, 1, 'pm'],
    ['CNY', 'Connolly station', 0.5, 2],
  ],
  phoenixPark: [
    ['PHX', 'Phoenix Park deer', 0.5, 2, 'am'],
    ['ZOO', 'Dublin Zoo', 0.5, 1],
    ['FAR', 'Farmleigh House', 0.5, 1],
  ],
  docklandsAndTheCoast: [
    ['SAM', 'Samuel Beckett Bridge and the Docklands', 0.5, 2],
    ['JJS', 'Jeanie Johnston famine ship', 0.5, 2],
    ['HOW', 'Howth cliff walk', 0.5, 2],
    ['HWF', 'Howth fish and chips', 0.5, 1, 'pm'],
    ['MAL', 'Malahide Castle', 0.5, 2],
    ['DLA', 'Dún Laoghaire pier', 0.5, 2],
    ['FTP', 'Forty Foot swim', 0.5, 1, 'am'],
    ['DAL', 'Dalkey', 0.5, 2],
    ['BUL', 'Bull Island', 0.5, 2],
  ],
  dayTrips: [
    ['GLE', 'Glendalough', 1, 2],
    ['WIC', 'Wicklow Mountains', 1, 2],
    ['POW', 'Powerscourt Gardens', 0.5, 2],
    ['NEW', 'Newgrange', 1, 2],
    ['KIK', 'Kilkenny', 1, 2],
    ['CLI', 'Cliffs of Moher', 1, 2],
    ['BEL', 'Belfast and the Titanic Quarter', 1, 1],
    ['GCW', 'Giant\'s Causeway', 1, 1],
    ['DUA', 'Dublin Airport', 0.5, 1],
    ['CON', 'Connemara', 1, 1],
    ['GAL', 'Galway', 1, 2],
    ['ROC', 'Rock of Cashel', 1, 2],
    ['WAT', 'Waterford and the Greenway', 1, 2],
  ],
  boyne: [
    ['DRG', 'Drogheda', 0.5, 1],
  ],
  north: [
    ['SGM', 'St George\'s Market, Belfast', 0.5, 1],
    ['BSH', 'Old Bushmills Distillery', 0.5, 1],
  ],
  southEast: [
    ['KMM', 'Kilkenny\'s Medieval Mile', 0.5, 1],
    ['CAH', 'Cahir Castle', 0.5, 1],
    ['WCR', 'House of Waterford Crystal', 0.5, 1],
  ],
  west: [
    ['EYS', 'Eyre Square, Galway', 0.5, 1],
    ['DOO', 'Doolin', 0.5, 1],
  ],
  wicklow: [
    ['ENK', 'Enniskerry', 0.5, 1],
  ],
  transport: [
    ['$DRN', 'DART north', 0.5, 1],
    ['$DRS', 'DART south', 0.5, 1],
    ['$LUG', 'Luas green line', 0.5, 2],
    ['$LUR', 'Luas red line', 0.5, 2],
    ['$DBK', 'Dublin Bikes', 0.5, 2],
    ['$B13', 'Bus to Glasnevin', 0.5, 1],
    ['$AIR', 'Airlink bus', 0.5, 1],
    ['$GLB', 'St Kevin\'s bus to Glendalough', 0.5, 1],
    
    ['$IRK', 'Train south from Heuston', 0.5, 2],
    ['$IRG', 'Train west to Galway', 0.5, 2],
    ['$ENT', 'Enterprise train', 0.5, 1],
    ['$CWB', 'Bus to the Causeway', 0.5, 1],
    ['$BNB', 'Bus to Newgrange', 0.5, 1],
  ],
};

export const links = [
  // Trinity and Grafton Street
  ['TCD', 'LRM'], ['TCD', 'GRA'], ['GRA', 'STG'], ['STG', 'LIT'], ['GRA', 'BEW'], ['TCD', 'NGI'], ['NGI', 'MER'],
  ['NMA', 'STG'], ['MER', 'NMA'],
  // Temple Bar and medieval Dublin
  ['TBR', 'TRA'], ['TBR', 'HAP'], ['TBR', 'FOO'], ['TBR', 'IFI'], ['TBR', 'TCD'], ['CAS', 'CHE'], ['CAS', 'CCC'],
  ['CCC', 'DUB'], ['CCC', 'SPC'], ['SPC', 'MAR'], ['CAS', 'TBR'],
  // the Liberties and Phoenix Park
  ['GUI', 'GRV'], ['GUI', 'TEE'], ['TEE', 'ROE'], ['ROE', 'GUI'], ['KIL', 'IMM'], ['KIL', 'GUI'], ['SPC', 'TEE'],
  ['PHX', 'ZOO'], ['PHX', 'FAR'], ['PHX', 'KIL'],
  // north of the Liffey
  ['OCS', 'HAP'], ['OCS', 'JJC'], ['JJC', 'WRI'], ['OCS', 'ABB'], ['EPI', 'SAM'], ['JAM', 'PHX'], ['JAM', 'OCS'],
  ['GLA', 'OCS'], ['CRO', 'GLA'], ['STG', 'WRI'],
  // the docklands and the coast
  ['SAM', 'JJS'], ['SAM', 'TCD'], ['HOW', 'HWF'], ['MAL', 'DUA'], ['BUL', 'HOW'], ['DLA', 'FTP'], ['FTP', 'DAL'],
  // day trips
  ['DUA', 'OCS'], ['DUA', 'NEW'], ['DUA', 'BEL'], ['BEL', 'GCW'], ['GLE', 'WIC'], ['WIC', 'POW'], ['POW', 'DAL'],
  ['KIK', 'CLI'], ['KIK', 'GUI'],
  // transport
  // retune: transport lines and new links
  ['$DRN', 'SAM'], ['$DRN', 'JJS'], ['$DRN', 'BUL'], ['$DRN', 'HOW'], ['$DRN', 'HWF'], ['$DRN', 'MAL'], ['$DRS', 'TCD'],
  ['$DRS', 'MER'], ['$DRS', 'DLA'], ['$DRS', 'FTP'], ['$DRS', 'DAL'], ['$LUG', 'OCS'], ['$LUG', 'trinityAndGraftonStreet'], ['$LUR', 'OCS'],
  ['$LUR', 'JAM'], ['$LUR', 'liberties'], ['$LUR', 'phoenixPark'], ['$LUR', 'SAM'], ['$DBK', 'templeBar'], ['$DBK', 'medievalDublin'], ['$DBK', 'liberties'],
  ['$DBK', 'northOfTheLiffey'], ['$B13', 'OCS'], ['$B13', 'GLA'], ['$B13', 'CRO'], ['$AIR', 'DUA'], ['$AIR', 'OCS'], ['$AIR', 'TCD'],
  ['$GLB', 'STG'], ['$GLB', 'POW'], ['$GLB', 'WIC'], ['$GLB', 'GLE'], 
  ['$IRK', 'IMM'], ['$IRK', 'KIK'], ['$IRK', 'ROC'], ['$IRK', 'WAT'], ['$IRG', 'IMM'],
  ['$IRG', 'GAL'], ['$IRG', 'CLI'], ['$IRG', 'CON'],
  // retune: transport lines and new links
  ['DRG', 'NEW'], ['SGM', 'BEL'], ['BSH', 'GCW'], ['KMM', 'KIK'], ['CAH', 'ROC'], ['WCR', 'WAT'], ['$IRK', 'KMM'],
  ['$IRK', 'CAH'], ['$IRK', 'WCR'], ['EYS', 'GAL'], ['EYS', 'CON'], ['DOO', 'CLI'], ['$IRG', 'EYS'], ['$IRG', 'DOO'],
  ['ENK', 'WIC'], ['ENK', 'GLE'], ['ENK', 'POW'], ['$GLB', 'ENK'], ['$ENT', 'CNY'], ['$ENT', 'DRG'], ['$ENT', 'SGM'],
  ['$ENT', 'BEL'], ['$CWB', 'SGM'], ['$CWB', 'BSH'], ['$CWB', 'GCW'], ['$BNB', 'OCS'], ['$BNB', 'DRG'], ['$BNB', 'NEW'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['CON', 'GLE'], ['CON', 'WIC'], ['CON', 'POW'], ['CON', 'NEW'], ['CON', 'BEL'], ['CON', 'GCW'], ['CON', 'WAT'], ['GAL', 'GLE'],
  ['GAL', 'WIC'], ['GAL', 'POW'], ['GAL', 'NEW'], ['GAL', 'BEL'], ['GAL', 'GCW'], ['GAL', 'WAT'], ['CLI', 'GLE'], ['CLI', 'WIC'],
  ['CLI', 'POW'], ['CLI', 'NEW'], ['CLI', 'BEL'], ['CLI', 'GCW'], ['CLI', 'WAT'], ['BEL', 'GLE'], ['BEL', 'WIC'], ['BEL', 'POW'],
  ['BEL', 'KIK'], ['BEL', 'ROC'], ['BEL', 'WAT'], ['GCW', 'GLE'], ['GCW', 'WIC'], ['GCW', 'POW'], ['GCW', 'KIK'], ['GCW', 'ROC'],
  ['GCW', 'WAT'], ['ROC', 'NEW'], ['ROC', 'CON'], ['WAT', 'NEW'], ['KIK', 'NEW'], ['KIK', 'CON'], ['SGM', 'BSH'], ['KMM', 'CAH'],
  ['KMM', 'WCR'], ['CAH', 'WCR'], ['EYS', 'DOO'], ['DUA', 'GLE'], ['DUA', 'WIC'], ['DUA', 'NEW'], ['DUA', 'KIK'], ['DUA', 'CLI'],
  ['DUA', 'BEL'], ['DUA', 'GCW'], ['DUA', 'CON'], ['DUA', 'GAL'], ['DUA', 'ROC'], ['DUA', 'WAT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
