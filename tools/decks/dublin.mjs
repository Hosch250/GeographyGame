// Dublin destination deck (Grand Tour plan). City deck under Ireland. Not balanced yet.
// Day trips leave from Heuston or Connolly station, or from Dublin Airport (DUA); the DART runs the coast from Howth to Dalkey.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'DublinDeck',
  title: 'Dublin',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.73, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  trinityAndGraftonStreet: [
    ['TCD', 'Trinity College and the Book of Kells', 0.5, 2, 'am'],
    ['LRM', 'The Long Room', 0.5, 2],
    ['GRA', 'Grafton Street buskers', 0.5, 2],
    ['STG', 'St Stephen\'s Green', 0.5, 3],
    ['LIT', 'Little Museum of Dublin', 0.5, 2],
    ['BEW', 'Bewley\'s café', 0.5, 2],
    ['NGI', 'National Gallery of Ireland', 0.5, 2],
    ['NMA', 'National Museum of Archaeology', 0.5, 2],
    ['MER', 'Merrion Square and the Oscar Wilde statue', 0.5, 2],
  ],
  templeBar: [
    ['TBR', 'Temple Bar pubs', 0.5, 2, 'pm'],
    ['TRA', 'Trad music session', 0.5, 3, 'pm'],
    ['HAP', 'Ha\'penny Bridge', 0.5, 2],
    ['FOO', 'Temple Bar food market', 0.5, 2, 'am'],
    ['IFI', 'Irish Film Institute', 0.5, 2],
  ],
  medievalDublin: [
    ['CAS', 'Dublin Castle', 0.5, 2],
    ['CHE', 'Chester Beatty Library', 0.5, 2],
    ['CCC', 'Christ Church Cathedral', 0.5, 2],
    ['DUB', 'Dublinia', 0.5, 2],
    ['SPC', 'St Patrick\'s Cathedral', 0.5, 2],
    ['MAR', 'Marsh\'s Library', 0.5, 2],
  ],
  liberties: [
    ['GUI', 'Guinness Storehouse', 0.5, 2],
    ['GRV', 'Gravity Bar pint', 0.5, 2, 'pm'],
    ['TEE', 'Teeling Distillery', 0.5, 2],
    ['ROE', 'Roe & Co distillery', 0.5, 2],
    ['KIL', 'Kilmainham Gaol', 0.5, 2],
    ['IMM', 'Irish Museum of Modern Art', 0.5, 2],
  ],
  northOfTheLiffey: [
    ['OCS', 'O\'Connell Street and the GPO', 0.5, 3],
    ['EPI', 'EPIC, the Irish Emigration Museum', 0.5, 2],
    ['JAM', 'Jameson Distillery Bow St', 0.5, 2],
    ['JJC', 'James Joyce Centre', 0.5, 2],
    ['WRI', 'Museum of Literature Ireland', 0.5, 1],
    ['ABB', 'Abbey Theatre play', 0.5, 2, 'pm'],
    ['GLA', 'Glasnevin Cemetery', 0.5, 2],
    ['CRO', 'Croke Park and hurling', 0.5, 2, 'pm'],
  ],
  phoenixPark: [
    ['PHX', 'Phoenix Park deer', 0.5, 2, 'am'],
    ['ZOO', 'Dublin Zoo', 0.5, 2],
    ['FAR', 'Farmleigh House', 0.5, 2],
  ],
  docklandsAndTheCoast: [
    ['SAM', 'Samuel Beckett Bridge and the Docklands', 0.5, 2],
    ['JJS', 'Jeanie Johnston famine ship', 0.5, 2],
    ['HOW', 'Howth cliff walk', 0.5, 2],
    ['HWF', 'Howth fish and chips', 0.5, 2, 'pm'],
    ['MAL', 'Malahide Castle', 0.5, 3],
    ['DLA', 'Dún Laoghaire pier', 0.5, 2],
    ['FTP', 'Forty Foot swim', 0.5, 2, 'am'],
    ['DAL', 'Dalkey', 0.5, 3],
    ['BUL', 'Bull Island', 0.5, 3],
  ],
  dayTrips: [
    ['GLE', 'Glendalough', 1, 3],
    ['WIC', 'Wicklow Mountains', 1, 2],
    ['POW', 'Powerscourt Gardens', 0.5, 3],
    ['NEW', 'Newgrange', 1, 2],
    ['KIK', 'Kilkenny', 1, 3],
    ['CLI', 'Cliffs of Moher', 1, 3],
    ['BEL', 'Belfast and the Titanic Quarter', 1, 3],
    ['GCW', 'Giant\'s Causeway', 1, 2],
    ['DUA', 'Dublin Airport', 0.5, 3],
  ],
  transport: [
    ['$DRT', 'DART coastal train', 0.5, 2],
    ['$LUA', 'Luas tram', 0.5, 2],
    ['$BUS', 'Dublin Bus', 0.5, 2],
    ['$IRL', 'Irish Rail from Heuston', 0.5, 2],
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
  ['$DRT', 'TCD'], ['$DRT', 'SAM'], ['$DRT', 'HOW'], ['$DRT', 'DLA'], ['$DRT', 'DAL'], ['$DRT', 'MAL'],
  ['$DRT', 'BUL'], ['$LUA', 'STG'], ['$LUA', 'OCS'], ['$LUA', 'JAM'], ['$LUA', 'KIL'], ['$LUA', 'GLA'],
  ['$BUS', 'DUA'], ['$BUS', 'OCS'], ['$BUS', 'GUI'], ['$BUS', 'PHX'], ['$BUS', 'GLE'], ['$IRL', 'KIL'],
  ['$IRL', 'KIK'], ['$IRL', 'CLI'], ['$IRL', 'BEL'], ['$IRL', 'OCS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
