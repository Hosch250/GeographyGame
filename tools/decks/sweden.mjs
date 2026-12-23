// Sweden destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Stockholm (ARN) and Gothenburg (GOT) are the hubs; SJ trains join the cities, the night train runs to Lapland, and a ferry crosses to Gotland.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SwedenDeck',
  title: 'Sweden',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.71, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  stockholm: [
    ['ARN', 'Arlanda Airport', 0.5, 1],
    ['GAM', 'Gamla Stan', 0.5, 1],
    ['ROY', 'Royal Palace', 0.5, 1],
    ['VAS', 'Vasa Museum', 0.5, 1],
    ['ABB', 'ABBA The Museum', 0.5, 1],
    ['SKA', 'Skansen', 0.5, 1],
    ['CIT', 'City Hall tower', 0.5, 2],
    ['FOT', 'Fotografiska', 0.5, 1],
    ['SOD', 'Södermalm', 0.5, 1],
    ['MON', 'Monteliusvägen view', 0.5, 1, 'pm'],
    ['MET', 'T-bana art', 0.5, 1],
    ['FIK', 'Fika', 0.5, 1],
    ['MAR', 'Moderna Museet', 0.5, 1],
    ['DRO', 'Drottningholm Palace', 1, 1],
    ['ARC', 'Archipelago boat', 1, 1],
    ['SAN', 'Sandhamn', 1, 2],
    ['SIG', 'Sigtuna', 1, 1],
    ['BIR', 'Birka', 1, 1],
  ],
  gothenburgAndTheWest: [
    ['GOT', 'Landvetter Airport', 0.5, 2],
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
    ['MAL', 'Malmö', 1, 2],
    ['TUR', 'Turning Torso', 0.5, 1],
    ['LUN', 'Lund Cathedral', 1, 2],
    ['ALE', 'Ale\'s Stones', 1, 2],
    ['OST', 'Österlen', 1, 2],
    ['KIV', 'Kivik apple market', 0.5, 2],
    ['KAL', 'Kalmar Castle', 1, 2],
    ['OLA', 'Öland', 1, 2],
    ['GLA', 'Kingdom of Crystal glassworks', 1, 2],
    ['AST', 'Astrid Lindgren\'s World', 1, 2],
    ['VIS', 'Visby', 1, 1],
    ['GOL', 'Gotland', 1, 2],
    ['FAR', 'Fårö', 1, 2],
  ],
  central: [
    ['UPP', 'Uppsala', 1, 1],
    ['GAU', 'Gamla Uppsala mounds', 0.5, 1],
    ['DAL', 'Dalarna', 1, 1],
    ['DAH', 'Dala horse workshop', 0.5, 1],
    ['SIL', 'Lake Siljan', 1, 1],
    ['MID', 'Midsummer', 1, 1],
    ['FAL', 'Falun copper mine', 1, 2],
    ['SAR', 'Sälen', 1, 1],
    ['HIG', 'High Coast', 1, 1],
    ['SKU', 'Skuleberget', 1, 1],
    ['ARE', 'Åre', 1, 2],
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
    ['LUL', 'Luleå archipelago', 1, 2],
    ['GCT', 'Gammelstad church town', 0.5, 1],
    ['SAU', 'Sauna and ice plunge', 0.5, 1],
  ],
  transport: [
    ['$SJT', 'SJ train', 1, 1],
    ['$NIG', 'Night train to Narvik', 1, 1],
    ['$FER', 'Gotland ferry', 1, 1],
    ['$BOA', 'Waxholmsbolaget boat', 0.5, 1],
    ['$DOM', 'Domestic flight', 0.5, 1],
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
  ['$SJT', 'ARN'], ['$SJT', 'GOT'], ['$SJT', 'MAL'], ['$SJT', 'UPP'], ['$SJT', 'FAL'], ['$SJT', 'LUL'],
  ['$NIG', 'ARN'], ['$NIG', 'KIR'], ['$NIG', 'ABI'], ['$FER', 'VIS'], ['$FER', 'OLA'], ['$FER', 'KOS'],
  ['$BOA', 'GAM'], ['$BOA', 'ARC'], ['$BOA', 'SAN'], ['$BOA', 'DRO'], ['$BOA', 'BIR'], ['$DOM', 'ARN'],
  ['$DOM', 'GOT'], ['$DOM', 'KIR'], ['$DOM', 'VIS'], ['$DOM', 'LUL'], ['$DOM', 'ARE'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['ARN', 'BIR'], ['ARN', 'GAM'], ['ARN', 'DRO'], ['ARN', 'SAN'], ['ARC', 'BIR'], ['ARN', 'ROY'], ['GAM', 'VAS'], ['ABB', 'SKA'],
  ['CIT', 'FOT'], ['MON', 'SOD'], ['MET', 'SAN'], ['FIK', 'MAR'], ['DRO', 'SIG'], ['ABB', 'ARC'], ['BIR', 'GAM'], ['ARN', 'VAS'],
  ['ROY', 'SKA'], ['CIT', 'SOD'], ['FOT', 'MON'], ['MET', 'SIG'], ['FIK', 'SAN'], ['DRO', 'MAR'], ['ABB', 'BIR'], ['ARC', 'ARN'],
  ['GAM', 'ROY'], ['SKA', 'VAS'], ['CIT', 'MON'], ['FOT', 'SOD'], ['FIK', 'MET'], ['MAR', 'SAN'], ['ARC', 'DRO'], ['BIR', 'SIG'],
  ['ARN', 'SKA'], ['GAM', 'SOD'], ['ROY', 'VAS'], ['ABB', 'CIT'], ['FOT', 'MET'], ['MON', 'SAN'], ['FIK', 'SIG'], ['ARC', 'MAR'],
  ['BIR', 'DRO'], ['MAL', 'VIS'], ['KIR', 'LUL'], ['ARN', 'CIT'], ['GAM', 'SKA'], ['ROY', 'SOD'], ['ABB', 'VAS'], ['FOT', 'MAR'],
  ['MON', 'SIG'], ['DRO', 'MET'], ['ARC', 'FIK'], ['BIR', 'SAN'], ['MAL', 'OLA'], ['TUR', 'VIS'], ['ABI', 'LUL'], ['ARN', 'FOT'],
  ['GAM', 'MON'], ['ROY', 'SAN'], ['ABB', 'SOD'], ['CIT', 'VAS'], ['MET', 'SKA'], ['MAR', 'SIG'], ['DRO', 'FIK'], ['MAL', 'OST'],
  ['LUN', 'OLA'], ['ALE', 'KIV'], ['KAL', 'VIS'], ['GLA', 'GOL'], ['AST', 'FAR'], ['ARN', 'UPP'], ['ARC', 'GAM'], ['BIR', 'ROY'],
  ['HIG', 'LUL'], ['KIR', 'KUN'], ['ABB', 'FOT'], ['SKA', 'SOD'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
