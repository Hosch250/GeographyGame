// Stockholm destination deck (Grand Tour plan). City deck under Sweden. Not balanced yet.
// Day trips leave from Strömkajen for the archipelago boats, Stadshuskajen for Drottningholm and Birka, Centralstationen for Uppsala, or Arlanda (ARN).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'StockholmDeck',
  title: 'Stockholm',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.77, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  gamlaStan: [
    ['GAM', 'Gamla Stan lanes', 0.5, 2],
    ['ROY', 'Royal Palace', 0.5, 2],
    ['GUA', 'Royal Guard change', 0.5, 1, 'am'],
    ['STO', 'Stortorget square', 0.5, 2],
    ['NOB', 'Nobel Prize Museum', 0.5, 2],
    ['CAT', 'Storkyrkan cathedral', 0.5, 2],
    ['RID', 'Riddarholmen Church', 0.5, 2],
    ['MAR', 'Mårten Trotzigs Gränd, the narrowest lane', 0.5, 2],
    ['FIK', 'Fika with a cinnamon bun', 0.5, 2],
    ['ARM', 'Royal Armoury', 0.5, 2],
  ],
  djurgarden: [
    ['VAS', 'Vasa Museum', 0.5, 2],
    ['ABB', 'ABBA The Museum', 0.5, 2],
    ['SKA', 'Skansen open-air museum', 0.5, 2],
    ['NOR', 'Nordiska museet', 0.5, 2],
    ['GRO', 'Gröna Lund', 0.5, 1, 'pm'],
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
    ['HOT', 'Hötorgshallen', 0.5, 2],
    ['LIB', 'Stockholm Public Library', 0.5, 2],
    ['STV', 'Strandvägen', 0.5, 2],
  ],
  sodermalm: [
    ['MON', 'Monteliusvägen view', 0.5, 1, 'pm'],
    ['SKI', 'Skinnarviksberget at sunset', 0.5, 1, 'pm'],
    ['SOF', 'SoFo vintage shops', 0.5, 2],
    ['MEA', 'Swedish meatballs', 0.5, 2],
    ['KAT', 'Katarina lift viewpoint', 0.5, 2],
    ['MRT', 'Mariatorget', 0.5, 1],
    ['HOR', 'Hornstull market', 0.5, 2],
    ['LAN', 'Långholmen', 0.5, 2],
  ],
  skeppsholmen: [
    ['MOD', 'Moderna Museet', 0.5, 1],
    ['ARC', 'ArkDes', 0.5, 1],
    ['AFH', 'af Chapman ship', 0.5, 1],
  ],
  northAndWest: [
    ['DRO', 'Drottningholm Palace', 0.5, 1],
    ['HAG', 'Haga Park', 0.5, 1],
    ['MIL', 'Millesgården', 0.5, 1],
    ['SKO', 'Skogskyrkogården', 0.5, 1],
    ['GLO', 'Avicii Arena SkyView', 0.5, 1],
    ['KAY', 'Kayaking the city waterways', 0.5, 1],
    ['NMS', 'Norr Mälarstrand', 0.5, 1],
    ['ULR', 'Ulriksdal Palace', 0.5, 1],
  ],
  archipelagoAndDayTrips: [
    ['VAX', 'Vaxholm', 1, 2],
    ['GRI', 'Grinda', 1, 2],
    ['SAN', 'Sandhamn', 1, 2],
    ['FJA', 'Fjäderholmarna', 0.5, 2],
    ['UPP', 'Uppsala', 1, 1],
    ['SIG', 'Sigtuna', 1, 1],
    ['BIR', 'Birka Viking town', 1, 1],
    ['GRP', 'Gripsholm Castle', 1, 1],
    ['TYR', 'Tyresta National Park', 1, 2],
    ['ICE', 'Ice skating on a frozen lake', 0.5, 2],
    ['ARN', 'Arlanda Airport', 0.5, 1],
    ['UTO', 'Utö', 1, 2],
    ['KAD', 'Archipelago kayak day', 1, 2],
    ['NAC', 'Nacka nature reserve', 1, 2],
  ],
  transport: [
    ['$TRB', 'Tunnelbana red line', 0.5, 2],
    ['$TGR', 'Tunnelbana green line', 0.5, 2],
    ['$TBL', 'Tunnelbana blue line', 0.5, 2],
    ['$T7', 'Tram 7', 0.5, 2],
    ['$FER', 'Djurgården ferry', 0.5, 2],
    ['$FJA', 'Ferry to Fjäderholmarna', 0.5, 2],
    ['$WXN', 'Boats to the northern archipelago', 0.5, 1],
    ['$WXS', 'Boats to Sandhamn and Utö', 0.5, 1],
    ['$ARX', 'Arlanda Express', 0.5, 1],
    ['$UPP', 'Train to Uppsala and Sigtuna', 0.5, 1],
    ['$MAL', 'Boats across Lake Mälaren', 0.5, 1],
    ['$TYR', 'Bus to Tyresta and Nacka', 0.5, 1],
    ['$HAG', 'Bus to Haga and Ulriksdal', 0.5, 2],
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
  
  
  // retune: transport lines and new links
  ['$TRB', 'gamlaStan'], ['$TRB', 'norrmalmAndOstermalm'], ['$TRB', 'sodermalm'], ['$TRB', 'MIL'], ['$TGR', 'gamlaStan'], ['$TGR', 'norrmalmAndOstermalm'], ['$TGR', 'sodermalm'],
  ['$TGR', 'SKO'], ['$TGR', 'GLO'], ['$TBL', 'norrmalmAndOstermalm'], ['$TBL', 'NMS'], ['$T7', 'norrmalmAndOstermalm'], ['$T7', 'djurgarden'], ['$FER', 'gamlaStan'],
  ['$FER', 'djurgarden'], ['$FER', 'skeppsholmen'], ['$FJA', 'gamlaStan'], ['$FJA', 'FJA'], ['$WXN', 'NAT'], ['$WXN', 'STV'], ['$WXN', 'VAX'],
  ['$WXN', 'GRI'], ['$WXN', 'KAD'], ['$WXS', 'NAT'], ['$WXS', 'STV'], ['$WXS', 'SAN'], ['$WXS', 'UTO'], ['$ARX', 'CHT'],
  ['$ARX', 'KUN'], ['$ARX', 'ARN'], ['$UPP', 'CHT'], ['$UPP', 'ARN'], ['$UPP', 'UPP'], ['$UPP', 'SIG'], ['$MAL', 'CHT'],
  ['$MAL', 'DRO'], ['$MAL', 'BIR'], ['$MAL', 'GRP'], ['$TYR', 'SKO'], ['$TYR', 'GLO'], ['$TYR', 'TYR'], ['$TYR', 'NAC'],
  ['$HAG', 'norrmalmAndOstermalm'], ['$HAG', 'HAG'], ['$HAG', 'ULR'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['DRO', 'HAG'], ['DRO', 'MIL'], ['DRO', 'SKO'], ['DRO', 'GLO'], ['DRO', 'ULR'], ['SKO', 'HAG'], ['SKO', 'MIL'], ['SKO', 'ULR'],
  ['GLO', 'HAG'], ['GLO', 'MIL'], ['GLO', 'ULR'], ['VAX', 'UPP'], ['VAX', 'SIG'], ['VAX', 'BIR'], ['VAX', 'GRP'], ['VAX', 'ARN'],
  ['GRI', 'UPP'], ['GRI', 'SIG'], ['GRI', 'BIR'], ['GRI', 'GRP'], ['GRI', 'ARN'], ['SAN', 'UPP'], ['SAN', 'SIG'], ['SAN', 'BIR'],
  ['SAN', 'GRP'], ['SAN', 'ARN'], ['FJA', 'UPP'], ['FJA', 'SIG'], ['FJA', 'BIR'], ['FJA', 'GRP'], ['FJA', 'ARN'], ['UTO', 'UPP'],
  ['UTO', 'SIG'], ['UTO', 'BIR'], ['UTO', 'GRP'], ['UTO', 'ARN'], ['KAD', 'UPP'], ['KAD', 'SIG'], ['KAD', 'BIR'], ['KAD', 'GRP'],
  ['KAD', 'ARN'], ['UPP', 'BIR'], ['UPP', 'GRP'], ['UPP', 'TYR'], ['UPP', 'NAC'], ['SIG', 'BIR'], ['SIG', 'GRP'], ['SIG', 'TYR'],
  ['SIG', 'NAC'], ['ARN', 'BIR'], ['ARN', 'GRP'], ['ARN', 'TYR'], ['ARN', 'NAC'], ['BIR', 'TYR'], ['BIR', 'NAC'], ['GRP', 'TYR'],
  ['GRP', 'NAC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
