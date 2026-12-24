// Oslo destination deck (Grand Tour plan). City deck under Norway. Not balanced yet.
// Day trips leave from Oslo S for the trains, the Aker Brygge piers for the fjord ferries, or Oslo Airport (OSL) on the Flytoget.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'OsloDeck',
  title: 'Oslo',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.85, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  waterfront: [
    ['OPE', 'Opera House roof', 0.5, 2],
    ['OPB', 'Opera or ballet performance', 0.5, 1, 'pm'],
    ['MUN', 'MUNCH museum', 0.5, 2],
    ['DEI', 'Deichman library', 0.5, 2],
    ['SAU', 'Floating sauna', 0.5, 2],
    ['BAR', 'Barcode district', 0.5, 2],
    ['AKE', 'Akershus Fortress', 0.5, 2],
    ['RES', 'Resistance Museum', 0.5, 2],
    ['AKB', 'Aker Brygge', 0.5, 1, 'pm'],
    ['AST', 'Astrup Fearnley Museum', 0.5, 2],
    ['TJU', 'Tjuvholmen', 0.5, 1],
    ['NPC', 'Nobel Peace Center', 0.5, 2],
    ['SOR', 'Sørenga seawater pool', 0.5, 2],
  ],
  centre: [
    ['CTH', 'City Hall', 0.5, 2],
    ['KJG', 'Karl Johans gate', 0.5, 2],
    ['PAL', 'Royal Palace', 0.5, 2],
    ['GUA', 'Palace guard change', 0.5, 2],
    ['NAT', 'National Museum', 0.5, 2],
    ['CAT', 'Oslo Cathedral', 0.5, 2],
    ['PAR', 'Parliament', 0.5, 2],
    ['THE', 'National Theatre', 0.5, 1, 'pm'],
    ['MAT', 'Mathallen food hall', 0.5, 2],
  ],
  grunerlKka: [
    ['GRU', 'Grünerløkka cafés', 0.5, 1],
    ['AKR', 'Akerselva river walk', 0.5, 1],
    ['BLA', 'Blå jazz club', 0.5, 1, 'pm'],
    ['VIN', 'Vintage shops', 0.5, 1],
    ['VUL', 'Vulkan and the Mathallen', 0.5, 1],
  ],
  frogner: [
    ['VIG', 'Vigeland Park', 0.5, 1],
    ['FRO', 'Frogner Park', 0.5, 1],
    ['EMA', 'Emanuel Vigeland Mausoleum', 0.5, 1],
  ],
  bygdY: [
    ['VIK', 'Viking Age Museum', 0.5, 1],
    ['FRA', 'Fram Museum', 0.5, 1],
    ['KON', 'Kon-Tiki Museum', 0.5, 1],
    ['FOL', 'Norwegian Folk Museum', 0.5, 1],
    ['MAR', 'Maritime Museum', 0.5, 1],
    ['HUK', 'Huk beach', 0.5, 1],
  ],
  fjordAndForest: [
    ['ISL', 'Oslofjord island hopping', 0.5, 1],
    ['HOV', 'Hovedøya', 0.5, 1],
    ['SAI', 'Fjord sailing', 0.5, 2],
    ['KAY', 'Fjord kayak', 0.5, 2],
    ['SHR', 'Shrimp from the boats', 0.5, 2],
    ['HOL', 'Holmenkollen ski jump', 0.5, 2],
    ['ZIP', 'Holmenkollen zip line', 0.5, 2],
    ['FRS', 'Frognerseteren', 0.5, 2],
    ['KOR', 'Korketrekkeren toboggan', 0.5, 2],
    ['SOG', 'Sognsvann lake', 0.5, 2],
    ['NOR', 'Nordmarka', 1, 2],
    ['EKE', 'Ekeberg sculpture park', 0.5, 2],
  ],
  dayTrips: [
    ['DRO', 'Drøbak', 1, 1],
    ['FRE', 'Fredrikstad', 1, 1],
    ['TUS', 'Tusenfryd', 1, 1],
    ['LIL', 'Lillehammer', 1, 1],
    ['HAD', 'Hadeland Glassverk', 1, 1],
    ['KIS', 'Kistefos', 1, 1],
    ['OSL', 'Oslo Airport', 0.5, 2],
    ['HAL', 'Halden and Fredriksten fortress', 1, 1],
    ['TON', 'Tønsberg and the Oseberg mound', 1, 1],
    ['RJU', 'Rjukan and the heavy water plant', 1, 1],
    ['NOR2', 'Norefjell', 1, 1],
  ],
  transport: [
    ['$T1', 'T-bane line 1', 0.5, 1],
    ['$T5', 'T-bane line 5', 0.5, 1],
    ['$TR12', 'Tram 12', 0.5, 2],
    ['$TR11', 'Tram 11', 0.5, 2],
    ['$TR19', 'Tram 19', 0.5, 2],
    ['$B30', 'Bus 30 to Bygdøy', 0.5, 2],
    ['$B91', 'Bygdøy ferry', 0.5, 1],
    ['$IHF', 'Island-hopping ferry', 0.5, 1],
    ['$FLY', 'Flytoget', 0.5, 1],
    ['$DRF', 'Boat to Drøbak', 0.5, 1],
    ['$OST', 'Train down the Østfold line', 0.5, 1],
    ['$VST', 'Train down the Vestfold line', 0.5, 1],
    ['$DOV', 'Train to Lillehammer', 0.5, 1],
    ['$HAB', 'Bus to Hadeland and the mountains', 0.5, 1],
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
  
  // retune: transport lines and new links
  ['$T1', 'KJG'], ['$T1', 'NAT'], ['$T1', 'HOL'], ['$T1', 'ZIP'], ['$T1', 'FRS'], ['$T1', 'KOR'], ['$T1', 'NOR'],
  ['$T5', 'KJG'], ['$T5', 'GRU'], ['$T5', 'SOG'], ['$TR12', 'waterfront'], ['$TR12', 'centre'], ['$TR12', 'frogner'], ['$TR11', 'centre'],
  ['$TR11', 'grunerlKka'], ['$TR11', 'VUL'], ['$TR19', 'centre'], ['$TR19', 'EKE'], ['$TR19', 'SOR'], ['$TR19', 'MUN'], ['$B30', 'centre'],
  ['$B30', 'bygdY'], ['$B91', 'AKB'], ['$B91', 'bygdY'], ['$IHF', 'AKB'], ['$IHF', 'ISL'], ['$IHF', 'HOV'], ['$IHF', 'SAI'],
  ['$IHF', 'KAY'], ['$IHF', 'SHR'], ['$FLY', 'OSL'], ['$FLY', 'KJG'], ['$DRF', 'AKB'], ['$DRF', 'DRO'], ['$OST', 'OPE'],
  ['$OST', 'TUS'], ['$OST', 'FRE'], ['$OST', 'HAL'], ['$VST', 'NAT'], ['$VST', 'TON'], ['$DOV', 'OSL'], ['$DOV', 'LIL'],
  ['$HAB', 'NAT'], ['$HAB', 'HAD'], ['$HAB', 'KIS'], ['$HAB', 'NOR2'], ['$HAB', 'RJU'],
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
  ['KJG', 'NAT'], ['PAL', 'PAR'], ['GUA', 'THE'], ['CAT', 'MAT'], ['ISL', 'SAI'], ['RJU', 'DRO'], ['RJU', 'FRE'], ['RJU', 'HAL'],
  ['RJU', 'TON'], ['RJU', 'TUS'], ['NOR2', 'DRO'], ['NOR2', 'FRE'], ['NOR2', 'HAL'], ['NOR2', 'TON'], ['NOR2', 'TUS'], ['LIL', 'DRO'],
  ['LIL', 'FRE'], ['LIL', 'HAL'], ['LIL', 'TON'], ['LIL', 'TUS'], ['HAD', 'DRO'], ['HAD', 'FRE'], ['HAD', 'HAL'], ['HAD', 'TON'],
  ['HAD', 'TUS'], ['KIS', 'DRO'], ['KIS', 'FRE'], ['KIS', 'HAL'], ['KIS', 'TON'], ['KIS', 'TUS'], ['HAL', 'TON'], ['FRE', 'TON'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
