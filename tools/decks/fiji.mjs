// Fiji destination deck (Grand Tour plan). Country deck under Oceania. Not balanced yet.
// Nadi (NAN) is the hub; the Yasawa Flyer, seaplanes and Fiji Link flights reach the islands, and buses run the Queens Road to Suva.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'FijiDeck',
  title: 'Fiji',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.61, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  nadiAndTheWest: [
    ['NAN', 'Nadi Airport', 0.5, 4],
    ['SRI', 'Sri Siva Subramaniya Temple', 0.5, 4],
    ['NAD', 'Nadi market', 0.5, 4],
    ['GAR', 'Garden of the Sleeping Giant', 0.5, 4],
    ['SAB', 'Sabeto mud pools', 0.5, 4],
    ['DEN', 'Denarau', 1, 4],
    ['KAV', 'Kava ceremony', 0.5, 4],
    ['LOV', 'Lovo feast', 0.5, 3, 'pm'],
    ['MEK', 'Meke dance', 0.5, 3, 'pm'],
    ['KOK', 'Kokoda', 0.5, 4],
    ['LAU', 'Lautoka', 1, 4],
    ['KOR', 'Koroyanitu', 1, 4],
    ['NAV', 'Navala village', 1, 4],
    ['SIG', 'Sigatoka Sand Dunes', 1, 4],
    ['SIR', 'Sigatoka River safari', 1, 3],
    ['NAT', 'Natadola Beach', 1, 4],
  ],
  coralCoast: [
    ['COR', 'Coral Coast', 1, 3],
    ['KUL', 'Kula Wild Adventure Park', 0.5, 3],
    ['BEQ', 'Beqa Lagoon shark dive', 1, 3],
    ['FIR', 'Firewalkers of Beqa', 0.5, 3, 'pm'],
    ['PAC', 'Pacific Harbour', 1, 3],
    ['NRR', 'Navua River rafting', 1, 3],
    ['UPP', 'Upper Navua canyon', 1, 3],
  ],
  suva: [
    ['SUV', 'Suva', 1, 3],
    ['FMU', 'Fiji Museum', 0.5, 3],
    ['THU', 'Thurston Gardens', 0.5, 3],
    ['MUN', 'Suva Municipal Market', 0.5, 3],
    ['COL', 'Colo-i-Suva', 1, 3],
    ['GPH', 'Grand Pacific Hotel', 0.5, 3],
  ],
  mamanucaAndYasawa: [
    ['MAM', 'Mamanuca Islands', 1, 4],
    ['CLO', 'Cloud 9 floating bar', 0.5, 4],
    ['MON', 'Monuriki', 1, 3],
    ['CAS', 'Castaway Island', 1, 3],
    ['MAL', 'Malolo', 1, 3],
    ['RES', 'Resort island', 1, 4],
    ['TAV', 'Tavarua surf', 1, 3],
    ['YAS', 'Yasawa Islands', 1, 4],
    ['BLU', 'Blue Lagoon', 1, 4],
    ['SAW', 'Sawa-i-Lau caves', 1, 4],
    ['MAN', 'Manta rays at Drawaqa', 1, 3],
    ['NAC', 'Nacula', 1, 4],
    ['VIL', 'Village visit', 0.5, 3],
    ['WAY', 'Waya', 1, 4],
  ],
  northernAndEasternIslands: [
    ['OVA', 'Ovalau', 1, 4],
    ['LEV', 'Levuka', 1, 3],
    ['TAE', 'Taveuni', 1, 4],
    ['BOU', 'Bouma waterfalls', 1, 4],
    ['LAV', 'Lavena Coastal Walk', 1, 3],
    ['RAI', 'Rainbow Reef', 1, 2],
    ['WHI', 'Great White Wall', 1, 3],
    ['DAT', 'Date line', 0.5, 4],
    ['SAV', 'Savusavu', 1, 4],
    ['NAM', 'Namena Marine Reserve', 1, 3],
    ['LAB', 'Labasa', 1, 4],
    ['KAD', 'Kadavu', 1, 4],
    ['GRE', 'Great Astrolabe Reef', 1, 4],
    ['LAI', 'Lau Islands', 1, 4],
  ],
  transport: [
    ['$YAS', 'Yasawa Flyer catamaran', 1, 3],
    ['$SEA', 'Seaplane', 0.5, 3],
    ['$BUS', 'Open-air bus', 0.5, 3],
    ['$FER', 'Inter-island ferry', 1, 3],
    ['$DOM', 'Fiji Link flight', 0.5, 3],
  ],
};

export const links = [
  // Nadi and the west
  ['NAN', 'NAD'], ['NAD', 'SRI'], ['NAN', 'GAR'], ['GAR', 'SAB'], ['NAN', 'DEN'], ['KAV', 'NAV'], ['LOV', 'DEN'],
  ['MEK', 'DEN'], ['KOK', 'NAD'], ['LAU', 'NAN'], ['KOR', 'LAU'], ['NAV', 'LAU'], ['SIG', 'SIR'], ['SIG', 'NAT'],
  ['NAT', 'NAN'],
  // the Coral Coast and Suva
  ['SIG', 'COR'], ['COR', 'KUL'], ['COR', 'FIR'], ['FIR', 'BEQ'], ['PAC', 'BEQ'], ['PAC', 'NRR'], ['NRR', 'UPP'],
  ['PAC', 'SUV'], ['COR', 'PAC'], ['SUV', 'FMU'], ['FMU', 'THU'], ['SUV', 'MUN'], ['COL', 'SUV'], ['GPH', 'SUV'],
  // the Mamanucas and the Yasawas
  ['DEN', 'MAM'], ['MAM', 'CLO'], ['MAM', 'MON'], ['MAM', 'CAS'], ['MAM', 'MAL'], ['RES', 'MAM'], ['TAV', 'MAL'],
  ['YAS', 'BLU'], ['BLU', 'SAW'], ['YAS', 'MAN'], ['YAS', 'NAC'], ['VIL', 'NAC'], ['WAY', 'YAS'], ['MAM', 'WAY'],
  // the northern and eastern islands
  ['SUV', 'OVA'], ['OVA', 'LEV'], ['TAE', 'BOU'], ['BOU', 'LAV'], ['TAE', 'RAI'], ['RAI', 'WHI'], ['TAE', 'DAT'],
  ['SAV', 'NAM'], ['SAV', 'LAB'], ['SAV', 'TAE'], ['KAD', 'GRE'], ['SUV', 'KAD'], ['SUV', 'LAI'], ['SUV', 'SAV'],
  // transport
  ['$YAS', 'DEN'], ['$YAS', 'MAM'], ['$YAS', 'WAY'], ['$YAS', 'YAS'], ['$YAS', 'NAC'], ['$YAS', 'BLU'],
  ['$SEA', 'NAN'], ['$SEA', 'MAM'], ['$SEA', 'YAS'], ['$SEA', 'CAS'], ['$SEA', 'RES'], ['$BUS', 'NAN'],
  ['$BUS', 'SIG'], ['$BUS', 'COR'], ['$BUS', 'PAC'], ['$BUS', 'SUV'], ['$BUS', 'LAU'], ['$FER', 'SUV'],
  ['$FER', 'OVA'], ['$FER', 'SAV'], ['$FER', 'TAE'], ['$FER', 'LAI'], ['$DOM', 'NAN'], ['$DOM', 'SUV'],
  ['$DOM', 'TAE'], ['$DOM', 'SAV'], ['$DOM', 'LAB'], ['$DOM', 'KAD'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
