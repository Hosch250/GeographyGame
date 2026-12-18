// San Francisco destination deck (Grand Tour plan). City deck under the USA. Not balanced yet.
// Day trips leave from the Ferry Building for Sausalito and Angel Island, the Caltrain depot for the South Bay, or SFO.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SanfranciscoDeck',
  title: 'San Francisco',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 5.3 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  goldenGate: [
    ['GGB', 'Walk the Golden Gate Bridge', 0.5, 2],
    ['VIS', 'Golden Gate Bridge Welcome Center', 0.5, 2],
    ['BAT', 'Battery Spencer view', 0.5, 2, 'am'],
    ['CRF', 'Crissy Field', 0.5, 2],
    ['PFA', 'Palace of Fine Arts', 0.5, 2],
    ['PRE', 'The Presidio and the Tunnel Tops', 0.5, 2],
    ['BAK', 'Baker Beach', 0.5, 2],
    ['LEG', 'Legion of Honor', 0.5, 2],
    ['LAN', 'Lands End trail', 0.5, 2],
    ['SUT', 'Sutro Baths ruins', 0.5, 2, 'pm'],
  ],
  goldenGatePark: [
    ['DEY', 'de Young Museum', 0.5, 2],
    ['CAS', 'California Academy of Sciences', 0.5, 2],
    ['JTG', 'Japanese Tea Garden', 0.5, 2],
    ['CON', 'Conservatory of Flowers', 0.5, 2],
    ['OCB', 'Ocean Beach at sunset', 0.5, 1, 'pm'],
  ],
  waterfront: [
    ['ALC', 'Alcatraz', 0.5, 2],
    ['ANT', 'Alcatraz night tour', 0.5, 2, 'pm'],
    ['PNN', 'Pier 39 sea lions', 0.5, 2],
    ['FWH', 'Fisherman\'s Wharf chowder', 0.5, 2],
    ['GHI', 'Ghirardelli Square', 0.5, 2],
    ['EXP', 'Exploratorium', 0.5, 2],
    ['FBM', 'Ferry Building Marketplace', 0.5, 2, 'am'],
    ['MAR', 'Maritime park and Hyde Street Pier', 0.5, 2],
  ],
  northBeachAndChinatown: [
    ['CHN', 'Chinatown', 0.5, 2],
    ['DIM', 'Dim sum', 0.5, 2, 'am'],
    ['NOB', 'North Beach cafés', 0.5, 2],
    ['CLI', 'City Lights Bookstore', 0.5, 2],
    ['COI', 'Coit Tower', 0.5, 2],
    ['TEL', 'Telegraph Hill parrots', 0.5, 2],
    ['LOM', 'Lombard Street', 0.5, 2],
    ['GRC', 'Grace Cathedral', 0.5, 2],
    ['CCM', 'Cable Car Museum', 0.5, 2],
  ],
  downtownAndSoma: [
    ['USQ', 'Union Square', 0.5, 2],
    ['SFM', 'SFMOMA', 0.5, 2],
    ['YBG', 'Yerba Buena Gardens', 0.5, 2],
    ['ORA', 'Oracle Park game', 0.5, 1, 'pm'],
    ['CVC', 'City Hall', 0.5, 2],
    ['OPE', 'SF Opera', 0.5, 1, 'pm'],
  ],
  missionAndCastro: [
    ['MIS', 'Mission Dolores', 0.5, 2],
    ['DOL', 'Dolores Park', 0.5, 2],
    ['CLA', 'Clarion Alley murals', 0.5, 2],
    ['BUR', 'Mission burrito', 0.5, 2],
    ['CAT', 'Castro', 0.5, 2],
  ],
  haightAndTheHills: [
    ['HAI', 'Haight-Ashbury', 0.5, 2],
    ['PAI', 'Painted Ladies', 0.5, 1],
    ['TWP', 'Twin Peaks', 0.5, 1, 'pm'],
  ],
  dayTrips: [
    ['MUI', 'Muir Woods', 0.5, 2, 'am'],
    ['SAU', 'Sausalito', 0.5, 2],
    ['ANG', 'Angel Island', 1, 2],
    ['NAP', 'Napa Valley', 1, 2],
    ['SON', 'Sonoma', 1, 2],
    ['BER', 'Berkeley', 0.5, 2],
    ['HMC', 'Half Moon Bay', 1, 2],
    ['STA', 'Stanford and Silicon Valley', 1, 2],
    ['MON', 'Monterey and Carmel', 1, 2],
    ['PTR', 'Point Reyes', 1, 2],
    ['YOS', 'Yosemite', 1, 2],
    ['SFO', 'SFO Airport', 0.5, 2],
  ],
  transport: [
    ['$CCR', 'Cable car', 0.5, 2],
    ['$MUN', 'Muni streetcar', 0.5, 2],
    ['$BAR', 'BART', 0.5, 2],
    ['$FER', 'Ferry from the Ferry Building', 0.5, 2],
    ['$CAL', 'Caltrain', 0.5, 1],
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
  ['$CCR', 'USQ'], ['$CCR', 'CCM'], ['$CCR', 'GHI'], ['$CCR', 'LOM'], ['$CCR', 'FWH'], ['$CCR', 'GRC'],
  ['$MUN', 'FBM'], ['$MUN', 'FWH'], ['$MUN', 'CAT'], ['$MUN', 'CVC'], ['$MUN', 'HAI'], ['$MUN', 'OCB'],
  ['$BAR', 'CVC'], ['$BAR', 'MIS'], ['$BAR', 'USQ'], ['$BAR', 'BER'], ['$BAR', 'SFO'], ['$FER', 'FBM'],
  ['$FER', 'ALC'], ['$FER', 'SAU'], ['$FER', 'ANG'], ['$FER', 'BER'], ['$FER', 'PNN'], ['$CAL', 'SFO'],
  ['$CAL', 'STA'], ['$CAL', 'YBG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
