// Manaus destination deck (Grand Tour plan). City deck under Brazil. Not balanced yet.
// Day trips leave from the floating port by riverboat or speedboat, or from Manaus Airport (MAO) by seaplane.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ManausDeck',
  title: 'Manaus',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.71, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  city: [
    ['TEA', 'Teatro Amazonas', 0.5, 3],
    ['OPE', 'Amazonas Opera Festival', 0.5, 2, 'pm'],
    ['SSE', 'São Sebastião square', 0.5, 3],
    ['MER', 'Adolpho Lisboa Market', 0.5, 2, 'am'],
    ['FIS', 'Fish market at dawn', 0.5, 2, 'am'],
    ['POR', 'Floating port', 0.5, 3],
    ['PAL', 'Palácio Rio Negro', 0.5, 3],
    ['MUS', 'Museum of the Amazon (MUSA) tower', 0.5, 3],
    ['IND', 'Indigenous Peoples Museum', 0.5, 3],
    ['BOS', 'Bosque da Ciência', 0.5, 3],
    ['ZOO', 'CIGS zoo', 0.5, 3],
    ['PNE', 'Ponta Negra beach', 0.5, 3, 'pm'],
    ['TAC', 'Tacacá soup', 0.5, 3],
    ['TAM', 'Tambaqui grilled fish', 0.5, 2, 'pm'],
    ['ACA', 'Açaí and tropical fruits', 0.5, 3],
    ['MAO', 'Manaus Airport', 0.5, 3],
  ],
  rivers: [
    ['MEE', 'Meeting of the Waters', 0.5, 3],
    ['JAN', 'January Lake Ecological Park', 0.5, 3],
    ['VIC', 'Giant Victoria lilies', 0.5, 2],
    ['RUB', 'Rubber plantation museum', 0.5, 3],
    ['DOL', 'Swimming with pink river dolphins', 0.5, 3],
    ['ICV', 'Indigenous community visit', 0.5, 3],
    ['PIR', 'Piranha fishing', 0.5, 3],
    ['CAI', 'Caiman spotting at night', 0.5, 2, 'pm'],
    ['SUN', 'Sunrise canoe trip', 0.5, 2, 'am'],
    ['SLO', 'Sloths and monkeys', 0.5, 3],
  ],
  jungleLodge: [
    ['LOD', 'Jungle lodge', 1, 2],
    ['HAM', 'Hammock night in the jungle', 0.5, 2, 'pm'],
    ['TRE', 'Jungle survival trek', 1, 2],
    ['CAN', 'Canopy tower', 0.5, 2],
    ['IGP', 'Igapó flooded forest canoe', 0.5, 2],
    ['BIR', 'Birdwatching', 0.5, 2, 'am'],
    ['TRC', 'Tree climbing', 0.5, 2],
  ],
  furtherOut: [
    ['ANA', 'Anavilhanas Archipelago', 1, 3],
    ['NOV', 'Novo Airão dolphins', 1, 3],
    ['PRE', 'Presidente Figueiredo waterfalls', 1, 3],
    ['CAV', 'Cave of the Maroaga', 1, 3],
    ['MAM', 'Mamirauá Reserve', 1, 3],
    ['JAU', 'Jaú National Park', 1, 3],
    ['PAR', 'Parintins Bumbá festival', 1, 3],
    ['URU', 'Uruçá river beaches', 1, 3],
    ['ACJ', 'Acajatuba lake', 1, 3],
    ['PRA', 'Praia do Tupé', 1, 3],
    ['SGC', 'São Gabriel da Cachoeira', 1, 3],
  ],
  transport: [
    ['$BOA', 'Riverboat', 0.5, 2],
    ['$SPE', 'Speedboat', 0.5, 2],
    ['$CAN', 'Motorized canoe', 0.5, 2],
    ['$FLT', 'Seaplane', 0.5, 2],
  ],
};

export const links = [
  // the city
  ['TEA', 'SSE'], ['SSE', 'OPE'], ['SSE', 'PAL'], ['PAL', 'MUS'], ['MER', 'FIS'], ['FIS', 'POR'], ['POR', 'MER'],
  ['TEA', 'MER'], ['TAC', 'SSE'], ['TAM', 'MER'], ['ACA', 'FIS'], ['IND', 'PAL'], ['BOS', 'ZOO'], ['MUS', 'BOS'],
  ['PNE', 'ZOO'], ['MAO', 'PNE'],
  // the rivers
  ['POR', 'MEE'], ['MEE', 'JAN'], ['JAN', 'VIC'], ['MEE', 'RUB'], ['DOL', 'ICV'], ['ICV', 'PIR'], ['PIR', 'CAI'],
  ['CAI', 'SUN'], ['SUN', 'SLO'], ['PNE', 'RUB'],
  // the jungle lodge
  ['LOD', 'HAM'], ['LOD', 'TRE'], ['LOD', 'CAN'], ['LOD', 'IGP'], ['IGP', 'BIR'], ['CAN', 'TRC'], ['LOD', 'SUN'],
  // further out
  ['ANA', 'NOV'], ['NOV', 'JAU'], ['PRE', 'CAV'], ['PNE', 'PRE'], ['PNE', 'PRA'], ['PRA', 'ACJ'], ['ACJ', 'DOL'],
  ['URU', 'PRA'], ['MAM', 'PAR'],
  // transport
  ['$BOA', 'POR'], ['$BOA', 'MEE'], ['$BOA', 'ANA'], ['$BOA', 'MAM'], ['$BOA', 'PAR'], ['$BOA', 'LOD'],
  ['$SPE', 'POR'], ['$SPE', 'PNE'], ['$SPE', 'ANA'], ['$SPE', 'ACJ'], ['$SPE', 'PRA'], ['$SPE', 'URU'],
  ['$CAN', 'LOD'], ['$CAN', 'IGP'], ['$CAN', 'DOL'], ['$CAN', 'CAI'], ['$CAN', 'SUN'], ['$FLT', 'MAO'],
  ['$FLT', 'ANA'], ['$FLT', 'JAU'], ['$FLT', 'SGC'], ['$FLT', 'MAM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
