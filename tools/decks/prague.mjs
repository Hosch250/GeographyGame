// Prague destination deck (Grand Tour plan). City deck under Czechia. Not balanced yet.
// Day trips leave from Praha hlavní nádraží, the Florenc bus station or Václav Havel Airport (PRG).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PragueDeck',
  title: 'Prague',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.25, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  hradcany: [
    ['CAS', 'Prague Castle', 0.5, 3],
    ['VIT', 'St Vitus Cathedral', 0.5, 3],
    ['GOL', 'Golden Lane', 0.5, 3],
    ['GUA', 'Castle changing of the guard', 0.5, 3, 'am'],
    ['STR', 'Strahov Monastery library', 0.5, 4],
    ['LOR', 'Loreta', 0.5, 3],
    ['NOV', 'Nový Svět lane', 0.5, 2],
    ['ROY', 'Royal Garden', 0.5, 3],
  ],
  malaStrana: [
    ['CHB', 'Charles Bridge at dawn', 0.5, 3, 'am'],
    ['NIC', 'St Nicholas Church', 0.5, 4],
    ['KAM', 'Kampa Island', 0.5, 4],
    ['LEN', 'Lennon Wall', 0.5, 3],
    ['WAL', 'Wallenstein Garden', 0.5, 3],
    ['PET', 'Petřín Hill and tower', 0.5, 4],
    ['KAF', 'Kafka Museum', 0.5, 4],
    ['VRT', 'Vrtba Garden', 0.5, 3],
  ],
  oldTown: [
    ['OTS', 'Old Town Square', 0.5, 4],
    ['AST', 'The Astronomical Clock', 0.5, 3],
    ['TYN', 'Týn Church', 0.5, 3],
    ['OTH', 'Old Town Hall tower', 0.5, 3],
    ['KLE', 'Klementinum library', 0.5, 4],
    ['HAV', 'Havelská market', 0.5, 4],
    ['BET', 'Bethlehem Chapel', 0.5, 3],
    ['CON', 'Classical concert in a church', 0.5, 3, 'pm'],
    ['BLK', 'Black light theatre', 0.5, 2, 'pm'],
  ],
  josefov: [
    ['JEW', 'Jewish Quarter synagogues', 0.5, 3],
    ['CEM', 'Old Jewish Cemetery', 0.5, 3],
    ['SPA', 'Spanish Synagogue', 0.5, 4],
    ['RUD', 'Rudolfinum', 0.5, 3],
  ],
  newTown: [
    ['WEN', 'Wenceslas Square', 0.5, 3],
    ['MUS', 'National Museum', 0.5, 4],
    ['MUC', 'Mucha Museum', 0.5, 3],
    ['DAN', 'Dancing House', 0.5, 3],
    ['NTH', 'National Theatre opera', 0.5, 3, 'pm'],
    ['COM', 'Museum of Communism', 0.5, 3],
    ['MUN', 'Municipal House', 0.5, 4],
    ['LUC', 'Lucerna Passage', 0.5, 3],
  ],
  beerAndFood: [
    ['BEE', 'Beer hall crawl', 0.5, 4, 'pm'],
    ['TRD', 'Trdelník and svíčková', 0.5, 3],
    ['NAP', 'Náplavka farmers\' market', 0.5, 3, 'am'],
    ['BRW', 'U Fleků brewery', 0.5, 2, 'pm'],
  ],
  outerDistricts: [
    ['VYS', 'Vyšehrad', 0.5, 3],
    ['ZIZ', 'Žižkov TV Tower', 0.5, 3],
    ['LET', 'Letná beer garden', 0.5, 3, 'pm'],
    ['DOX', 'DOX contemporary art', 0.5, 3],
    ['TRO', 'Troja Palace and the zoo', 0.5, 3],
    ['VIN', 'Vinohrady wine bars', 0.5, 3, 'pm'],
  ],
  dayTrips: [
    ['KUT', 'Kutná Hora\'s bone church', 1, 4],
    ['KRU', 'Český Krumlov', 1, 3],
    ['KAR', 'Karlštejn Castle', 1, 3],
    ['TER', 'Terezín', 1, 3],
    ['PIL', 'Pilsner Urquell brewery', 1, 3],
    ['KVA', 'Karlovy Vary spa town', 1, 3],
    ['BOH', 'Bohemian Switzerland', 1, 3],
    ['PRG', 'Václav Havel Airport', 0.5, 4],
  ],
  transport: [
    ['$TRM', 'Tram', 0.5, 3],
    ['$MET', 'Metro', 0.5, 3],
    ['$FUN', 'Petřín funicular', 0.5, 3],
    ['$BOA', 'Vltava river boat', 0.5, 3],
  ],
};

export const links = [
  // Hradčany
  ['CAS', 'VIT'], ['VIT', 'GOL'], ['CAS', 'GUA'], ['CAS', 'ROY'], ['CAS', 'LOR'], ['LOR', 'NOV'], ['LOR', 'STR'],
  // Malá Strana
  ['CAS', 'NIC'], ['NIC', 'CHB'], ['CHB', 'KAM'], ['KAM', 'LEN'], ['LEN', 'NIC'], ['NIC', 'WAL'], ['WAL', 'CAS'],
  ['KAM', 'KAF'], ['NIC', 'VRT'], ['VRT', 'PET'], ['STR', 'PET'],
  // the Old Town
  ['CHB', 'KLE'], ['KLE', 'OTS'], ['OTS', 'AST'], ['AST', 'OTH'], ['OTS', 'TYN'], ['OTS', 'HAV'], ['HAV', 'BET'],
  ['BET', 'KLE'], ['CON', 'KLE'], ['BLK', 'OTS'],
  // Josefov
  ['OTS', 'JEW'], ['JEW', 'CEM'], ['CEM', 'SPA'], ['RUD', 'KAF'], ['RUD', 'JEW'],
  // the New Town
  ['HAV', 'WEN'], ['WEN', 'MUS'], ['WEN', 'MUC'], ['MUC', 'MUN'], ['MUN', 'OTS'], ['WEN', 'LUC'], ['LUC', 'NTH'],
  ['NTH', 'DAN'], ['COM', 'MUN'], ['NTH', 'KLE'],
  // beer and food
  ['BEE', 'WEN'], ['TRD', 'OTS'], ['NAP', 'DAN'], ['BRW', 'NTH'],
  // the outer districts
  ['DAN', 'VYS'], ['NAP', 'VYS'], ['MUS', 'VIN'], ['VIN', 'ZIZ'], ['LET', 'ROY'], ['LET', 'TRO'], ['DOX', 'LET'],
  // day trips
  ['PRG', 'STR'], ['PRG', 'KVA'], ['KVA', 'PIL'], ['KAR', 'PIL'], ['KUT', 'MUS'], ['TER', 'BOH'],
  // transport
  ['$TRM', 'CAS'], ['$TRM', 'NIC'], ['$TRM', 'NTH'], ['$TRM', 'WEN'], ['$TRM', 'LET'], ['$TRM', 'VIN'],
  ['$TRM', 'DAN'], ['$MET', 'OTS'], ['$MET', 'WEN'], ['$MET', 'MUS'], ['$MET', 'MUN'], ['$MET', 'VYS'],
  ['$MET', 'ZIZ'], ['$MET', 'PRG'], ['$FUN', 'VRT'], ['$FUN', 'PET'], ['$BOA', 'CHB'], ['$BOA', 'KAM'],
  ['$BOA', 'NAP'], ['$BOA', 'TRO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
