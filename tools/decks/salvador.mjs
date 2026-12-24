// Salvador destination deck (Grand Tour plan). City deck under Brazil. Not balanced yet.
// Day trips leave from the São Joaquim ferry terminal for Itaparica, the Mercado Modelo pier for the islands and Morro de São Paulo, the Rodoviária coach station, or Salvador Airport (SSA).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SalvadorDeck',
  title: 'Salvador',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 1.04, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  pelourinho: [
    ['PEL', 'Pelourinho squares', 0.5, 2],
    ['SFC', 'São Francisco church, the gold church', 0.5, 2],
    ['TDJ', 'Terreiro de Jesus', 0.5, 2],
    ['CAT', 'Salvador Cathedral', 0.5, 2],
    ['ROS', 'Nossa Senhora do Rosário dos Pretos', 0.5, 2],
    ['AFR', 'Afro-Brazilian Museum', 0.5, 2],
    ['JAM', 'Jorge Amado House', 0.5, 2],
    ['OLO', 'Olodum drum rehearsal', 0.5, 2, 'pm'],
    ['TUE', 'Tuesday night in Pelourinho', 0.5, 2, 'pm'],
    ['CAP', 'Capoeira show', 0.5, 2, 'pm'],
    ['BAL', 'Balé Folclórico da Bahia', 0.5, 2, 'pm'],
    ['CAN', 'Candomblé ceremony', 0.5, 2, 'pm'],
    ['ACA', 'Acarajé on the street', 0.5, 2],
    ['MOQ', 'Moqueca dinner', 0.5, 2, 'pm'],
    ['MUS', 'Museu da Misericórdia', 0.5, 2],
    ['CAS', 'Casa do Benin', 0.5, 2],
    ['CRA', 'Carmo convent', 0.5, 2],
    ['SAM', 'Santo Antônio Além do Carmo', 0.5, 2],
    ['BIM', 'Berimbau workshop', 0.5, 2],
    ['TAP', 'Tapioca breakfast', 0.5, 2],
    ['OTE', 'Ordem Terceira church', 0.5, 2],
    ['DIQ', 'Dique do Tororó orixás', 0.5, 1],
    ['TCA', 'Campo Grande & Teatro Castro Alves', 0.5, 2],
    ['FNV', 'Fonte Nova arena tour', 0.5, 1],
    ['MAB', 'Museu de Arte da Bahia', 0.5, 1],
    ['ROD', 'Salvador bus station', 0.5, 2],
  ],
  lowerCity: [
    ['LAC', 'Lacerda Elevator', 0.5, 2],
    ['MOD', 'Mercado Modelo', 0.5, 2],
    ['SOL', 'Solar do Unhão and MAM', 0.5, 1, 'pm'],
    ['FEI', 'São Joaquim market', 0.5, 1, 'am'],
    ['BON', 'Bonfim church and its ribbons', 0.5, 1],
    ['RIB', 'Ribeira ice cream', 0.5, 1],
    ['MON', 'Monte Serrat fort', 0.5, 1],
    ['CON', 'Conceição da Praia church', 0.5, 1],
    ['FOR', 'São Marcelo fort', 0.5, 1],
    ['GRF', 'Comércio street art', 0.5, 1],
    ['ELT', 'Taboão elevator & stairs', 0.5, 1],
    ['GAM', 'Gamboa de Baixo', 0.5, 1],
  ],
  barraAndTheCoast: [
    ['FAR', 'Farol da Barra at sunset', 0.5, 1, 'pm'],
    ['BAR', 'Porto da Barra beach', 0.5, 2],
    ['RIO', 'Rio Vermelho nightlife', 0.5, 2, 'pm'],
    ['ITP', 'Itapuã', 0.5, 2],
    ['STM', 'Stella Maris beach', 0.5, 2],
    ['ABA', 'Abaeté lagoon', 0.5, 2],
    ['IEM', 'Iemanjá festival', 0.5, 2],
    ['CAR', 'Carnival in Salvador', 1, 1],
    ['OND', 'Ondina beach', 0.5, 2],
    ['CRI', 'Cristo da Barra', 0.5, 2],
    ['JAL', 'Jardim de Alah', 0.5, 2],
    ['PIT', 'Pituba promenade', 0.5, 2],
    ['DIN', 'Acarajé da Dinha', 0.5, 2],
    ['CRV', 'Casa do Rio Vermelho', 0.5, 2],
    ['MRV', 'Rio Vermelho fish market', 0.5, 2],
    ['PDC', 'Parque da Cidade', 0.5, 2],
  ],
  bayOfAllSaints: [
    ['ITA', 'Itaparica Island', 1, 1],
    ['FRA', 'Ilha dos Frades', 1, 1],
    ['MAR', 'Ilha da Maré', 1, 1],
    ['SAI', 'Schooner tour of the bay', 1, 1],
    ['CAC', 'Cachoeira and the Recôncavo', 1, 1],
  ],
  northCoast: [
    ['PDF', 'Praia do Forte', 1, 1],
    ['TAM', 'Projeto Tamar turtles', 0.5, 1],
    ['IMB', 'Imbassaí', 1, 1],
    ['CSA', 'Costa do Sauípe', 1, 1],
    ['MAN', 'Mangue Seco', 1, 1],
    ['ARE', 'Arembepe hippie village', 0.5, 1],
  ],
  furtherSouthAndInland: [
    ['MOR', 'Morro de São Paulo', 1, 2],
    ['BOI', 'Boipeba', 1, 1],
    ['ITC', 'Itacaré', 1, 1],
    ['CDI', 'Chapada Diamantina', 1, 1],
    ['PRO', 'Projeto Fumaça waterfall', 1, 1],
    ['SSA', 'Salvador Airport', 0.5, 1],
  ],
  valenca: [
    ['VAL', 'Valença river port', 0.5, 1],
  ],
  cacau: [
    ['ILH', 'Ilhéus', 0.5, 1],
  ],
  chapada: [
    ['LEN', 'Lençóis', 0.5, 1],
  ],
  transport: [
    ['$MET', 'Salvador Metro', 0.5, 1],
    ['$PLA', 'Gonçalves funicular', 0.5, 1],
    ['$FER', 'Ferry to Itaparica', 0.5, 2],
    ['$CAT', 'Catamaran to Morro de São Paulo', 0.5, 1],
    ['$NCB', 'Bus to the north coast', 0.5, 1],
    ['$ONI', 'City bus to Barra', 0.5, 2],
    ['$BAY', 'Boat round the bay islands', 0.5, 1],
    ['$LEB', 'Bus to Lençóis', 0.5, 1],
    ['$VLB', 'Bus to Valença', 0.5, 1],
    ['$ILB', 'Bus to Ilhéus and Itacaré', 0.5, 1],
    ['$FLT', 'Domestic flight', 0.5, 1],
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
  // retune: transport lines and new links
  ['$NCB', 'SSA'], ['$NCB', 'PDF'], ['$NCB', 'TAM'], ['$NCB', 'IMB'],
  ['$NCB', 'ARE'],
  // retune: transport lines and new links
  ['$ONI', 'pelourinho'], ['$ONI', 'barraAndTheCoast'],
  // retune: transport lines and new links
  ['$BAY', 'MOD'], ['$BAY', 'FRA'], ['$BAY', 'MAR'],
  // retune: transport lines and new links
  ['VAL', 'MOR'], ['VAL', 'BOI'], ['ILH', 'ITC'], ['LEN', 'CDI'], ['LEN', 'PRO'], ['$LEB', 'ROD'], ['$LEB', 'LEN'],
  ['$LEB', 'CDI'], ['$LEB', 'PRO'], ['$VLB', 'ROD'], ['$VLB', 'VAL'], ['$VLB', 'MOR'], ['$VLB', 'BOI'], ['$ILB', 'ROD'],
  ['$ILB', 'ILH'], ['$ILB', 'ITC'], ['$FLT', 'SSA'], ['$FLT', 'ILH'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['DIQ', 'PEL'], ['DIQ', 'SFC'], ['DIQ', 'TDJ'], ['DIQ', 'CAT'], ['DIQ', 'ROS'], ['DIQ', 'AFR'], ['DIQ', 'JAM'], ['DIQ', 'OLO'],
  ['DIQ', 'TUE'], ['DIQ', 'CAP'], ['DIQ', 'BAL'], ['DIQ', 'CAN'], ['DIQ', 'ACA'], ['DIQ', 'MOQ'], ['DIQ', 'MUS'], ['DIQ', 'CAS'],
  ['DIQ', 'CRA'], ['DIQ', 'SAM'], ['DIQ', 'BIM'], ['DIQ', 'TAP'], ['DIQ', 'OTE'], ['FNV', 'PEL'], ['FNV', 'SFC'], ['FNV', 'TDJ'],
  ['FNV', 'CAT'], ['FNV', 'ROS'], ['FNV', 'AFR'], ['FNV', 'JAM'], ['FNV', 'OLO'], ['FNV', 'TUE'], ['FNV', 'CAP'], ['FNV', 'BAL'],
  ['FNV', 'CAN'], ['FNV', 'ACA'], ['FNV', 'MOQ'], ['FNV', 'MUS'], ['FNV', 'CAS'], ['FNV', 'CRA'], ['FNV', 'SAM'], ['FNV', 'BIM'],
  ['FNV', 'TAP'], ['FNV', 'OTE'], ['MAB', 'PEL'], ['MAB', 'SFC'], ['MAB', 'TDJ'], ['MAB', 'CAT'], ['MAB', 'ROS'], ['MAB', 'AFR'],
  ['MAB', 'JAM'], ['MAB', 'OLO'], ['MAB', 'TUE'], ['MAB', 'CAP'], ['MAB', 'BAL'], ['MAB', 'CAN'], ['MAB', 'ACA'], ['MAB', 'MOQ'],
  ['MAB', 'MUS'], ['MAB', 'CAS'], ['MAB', 'CRA'], ['MAB', 'SAM'], ['MAB', 'BIM'], ['MAB', 'TAP'], ['MAB', 'OTE'], ['ITP', 'FAR'],
  ['ITP', 'BAR'], ['ITP', 'OND'], ['ITP', 'CRI'], ['STM', 'FAR'], ['STM', 'BAR'], ['STM', 'OND'], ['STM', 'CRI'], ['ABA', 'FAR'],
  ['ABA', 'BAR'], ['ABA', 'OND'], ['ABA', 'CRI'], ['JAL', 'FAR'], ['JAL', 'BAR'], ['JAL', 'OND'], ['JAL', 'CRI'], ['PIT', 'FAR'],
  ['PIT', 'BAR'], ['PIT', 'OND'], ['PIT', 'CRI'], ['BON', 'SOL'], ['BON', 'GAM'], ['BON', 'MOD'], ['BON', 'CON'], ['BON', 'FOR'],
  ['BON', 'LAC'], ['BON', 'ELT'], ['BON', 'GRF'], ['RIB', 'SOL'], ['RIB', 'GAM'], ['RIB', 'MOD'], ['RIB', 'CON'], ['RIB', 'FOR'],
  ['RIB', 'LAC'], ['RIB', 'ELT'], ['RIB', 'GRF'], ['MON', 'SOL'], ['MON', 'GAM'], ['MON', 'MOD'], ['MON', 'CON'], ['MON', 'FOR'],
  ['MON', 'LAC'], ['MON', 'ELT'], ['MON', 'GRF'], ['SAM', 'TCA'], ['CRA', 'TCA'], ['OTE', 'TCA'], ['CAR', 'RIO'], ['CAR', 'ITP'],
  ['CAR', 'STM'], ['CAR', 'ABA'], ['CAR', 'IEM'], ['CAR', 'CRI'], ['CAR', 'JAL'], ['CAR', 'PIT'], ['CAR', 'DIN'], ['CAR', 'CRV'],
  ['CAR', 'MRV'], ['CAR', 'PDC'], ['SSA', 'MOR'], ['SSA', 'BOI'], ['SSA', 'ITC'], ['SSA', 'CDI'], ['SSA', 'PRO'], ['SSA', 'PDF'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
