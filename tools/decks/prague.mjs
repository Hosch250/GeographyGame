// Prague destination deck (Grand Tour plan). City deck under Czechia. Not balanced yet.
// Day trips leave from Praha hlavní nádraží, the Florenc bus station or Václav Havel Airport (PRG).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PragueDeck',
  title: 'Prague',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 1.03, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  hradcany: [
    ['CAS', 'Prague Castle', 0.5, 2],
    ['VIT', 'St Vitus Cathedral', 0.5, 2],
    ['GOL', 'Golden Lane', 0.5, 2],
    ['GUA', 'Castle changing of the guard', 0.5, 1, 'am'],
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
    ['KMU', 'Museum Kampa', 0.5, 2],
    ['SMI', 'Smíchov station', 0.5, 2],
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
    ['POW', 'Powder Tower', 0.5, 2],
  ],
  josefov: [
    ['JEW', 'Jewish Quarter synagogues', 0.5, 2],
    ['CEM', 'Old Jewish Cemetery', 0.5, 1],
    ['SPA', 'Spanish Synagogue', 0.5, 1],
    ['RUD', 'Rudolfinum', 0.5, 2],
    ['UPM', 'Museum of Decorative Arts', 0.5, 1],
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
    ['FRG', 'Franciscan Garden', 0.5, 2],
    ['EMM', 'Emmaus Monastery', 0.5, 2],
    ['HLN', 'Prague main station', 0.5, 2],
    ['FLB', 'Florenc bus station', 0.5, 2],
  ],
  beerAndFood: [
    ['BEE', 'Beer hall crawl', 0.5, 1, 'pm'],
    ['TRD', 'Trdelník and svíčková', 0.5, 1],
    ['NAP', 'Náplavka farmers\' market', 0.5, 1, 'am'],
    ['BRW', 'U Fleků brewery', 0.5, 1, 'pm'],
  ],
  outerDistricts: [
    ['VYS', 'Vyšehrad', 0.5, 2],
    ['ZIZ', 'Žižkov TV Tower', 0.5, 2],
    ['LET', 'Letná beer garden', 0.5, 2, 'pm'],
    ['DOX', 'DOX contemporary art', 0.5, 2],
    ['TRO', 'Troja Palace and the zoo', 0.5, 2],
    ['VIN', 'Vinohrady wine bars', 0.5, 2, 'pm'],
    ['RIE', 'Riegrovy sady beer garden', 0.5, 2],
    ['STM', 'Stromovka park', 0.5, 2],
    ['HOL', 'Holešovice market', 0.5, 2],
    ['SAR', 'Divoká Šárka', 0.5, 2],
    ['HLS', 'Holešovice station', 0.5, 2],
  ],
  dayTrips: [
    ['KUT', 'Kutná Hora\'s bone church', 1, 2],
    ['KRU', 'Český Krumlov', 1, 1],
    ['KAR', 'Karlštejn Castle', 1, 2],
    ['TER', 'Terezín', 1, 1],
    ['PIL', 'Pilsner Urquell brewery', 1, 1],
    ['KVA', 'Karlovy Vary spa town', 1, 1],
    ['BOH', 'Bohemian Switzerland', 1, 1],
    ['PRG', 'Václav Havel Airport', 0.5, 1],
    ['MEL', 'Mělník and Kokořín', 1, 1],
    ['KON', 'Konopiště Castle', 1, 2],
    ['KRI', 'Křivoklát Castle', 1, 2],
    ['BRN', 'Brno', 1, 1],
  ],
  kutnaHora: [
    ['SBC', 'St Barbara\'s Cathedral', 0.5, 1],
  ],
  krumlov: [
    ['KRF', 'Vltava rafting in Krumlov', 0.5, 1],
  ],
  plzen: [
    ['PLZ', 'Republic Square, Plzeň', 0.5, 1],
  ],
  karlovyVary: [
    ['KVC', 'Mill Colonnade', 0.5, 1],
  ],
  elbe: [
    ['TMF', 'Terezín Small Fortress', 0.5, 1],
    ['MCW', 'Mělník chateau winery', 0.5, 1],
    ['HRE', 'Hřensko', 0.5, 1],
  ],
  central: [
    ['BNS', 'Benešov', 0.5, 1],
    ['BER', 'Beroun', 0.5, 1],
  ],
  moravia: [
    ['SPB', 'Špilberk Castle, Brno', 0.5, 1],
  ],
  transport: [
    ['$FUN', 'Petřín funicular', 0.5, 1],
    ['$BOA', 'Vltava river boat', 0.5, 1],
    ['$T22', 'Tram 22', 0.5, 2],
    ['$T17', 'Tram 17', 0.5, 2],
    ['$MA', 'Metro A', 0.5, 2],
    ['$MB', 'Metro B', 0.5, 2],
    ['$MC', 'Metro C', 0.5, 2],
    ['$AE', 'Airport Express bus', 0.5, 2],
    
    
    
    
    
    
    ['$KUT', 'Train to Kutná Hora', 0.5, 1],
    ['$PIL', 'Train to Plzeň', 0.5, 1],
    ['$KVB', 'Bus to Karlovy Vary', 0.5, 1],
    ['$TER', 'Bus to Terezín and Mělník', 0.5, 1],
    ['$KRU', 'Bus to Český Krumlov', 0.5, 1],
    ['$KAR', 'Train to Karlštejn', 0.5, 1],
    ['$BRN', 'Train to Brno', 0.5, 1],
    ['$KON', 'Train to Benešov', 0.5, 1],
    ['$BOH', 'Train to Děčín', 0.5, 2],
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
  ['$FUN', 'VRT'], ['$FUN', 'PET'], ['$BOA', 'CHB'], ['$BOA', 'KAM'],
  ['$BOA', 'NAP'], ['$BOA', 'TRO'],
  // retune: transport lines and new links
  ['$T22', 'hradcany'], ['$T22', 'malaStrana'], ['$T22', 'newTown'], ['$T22', 'outerDistricts'], ['$T17', 'josefov'], ['$T17', 'newTown'], ['$T17', 'outerDistricts'],
  ['$MA', 'malaStrana'], ['$MA', 'oldTown'], ['$MA', 'newTown'], ['$MA', 'outerDistricts'], ['$MB', 'newTown'], ['$MB', 'oldTown'], ['$MC', 'newTown'],
  ['$MC', 'outerDistricts'], ['$AE', 'PRG'], ['$AE', 'newTown'], 
  // retune: transport lines and new links
  
  // retune: transport lines and new links
  ['SBC', 'KUT'], ['KRF', 'KRU'], ['PLZ', 'PIL'], ['KVC', 'KVA'], ['TMF', 'TER'], ['MCW', 'MEL'], ['HRE', 'BOH'],
  ['BNS', 'KON'], ['BER', 'KAR'], ['BER', 'KRI'], ['SPB', 'BRN'], ['$KUT', 'HLN'], ['$KUT', 'SBC'], ['$KUT', 'KUT'],
  ['$PIL', 'SMI'], ['$PIL', 'PLZ'], ['$PIL', 'PIL'], ['$KVB', 'FLB'], ['$KVB', 'KVC'], ['$KVB', 'KVA'], ['$TER', 'FLB'],
  ['$TER', 'TMF'], ['$TER', 'TER'], ['$TER', 'MCW'], ['$TER', 'MEL'], ['$KRU', 'SMI'], ['$KRU', 'KRF'], ['$KRU', 'KRU'],
  ['$KAR', 'SMI'], ['$KAR', 'KAR'], ['$KAR', 'BER'], ['$KAR', 'KRI'], ['$BRN', 'HLN'], ['$BRN', 'SPB'], ['$BRN', 'BRN'],
  ['$KON', 'HLN'], ['$KON', 'BNS'], ['$KON', 'KON'], ['$BOH', 'HLS'], ['$BOH', 'HRE'], ['$BOH', 'BOH'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['PIL', 'BOH'], ['PIL', 'TER'], ['PIL', 'MEL'], ['PIL', 'KUT'], ['PIL', 'BRN'], ['PIL', 'KRU'], ['PIL', 'KON'], ['KVA', 'BOH'],
  ['KVA', 'TER'], ['KVA', 'MEL'], ['KVA', 'KUT'], ['KVA', 'BRN'], ['KVA', 'KRU'], ['KVA', 'KON'], ['BOH', 'BRN'], ['BOH', 'KRU'],
  ['BOH', 'KAR'], ['BOH', 'KRI'], ['BOH', 'KON'], ['TER', 'BRN'], ['TER', 'KRU'], ['TER', 'KAR'], ['TER', 'KRI'], ['TER', 'KON'],
  ['MEL', 'BRN'], ['MEL', 'KRU'], ['MEL', 'KAR'], ['MEL', 'KRI'], ['MEL', 'KON'], ['KUT', 'KRU'], ['KUT', 'KAR'], ['KUT', 'KRI'],
  ['BRN', 'KRU'], ['BRN', 'KAR'], ['BRN', 'KRI'], ['KRU', 'PRG'], ['PRG', 'KUT'], ['PRG', 'KAR'], ['PRG', 'TER'], ['PRG', 'PIL'],
  ['PRG', 'KVA'], ['PRG', 'BOH'], ['PRG', 'MEL'], ['PRG', 'KON'], ['PRG', 'KRI'], ['PRG', 'BRN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
