// Salvador destination deck (Grand Tour plan). City deck under Brazil. Not balanced yet.
// Day trips leave from the São Joaquim ferry terminal for Itaparica, the Mercado Modelo pier for the islands and Morro de São Paulo, the Rodoviária coach station, or Salvador Airport (SSA).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SalvadorDeck',
  title: 'Salvador',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.65, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  pelourinho: [
    ['PEL', 'Pelourinho squares', 0.5, 2],
    ['SFC', 'São Francisco church, the gold church', 0.5, 3],
    ['TDJ', 'Terreiro de Jesus', 0.5, 4],
    ['CAT', 'Salvador Cathedral', 0.5, 4],
    ['ROS', 'Nossa Senhora do Rosário dos Pretos', 0.5, 3],
    ['AFR', 'Afro-Brazilian Museum', 0.5, 3],
    ['JAM', 'Jorge Amado House', 0.5, 3],
    ['OLO', 'Olodum drum rehearsal', 0.5, 3, 'pm'],
    ['TUE', 'Tuesday night in Pelourinho', 0.5, 3, 'pm'],
    ['CAP', 'Capoeira show', 0.5, 3, 'pm'],
    ['BAL', 'Balé Folclórico da Bahia', 0.5, 3, 'pm'],
    ['CAN', 'Candomblé ceremony', 0.5, 3, 'pm'],
    ['ACA', 'Acarajé on the street', 0.5, 4],
    ['MOQ', 'Moqueca dinner', 0.5, 3, 'pm'],
  ],
  lowerCity: [
    ['LAC', 'Lacerda Elevator', 0.5, 3],
    ['MOD', 'Mercado Modelo', 0.5, 3],
    ['SOL', 'Solar do Unhão and MAM', 0.5, 3, 'pm'],
    ['FEI', 'São Joaquim market', 0.5, 3, 'am'],
    ['BON', 'Bonfim church and its ribbons', 0.5, 3],
    ['RIB', 'Ribeira ice cream', 0.5, 3],
    ['MON', 'Monte Serrat fort', 0.5, 3],
  ],
  barraAndTheCoast: [
    ['FAR', 'Farol da Barra at sunset', 0.5, 3, 'pm'],
    ['BAR', 'Porto da Barra beach', 0.5, 3],
    ['RIO', 'Rio Vermelho nightlife', 0.5, 3, 'pm'],
    ['ITP', 'Itapuã', 0.5, 3],
    ['STM', 'Stella Maris beach', 0.5, 3],
    ['ABA', 'Abaeté lagoon', 0.5, 3],
    ['IEM', 'Iemanjá festival', 0.5, 3],
    ['CAR', 'Carnival in Salvador', 1, 3],
  ],
  bayOfAllSaints: [
    ['ITA', 'Itaparica Island', 1, 3],
    ['FRA', 'Ilha dos Frades', 1, 3],
    ['MAR', 'Ilha da Maré', 1, 3],
    ['SAI', 'Schooner tour of the bay', 1, 3],
    ['CAC', 'Cachoeira and the Recôncavo', 1, 3],
  ],
  northCoast: [
    ['PDF', 'Praia do Forte', 1, 3],
    ['TAM', 'Projeto Tamar turtles', 0.5, 3],
    ['IMB', 'Imbassaí', 1, 3],
    ['CSA', 'Costa do Sauípe', 1, 3],
    ['MAN', 'Mangue Seco', 1, 3],
  ],
  furtherSouthAndInland: [
    ['MOR', 'Morro de São Paulo', 1, 3],
    ['BOI', 'Boipeba', 1, 3],
    ['ITC', 'Itacaré', 1, 3],
    ['CDI', 'Chapada Diamantina', 1, 3],
    ['PRO', 'Projeto Fumaça waterfall', 1, 3],
    ['SSA', 'Salvador Airport', 0.5, 3],
  ],
  transport: [
    ['$MET', 'Salvador Metro', 0.5, 3],
    ['$PLA', 'Gonçalves funicular', 0.5, 4],
    ['$FER', 'Ferry to Itaparica', 0.5, 3],
    ['$CAT', 'Catamaran to Morro de São Paulo', 0.5, 3],
  ],
};

export const links = [
  // Pelourinho
  ['PEL', 'SFC'], ['SFC', 'TDJ'], ['TDJ', 'CAT'], ['CAT', 'PEL'], ['PEL', 'ROS'], ['ROS', 'JAM'], ['TDJ', 'AFR'],
  ['PEL', 'OLO'], ['OLO', 'TUE'], ['CAP', 'TDJ'], ['BAL', 'PEL'], ['CAN', 'PEL'], ['ACA', 'PEL'], ['MOQ', 'PEL'],
  // the Lower City
  ['CAT', 'LAC'], ['LAC', 'MOD'], ['MOD', 'SOL'], ['MOD', 'FEI'], ['FEI', 'BON'], ['BON', 'RIB'], ['BON', 'MON'],
  // Barra and the coast
  ['SOL', 'BAR'], ['BAR', 'FAR'], ['FAR', 'RIO'], ['RIO', 'ITP'], ['ITP', 'STM'], ['STM', 'ABA'], ['STM', 'SSA'],
  ['IEM', 'RIO'], ['CAR', 'BAR'],
  // the Bay of All Saints
  ['FEI', 'ITA'], ['FEI', 'CAC'], ['ITA', 'FRA'], ['FRA', 'MAR'], ['SAI', 'MOD'], ['SAI', 'FRA'],
  // the north coast
  ['SSA', 'PDF'], ['PDF', 'TAM'], ['PDF', 'IMB'], ['IMB', 'CSA'], ['CSA', 'MAN'],
  // further south and inland
  ['MOR', 'BOI'], ['BOI', 'ITC'], ['ITA', 'MOR'], ['CAC', 'CDI'], ['CDI', 'PRO'],
  // transport
  ['$MET', 'LAC'], ['$MET', 'FEI'], ['$MET', 'RIO'], ['$MET', 'SSA'], ['$PLA', 'LAC'], ['$PLA', 'TDJ'],
  ['$FER', 'FEI'], ['$FER', 'ITA'], ['$CAT', 'MOD'], ['$CAT', 'MOR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
