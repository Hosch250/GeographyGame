// Madagascar destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Ivato Airport (TNR) is the hub; Tsaradia flies to the coasts, and a 4x4 or taxi-brousse does Route Nationale 7.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MadagascarDeck',
  title: 'Madagascar',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.86, 0.3% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  antananarivo: [
    ['TNR', 'Ivato Airport', 0.5, 2],
    ['ROV', 'Rova palace', 0.5, 2],
    ['ANA', 'Analakely Market', 0.5, 2],
    ['LAK', 'Lake Anosy', 0.5, 2],
    ['TSI', 'Tsimbazaza zoo', 0.5, 2],
    ['ROM', 'Romazava dinner', 0.5, 2, 'pm'],
    ['HIR', 'Hira gasy show', 0.5, 2, 'pm'],
    ['AFP', 'Andafiavaratra Palace', 0.5, 2],
  ],
  ambohimanga: [
    ['AMB', 'Ambohimanga', 1, 1],
  ],
  lemursPark: [
    ['LEM', 'Lemurs\' Park', 0.5, 1],
  ],
  andasibe: [
    ['AND', 'Andasibe-Mantadia', 1, 2],
    ['IND', 'Indri call at dawn', 0.5, 1, 'am'],
    ['NIG', 'Night walk', 0.5, 1, 'pm'],
    ['VAK', 'Vakona reserve', 1, 1],
    ['MIT', 'Mitsinjo reserve', 0.5, 2],
  ],
  pangalanes: [
    ['PAN', 'Pangalanes Canal', 1, 2],
  ],
  toamasina: [
    ['TAM', 'Toamasina', 1, 2],
  ],
  masoala: [
    ['MAS', 'Masoala', 1, 2],
    ['NOS', 'Nosy Mangabe aye-aye', 1, 1],
    ['MRP', 'Maroantsetra by pirogue', 0.5, 1],
  ],
  sainteMarie: [
    ['SAI', 'Île Sainte-Marie', 1, 2],
    ['WHA', 'Humpback whales', 0.5, 1],
    ['PIR', 'Pirate cemetery', 0.5, 2],
    ['NAT', 'Île aux Nattes', 0.5, 2],
  ],
  nosyBe: [
    ['NBE', 'Nosy Be', 1, 2],
    ['LOK', 'Lokobe reserve', 1, 2],
    ['NOK', 'Nosy Komba', 1, 2],
    ['NTA', 'Nosy Tanikely snorkel', 1, 2],
    ['NIR', 'Nosy Iranja', 1, 2],
    ['YLA', 'Ylang-ylang distillery', 0.5, 2],
    ['MPS', 'Mont Passot sunset', 0.5, 1, 'pm'],
  ],
  diegoSuarez: [
    ['DIE', 'Diego Suarez', 1, 2],
    ['EME', 'Emerald Sea', 1, 2],
    ['AMR', 'Amber Mountain', 1, 2],
    ['TSR', 'Red Tsingy', 1, 2],
    ['TBA', 'Three Bays', 0.5, 2],
  ],
  ankarana: [
    ['ANK', 'Ankarana', 1, 2],
  ],
  antsirabe: [
    ['ANT', 'Antsirabe', 1, 2],
    ['POU', 'Pousse-pousse ride', 0.5, 1],
  ],
  ambositra: [
    ['AMV', 'Ambositra woodcarvers', 1, 2],
    ['ZAF', 'Zafimaniry villages', 1, 1],
  ],
  ranomafana: [
    ['RAN', 'Ranomafana', 1, 1],
  ],
  fianarantsoa: [
    ['FIA', 'Fianarantsoa', 1, 2],
  ],
  anjaAndTsaranoro: [
    ['ANJ', 'Anja community reserve', 1, 1],
    ['TSA', 'Tsaranoro Valley', 1, 1],
    ['PBO', 'Andringitra\'s Pic Boby', 1, 1],
  ],
  isalo: [
    ['ISA', 'Isalo', 1, 2],
    ['PIS', 'Natural swimming pool', 0.5, 1],
    ['WIN', 'Isalo window at sunset', 0.5, 1, 'pm'],
    ['CDM', 'Canyon des Makis', 0.5, 1],
  ],
  morondava: [
    ['MOR', 'Morondava', 1, 1],
    ['BAO', 'Avenue of the Baobabs', 0.5, 1, 'pm'],
  ],
  kirindy: [
    ['KIR', 'Kirindy forest', 1, 1],
  ],
  tsingyDeBemaraha: [
    ['TSB', 'Tsingy de Bemaraha', 1, 1],
    ['MAN', 'Manambolo gorge', 1, 1],
  ],
  tsiribihina: [
    ['TRT', 'Tsiribihina river trip', 1, 1],
  ],
  beloSurMer: [
    ['BEL', 'Belo-sur-Mer', 1, 1],
  ],
  anjajavy: [
    ['ANZ', 'Anjajavy', 1, 1],
  ],
  toliara: [
    ['TUL', 'Toliara', 1, 2],
  ],
  ifaty: [
    ['IFA', 'Ifaty', 1, 1],
    ['SPI', 'Spiny forest', 1, 1],
    ['REN', 'Reniala baobab forest', 0.5, 1],
  ],
  anakao: [
    ['ANS', 'Anakao', 1, 1],
    ['NVE', 'Nosy Ve', 1, 1],
    ['VEZ', 'Vezo fishing pirogue', 0.5, 1],
  ],
  fortDauphin: [
    ['FOR', 'Fort Dauphin', 1, 1],
    ['BER', 'Berenty', 1, 1],
  ],
  transport: [
    ['$DOM', 'Tsaradia flight', 0.5, 2],
    ['$PIR', 'Pirogue', 0.5, 2],
    ['$XWD', '4x4 with driver', 1, 2],
    ['$TBR', 'Taxi-brousse on the RN7', 1, 2],
    ['$TRN', 'FCE railway', 1, 1],
    ['$TBA', 'Taxi-brousse on the RN2', 1, 2],
    ['$BSM', 'Boat to Sainte-Marie', 0.5, 2],
  ],
};

export const links = [
  // Antananarivo
  ['TNR', 'ANA'], ['ANA', 'ROV'], ['ROV', 'LAK'], ['LAK', 'TSI'], ['TSI', 'ANA'], ['ROM', 'ANA'], ['HIR', 'ROV'],
  ['TNR', 'AMB'], ['TNR', 'LEM'],
  // the east
  ['TNR', 'AND'], ['AND', 'IND'], ['AND', 'NIG'], ['AND', 'VAK'], ['AND', 'PAN'], ['PAN', 'TAM'], ['TAM', 'SAI'],
  ['SAI', 'WHA'], ['SAI', 'PIR'], ['MAS', 'NOS'],
  // the north
  ['TNR', 'ANK'], ['ANK', 'YLA'], ['NBE', 'LOK'], ['NBE', 'NOK'], ['NOK', 'NTA'], ['NBE', 'NIR'], ['NBE', 'YLA'],
  ['DIE', 'EME'], ['DIE', 'AMR'], ['AMR', 'ANK'], ['ANK', 'TSR'], ['TSR', 'DIE'],
  // the highlands and the south
  ['TNR', 'ANT'], ['ANT', 'POU'], ['ANT', 'AMV'], ['AMV', 'ZAF'], ['AMV', 'RAN'], ['RAN', 'FIA'], ['FIA', 'ANJ'],
  ['ANJ', 'TSA'], ['TSA', 'ISA'], ['ISA', 'PIS'], ['ISA', 'WIN'], ['ISA', 'TUL'],
  // the west
  ['ANT', 'MOR'], ['MOR', 'BAO'], ['BAO', 'KIR'], ['KIR', 'BEL'], ['KIR', 'TSB'], ['TSB', 'MAN'], ['TRT', 'MOR'],
  ['TRT', 'MAN'],
  // the southwest coast
  ['TUL', 'IFA'], ['TUL', 'ANS'], ['ANS', 'NVE'], ['IFA', 'SPI'], ['SPI', 'BER'], ['BER', 'FOR'],
  // transport
  ['$DOM', 'TNR'], ['$DOM', 'NBE'], ['$DOM', 'DIE'],
  ['$DOM', 'SAI'], ['$DOM', 'MOR'], ['$DOM', 'TUL'], ['$DOM', 'FOR'], ['$DOM', 'MAS'], ['$DOM', 'ANZ'],
  ['$PIR', 'TRT'], ['$PIR', 'PAN'], ['$PIR', 'NOS'], ['$PIR', 'NVE'], ['$PIR', 'MAS'], ['$XWD', 'TSB'],
  ['$XWD', 'KIR'], ['$XWD', 'BEL'], ['$XWD', 'AMR'], ['$XWD', 'ANK'], ['$XWD', 'ANZ'],
  // retune: transport lines and new links
  ['$TBR', 'antananarivo'], ['$TBR', 'antsirabe'], ['$TBR', 'ambositra'], ['$TBR', 'fianarantsoa'], ['$TBR', 'isalo'], ['$TBR', 'toliara'],
  // retune: transport lines and new links
  ['$TRN', 'fianarantsoa'], ['$TRN', 'pangalanes'], ['$TBA', 'antananarivo'], ['$TBA', 'andasibe'], ['$TBA', 'toamasina'], ['$BSM', 'toamasina'], ['$BSM', 'sainteMarie'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
