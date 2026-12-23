// Oslo destination deck (Grand Tour plan). City deck under Norway. Not balanced yet.
// Day trips leave from Oslo S for the trains, the Aker Brygge piers for the fjord ferries, or Oslo Airport (OSL) on the Flytoget.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'OsloDeck',
  title: 'Oslo',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.75, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  waterfront: [
    ['OPE', 'Opera House roof', 0.5, 2],
    ['OPB', 'Opera or ballet performance', 0.5, 2, 'pm'],
    ['MUN', 'MUNCH museum', 0.5, 2],
    ['DEI', 'Deichman library', 0.5, 2],
    ['SAU', 'Floating sauna', 0.5, 2],
    ['BAR', 'Barcode district', 0.5, 2],
    ['AKE', 'Akershus Fortress', 0.5, 2],
    ['RES', 'Resistance Museum', 0.5, 2],
    ['AKB', 'Aker Brygge', 0.5, 2, 'pm'],
    ['AST', 'Astrup Fearnley Museum', 0.5, 2],
    ['TJU', 'Tjuvholmen', 0.5, 2],
    ['NPC', 'Nobel Peace Center', 0.5, 2],
  ],
  centre: [
    ['CTH', 'City Hall', 0.5, 2],
    ['KJG', 'Karl Johans gate', 0.5, 2],
    ['PAL', 'Royal Palace', 0.5, 2],
    ['GUA', 'Palace guard change', 0.5, 2],
    ['NAT', 'National Museum', 0.5, 2],
    ['CAT', 'Oslo Cathedral', 0.5, 2],
    ['PAR', 'Parliament', 0.5, 2],
    ['THE', 'National Theatre', 0.5, 2, 'pm'],
    ['MAT', 'Mathallen food hall', 0.5, 2],
  ],
  grunerlKka: [
    ['GRU', 'Grünerløkka cafés', 0.5, 2],
    ['AKR', 'Akerselva river walk', 0.5, 2],
    ['BLA', 'Blå jazz club', 0.5, 2, 'pm'],
    ['VIN', 'Vintage shops', 0.5, 2],
  ],
  frogner: [
    ['VIG', 'Vigeland Park', 0.5, 2],
    ['FRO', 'Frogner Park', 0.5, 2],
    ['EMA', 'Emanuel Vigeland Mausoleum', 0.5, 2],
  ],
  bygdY: [
    ['VIK', 'Viking Age Museum', 0.5, 2],
    ['FRA', 'Fram Museum', 0.5, 2],
    ['KON', 'Kon-Tiki Museum', 0.5, 2],
    ['FOL', 'Norwegian Folk Museum', 0.5, 2],
    ['MAR', 'Maritime Museum', 0.5, 2],
    ['HUK', 'Huk beach', 0.5, 2],
  ],
  fjordAndForest: [
    ['ISL', 'Oslofjord island hopping', 0.5, 2],
    ['HOV', 'Hovedøya', 0.5, 2],
    ['SAI', 'Fjord sailing', 0.5, 2],
    ['KAY', 'Fjord kayak', 0.5, 2],
    ['SHR', 'Shrimp from the boats', 0.5, 2],
    ['HOL', 'Holmenkollen ski jump', 0.5, 2],
    ['ZIP', 'Holmenkollen zip line', 0.5, 2],
    ['FRS', 'Frognerseteren', 0.5, 2],
    ['KOR', 'Korketrekkeren toboggan', 0.5, 2],
    ['SOG', 'Sognsvann lake', 0.5, 2],
    ['NOR', 'Nordmarka', 1, 2],
    ['EKE', 'Ekeberg sculpture park', 0.5, 3],
  ],
  dayTrips: [
    ['DRO', 'Drøbak', 1, 3],
    ['FRE', 'Fredrikstad', 1, 2],
    ['TUS', 'Tusenfryd', 1, 2],
    ['LIL', 'Lillehammer', 1, 2],
    ['HAD', 'Hadeland Glassverk', 1, 2],
    ['KIS', 'Kistefos', 1, 2],
    ['OSL', 'Oslo Airport', 0.5, 2],
  ],
  transport: [
    ['$TBN', 'T-bane', 0.5, 2],
    ['$FER', 'Fjord ferry', 0.5, 2],
    ['$FLY', 'Flytoget', 0.5, 2],
    ['$BER', 'Bergen Railway', 0.5, 2],
  ],
};

export const links = [
  // the waterfront
  ['OPE', 'OPB'], ['OPE', 'MUN'], ['MUN', 'DEI'], ['DEI', 'BAR'], ['BAR', 'OPE'], ['OPE', 'SAU'], ['AKE', 'RES'],
  ['AKE', 'AKB'], ['AKB', 'AST'], ['AST', 'TJU'], ['AKB', 'NPC'],
  // the centre
  ['NPC', 'CTH'], ['CTH', 'KJG'], ['KJG', 'PAL'], ['PAL', 'GUA'], ['KJG', 'PAR'], ['PAR', 'CAT'], ['CAT', 'KJG'],
  ['THE', 'NAT'], ['NAT', 'CTH'], ['THE', 'KJG'], ['MAT', 'AKR'], ['DEI', 'CAT'],
  // Grünerløkka
  ['GRU', 'AKR'], ['AKR', 'BLA'], ['GRU', 'VIN'], ['AKR', 'CAT'],
  // Frogner
  ['VIG', 'FRO'], ['FRO', 'EMA'], ['FRO', 'PAL'],
  // Bygdøy
  ['VIK', 'FRO'], ['VIK', 'FOL'], ['FOL', 'FRA'], ['FRA', 'KON'], ['KON', 'MAR'], ['VIK', 'HUK'],
  // fjord and forest
  ['ISL', 'HOV'], ['HOV', 'OPE'], ['ISL', 'SAI'], ['SAI', 'KAY'], ['SHR', 'AKB'], ['HOL', 'ZIP'], ['HOL', 'FRS'],
  ['FRS', 'KOR'], ['FRS', 'NOR'], ['SOG', 'NOR'], ['EKE', 'BAR'], ['EMA', 'HOL'],
  // day trips
  ['DRO', 'ISL'], ['FRE', 'DRO'], ['TUS', 'EKE'], ['OSL', 'LIL'], ['LIL', 'HAD'], ['HAD', 'KIS'],
  // transport
  ['$TBN', 'KJG'], ['$TBN', 'NAT'], ['$TBN', 'GRU'], ['$TBN', 'FRO'], ['$TBN', 'HOL'], ['$TBN', 'FRS'],
  ['$TBN', 'SOG'], ['$FER', 'AKB'], ['$FER', 'VIK'], ['$FER', 'HOV'], ['$FER', 'ISL'], ['$FER', 'DRO'],
  ['$FLY', 'OSL'], ['$FLY', 'KJG'], ['$BER', 'KJG'], ['$BER', 'OSL'], ['$BER', 'HAD'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['HOV', 'ISL'], ['EKE', 'HOL'], ['AKB', 'OPE'], ['DEI', 'NPC'], ['BAR', 'EKE'], ['AKB', 'SHR'], ['ISL', 'SOG'], ['HOL', 'HOV'],
  ['FRS', 'ISL'], ['OPE', 'SAU'], ['OPB', 'RES'], ['MUN', 'TJU'], ['BAR', 'DEI'], ['AKE', 'AST'], ['AKB', 'NPC'], ['HOV', 'SAI'],
  ['KAY', 'SHR'], ['HOL', 'ZIP'], ['FRS', 'KOR'], ['NOR', 'SOG'], ['CAT', 'KJG'], ['EKE', 'ISL'], ['OPE', 'RES'], ['OPB', 'SAU'],
  ['MUN', 'NPC'], ['DEI', 'TJU'], ['AKE', 'BAR'], ['AKB', 'AST'], ['HOV', 'KAY'], ['SAI', 'SHR'], ['HOL', 'KOR'], ['FRS', 'ZIP'],
  ['EKE', 'SOG'], ['CTH', 'KJG'], ['ISL', 'NOR'], ['OPE', 'TJU'], ['MUN', 'OPB'], ['DEI', 'SAU'], ['BAR', 'RES'], ['AKE', 'NPC'],
  ['KJG', 'PAL'], ['CAT', 'NAT'], ['HOV', 'SHR'], ['SAI', 'ZIP'], ['KAY', 'KOR'], ['HOL', 'SOG'], ['FRS', 'NOR'], ['AKB', 'OPB'],
  ['AST', 'OPE'], ['CTH', 'MAT'], ['EKE', 'HOV'], ['MUN', 'SAU'], ['DEI', 'RES'], ['BAR', 'TJU'], ['AKB', 'AKE'], ['AST', 'NPC'],
  ['KJG', 'NAT'], ['PAL', 'PAR'], ['GUA', 'THE'], ['CAT', 'MAT'], ['ISL', 'SAI'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
