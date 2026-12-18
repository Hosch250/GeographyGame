// Prague destination deck (Grand Tour plan). City deck under Czechia. Not balanced yet.
// Day trips leave from Praha hlavní nádraží, the Florenc bus station or Václav Havel Airport (PRG).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PragueDeck',
  title: 'Prague',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  hradcany: [
    ['CAS', 'Prague Castle', 0.5, 2],
    ['VIT', 'St Vitus Cathedral', 0.5, 2],
    ['GOL', 'Golden Lane', 0.5, 2],
    ['GUA', 'Castle changing of the guard', 0.5, 2, 'am'],
    ['STR', 'Strahov Monastery library', 0.5, 2],
    ['LOR', 'Loreta', 0.5, 2],
    ['NOV', 'Nový Svět lane', 0.5, 2],
    ['ROY', 'Royal Garden', 0.5, 2],
  ],
  malaStrana: [
    ['CHB', 'Charles Bridge at dawn', 0.5, 2, 'am'],
    ['NIC', 'St Nicholas Church', 0.5, 2],
    ['KAM', 'Kampa Island', 0.5, 2],
    ['LEN', 'Lennon Wall', 0.5, 2],
    ['WAL', 'Wallenstein Garden', 0.5, 2],
    ['PET', 'Petřín Hill and tower', 0.5, 2],
    ['KAF', 'Kafka Museum', 0.5, 2],
    ['VRT', 'Vrtba Garden', 0.5, 2],
  ],
  oldTown: [
    ['OTS', 'Old Town Square', 0.5, 2],
    ['AST', 'The Astronomical Clock', 0.5, 2],
    ['TYN', 'Týn Church', 0.5, 2],
    ['OTH', 'Old Town Hall tower', 0.5, 2],
    ['KLE', 'Klementinum library', 0.5, 2],
    ['HAV', 'Havelská market', 0.5, 2],
    ['BET', 'Bethlehem Chapel', 0.5, 2],
    ['CON', 'Classical concert in a church', 0.5, 2, 'pm'],
    ['BLK', 'Black light theatre', 0.5, 2, 'pm'],
  ],
  josefov: [
    ['JEW', 'Jewish Quarter synagogues', 0.5, 2],
    ['CEM', 'Old Jewish Cemetery', 0.5, 2],
    ['SPA', 'Spanish Synagogue', 0.5, 2],
    ['RUD', 'Rudolfinum', 0.5, 2],
  ],
  newTown: [
    ['WEN', 'Wenceslas Square', 0.5, 2],
    ['MUS', 'National Museum', 0.5, 2],
    ['MUC', 'Mucha Museum', 0.5, 2],
    ['DAN', 'Dancing House', 0.5, 2],
    ['NTH', 'National Theatre opera', 0.5, 2, 'pm'],
    ['COM', 'Museum of Communism', 0.5, 2],
    ['MUN', 'Municipal House', 0.5, 2],
    ['LUC', 'Lucerna Passage', 0.5, 2],
  ],
  beerAndFood: [
    ['BEE', 'Beer hall crawl', 0.5, 2, 'pm'],
    ['TRD', 'Trdelník and svíčková', 0.5, 2],
    ['NAP', 'Náplavka farmers\' market', 0.5, 2, 'am'],
    ['BRW', 'U Fleků brewery', 0.5, 2, 'pm'],
  ],
  outerDistricts: [
    ['VYS', 'Vyšehrad', 0.5, 2],
    ['ZIZ', 'Žižkov TV Tower', 0.5, 2],
    ['LET', 'Letná beer garden', 0.5, 2, 'pm'],
    ['DOX', 'DOX contemporary art', 0.5, 2],
    ['TRO', 'Troja Palace and the zoo', 0.5, 2],
    ['VIN', 'Vinohrady wine bars', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['KUT', 'Kutná Hora\'s bone church', 1, 2],
    ['KRU', 'Český Krumlov', 1, 2],
    ['KAR', 'Karlštejn Castle', 1, 2],
    ['TER', 'Terezín', 1, 2],
    ['PIL', 'Pilsner Urquell brewery', 1, 2],
    ['KVA', 'Karlovy Vary spa town', 1, 2],
    ['BOH', 'Bohemian Switzerland', 1, 2],
    ['PRG', 'Václav Havel Airport', 0.5, 2],
  ],
  transport: [
    ['$TRM', 'Tram', 0.5, 2],
    ['$MET', 'Metro', 0.5, 2],
    ['$FUN', 'Petřín funicular', 0.5, 2],
    ['$BOA', 'Vltava river boat', 0.5, 2],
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
