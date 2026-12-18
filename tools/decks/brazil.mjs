// Brazil destination deck (Grand Tour plan). Country deck under South America. Not balanced yet.
// Rio (GIG), São Paulo (GRU), Salvador (SSA) and Manaus (MAO) are the hubs; domestic flights join the rest.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BrazilDeck',
  title: 'Brazil',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 5.1 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  rioDeJaneiro: [
    ['GIG', 'Rio Galeão Airport', 0.5, 3],
    ['CRI', 'Christ the Redeemer', 0.5, 2, 'am'],
    ['SUG', 'Sugarloaf', 0.5, 2, 'pm'],
    ['COP', 'Copacabana', 0.5, 2],
    ['IPA', 'Ipanema', 0.5, 2],
    ['ESC', 'Selarón Steps', 0.5, 2],
    ['SAM', 'Lapa samba night', 0.5, 2, 'pm'],
    ['MAR', 'Maracanã football', 0.5, 2, 'pm'],
    ['CAR', 'Carnival parade', 0.5, 2, 'pm'],
    ['TIJ', 'Tijuca Forest', 0.5, 2],
    ['HAN', 'Hang-gliding', 0.5, 2],
  ],
  rioState: [
    ['PTY', 'Paraty', 1, 2],
    ['ILH', 'Ilha Grande', 1, 2],
    ['BUZ', 'Búzios', 1, 2],
    ['PET', 'Petrópolis', 1, 2],
    ['ARR', 'Arraial do Cabo', 1, 2],
  ],
  saoPauloAndTheSouth: [
    ['GRU', 'São Paulo Airport', 0.5, 3],
    ['PAU', 'Avenida Paulista and MASP', 0.5, 2],
    ['IBI', 'Ibirapuera Park', 0.5, 2],
    ['BEC', 'Beco do Batman', 0.5, 2],
    ['MUN', 'Mercado Municipal', 0.5, 2, 'am'],
    ['IGU', 'Iguaçu Falls', 1, 2],
    ['IGA', 'Iguaçu helicopter', 0.5, 2],
    ['FLN', 'Florianópolis beaches', 1, 2],
    ['GRA', 'Gramado', 1, 2],
    ['CUR', 'Curitiba', 1, 2],
    ['ILB', 'Ilhabela', 1, 2],
  ],
  minasGeraisAndTheCentre: [
    ['OUR', 'Ouro Preto', 1, 2],
    ['INH', 'Inhotim', 1, 2],
    ['TIR', 'Tiradentes', 1, 2],
    ['BSB', 'Brasília', 1, 2],
    ['CHA', 'Chapada dos Veadeiros', 1, 2],
    ['BON', 'Bonito\'s clear rivers', 1, 2],
  ],
  pantanal: [
    ['PAN', 'Pantanal jaguar safari', 1, 2],
    ['TRA', 'Transpantaneira', 1, 2],
    ['PIR', 'Piranha fishing', 0.5, 2],
  ],
  bahia: [
    ['SSA', 'Salvador Airport', 0.5, 2],
    ['PEL', 'Pelourinho', 0.5, 2],
    ['CAP', 'Capoeira', 0.5, 2, 'pm'],
    ['ACA', 'Acarajé', 0.5, 2],
    ['MOR', 'Morro de São Paulo', 1, 2],
    ['CDI', 'Chapada Diamantina', 1, 2],
    ['ITA', 'Itacaré', 1, 2],
    ['TRC', 'Trancoso', 1, 2],
    ['PRA', 'Praia do Forte', 1, 2],
  ],
  northeast: [
    ['REC', 'Recife and Olinda', 1, 2],
    ['POR', 'Porto de Galinhas', 1, 2],
    ['FEN', 'Fernando de Noronha', 1, 2],
    ['JER', 'Jericoacoara', 1, 2],
    ['LEN', 'Lençóis Maranhenses', 1, 2],
    ['MAC', 'Maceió', 1, 2],
    ['NAT', 'Natal dunes', 1, 2],
    ['PIP', 'Pipa', 1, 2],
  ],
  amazon: [
    ['MAO', 'Manaus Airport', 0.5, 2],
    ['TEA', 'Teatro Amazonas', 0.5, 2],
    ['MEE', 'Meeting of the Waters', 0.5, 2],
    ['LOD', 'Amazon jungle lodge', 1, 2],
    ['DOL', 'Pink river dolphins', 1, 2],
    ['ANA', 'Anavilhanas', 1, 2],
    ['BEL', 'Belém\'s Ver-o-Peso market', 1, 2],
    ['ALT', 'Alter do Chão', 1, 2],
  ],
  experiences: [
    ['CHU', 'Churrascaria', 0.5, 2, 'pm'],
    ['CAI', 'Caipirinha on the beach', 0.5, 2],
    ['FEJ', 'Feijoada', 0.5, 2],
  ],
  transport: [
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$BUS', 'Overnight bus', 0.5, 2],
    ['$RIV', 'Amazon riverboat', 0.5, 2],
    ['$FER', 'Ferry', 0.5, 2],
    ['$MET', 'Metro', 0.5, 2],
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
  ['$FLT', 'GIG'], ['$FLT', 'GRU'], ['$FLT', 'SSA'], ['$FLT', 'MAO'], ['$FLT', 'IGU'], ['$FLT', 'BSB'],
  ['$FLT', 'REC'], ['$FLT', 'FEN'], ['$FLT', 'BEL'], ['$FLT', 'FLN'], ['$FLT', 'BON'], ['$FLT', 'NAT'],
  ['$BUS', 'GIG'], ['$BUS', 'GRU'], ['$BUS', 'PTY'], ['$BUS', 'OUR'], ['$BUS', 'SSA'], ['$BUS', 'CUR'],
  ['$BUS', 'FLN'], ['$BUS', 'REC'], ['$RIV', 'MAO'], ['$RIV', 'LOD'], ['$RIV', 'ANA'], ['$RIV', 'ALT'],
  ['$RIV', 'BEL'], ['$FER', 'ILH'], ['$FER', 'MOR'], ['$FER', 'SSA'], ['$FER', 'ILB'], ['$FER', 'PTY'],
  ['$MET', 'GIG'], ['$MET', 'COP'], ['$MET', 'IPA'], ['$MET', 'PAU'], ['$MET', 'GRU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
