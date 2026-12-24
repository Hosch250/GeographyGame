// San Francisco destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// Day trips leave from the Ferry Building for Sausalito and Angel Island, the Caltrain depot for the South Bay, or SFO.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SanfranciscoDeck',
  title: 'San Francisco',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 0.97, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  goldenGate: [
    ['GGB', 'Walk the Golden Gate Bridge', 0.5, 2],
    ['VIS', 'Golden Gate Bridge Welcome Center', 0.5, 2],
    ['BAT', 'Battery Spencer view', 0.5, 1, 'am'],
    ['CRF', 'Crissy Field', 0.5, 2],
    ['PFA', 'Palace of Fine Arts', 0.5, 2],
    ['PRE', 'The Presidio and the Tunnel Tops', 0.5, 2],
    ['BAK', 'Baker Beach', 0.5, 2],
    ['LEG', 'Legion of Honor', 0.5, 2],
    ['LAN', 'Lands End trail', 0.5, 2],
    ['SUT', 'Sutro Baths ruins', 0.5, 1, 'pm'],
    ['FPT', 'Fort Point', 0.5, 2],
  ],
  goldenGatePark: [
    ['DEY', 'de Young Museum', 0.5, 1],
    ['CAS', 'California Academy of Sciences', 0.5, 1],
    ['JTG', 'Japanese Tea Garden', 0.5, 1],
    ['CON', 'Conservatory of Flowers', 0.5, 1],
    ['OCB', 'Ocean Beach at sunset', 0.5, 1, 'pm'],
    ['STW', 'Stow Lake boats', 0.5, 1],
    ['BIS', 'Bison paddock', 0.5, 1],
  ],
  waterfront: [
    ['ALC', 'Alcatraz', 0.5, 2],
    ['ANT', 'Alcatraz night tour', 0.5, 1, 'pm'],
    ['PNN', 'Pier 39 sea lions', 0.5, 2],
    ['FWH', 'Fisherman\'s Wharf chowder', 0.5, 2],
    ['GHI', 'Ghirardelli Square', 0.5, 2],
    ['EXP', 'Exploratorium', 0.5, 2],
    ['FBM', 'Ferry Building Marketplace', 0.5, 1, 'am'],
    ['MAR', 'Maritime park and Hyde Street Pier', 0.5, 2],
    ['MEC', 'Musée Mécanique', 0.5, 2],
  ],
  northBeachAndChinatown: [
    ['CHN', 'Chinatown', 0.5, 2],
    ['DIM', 'Dim sum', 0.5, 1, 'am'],
    ['NOB', 'North Beach cafés', 0.5, 2],
    ['CLI', 'City Lights Bookstore', 0.5, 2],
    ['COI', 'Coit Tower', 0.5, 2],
    ['TEL', 'Telegraph Hill parrots', 0.5, 2],
    ['LOM', 'Lombard Street', 0.5, 2],
    ['GRC', 'Grace Cathedral', 0.5, 2],
    ['CCM', 'Cable Car Museum', 0.5, 2],
    ['VES', 'Vesuvio Café', 0.5, 2],
  ],
  downtownAndSoma: [
    ['USQ', 'Union Square', 0.5, 2],
    ['SFM', 'SFMOMA', 0.5, 2],
    ['YBG', 'Yerba Buena Gardens', 0.5, 2],
    ['ORA', 'Oracle Park game', 0.5, 1, 'pm'],
    ['CVC', 'City Hall', 0.5, 2],
    ['OPE', 'SF Opera', 0.5, 1, 'pm'],
    ['SFP', 'Salesforce Park', 0.5, 2],
    ['AAM', 'Asian Art Museum', 0.5, 2],
  ],
  missionAndCastro: [
    ['MIS', 'Mission Dolores', 0.5, 1],
    ['DOL', 'Dolores Park', 0.5, 1],
    ['CLA', 'Clarion Alley murals', 0.5, 1],
    ['BUR', 'Mission burrito', 0.5, 1],
    ['CAT', 'Castro', 0.5, 2],
    ['BAL', 'Balmy Alley murals', 0.5, 1],
    ['TAR', 'Tartine Bakery', 0.5, 1],
    ['CTH', 'Castro Theatre', 0.5, 1],
  ],
  haightAndTheHills: [
    ['HAI', 'Haight-Ashbury', 0.5, 1],
    ['PAI', 'Painted Ladies', 0.5, 1],
    ['TWP', 'Twin Peaks', 0.5, 1, 'pm'],
    ['AMO', 'Amoeba Records', 0.5, 1],
    ['JPT', 'Japantown', 0.5, 1],
  ],
  dayTrips: [
    ['MUI', 'Muir Woods', 0.5, 1, 'am'],
    ['SAU', 'Sausalito', 0.5, 1],
    ['ANG', 'Angel Island', 1, 1],
    ['NAP', 'Napa Valley', 1, 1],
    ['SON', 'Sonoma', 1, 1],
    ['BER', 'Berkeley', 0.5, 1],
    ['HMC', 'Half Moon Bay', 1, 1],
    ['STA', 'Stanford and Silicon Valley', 1, 1],
    ['MON', 'Monterey and Carmel', 1, 1],
    ['PTR', 'Point Reyes', 1, 1],
    ['YOS', 'Yosemite', 1, 1],
    ['SFO', 'SFO Airport', 0.5, 1],
    ['TIB', 'Tiburon', 0.5, 1],
    ['BIG', 'Big Sur', 1, 1],
    ['TAH', 'Lake Tahoe', 1, 1],
    ['SCZ', 'Santa Cruz', 1, 1],
  ],
  wineCountry: [
    ['OXB', 'Oxbow Public Market, Napa', 0.5, 1],
    ['SPZ', 'Sonoma Plaza', 0.5, 1],
  ],
  transport: [
    ['$CCR', 'Cable car', 0.5, 2],
    ['$MKT', 'F Market streetcar', 0.5, 2],
    ['$NJ', 'N Judah', 0.5, 2],
    ['$B28', 'Bus 28 to the bridge', 0.5, 2],
    ['$BRT', 'BART', 0.5, 2],
    ['$CAL', 'Caltrain', 0.5, 1],
    ['$FER', 'Golden Gate ferry', 0.5, 2],
    ['$MWS', 'Muir Woods shuttle', 0.5, 1],
    ['$PTR', 'Drive to Point Reyes', 0.5, 2],
    ['$NAP', 'Ferry and bus to Napa', 0.5, 2],
    ['$HW1', 'Drive down Highway 1', 0.5, 1],
    ['$YOS', 'Amtrak to Yosemite', 0.5, 1],
    ['$TAH', 'Amtrak to Truckee', 0.5, 1],
  ],
};

export const links = [
  // the Golden Gate
  ['GGB', 'VIS'], ['GGB', 'BAT'], ['VIS', 'CRF'], ['CRF', 'PFA'], ['PFA', 'PRE'], ['PRE', 'BAK'], ['BAK', 'LEG'],
  ['LEG', 'LAN'], ['LAN', 'SUT'],
  // Golden Gate Park
  ['DEY', 'CAS'], ['CAS', 'JTG'], ['DEY', 'CON'], ['SUT', 'OCB'], ['OCB', 'JTG'],
  // the waterfront
  ['FBM', 'EXP'], ['EXP', 'PNN'], ['PNN', 'FWH'], ['FWH', 'GHI'], ['GHI', 'MAR'], ['ALC', 'ANT'], ['MAR', 'CRF'],
  // North Beach and Chinatown
  ['CHN', 'DIM'], ['CHN', 'NOB'], ['NOB', 'CLI'], ['NOB', 'COI'], ['COI', 'TEL'], ['TEL', 'EXP'], ['LOM', 'NOB'],
  ['LOM', 'GHI'], ['GRC', 'CCM'], ['CCM', 'CHN'],
  // downtown and SoMa
  ['USQ', 'CHN'], ['USQ', 'SFM'], ['SFM', 'YBG'], ['YBG', 'ORA'], ['CVC', 'OPE'], ['USQ', 'CVC'], ['FBM', 'USQ'],
  // the Mission and the Castro
  ['MIS', 'DOL'], ['DOL', 'CLA'], ['CLA', 'BUR'], ['DOL', 'CAT'],
  // the Haight and the hills
  ['HAI', 'PAI'], ['HAI', 'TWP'], ['TWP', 'CAT'], ['HAI', 'CON'], ['PAI', 'CVC'],
  // day trips
  ['BAT', 'SAU'], ['SAU', 'MUI'], ['MUI', 'PTR'], ['SAU', 'NAP'], ['NAP', 'SON'], ['SFO', 'HMC'], ['SFO', 'STA'],
  ['STA', 'MON'], ['PTR', 'SON'], ['BER', 'NAP'],
  // transport
  // retune: transport lines and new links
  ['$CCR', 'downtownAndSoma'], ['$CCR', 'northBeachAndChinatown'], ['$CCR', 'waterfront'], ['$MKT', 'waterfront'], ['$MKT', 'downtownAndSoma'], ['$MKT', 'CAT'], ['$MKT', 'CTH'],
  ['$NJ', 'downtownAndSoma'], ['$NJ', 'haightAndTheHills'], ['$NJ', 'goldenGatePark'], ['$B28', 'goldenGate'], ['$B28', 'goldenGatePark'], ['$BRT', 'downtownAndSoma'], ['$BRT', 'missionAndCastro'],
  ['$BRT', 'BER'], ['$BRT', 'SFO'], ['$CAL', 'downtownAndSoma'], ['$CAL', 'STA'], ['$CAL', 'SCZ'], ['$FER', 'waterfront'], ['$FER', 'SAU'],
  ['$FER', 'TIB'], ['$FER', 'ANG'], ['$FER', 'BER'], ['$MWS', 'SAU'], ['$MWS', 'MUI'], ['$PTR', 'goldenGate'], ['$PTR', 'PTR'],
  ['$NAP', 'waterfront'], ['$NAP', 'NAP'], ['$NAP', 'SON'], ['$HW1', 'SFO'], ['$HW1', 'HMC'], ['$HW1', 'SCZ'], ['$HW1', 'MON'],
  ['$HW1', 'BIG'], ['$YOS', 'BER'], ['$YOS', 'YOS'], ['$TAH', 'BER'], ['$TAH', 'TAH'],
  // retune: transport lines and new links
  ['OXB', 'NAP'], ['SPZ', 'SON'], ['$NAP', 'OXB'], ['$NAP', 'SPZ'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MUI', 'BER'], ['MUI', 'HMC'], ['MUI', 'STA'], ['MUI', 'SCZ'], ['MUI', 'SFO'], ['MUI', 'MON'], ['MUI', 'BIG'], ['MUI', 'YOS'],
  ['MUI', 'TAH'], ['SAU', 'BER'], ['SAU', 'HMC'], ['SAU', 'STA'], ['SAU', 'SCZ'], ['SAU', 'SFO'], ['SAU', 'MON'], ['SAU', 'BIG'],
  ['SAU', 'YOS'], ['SAU', 'TAH'], ['TIB', 'BER'], ['TIB', 'HMC'], ['TIB', 'STA'], ['TIB', 'SCZ'], ['TIB', 'SFO'], ['TIB', 'MON'],
  ['TIB', 'BIG'], ['TIB', 'YOS'], ['TIB', 'TAH'], ['PTR', 'BER'], ['PTR', 'HMC'], ['PTR', 'STA'], ['PTR', 'SCZ'], ['PTR', 'SFO'],
  ['PTR', 'MON'], ['PTR', 'BIG'], ['PTR', 'YOS'], ['PTR', 'TAH'], ['ANG', 'BER'], ['ANG', 'HMC'], ['ANG', 'STA'], ['ANG', 'SCZ'],
  ['ANG', 'SFO'], ['ANG', 'MON'], ['ANG', 'BIG'], ['ANG', 'YOS'], ['ANG', 'TAH'], ['NAP', 'HMC'], ['NAP', 'STA'], ['NAP', 'SCZ'],
  ['NAP', 'SFO'], ['NAP', 'MON'], ['NAP', 'BIG'], ['NAP', 'YOS'], ['NAP', 'TAH'], ['SON', 'HMC'], ['SON', 'STA'], ['SON', 'SCZ'],
  ['SON', 'SFO'], ['SON', 'MON'], ['SON', 'BIG'], ['SON', 'YOS'], ['SON', 'TAH'], ['BER', 'MON'], ['BER', 'BIG'], ['BER', 'YOS'],
  ['BER', 'TAH'], ['HMC', 'YOS'], ['HMC', 'TAH'], ['STA', 'YOS'], ['STA', 'TAH'], ['SCZ', 'YOS'], ['SCZ', 'TAH'], ['SFO', 'YOS'],
  ['SFO', 'TAH'], ['MON', 'YOS'], ['MON', 'TAH'], ['BIG', 'YOS'], ['BIG', 'TAH'], ['YOS', 'TAH'], ['MUI', 'ANG'], ['MUI', 'NAP'],
  ['MUI', 'SON'], ['SAU', 'NAP'], ['SAU', 'SON'], ['SAU', 'PTR'], ['TIB', 'NAP'], ['TIB', 'SON'], ['TIB', 'PTR'], ['BER', 'NAP'],
  ['BER', 'SON'], ['BER', 'HMC'], ['BER', 'STA'], ['BER', 'SCZ'], ['SFO', 'MON'], ['SFO', 'BIG'], ['SFO', 'SCZ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
