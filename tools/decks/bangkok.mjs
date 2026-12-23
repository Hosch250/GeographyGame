// Bangkok destination deck (Grand Tour plan). City deck under Thailand. Not balanced yet.
// Day trips leave from Suvarnabhumi (BKK), Hua Lamphong or the southern bus terminal.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BangkokDeck',
  title: 'Bangkok',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.72, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  rattanakosinOldCity: [
    ['GPA', 'Grand Palace and the Emerald Buddha', 0.5, 3, 'am'],
    ['WPH', 'Wat Pho, the Reclining Buddha', 0.5, 3],
    ['MAS', 'Thai massage at Wat Pho', 0.5, 3],
    ['MUS', 'Museum Siam', 0.5, 3],
    ['NAT', 'National Museum', 0.5, 3],
    ['AMU', 'Amulet market', 0.5, 3],
    ['SAN', 'Sanam Luang and the City Pillar', 0.5, 3],
  ],
  thonburiAndTheRiver: [
    ['ARU', 'Wat Arun at sunset', 0.5, 3, 'pm'],
    ['KLO', 'Thonburi canal long-tail tour', 0.5, 3],
    ['RBA', 'Royal Barges Museum', 0.5, 3],
    ['ICS', 'Iconsiam', 0.5, 3],
    ['DCR', 'Chao Phraya dinner cruise', 0.5, 2, 'pm'],
    ['ASI', 'Asiatique night bazaar', 0.5, 3, 'pm'],
  ],
  banglamphu: [
    ['KSR', 'Khao San Road', 0.5, 2, 'pm'],
    ['GMO', 'Golden Mount (Wat Saket)', 0.5, 3],
    ['PRA', 'Phra Athit riverside', 0.5, 3],
    ['DEM', 'Democracy Monument and the Giant Swing', 0.5, 3],
  ],
  chinatown: [
    ['YAO', 'Yaowarat street food', 0.5, 3, 'pm'],
    ['GBU', 'Wat Traimit, the Golden Buddha', 0.5, 3],
    ['SAM', 'Sampeng Lane market', 0.5, 3],
    ['TAL', 'Talat Noi street art', 0.5, 3],
    ['FLO', 'Pak Khlong Talat flower market', 0.5, 3, 'am'],
  ],
  siamAndSukhumvit: [
    ['SIA', 'Siam Paragon and MBK', 0.5, 4],
    ['JTH', 'Jim Thompson House', 0.5, 4],
    ['ERA', 'Erawan Shrine', 0.5, 4],
    ['LUM', 'Lumphini Park monitor lizards', 0.5, 3],
    ['ROF', 'Rooftop bar at sunset', 0.5, 3, 'pm'],
    ['MUA', 'Muay Thai at Rajadamnern', 0.5, 3, 'pm'],
    ['TER', 'Terminal 21', 0.5, 4],
    ['BEN', 'Benjakitti Forest Park', 0.5, 4],
    ['SNA', 'Snake farm at the Red Cross', 0.5, 3],
    ['COO', 'Thai cooking class', 0.5, 3],
  ],
  northBangkok: [
    ['CHA', 'Chatuchak Weekend Market', 0.5, 3, 'am'],
    ['OTK', 'Or Tor Kor market', 0.5, 3],
    ['JOD', 'Jodd Fairs night market', 0.5, 2, 'pm'],
    ['MOC', 'MOCA, Museum of Contemporary Art', 0.5, 3],
    ['ANC', 'Ancient City (Muang Boran)', 1, 3],
  ],
  dayTrips: [
    ['AYU', 'Ayutthaya temples', 1, 4],
    ['DAM', 'Damnoen Saduak floating market', 0.5, 3, 'am'],
    ['MAE', 'Maeklong railway market', 0.5, 3],
    ['KAN', 'Kanchanaburi and the River Kwai bridge', 1, 4],
    ['ERW', 'Erawan Falls', 1, 3],
    ['KHA', 'Khao Yai National Park', 1, 3],
    ['PAT', 'Pattaya', 1, 3],
    ['KOS', 'Ko Samet', 1, 3],
    ['AMP', 'Amphawa fireflies', 0.5, 3, 'pm'],
    ['BKK', 'Suvarnabhumi Airport', 0.5, 4],
  ],
  transport: [
    ['$BTS', 'BTS Skytrain', 0.5, 3],
    ['$BOA', 'Chao Phraya Express boat', 0.5, 3],
    ['$TUK', 'Tuk-tuk', 0.5, 3],
    ['$TRN', 'Train from Hua Lamphong', 0.5, 3],
    ['$CAN', 'Saen Saep canal boat', 0.5, 3],
  ],
};

export const links = [
  // the old city and the river
  ['GPA', 'WPH'], ['GPA', 'SAN'], ['WPH', 'MAS'], ['MUS', 'WPH'], ['NAT', 'SAN'], ['AMU', 'NAT'], ['WPH', 'ARU'],
  ['ARU', 'KLO'], ['KLO', 'RBA'], ['ICS', 'TAL'], ['DCR', 'ASI'], ['ASI', 'ICS'], ['RBA', 'PRA'],
  // Banglamphu and Chinatown
  ['KSR', 'PRA'], ['KSR', 'DEM'], ['GMO', 'DEM'], ['SAN', 'PRA'], ['YAO', 'GBU'], ['GBU', 'SAM'], ['SAM', 'FLO'],
  ['FLO', 'WPH'], ['TAL', 'YAO'], ['GMO', 'YAO'],
  // Siam and Sukhumvit
  ['SIA', 'JTH'], ['SIA', 'ERA'], ['ERA', 'LUM'], ['LUM', 'SNA'], ['ROF', 'LUM'], ['MUA', 'DEM'], ['TER', 'BEN'],
  ['BEN', 'LUM'], ['COO', 'SIA'], ['ERA', 'TER'],
  // the north
  ['CHA', 'OTK'], ['JOD', 'ERA'], ['MOC', 'CHA'], ['ANC', 'BKK'],
  // day trips
  ['BKK', 'TER'], ['BKK', 'dayTrips'], ['AYU', 'CHA'], ['DAM', 'MAE'], ['MAE', 'AMP'], ['KAN', 'ERW'], ['KHA', 'AYU'],
  ['PAT', 'KOS'], ['KAN', 'DAM'],
  // transport
  ['$BTS', 'SIA'], ['$BTS', 'CHA'], ['$BTS', 'TER'], ['$BTS', 'ERA'], ['$BTS', 'ICS'], ['$BTS', 'MOC'],
  ['$BOA', 'WPH'], ['$BOA', 'ARU'], ['$BOA', 'PRA'], ['$BOA', 'FLO'], ['$BOA', 'ICS'], ['$BOA', 'ASI'],
  ['$BOA', 'TAL'], ['$TUK', 'GPA'], ['$TUK', 'KSR'], ['$TUK', 'YAO'], ['$TUK', 'GMO'], ['$TUK', 'SAN'],
  ['$TRN', 'GBU'], ['$TRN', 'AYU'], ['$TRN', 'KAN'], ['$TRN', 'MAE'], ['$TRN', 'PAT'], ['$CAN', 'GMO'],
  ['$CAN', 'SIA'], ['$CAN', 'JTH'], ['$CAN', 'BEN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
