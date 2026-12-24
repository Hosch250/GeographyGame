// Sweden destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Stockholm (ARN) and Gothenburg (GOT) are the hubs; SJ trains join the cities, the night train runs to Lapland, and a ferry crosses to Gotland.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SwedenDeck',
  title: 'Sweden',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.63, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  stockholm: [
    ['ARN', 'Arlanda Airport', 0.5, 1],
    ['GAM', 'Gamla Stan', 0.5, 1],
    ['ROY', 'Royal Palace', 0.5, 1],
    ['VAS', 'Vasa Museum', 0.5, 1],
    ['ABB', 'ABBA The Museum', 0.5, 1],
    ['SKA', 'Skansen', 0.5, 1],
    ['CIT', 'City Hall tower', 0.5, 1],
    ['FOT', 'Fotografiska', 0.5, 1],
    ['SOD', 'Södermalm', 0.5, 1],
    ['MON', 'Monteliusvägen view', 0.5, 1, 'pm'],
    ['MET', 'T-bana art', 0.5, 1],
    ['FIK', 'Fika', 0.5, 1],
    ['MAR', 'Moderna Museet', 0.5, 1],
    ['DRO', 'Drottningholm Palace', 1, 1],
    ['ARC', 'Archipelago boat', 1, 2],
    ['SAN', 'Sandhamn', 1, 1],
    ['SIG', 'Sigtuna', 1, 1],
    ['BIR', 'Birka', 1, 2],
  ],
  gothenburgAndTheWest: [
    ['GOT', 'Landvetter Airport', 0.5, 1],
    ['HAG', 'Haga café', 0.5, 1],
    ['LIS', 'Liseberg', 0.5, 1],
    ['FEK', 'Feskekörka', 0.5, 1],
    ['SHE', 'Shellfish safari', 1, 1],
    ['MAS', 'Marstrand', 1, 1],
    ['SMO', 'Smögen', 1, 1],
    ['KOS', 'Koster Islands', 1, 1],
    ['GOC', 'Göta Canal', 1, 1],
  ],
  south: [
    ['MAL', 'Malmö', 1, 1],
    ['TUR', 'Turning Torso', 0.5, 1],
    ['LUN', 'Lund Cathedral', 1, 1],
    ['ALE', 'Ale\'s Stones', 1, 1],
    ['OST', 'Österlen', 1, 1],
    ['KIV', 'Kivik apple market', 0.5, 1],
    ['KAL', 'Kalmar Castle', 1, 1],
    ['OLA', 'Öland', 1, 1],
    ['GLA', 'Kingdom of Crystal glassworks', 1, 1],
    ['AST', 'Astrid Lindgren\'s World', 1, 1],
    ['VIS', 'Visby', 1, 1],
    ['GOL', 'Gotland', 1, 1],
    ['FAR', 'Fårö', 1, 1],
  ],
  central: [
    ['UPP', 'Uppsala', 1, 1],
    ['GAU', 'Gamla Uppsala mounds', 0.5, 1],
    ['DAL', 'Dalarna', 1, 1],
    ['DAH', 'Dala horse workshop', 0.5, 1],
    ['SIL', 'Lake Siljan', 1, 1],
    ['MID', 'Midsummer', 1, 1],
    ['FAL', 'Falun copper mine', 1, 1],
    ['SAR', 'Sälen', 1, 1],
    ['HIG', 'High Coast', 1, 1],
    ['SKU', 'Skuleberget', 1, 1],
    ['ARE', 'Åre', 1, 1],
  ],
  lapland: [
    ['KIR', 'Kiruna', 1, 1],
    ['ICE', 'Icehotel', 1, 1],
    ['ABI', 'Abisko Aurora Sky Station', 0.5, 1, 'pm'],
    ['KUN', 'Kungsleden', 1, 1],
    ['KEB', 'Kebnekaise', 1, 1],
    ['DOG', 'Dog sledding', 1, 1],
    ['SAM', 'Sámi reindeer', 1, 1],
    ['JOK', 'Jokkmokk winter market', 1, 1],
    ['TRE', 'Treehotel', 1, 1],
    ['LUL', 'Luleå archipelago', 1, 1],
    ['GCT', 'Gammelstad church town', 0.5, 1],
    ['SAU', 'Sauna and ice plunge', 0.5, 1],
  ],
  transport: [
    ['$NIG', 'Night train to Narvik', 1, 1],
    ['$FER', 'Gotland ferry', 1, 1],
    ['$BOA', 'Waxholmsbolaget boat', 0.5, 1],
    ['$SSM', 'SJ Stockholm–Malmö', 1, 1],
    ['$SFA', 'SJ to Falun', 1, 1],
    ['$FKI', 'Flight to Kiruna', 0.5, 1],
    ['$FLU', 'Flight to Luleå', 0.5, 1],
    ['$TAR', 'SJ to Åre', 1, 1],
    ['$THC', 'SJ north to the High Coast', 1, 1],
    ['$SSG', 'SJ Stockholm–Gothenburg', 1, 1],
  ],
};

export const links = [
  // Stockholm
  ['ARN', 'SIG'], ['SIG', 'BIR'], ['GAM', 'ROY'], ['ROY', 'MAR'], ['MAR', 'VAS'], ['VAS', 'ABB'], ['ABB', 'SKA'],
  ['GAM', 'CIT'], ['GAM', 'SOD'], ['SOD', 'MON'], ['SOD', 'FOT'], ['FIK', 'GAM'], ['MET', 'CIT'], ['CIT', 'DRO'],
  ['GAM', 'ARC'], ['ARC', 'SAN'],
  // Gothenburg and the west
  ['GOT', 'HAG'], ['HAG', 'FEK'], ['FEK', 'LIS'], ['HAG', 'SHE'], ['SHE', 'MAS'], ['MAS', 'SMO'], ['SMO', 'KOS'],
  ['GOT', 'GOC'], ['GOC', 'BIR'],
  // the south
  ['MAL', 'TUR'], ['MAL', 'LUN'], ['LUN', 'OST'], ['OST', 'ALE'], ['OST', 'KIV'], ['GLA', 'KAL'], ['KAL', 'OLA'],
  ['GLA', 'AST'], ['LUN', 'GLA'], ['GOT', 'MAL'], ['VIS', 'GOL'], ['GOL', 'FAR'],
  // the centre
  ['ARN', 'UPP'], ['UPP', 'GAU'], ['UPP', 'FAL'], ['FAL', 'DAL'], ['DAL', 'DAH'], ['DAL', 'SIL'], ['SIL', 'MID'],
  ['SIL', 'SAR'], ['UPP', 'HIG'], ['HIG', 'SKU'], ['HIG', 'ARE'],
  // Lapland
  ['LUL', 'GCT'], ['LUL', 'TRE'], ['TRE', 'JOK'], ['JOK', 'KIR'], ['KIR', 'ICE'], ['ICE', 'DOG'], ['KIR', 'ABI'],
  ['ABI', 'KUN'], ['KUN', 'KEB'], ['SAM', 'JOK'], ['SAU', 'LUL'], ['HIG', 'LUL'],
  // transport
  ['$NIG', 'ARN'], ['$NIG', 'KIR'], ['$NIG', 'ABI'], ['$FER', 'VIS'], ['$FER', 'OLA'], ['$FER', 'KOS'],
  ['$BOA', 'GAM'], ['$BOA', 'ARC'], ['$BOA', 'SAN'], ['$BOA', 'DRO'], ['$BOA', 'BIR'], 
  // retune: transport lines and new links
  ['$SSM', 'stockholm'], ['$SSM', 'MAL'], ['$SSM', 'TUR'], ['$SSM', 'LUN'], ['$SFA', 'stockholm'],
  ['$SFA', 'UPP'], ['$SFA', 'GAU'], ['$SFA', 'FAL'], ['$SFA', 'DAL'], ['$FKI', 'ARN'], ['$FKI', 'KIR'],
  // retune: transport lines and new links
  ['$FLU', 'ARN'], ['$FLU', 'LUL'], ['$TAR', 'stockholm'], ['$TAR', 'ARE'], ['$THC', 'stockholm'], ['$THC', 'HIG'], ['$THC', 'SKU'],
  // retune: transport lines and new links
  ['$SSG', 'stockholm'], ['$SSG', 'GOT'], ['$SSG', 'HAG'], ['$SSG', 'LIS'], ['$SSG', 'FEK'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['GOT', 'SMO'], ['GOT', 'KOS'], ['HAG', 'SMO'], ['HAG', 'KOS'], ['LIS', 'SMO'], ['LIS', 'KOS'], ['FEK', 'SMO'], ['FEK', 'KOS'],
  ['GOC', 'MAS'], ['GOC', 'SMO'], ['GOC', 'KOS'], ['GOC', 'SHE'], ['MAL', 'KAL'], ['MAL', 'OLA'], ['MAL', 'GLA'], ['MAL', 'AST'],
  ['MAL', 'VIS'], ['MAL', 'GOL'], ['MAL', 'FAR'], ['TUR', 'KAL'], ['TUR', 'OLA'], ['TUR', 'GLA'], ['TUR', 'AST'], ['TUR', 'VIS'],
  ['TUR', 'GOL'], ['TUR', 'FAR'], ['LUN', 'KAL'], ['LUN', 'OLA'], ['LUN', 'GLA'], ['LUN', 'AST'], ['LUN', 'VIS'], ['LUN', 'GOL'],
  ['LUN', 'FAR'], ['ALE', 'KAL'], ['ALE', 'OLA'], ['ALE', 'GLA'], ['ALE', 'AST'], ['ALE', 'VIS'], ['ALE', 'GOL'], ['ALE', 'FAR'],
  ['OST', 'KAL'], ['OST', 'OLA'], ['OST', 'GLA'], ['OST', 'AST'], ['OST', 'VIS'], ['OST', 'GOL'], ['OST', 'FAR'], ['KIV', 'KAL'],
  ['KIV', 'OLA'], ['KIV', 'GLA'], ['KIV', 'AST'], ['KIV', 'VIS'], ['KIV', 'GOL'], ['KIV', 'FAR'], ['KAL', 'VIS'], ['KAL', 'GOL'],
  ['KAL', 'FAR'], ['OLA', 'VIS'], ['OLA', 'GOL'], ['OLA', 'FAR'], ['GLA', 'VIS'], ['GLA', 'GOL'], ['GLA', 'FAR'], ['AST', 'VIS'],
  ['AST', 'GOL'], ['AST', 'FAR'], ['UPP', 'HIG'], ['UPP', 'SKU'], ['UPP', 'ARE'], ['UPP', 'SAR'], ['GAU', 'HIG'], ['GAU', 'SKU'],
  ['GAU', 'ARE'], ['GAU', 'SAR'], ['DAL', 'HIG'], ['DAL', 'SKU'], ['DAL', 'ARE'], ['DAH', 'HIG'], ['DAH', 'SKU'], ['DAH', 'ARE'],
  ['SIL', 'HIG'], ['SIL', 'SKU'], ['SIL', 'ARE'], ['FAL', 'HIG'], ['FAL', 'SKU'], ['FAL', 'ARE'], ['SAR', 'HIG'], ['SAR', 'SKU'],
  ['SAR', 'ARE'], ['HIG', 'ARE'], ['SKU', 'ARE'], ['KIR', 'LUL'], ['KIR', 'GCT'], ['ICE', 'LUL'], ['ICE', 'GCT'], ['ABI', 'LUL'],
  ['ABI', 'GCT'], ['KUN', 'LUL'], ['KUN', 'GCT'], ['KEB', 'LUL'], ['KEB', 'GCT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
