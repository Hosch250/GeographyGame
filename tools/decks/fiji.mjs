// Fiji destination deck (Grand Tour plan). Country deck under Oceania. Not balanced yet.
// Nadi (NAN) is the hub; the Yasawa Flyer, seaplanes and Fiji Link flights reach the islands, and buses run the Queens Road to Suva.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'FijiDeck',
  title: 'Fiji',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 4.9 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  nadiAndTheWest: [
    ['NAN', 'Nadi Airport', 0.5, 2],
    ['SRI', 'Sri Siva Subramaniya Temple', 0.5, 1],
    ['NAD', 'Nadi market', 0.5, 1],
    ['GAR', 'Garden of the Sleeping Giant', 0.5, 2],
    ['SAB', 'Sabeto mud pools', 0.5, 1],
    ['DEN', 'Denarau', 1, 2],
    ['KAV', 'Kava ceremony', 0.5, 2],
    ['LOV', 'Lovo feast', 0.5, 1, 'pm'],
    ['MEK', 'Meke dance', 0.5, 1, 'pm'],
    ['KOK', 'Kokoda', 0.5, 1],
    ['LAU', 'Lautoka', 1, 2],
    ['KOR', 'Koroyanitu', 1, 1],
    ['NAV', 'Navala village', 1, 1],
    ['SIG', 'Sigatoka Sand Dunes', 1, 2],
    ['SIR', 'Sigatoka River safari', 1, 1],
    ['NAT', 'Natadola Beach', 1, 1],
  ],
  coralCoast: [
    ['COR', 'Coral Coast', 1, 1],
    ['KUL', 'Kula Wild Adventure Park', 0.5, 1],
    ['BEQ', 'Beqa Lagoon shark dive', 1, 1],
    ['FIR', 'Firewalkers of Beqa', 0.5, 1, 'pm'],
    ['PAC', 'Pacific Harbour', 1, 1],
    ['NRR', 'Navua River rafting', 1, 1],
    ['UPP', 'Upper Navua canyon', 1, 1],
  ],
  suva: [
    ['SUV', 'Suva', 1, 1],
    ['FMU', 'Fiji Museum', 0.5, 1],
    ['THU', 'Thurston Gardens', 0.5, 1],
    ['MUN', 'Suva Municipal Market', 0.5, 1],
    ['COL', 'Colo-i-Suva', 1, 1],
    ['GPH', 'Grand Pacific Hotel', 0.5, 1],
  ],
  mamanucaAndYasawa: [
    ['MAM', 'Mamanuca Islands', 1, 2],
    ['CLO', 'Cloud 9 floating bar', 0.5, 1],
    ['MON', 'Monuriki', 1, 1],
    ['CAS', 'Castaway Island', 1, 2],
    ['MAL', 'Malolo', 1, 1],
    ['RES', 'Resort island', 1, 1],
    ['TAV', 'Tavarua surf', 1, 1],
    ['YAS', 'Yasawa Islands', 1, 2],
    ['BLU', 'Blue Lagoon', 1, 2],
    ['SAW', 'Sawa-i-Lau caves', 1, 1],
    ['MAN', 'Manta rays at Drawaqa', 1, 1],
    ['NAC', 'Nacula', 1, 1],
    ['VIL', 'Village visit', 0.5, 1],
    ['WAY', 'Waya', 1, 1],
  ],
  northernAndEasternIslands: [
    ['OVA', 'Ovalau', 1, 2],
    ['LEV', 'Levuka', 1, 1],
    ['TAE', 'Taveuni', 1, 2],
    ['BOU', 'Bouma waterfalls', 1, 1],
    ['LAV', 'Lavena Coastal Walk', 1, 1],
    ['RAI', 'Rainbow Reef', 1, 1],
    ['WHI', 'Great White Wall', 1, 1],
    ['DAT', 'Date line', 0.5, 1],
    ['SAV', 'Savusavu', 1, 2],
    ['NAM', 'Namena Marine Reserve', 1, 1],
    ['LAB', 'Labasa', 1, 1],
    ['KAD', 'Kadavu', 1, 2],
    ['GRE', 'Great Astrolabe Reef', 1, 1],
    ['LAI', 'Lau Islands', 1, 2],
  ],
  transport: [
    ['$YAS', 'Yasawa Flyer catamaran', 1, 1],
    ['$SEA', 'Seaplane', 0.5, 1],
    ['$BUS', 'Open-air bus', 0.5, 1],
    ['$FER', 'Inter-island ferry', 1, 1],
    ['$DOM', 'Fiji Link flight', 0.5, 1],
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
