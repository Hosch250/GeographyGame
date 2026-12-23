// Madagascar destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Ivato Airport (TNR) is the hub; Tsaradia flies to the coasts, and a 4x4 or taxi-brousse does Route Nationale 7.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MadagascarDeck',
  title: 'Madagascar',
  tripDays: 8,
  templateFullDays: 6,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.77, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  antananarivo: [
    ['TNR', 'Ivato Airport', 0.5, 3],
    ['ROV', 'Rova palace', 0.5, 3],
    ['ANA', 'Analakely Market', 0.5, 3],
    ['LAK', 'Lake Anosy', 0.5, 3],
    ['TSI', 'Tsimbazaza zoo', 0.5, 3],
    ['ROM', 'Romazava dinner', 0.5, 2, 'pm'],
    ['HIR', 'Hira gasy show', 0.5, 2, 'pm'],
  ],
  ambohimanga: [
    ['AMB', 'Ambohimanga', 1, 2],
  ],
  lemursPark: [
    ['LEM', 'Lemurs\' Park', 0.5, 2],
  ],
  andasibe: [
    ['AND', 'Andasibe-Mantadia', 1, 3],
    ['IND', 'Indri call at dawn', 0.5, 2, 'am'],
    ['NIG', 'Night walk', 0.5, 2, 'pm'],
    ['VAK', 'Vakona reserve', 1, 3],
  ],
  pangalanes: [
    ['PAN', 'Pangalanes Canal', 1, 3],
  ],
  toamasina: [
    ['TAM', 'Toamasina', 1, 3],
  ],
  masoala: [
    ['MAS', 'Masoala', 1, 3],
    ['NOS', 'Nosy Mangabe aye-aye', 1, 3],
  ],
  sainteMarie: [
    ['SAI', 'Île Sainte-Marie', 1, 3],
    ['WHA', 'Humpback whales', 0.5, 3],
    ['PIR', 'Pirate cemetery', 0.5, 2],
  ],
  nosyBe: [
    ['NBE', 'Nosy Be', 1, 3],
    ['LOK', 'Lokobe reserve', 1, 3],
    ['NOK', 'Nosy Komba', 1, 3],
    ['NTA', 'Nosy Tanikely snorkel', 1, 3],
    ['NIR', 'Nosy Iranja', 1, 3],
    ['YLA', 'Ylang-ylang distillery', 0.5, 3],
  ],
  diegoSuarez: [
    ['DIE', 'Diego Suarez', 1, 3],
    ['EME', 'Emerald Sea', 1, 3],
    ['AMR', 'Amber Mountain', 1, 3],
    ['TSR', 'Red Tsingy', 1, 3],
  ],
  ankarana: [
    ['ANK', 'Ankarana', 1, 3],
  ],
  antsirabe: [
    ['ANT', 'Antsirabe', 1, 3],
    ['POU', 'Pousse-pousse ride', 0.5, 2],
  ],
  ambositra: [
    ['AMV', 'Ambositra woodcarvers', 1, 3],
    ['ZAF', 'Zafimaniry villages', 1, 2],
  ],
  ranomafana: [
    ['RAN', 'Ranomafana', 1, 3],
  ],
  fianarantsoa: [
    ['FIA', 'Fianarantsoa', 1, 3],
  ],
  anjaAndTsaranoro: [
    ['ANJ', 'Anja community reserve', 1, 3],
    ['TSA', 'Tsaranoro Valley', 1, 3],
  ],
  isalo: [
    ['ISA', 'Isalo', 1, 3],
    ['PIS', 'Natural swimming pool', 0.5, 2],
    ['WIN', 'Isalo window at sunset', 0.5, 1, 'pm'],
  ],
  morondava: [
    ['MOR', 'Morondava', 1, 3],
    ['BAO', 'Avenue of the Baobabs', 0.5, 1, 'pm'],
  ],
  kirindy: [
    ['KIR', 'Kirindy forest', 1, 3],
  ],
  tsingyDeBemaraha: [
    ['TSB', 'Tsingy de Bemaraha', 1, 3],
    ['MAN', 'Manambolo gorge', 1, 1],
  ],
  tsiribihina: [
    ['TRT', 'Tsiribihina river trip', 1, 3],
  ],
  beloSurMer: [
    ['BEL', 'Belo-sur-Mer', 1, 3],
  ],
  anjajavy: [
    ['ANZ', 'Anjajavy', 1, 3],
  ],
  toliara: [
    ['TUL', 'Toliara', 1, 3],
  ],
  ifaty: [
    ['IFA', 'Ifaty', 1, 3],
    ['SPI', 'Spiny forest', 1, 3],
  ],
  anakao: [
    ['ANS', 'Anakao', 1, 3],
    ['NVE', 'Nosy Ve', 1, 3],
  ],
  fortDauphin: [
    ['FOR', 'Fort Dauphin', 1, 3],
    ['BER', 'Berenty', 1, 3],
  ],
  transport: [
    ['$TAX', 'Taxi-brousse', 1, 3],
    ['$TRN', 'FCE railway', 1, 3],
    ['$DOM', 'Tsaradia flight', 0.5, 3],
    ['$PIR', 'Pirogue', 0.5, 3],
    ['$XWD', '4x4 with driver', 1, 3],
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
  ['$TAX', 'TNR'], ['$TAX', 'ANT'], ['$TAX', 'FIA'], ['$TAX', 'ISA'], ['$TAX', 'TUL'], ['$TAX', 'MOR'],
  ['$TAX', 'TAM'], ['$TRN', 'FIA'], ['$TRN', 'MAN'], ['$DOM', 'TNR'], ['$DOM', 'NBE'], ['$DOM', 'DIE'],
  ['$DOM', 'SAI'], ['$DOM', 'MOR'], ['$DOM', 'TUL'], ['$DOM', 'FOR'], ['$DOM', 'MAS'], ['$DOM', 'ANZ'],
  ['$PIR', 'TRT'], ['$PIR', 'PAN'], ['$PIR', 'NOS'], ['$PIR', 'NVE'], ['$PIR', 'MAS'], ['$XWD', 'TSB'],
  ['$XWD', 'KIR'], ['$XWD', 'BEL'], ['$XWD', 'AMR'], ['$XWD', 'ANK'], ['$XWD', 'ANZ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
