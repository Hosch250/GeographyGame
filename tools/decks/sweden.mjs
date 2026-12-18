// Sweden destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Stockholm (ARN) and Gothenburg (GOT) are the hubs; SJ trains join the cities, the night train runs to Lapland, and a ferry crosses to Gotland.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SwedenDeck',
  title: 'Sweden',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  stockholm: [
    ['ARN', 'Arlanda Airport', 0.5, 2],
    ['GAM', 'Gamla Stan', 0.5, 2],
    ['ROY', 'Royal Palace', 0.5, 2],
    ['VAS', 'Vasa Museum', 0.5, 2],
    ['ABB', 'ABBA The Museum', 0.5, 2],
    ['SKA', 'Skansen', 0.5, 2],
    ['CIT', 'City Hall tower', 0.5, 2],
    ['FOT', 'Fotografiska', 0.5, 2],
    ['SOD', 'Södermalm', 0.5, 2],
    ['MON', 'Monteliusvägen view', 0.5, 2, 'pm'],
    ['MET', 'T-bana art', 0.5, 2],
    ['FIK', 'Fika', 0.5, 2],
    ['MAR', 'Moderna Museet', 0.5, 2],
    ['DRO', 'Drottningholm Palace', 1, 2],
    ['ARC', 'Archipelago boat', 1, 2],
    ['SAN', 'Sandhamn', 1, 2],
    ['SIG', 'Sigtuna', 1, 2],
    ['BIR', 'Birka', 1, 2],
  ],
  gothenburgAndTheWest: [
    ['GOT', 'Landvetter Airport', 0.5, 2],
    ['HAG', 'Haga café', 0.5, 2],
    ['LIS', 'Liseberg', 0.5, 2],
    ['FEK', 'Feskekörka', 0.5, 2],
    ['SHE', 'Shellfish safari', 1, 2],
    ['MAS', 'Marstrand', 1, 2],
    ['SMO', 'Smögen', 1, 2],
    ['KOS', 'Koster Islands', 1, 2],
    ['GOC', 'Göta Canal', 1, 2],
  ],
  south: [
    ['MAL', 'Malmö', 1, 2],
    ['TUR', 'Turning Torso', 0.5, 2],
    ['LUN', 'Lund Cathedral', 1, 2],
    ['ALE', 'Ale\'s Stones', 1, 2],
    ['OST', 'Österlen', 1, 2],
    ['KIV', 'Kivik apple market', 0.5, 2],
    ['KAL', 'Kalmar Castle', 1, 2],
    ['OLA', 'Öland', 1, 2],
    ['GLA', 'Kingdom of Crystal glassworks', 1, 2],
    ['AST', 'Astrid Lindgren\'s World', 1, 2],
    ['VIS', 'Visby', 1, 2],
    ['GOL', 'Gotland', 1, 2],
    ['FAR', 'Fårö', 1, 2],
  ],
  central: [
    ['UPP', 'Uppsala', 1, 2],
    ['GAU', 'Gamla Uppsala mounds', 0.5, 2],
    ['DAL', 'Dalarna', 1, 2],
    ['DAH', 'Dala horse workshop', 0.5, 2],
    ['SIL', 'Lake Siljan', 1, 2],
    ['MID', 'Midsummer', 1, 2],
    ['FAL', 'Falun copper mine', 1, 2],
    ['SAR', 'Sälen', 1, 2],
    ['HIG', 'High Coast', 1, 2],
    ['SKU', 'Skuleberget', 1, 2],
    ['ARE', 'Åre', 1, 2],
  ],
  lapland: [
    ['KIR', 'Kiruna', 1, 2],
    ['ICE', 'Icehotel', 1, 2],
    ['ABI', 'Abisko Aurora Sky Station', 0.5, 2, 'pm'],
    ['KUN', 'Kungsleden', 1, 2],
    ['KEB', 'Kebnekaise', 1, 2],
    ['DOG', 'Dog sledding', 1, 2],
    ['SAM', 'Sámi reindeer', 1, 2],
    ['JOK', 'Jokkmokk winter market', 1, 2],
    ['TRE', 'Treehotel', 1, 2],
    ['LUL', 'Luleå archipelago', 1, 2],
    ['GCT', 'Gammelstad church town', 0.5, 2],
    ['SAU', 'Sauna and ice plunge', 0.5, 2],
  ],
  transport: [
    ['$SJT', 'SJ train', 1, 2],
    ['$NIG', 'Night train to Narvik', 1, 2],
    ['$FER', 'Gotland ferry', 1, 2],
    ['$BOA', 'Waxholmsbolaget boat', 0.5, 2],
    ['$DOM', 'Domestic flight', 0.5, 2],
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

export const buildDeck = (counts) => makeDeck(areas, links, counts);
