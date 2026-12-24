// Bangkok destination deck (Grand Tour plan). City deck under Thailand. Not balanced yet.
// Day trips leave from Suvarnabhumi (BKK), Hua Lamphong or the southern bus terminal.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BangkokDeck',
  title: 'Bangkok',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.99, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  rattanakosinOldCity: [
    ['GPA', 'Grand Palace and the Emerald Buddha', 0.5, 1, 'am'],
    ['WPH', 'Wat Pho, the Reclining Buddha', 0.5, 2],
    ['MAS', 'Thai massage at Wat Pho', 0.5, 2],
    ['MUS', 'Museum Siam', 0.5, 2],
    ['NAT', 'National Museum', 0.5, 2],
    ['AMU', 'Amulet market', 0.5, 2],
    ['SAN', 'Sanam Luang and the City Pillar', 0.5, 2],
    ['WSU', 'Wat Suthat and the Giant Swing', 0.5, 2],
  ],
  thonburiAndTheRiver: [
    ['ARU', 'Wat Arun at sunset', 0.5, 1, 'pm'],
    ['KLO', 'Thonburi canal long-tail tour', 0.5, 1],
    ['RBA', 'Royal Barges Museum', 0.5, 2],
    ['ICS', 'Iconsiam', 0.5, 2],
    ['DCR', 'Chao Phraya dinner cruise', 0.5, 1, 'pm'],
    ['ASI', 'Asiatique night bazaar', 0.5, 1, 'pm'],
    ['WRK', 'Wat Rakhang', 0.5, 1],
    ['KCH', 'Khlong Bang Luang artist house', 0.5, 2],
  ],
  banglamphu: [
    ['KSR', 'Khao San Road', 0.5, 1, 'pm'],
    ['GMO', 'Golden Mount (Wat Saket)', 0.5, 1],
    ['PRA', 'Phra Athit riverside', 0.5, 1],
    ['DEM', 'Democracy Monument and the Giant Swing', 0.5, 1],
  ],
  chinatown: [
    ['YAO', 'Yaowarat street food', 0.5, 1, 'pm'],
    ['GBU', 'Wat Traimit, the Golden Buddha', 0.5, 2],
    ['SAM', 'Sampeng Lane market', 0.5, 1],
    ['TAL', 'Talat Noi street art', 0.5, 2],
    ['FLO', 'Pak Khlong Talat flower market', 0.5, 1, 'am'],
    ['SOI', 'Soi Nana bars', 0.5, 1],
  ],
  siamAndSukhumvit: [
    ['SIA', 'Siam Paragon and MBK', 0.5, 2],
    ['JTH', 'Jim Thompson House', 0.5, 2],
    ['ERA', 'Erawan Shrine', 0.5, 2],
    ['LUM', 'Lumphini Park monitor lizards', 0.5, 2],
    ['ROF', 'Rooftop bar at sunset', 0.5, 1, 'pm'],
    ['MUA', 'Muay Thai at Rajadamnern', 0.5, 1, 'pm'],
    ['TER', 'Terminal 21', 0.5, 2],
    ['BEN', 'Benjakitti Forest Park', 0.5, 2],
    ['SNA', 'Snake farm at the Red Cross', 0.5, 2],
    ['COO', 'Thai cooking class', 0.5, 2],
    ['SOM', 'Som Tam on Soi 38', 0.5, 2],
    ['BAC', 'Bangkok Art and Culture Centre', 0.5, 2],
  ],
  northBangkok: [
    ['CHA', 'Chatuchak Weekend Market', 0.5, 1, 'am'],
    ['OTK', 'Or Tor Kor market', 0.5, 1],
    ['JOD', 'Jodd Fairs night market', 0.5, 1, 'pm'],
    ['MOC', 'MOCA, Museum of Contemporary Art', 0.5, 1],
    ['ANC', 'Ancient City (Muang Boran)', 1, 1],
    ['VIM', 'Vimanmek and Dusit', 0.5, 1],
    ['BKY', 'Bang Krachao', 0.5, 1],
  ],
  dayTrips: [
    ['AYU', 'Ayutthaya temples', 1, 2],
    ['DAM', 'Damnoen Saduak floating market', 0.5, 1, 'am'],
    ['MAE', 'Maeklong railway market', 0.5, 1],
    ['KAN', 'Kanchanaburi and the River Kwai bridge', 1, 1],
    ['ERW', 'Erawan Falls', 1, 2],
    ['KHA', 'Khao Yai National Park', 1, 1],
    ['PAT', 'Pattaya', 1, 1],
    ['KOS', 'Ko Samet', 1, 1],
    ['AMP', 'Amphawa fireflies', 0.5, 1, 'pm'],
    ['BKK', 'Suvarnabhumi Airport', 0.5, 2],
    ['HUA', 'Hua Hin', 1, 1],
    ['LOP', 'Lopburi monkeys', 1, 1],
    ['SAK', 'Sangkhlaburi', 1, 1],
    ['NAK', 'Nakhon Pathom', 1, 2],
  ],
  transport: [
    ['$BTS', 'BTS Sukhumvit line', 0.5, 2],
    ['$SIL', 'BTS Silom line', 0.5, 1],
    ['$MRT', 'MRT Blue line', 0.5, 2],
    ['$EXB', 'Chao Phraya Express boat', 0.5, 2],
    ['$KSS', 'Khlong Saen Saep boat', 0.5, 1],
    ['$TUK', 'Tuk-tuk', 0.5, 2],
    ['$LTB', 'Longtail through the khlongs', 0.5, 1],
    ['$CRS', 'River crossing to Bang Krachao', 0.5, 1],
    ['$ARL', 'Airport Rail Link', 0.5, 1],
    ['$SRN', 'Train north to Ayutthaya', 0.5, 1],
    ['$SRW', 'Train west to Kanchanaburi', 0.5, 1],
    ['$MKL', 'Maeklong railway', 0.5, 1],
    ['$SRE', 'Bus to the east coast', 0.5, 1],
    ['$HHN', 'Train to Hua Hin', 0.5, 1],
    ['$ANC', 'Bus to the Ancient City', 0.5, 1],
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
  
  
  // retune: transport lines and new links
  ['$BTS', 'siamAndSukhumvit'], ['$BTS', 'CHA'], ['$BTS', 'OTK'], ['$BTS', 'JOD'], ['$SIL', 'SIA'], ['$SIL', 'LUM'], ['$SIL', 'ICS'],
  ['$SIL', 'TAL'], ['$MRT', 'chinatown'], ['$MRT', 'WPH'], ['$MRT', 'SAN'], ['$MRT', 'LUM'], ['$MRT', 'TER'], ['$MRT', 'CHA'],
  ['$EXB', 'rattanakosinOldCity'], ['$EXB', 'thonburiAndTheRiver'], ['$EXB', 'PRA'], ['$EXB', 'TAL'], ['$EXB', 'FLO'], ['$KSS', 'GMO'], ['$KSS', 'SIA'],
  ['$KSS', 'JTH'], ['$KSS', 'BAC'], ['$KSS', 'SOM'], ['$TUK', 'banglamphu'], ['$TUK', 'rattanakosinOldCity'], ['$TUK', 'chinatown'], ['$LTB', 'thonburiAndTheRiver'],
  ['$LTB', 'KLO'], ['$CRS', 'SNA'], ['$CRS', 'BKY'], ['$CRS', 'SOM'], ['$ARL', 'BKK'], ['$ARL', 'SIA'], ['$ARL', 'MOC'],
  ['$SRN', 'GBU'], ['$SRN', 'AYU'], ['$SRN', 'LOP'], ['$SRN', 'VIM'], ['$SRW', 'KCH'], ['$SRW', 'NAK'], ['$SRW', 'KAN'],
  ['$SRW', 'ERW'], ['$SRW', 'SAK'], ['$MKL', 'KCH'], ['$MKL', 'MAE'], ['$MKL', 'AMP'], ['$MKL', 'DAM'], ['$SRE', 'BKK'],
  ['$SRE', 'PAT'], ['$SRE', 'KOS'], ['$SRE', 'KHA'], ['$HHN', 'GBU'], ['$HHN', 'NAK'], ['$HHN', 'HUA'], ['$ANC', 'SOM'],
  ['$ANC', 'ANC'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['KHA', 'KAN'], ['KHA', 'ERW'], ['KHA', 'SAK'], ['KHA', 'DAM'], ['KHA', 'MAE'], ['KHA', 'AMP'], ['KHA', 'HUA'], ['KHA', 'NAK'],
  ['PAT', 'KAN'], ['PAT', 'ERW'], ['PAT', 'SAK'], ['PAT', 'DAM'], ['PAT', 'MAE'], ['PAT', 'AMP'], ['PAT', 'HUA'], ['PAT', 'NAK'],
  ['KOS', 'KAN'], ['KOS', 'ERW'], ['KOS', 'SAK'], ['KOS', 'DAM'], ['KOS', 'MAE'], ['KOS', 'AMP'], ['KOS', 'HUA'], ['KOS', 'NAK'],
  ['SAK', 'AYU'], ['SAK', 'LOP'], ['SAK', 'HUA'], ['SAK', 'DAM'], ['SAK', 'MAE'], ['SAK', 'AMP'], ['LOP', 'DAM'], ['LOP', 'MAE'],
  ['LOP', 'AMP'], ['LOP', 'HUA'], ['LOP', 'KAN'], ['LOP', 'ERW'], ['LOP', 'PAT'], ['LOP', 'KOS'], ['HUA', 'AYU'], ['HUA', 'KAN'],
  ['HUA', 'ERW'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
