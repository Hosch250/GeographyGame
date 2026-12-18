// Stockholm destination deck (Grand Tour plan). City deck under Sweden. Not balanced yet.
// Day trips leave from Strömkajen for the archipelago boats, Stadshuskajen for Drottningholm and Birka, Centralstationen for Uppsala, or Arlanda (ARN).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'StockholmDeck',
  title: 'Stockholm',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 5.4 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  gamlaStan: [
    ['GAM', 'Gamla Stan lanes', 0.5, 2],
    ['ROY', 'Royal Palace', 0.5, 2],
    ['GUA', 'Royal Guard change', 0.5, 2, 'am'],
    ['STO', 'Stortorget square', 0.5, 2],
    ['NOB', 'Nobel Prize Museum', 0.5, 2],
    ['CAT', 'Storkyrkan cathedral', 0.5, 2],
    ['RID', 'Riddarholmen Church', 0.5, 2],
    ['MAR', 'Mårten Trotzigs Gränd, the narrowest lane', 0.5, 2],
    ['FIK', 'Fika with a cinnamon bun', 0.5, 2],
  ],
  djurgarden: [
    ['VAS', 'Vasa Museum', 0.5, 2],
    ['ABB', 'ABBA The Museum', 0.5, 2],
    ['SKA', 'Skansen open-air museum', 0.5, 2],
    ['NOR', 'Nordiska museet', 0.5, 2],
    ['GRO', 'Gröna Lund', 0.5, 2, 'pm'],
    ['ROS', 'Rosendal Garden café', 0.5, 2],
    ['JUN', 'Junibacken', 0.5, 2],
    ['THI', 'Thielska Galleriet', 0.5, 2],
  ],
  norrmalmAndOstermalm: [
    ['CHT', 'City Hall tower', 0.5, 2],
    ['BLU', 'Blue Hall at City Hall', 0.5, 2],
    ['NAT', 'Nationalmuseum', 0.5, 2],
    ['OPE', 'Royal Swedish Opera', 0.5, 2, 'pm'],
    ['KUN', 'Kungsträdgården', 0.5, 2],
    ['OSH', 'Östermalm Food Hall', 0.5, 2],
    ['HIS', 'Swedish History Museum', 0.5, 2],
    ['HAL', 'Hallwyl Museum', 0.5, 2],
    ['FOT', 'Fotografiska', 0.5, 2],
    ['DRA', 'Royal Dramatic Theatre', 0.5, 2, 'pm'],
  ],
  sodermalm: [
    ['MON', 'Monteliusvägen view', 0.5, 1, 'pm'],
    ['SKI', 'Skinnarviksberget at sunset', 0.5, 1, 'pm'],
    ['SOF', 'SoFo vintage shops', 0.5, 2],
    ['MEA', 'Swedish meatballs', 0.5, 2],
    ['KAT', 'Katarina lift viewpoint', 0.5, 2],
  ],
  skeppsholmen: [
    ['MOD', 'Moderna Museet', 0.5, 1],
    ['ARC', 'ArkDes', 0.5, 1],
    ['AFH', 'af Chapman ship', 0.5, 2],
  ],
  northAndWest: [
    ['DRO', 'Drottningholm Palace', 0.5, 2],
    ['HAG', 'Haga Park', 0.5, 2],
    ['MIL', 'Millesgården', 0.5, 2],
    ['SKO', 'Skogskyrkogården', 0.5, 2],
    ['GLO', 'Avicii Arena SkyView', 0.5, 2],
    ['KAY', 'Kayaking the city waterways', 0.5, 2],
  ],
  archipelagoAndDayTrips: [
    ['VAX', 'Vaxholm', 1, 2],
    ['GRI', 'Grinda', 1, 2],
    ['SAN', 'Sandhamn', 1, 2],
    ['FJA', 'Fjäderholmarna', 0.5, 2],
    ['UPP', 'Uppsala', 1, 2],
    ['SIG', 'Sigtuna', 1, 2],
    ['BIR', 'Birka Viking town', 1, 2],
    ['GRP', 'Gripsholm Castle', 1, 2],
    ['TYR', 'Tyresta National Park', 1, 2],
    ['ICE', 'Ice skating on a frozen lake', 0.5, 2],
    ['ARN', 'Arlanda Airport', 0.5, 2],
  ],
  transport: [
    ['$TUN', 'Tunnelbana art stations', 0.5, 2],
    ['$FER', 'Djurgården ferry', 0.5, 2],
    ['$WAX', 'Waxholmsbolaget archipelago boat', 0.5, 2],
    ['$ARX', 'Arlanda Express', 0.5, 1],
  ],
};

export const links = [
  // Gamla Stan
  ['GAM', 'STO'], ['STO', 'NOB'], ['NOB', 'CAT'], ['CAT', 'ROY'], ['ROY', 'GUA'], ['GAM', 'MAR'], ['GAM', 'RID'],
  ['FIK', 'STO'],
  // Djurgården
  ['VAS', 'NOR'], ['NOR', 'JUN'], ['VAS', 'ABB'], ['ABB', 'GRO'], ['GRO', 'SKA'], ['SKA', 'ROS'], ['ROS', 'THI'],
  // Norrmalm and Östermalm
  ['CHT', 'BLU'], ['NAT', 'KUN'], ['KUN', 'OPE'], ['OPE', 'ROY'], ['OSH', 'HAL'], ['HAL', 'HIS'], ['HIS', 'NOR'],
  ['DRA', 'OSH'], ['DRA', 'KUN'], ['CHT', 'RID'], ['FOT', 'KAT'],
  // Södermalm
  ['RID', 'MON'], ['MON', 'SKI'], ['SKI', 'SOF'], ['SOF', 'KAT'], ['KAT', 'GAM'], ['MEA', 'SOF'],
  // Skeppsholmen
  ['NAT', 'MOD'], ['MOD', 'ARC'], ['ARC', 'AFH'],
  // the north and west
  ['CHT', 'DRO'], ['DRO', 'BIR'], ['HAG', 'MIL'], ['GLO', 'SKO'], ['SKO', 'SOF'], ['KAY', 'DRA'],
  // the archipelago and day trips
  ['FJA', 'SKA'], ['VAX', 'GRI'], ['GRI', 'SAN'], ['TYR', 'SAN'], ['ARN', 'SIG'], ['SIG', 'UPP'], ['DRO', 'GRP'],
  ['ICE', 'TYR'], ['HAG', 'ARN'],
  // transport
  ['$TUN', 'GAM'], ['$TUN', 'KUN'], ['$TUN', 'SOF'], ['$TUN', 'GLO'], ['$TUN', 'MIL'], ['$TUN', 'DRA'],
  ['$TUN', 'HAG'], ['$FER', 'GAM'], ['$FER', 'SKA'], ['$FER', 'VAS'], ['$FER', 'AFH'], ['$WAX', 'GAM'],
  ['$WAX', 'DRA'], ['$WAX', 'VAX'], ['$WAX', 'GRI'], ['$WAX', 'SAN'], ['$WAX', 'FJA'], ['$ARX', 'KUN'],
  ['$ARX', 'ARN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
