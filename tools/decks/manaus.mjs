// Manaus destination deck (Grand Tour plan). City deck under Brazil. Not balanced yet.
// Day trips leave from the floating port by riverboat or speedboat, or from Manaus Airport (MAO) by seaplane.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'ManausDeck',
  title: 'Manaus',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 0.96, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  city: [
    ['TEA', 'Teatro Amazonas', 0.5, 2],
    ['OPE', 'Amazonas Opera Festival', 0.5, 2, 'pm'],
    ['SSE', 'São Sebastião square', 0.5, 2],
    ['MER', 'Adolpho Lisboa Market', 0.5, 2, 'am'],
    ['FIS', 'Fish market at dawn', 0.5, 2, 'am'],
    ['POR', 'Floating port', 0.5, 2],
    ['PAL', 'Palácio Rio Negro', 0.5, 2],
    ['MUS', 'Museum of the Amazon (MUSA) tower', 0.5, 2],
    ['IND', 'Indigenous Peoples Museum', 0.5, 2],
    ['BOS', 'Bosque da Ciência', 0.5, 2],
    ['ZOO', 'CIGS zoo', 0.5, 2],
    ['PNE', 'Ponta Negra beach', 0.5, 2, 'pm'],
    ['TAC', 'Tacacá soup', 0.5, 2],
    ['TAM', 'Tambaqui grilled fish', 0.5, 2, 'pm'],
    ['ACA', 'Açaí and tropical fruits', 0.5, 2],
    ['MAO', 'Manaus Airport', 0.5, 2],
    ['MAT', 'Igreja Matriz', 0.5, 2],
    ['JUS', 'Palácio da Justiça', 0.5, 2],
    ['CPA', 'Centro Cultural Povos da Amazônia', 0.5, 2],
    ['BER', 'Rua Bernardo Ramos', 0.5, 2],
    ['MSA', 'MUSA observation tower', 0.5, 2],
    ['ARE', 'Arena da Amazônia', 0.5, 2],
    ['BAN', 'Feira da Banana', 0.5, 2],
    ['PRN', 'Rio Negro bridge', 0.5, 2],
    ['PCC', 'Pirarucu de casaca', 0.5, 2],
    ['XCA', 'X-caboquinho', 0.5, 2],
    ['BOI', 'Boi-bumbá show', 0.5, 2],
    ['MIN', 'Parque do Mindu', 0.5, 2],
    ['USI', 'Usina Chaminé', 0.5, 2],
    ['RDB', 'Manaus bus station', 0.5, 2],
    ['MDV', 'Marina do Davi', 0.5, 2],
  ],
  rivers: [
    ['MEE', 'Meeting of the Waters', 0.5, 2],
    ['JAN', 'January Lake Ecological Park', 0.5, 2],
    ['VIC', 'Giant Victoria lilies', 0.5, 1],
    ['RUB', 'Rubber plantation museum', 0.5, 2],
    ['DOL', 'Swimming with pink river dolphins', 0.5, 2],
    ['ICV', 'Indigenous community visit', 0.5, 2],
    ['PIR', 'Piranha fishing', 0.5, 1],
    ['CAI', 'Caiman spotting at night', 0.5, 1, 'pm'],
    ['SUN', 'Sunrise canoe trip', 0.5, 1, 'am'],
    ['SLO', 'Sloths and monkeys', 0.5, 1],
    ['RNS', 'Rio Negro sunset cruise', 0.5, 1],
    ['CAT', 'Catalão floating village', 0.5, 2],
  ],
  jungleLodge: [
    ['LOD', 'Jungle lodge', 1, 1],
    ['HAM', 'Hammock night in the jungle', 0.5, 1, 'pm'],
    ['TRE', 'Jungle survival trek', 1, 1],
    ['CAN', 'Canopy tower', 0.5, 1],
    ['IGP', 'Igapó flooded forest canoe', 0.5, 1],
    ['BIR', 'Birdwatching', 0.5, 1, 'am'],
    ['TRC', 'Tree climbing', 0.5, 1],
    ['NJW', 'Night jungle walk', 0.5, 1],
    ['MED', 'Medicinal plants walk', 0.5, 1],
  ],
  furtherOut: [
    ['ANA', 'Anavilhanas Archipelago', 1, 2],
    ['NOV', 'Novo Airão dolphins', 1, 2],
    ['PRE', 'Presidente Figueiredo waterfalls', 1, 2],
    ['CAV', 'Cave of the Maroaga', 1, 2],
    ['MAM', 'Mamirauá Reserve', 1, 2],
    ['JAU', 'Jaú National Park', 1, 2],
    ['PAR', 'Parintins Bumbá festival', 1, 2],
    ['URU', 'Uruçá river beaches', 1, 2],
    ['ACJ', 'Acajatuba lake', 1, 2],
    ['PRA', 'Praia do Tupé', 1, 2],
    ['SGC', 'São Gabriel da Cachoeira', 1, 2],
  ],
  novoAirao: [
    ['NAW', 'Novo Airão waterfront', 0.5, 1],
  ],
  presidenteFigueiredo: [
    ['PFT', 'Presidente Figueiredo town', 0.5, 1],
  ],
  parintins: [
    ['BUM', 'Bumbódromo', 0.5, 1],
  ],
  tefe: [
    ['TEF', 'Tefé waterfront', 0.5, 1],
  ],
  upperRioNegro: [
    ['SGW', 'São Gabriel waterfront', 0.5, 1],
  ],
  transport: [
    ['$CAN', 'Motorized canoe', 0.5, 1],
    
    ['$BOA', 'Riverboat', 0.5, 1],
    ['$SPE', 'Speedboat', 0.5, 1],
    ['$FLT', 'Seaplane and flights', 0.5, 1],
    ['$NAB', 'Bus to Novo Airão', 0.5, 1],
    ['$PFB', 'Bus to Presidente Figueiredo', 0.5, 1],
    ['$JAB', 'Boat to Jaú', 0.5, 1],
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
  
  ['$CAN', 'LOD'], ['$CAN', 'IGP'], ['$CAN', 'DOL'], ['$CAN', 'CAI'], ['$CAN', 'SUN'], 
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['NAW', 'NOV'], ['NAW', 'ANA'], ['NAW', 'JAU'], ['PFT', 'PRE'], ['PFT', 'CAV'], ['BUM', 'PAR'], ['TEF', 'MAM'],
  ['SGW', 'SGC'], ['MDV', 'PRA'], ['MDV', 'URU'], ['MDV', 'ACJ'], ['$BOA', 'POR'], ['$BOA', 'MEE'], ['$BOA', 'BUM'],
  ['$BOA', 'PAR'], ['$BOA', 'TEF'], ['$BOA', 'MAM'], ['$SPE', 'MDV'], ['$SPE', 'PRA'], ['$SPE', 'URU'], ['$SPE', 'ACJ'],
  ['$SPE', 'ANA'], ['$FLT', 'MAO'], ['$FLT', 'BUM'], ['$FLT', 'TEF'], ['$FLT', 'SGW'], ['$FLT', 'SGC'], ['$NAB', 'RDB'],
  ['$NAB', 'PRN'], ['$NAB', 'NAW'], ['$NAB', 'NOV'], ['$PFB', 'RDB'], ['$PFB', 'PFT'], ['$PFB', 'PRE'], ['$PFB', 'CAV'],
  ['$JAB', 'NAW'], ['$JAB', 'JAU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
