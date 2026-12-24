// Brazil destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// Rio (GIG), São Paulo (GRU), Salvador (SSA) and Manaus (MAO) are the hubs; domestic flights join the rest.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BrazilDeck',
  title: 'Brazil',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.81, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  rioDeJaneiro: [
    ['GIG', 'Rio Galeão Airport', 0.5, 2],
    ['CRI', 'Christ the Redeemer', 0.5, 1, 'am'],
    ['SUG', 'Sugarloaf', 0.5, 1, 'pm'],
    ['COP', 'Copacabana', 0.5, 2],
    ['IPA', 'Ipanema', 0.5, 2],
    ['ESC', 'Selarón Steps', 0.5, 2],
    ['SAM', 'Lapa samba night', 0.5, 1, 'pm'],
    ['MAR', 'Maracanã football', 0.5, 1, 'pm'],
    ['CAR', 'Carnival parade', 0.5, 1, 'pm'],
    ['TIJ', 'Tijuca Forest', 0.5, 1],
    ['HAN', 'Hang-gliding', 0.5, 2],
  ],
  rioState: [
    ['PTY', 'Paraty', 1, 1],
    ['ILH', 'Ilha Grande', 1, 1],
    ['BUZ', 'Búzios', 1, 1],
    ['PET', 'Petrópolis', 1, 1],
    ['ARR', 'Arraial do Cabo', 1, 1],
  ],
  saoPauloAndTheSouth: [
    ['GRU', 'São Paulo Airport', 0.5, 2],
    ['PAU', 'Avenida Paulista and MASP', 0.5, 2],
    ['IBI', 'Ibirapuera Park', 0.5, 2],
    ['BEC', 'Beco do Batman', 0.5, 2],
    ['MUN', 'Mercado Municipal', 0.5, 1, 'am'],
    ['IGU', 'Iguaçu Falls', 1, 2],
    ['IGA', 'Iguaçu helicopter', 0.5, 2],
    ['FLN', 'Florianópolis beaches', 1, 2],
    ['GRA', 'Gramado', 1, 2],
    ['CUR', 'Curitiba', 1, 2],
    ['ILB', 'Ilhabela', 1, 2],
  ],
  minasGeraisAndTheCentre: [
    ['OUR', 'Ouro Preto', 1, 1],
    ['INH', 'Inhotim', 1, 1],
    ['TIR', 'Tiradentes', 1, 1],
    ['BSB', 'Brasília', 1, 1],
    ['CHA', 'Chapada dos Veadeiros', 1, 1],
    ['BON', 'Bonito\'s clear rivers', 1, 1],
  ],
  pantanal: [
    ['PAN', 'Pantanal jaguar safari', 1, 1],
    ['TRA', 'Transpantaneira', 1, 1],
    ['PIR', 'Piranha fishing', 0.5, 1],
  ],
  bahia: [
    ['SSA', 'Salvador Airport', 0.5, 2],
    ['PEL', 'Pelourinho', 0.5, 1],
    ['CAP', 'Capoeira', 0.5, 1, 'pm'],
    ['ACA', 'Acarajé', 0.5, 1],
    ['MOR', 'Morro de São Paulo', 1, 1],
    ['CDI', 'Chapada Diamantina', 1, 1],
    ['ITA', 'Itacaré', 1, 1],
    ['TRC', 'Trancoso', 1, 1],
    ['PRA', 'Praia do Forte', 1, 1],
  ],
  northeast: [
    ['REC', 'Recife and Olinda', 1, 1],
    ['POR', 'Porto de Galinhas', 1, 1],
    ['FEN', 'Fernando de Noronha', 1, 1],
    ['JER', 'Jericoacoara', 1, 1],
    ['LEN', 'Lençóis Maranhenses', 1, 1],
    ['MAC', 'Maceió', 1, 1],
    ['NAT', 'Natal dunes', 1, 1],
    ['PIP', 'Pipa', 1, 1],
  ],
  amazon: [
    ['MAO', 'Manaus Airport', 0.5, 1],
    ['TEA', 'Teatro Amazonas', 0.5, 1],
    ['MEE', 'Meeting of the Waters', 0.5, 1],
    ['LOD', 'Amazon jungle lodge', 1, 1],
    ['DOL', 'Pink river dolphins', 1, 1],
    ['ANA', 'Anavilhanas', 1, 1],
    ['BEL', 'Belém\'s Ver-o-Peso market', 1, 1],
    ['ALT', 'Alter do Chão', 1, 1],
  ],
  experiences: [
    ['CHU', 'Churrascaria', 0.5, 1, 'pm'],
    ['CAI', 'Caipirinha on the beach', 0.5, 1],
    ['FEJ', 'Feijoada', 0.5, 1],
  ],
  transport: [
    ['$RIV', 'Amazon riverboat', 0.5, 1],
    ['$FER', 'Ferry', 0.5, 1],
    ['$MET', 'Metro', 0.5, 1],
    ['$FUC', 'Flight up the coast', 0.5, 1],
    ['$FSM', 'Flight São Paulo–Manaus', 0.5, 1],
    ['$FBR', 'Flight to Brasília', 0.5, 1],
    ['$BCV', 'Bus on the Costa Verde', 0.5, 2],
    ['$BOP', 'Bus to Ouro Preto', 0.5, 2],
  ],
};

export const links = [
  // Rio de Janeiro
  ['GIG', 'CRI'], ['CRI', 'TIJ'], ['TIJ', 'HAN'], ['SUG', 'COP'], ['COP', 'IPA'], ['ESC', 'SAM'], ['SAM', 'MAR'],
  ['CAR', 'SAM'], ['GIG', 'ESC'], ['HAN', 'IPA'], ['CHU', 'COP'], ['CAI', 'IPA'], ['FEJ', 'SAM'], ['PTY', 'ILH'],
  ['ILH', 'GIG'], ['BUZ', 'ARR'], ['ARR', 'GIG'], ['PET', 'GIG'],
  // São Paulo and the south
  ['GRU', 'PAU'], ['PAU', 'IBI'], ['PAU', 'BEC'], ['PAU', 'MUN'], ['GRU', 'ILB'], ['ILB', 'PTY'], ['GRU', 'CUR'],
  ['CUR', 'IGU'], ['IGU', 'IGA'], ['CUR', 'FLN'], ['FLN', 'GRA'],
  // Minas, the centre and the Pantanal
  ['OUR', 'TIR'], ['INH', 'OUR'], ['OUR', 'GIG'], ['BSB', 'CHA'], ['BSB', 'GRU'], ['BON', 'PAN'], ['PAN', 'TRA'],
  ['TRA', 'PIR'], ['BON', 'GRU'],
  // Bahia and the northeast
  ['SSA', 'PEL'], ['PEL', 'CAP'], ['PEL', 'ACA'], ['SSA', 'PRA'], ['SSA', 'MOR'], ['MOR', 'ITA'], ['ITA', 'TRC'],
  ['SSA', 'CDI'], ['REC', 'POR'], ['REC', 'FEN'], ['REC', 'MAC'], ['NAT', 'PIP'], ['PIP', 'REC'], ['JER', 'LEN'],
  ['NAT', 'JER'], ['PRA', 'MAC'],
  // the Amazon
  ['BEL', 'LEN'], ['TRC', 'GIG'], ['CDI', 'BSB'], ['MAO', 'TEA'], ['MAO', 'MEE'], ['MEE', 'LOD'], ['LOD', 'DOL'],
  ['MAO', 'ANA'], ['BEL', 'ALT'],
  // transport
  
  ['$RIV', 'MAO'], ['$RIV', 'LOD'], ['$RIV', 'ANA'], ['$RIV', 'ALT'],
  ['$RIV', 'BEL'], ['$FER', 'ILH'], ['$FER', 'MOR'], ['$FER', 'SSA'], ['$FER', 'ILB'], ['$FER', 'PTY'],
  ['$MET', 'GIG'], ['$MET', 'COP'], ['$MET', 'IPA'], ['$MET', 'PAU'], ['$MET', 'GRU'],
  // retune: transport lines and new links
  ['$FUC', 'GIG'], ['$FUC', 'SSA'], ['$FUC', 'REC'], ['$FSM', 'GRU'], ['$FSM', 'MAO'], ['$FBR', 'GRU'], ['$FBR', 'BSB'],
  ['$BCV', 'rioDeJaneiro'], ['$BCV', 'PTY'], ['$BCV', 'ILH'], ['$BCV', 'ILB'], ['$BCV', 'GRU'], ['$BCV', 'PAU'], ['$BCV', 'IBI'],
  ['$BCV', 'BEC'], ['$BCV', 'MUN'], ['$BOP', 'rioDeJaneiro'], ['$BOP', 'OUR'], ['$BOP', 'TIR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
