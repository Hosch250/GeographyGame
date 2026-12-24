// Portugal destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Lisbon (LIS), Porto (OPO) and Faro (FAO) are the hubs; the Alfa Pendular runs the spine, a rental car does the interior, and the islands are flights.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PortugalDeck',
  title: 'Portugal',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.74, 0.1% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  lisbon: [
    ['LIS', 'Lisbon Airport', 0.5, 2],
    ['ALF', 'Alfama and São Jorge Castle', 0.5, 1],
    ['TRM', 'Tram 28', 0.5, 1],
    ['JER', 'Jerónimos Monastery', 0.5, 1, 'am'],
    ['BEL', 'Belém Tower', 0.5, 2],
    ['PAS', 'Pastéis de Belém', 0.5, 1],
    ['FAD', 'Fado dinner', 0.5, 1, 'pm'],
    ['BAI', 'Bairro Alto nights', 0.5, 1, 'pm'],
    ['LXF', 'LX Factory', 0.5, 1],
    ['OCE', 'Oceanarium', 0.5, 1],
    ['TIL', 'Tile Museum', 0.5, 1],
    ['LAD', 'Feira da Ladra', 0.5, 1],
  ],
  aroundLisbon: [
    ['SIN', 'Sintra\'s Pena Palace', 1, 1],
    ['QDR', 'Quinta da Regaleira', 0.5, 1],
    ['CAS', 'Cascais', 0.5, 1],
    ['ROC', 'Cabo da Roca', 0.5, 1],
    ['ARR', 'Arrábida', 1, 1],
    ['ERI', 'Ericeira', 1, 1],
    ['MAF', 'Mafra palace', 0.5, 1],
  ],
  centre: [
    ['OBI', 'Óbidos', 1, 2],
    ['NAZ', 'Nazaré\'s giant waves', 1, 1],
    ['ALC', 'Alcobaça Monastery', 1, 2],
    ['BAT', 'Batalha Monastery', 1, 2],
    ['FAT', 'Fátima', 1, 1],
    ['TOM', 'Tomar\'s Convent of Christ', 1, 2],
    ['COI', 'Coimbra University', 1, 2],
    ['AVE', 'Aveiro canals', 1, 2],
    ['COS', 'Costa Nova striped houses', 0.5, 2],
    ['SER', 'Serra da Estrela', 1, 2],
    ['SCH', 'Schist villages', 1, 2],
    ['BUC', 'Buçaco Forest', 1, 2],
    ['CON', 'Conímbriga Roman ruins', 0.5, 2],
  ],
  portoAndTheNorth: [
    ['OPO', 'Porto Airport', 0.5, 2],
    ['RIB', 'Porto\'s Ribeira', 0.5, 2],
    ['LIB', 'Livraria Lello', 0.5, 2],
    ['CLE', 'Clérigos Tower', 0.5, 2],
    ['PWC', 'Port wine cellars', 0.5, 1, 'pm'],
    ['DLB', 'Dom Luís I Bridge', 0.5, 2],
    ['FRA', 'Francesinha', 0.5, 2],
    ['DOU', 'Douro Valley', 1, 2],
    ['PIN', 'Pinhão quintas', 1, 2],
    ['GUI', 'Guimarães', 1, 2],
    ['BRA', 'Braga\'s Bom Jesus', 1, 2],
    ['GER', 'Peneda-Gerês', 1, 2],
    ['VIA', 'Viana do Castelo', 1, 2],
    ['SBS', 'São Bento station tiles', 0.5, 2],
    ['AMA', 'Amarante', 0.5, 2],
  ],
  alentejo: [
    ['EVO', 'Évora', 1, 1],
    ['MON', 'Monsaraz', 1, 1],
    ['MAR', 'Marvão', 1, 1],
    ['ELV', 'Elvas', 1, 1],
    ['COM', 'Comporta', 1, 1],
    ['MER', 'Mértola', 0.5, 1],
  ],
  algarve: [
    ['FAO', 'Faro Airport', 0.5, 1],
    ['BEN', 'Benagil Cave', 1, 1],
    ['LAG', 'Lagos and Ponta da Piedade', 1, 1],
    ['SAG', 'Sagres', 1, 1],
    ['SEV', 'Seven Hanging Valleys Trail', 1, 1],
    ['TAV', 'Tavira', 1, 1],
    ['RIA', 'Ria Formosa', 1, 1],
    ['SIL', 'Silves', 1, 1],
    ['DES', 'Ilha Deserta', 0.5, 1],
  ],
  islands: [
    ['FNC', 'Madeira\'s Funchal', 1, 1],
    ['LEV', 'Madeira levada walk', 1, 1],
    ['PIC', 'Pico do Arieiro', 1, 1],
    ['AZO', 'Azores\'s Sete Cidades', 1, 1],
    ['WHA', 'Azores whale watching', 1, 1],
    ['PSB', 'Porto Santo beach', 0.5, 1],
  ],
  transport: [
    ['$ALF', 'Alfa Pendular train', 0.5, 1],
    ['$CAR', 'Rental car', 0.5, 1],
    ['$DRB', 'Douro river boat', 0.5, 1],
    ['$RTO', 'Regional to Tomar', 0.5, 1],
    ['$ICA', 'Intercity to the Algarve', 0.5, 2],
    ['$FLI', 'Flight to the islands', 0.5, 1],
  ],
};

export const links = [
  // Lisbon
  ['LIS', 'OCE'], ['OCE', 'TIL'], ['TIL', 'ALF'], ['ALF', 'TRM'], ['TRM', 'BAI'], ['BAI', 'FAD'], ['FAD', 'ALF'],
  ['TRM', 'LXF'], ['LXF', 'BEL'], ['BEL', 'JER'], ['JER', 'PAS'],
  // around Lisbon
  ['SIN', 'QDR'], ['QDR', 'ROC'], ['ROC', 'CAS'], ['CAS', 'BEL'], ['SIN', 'ERI'], ['LIS', 'ARR'],
  // the centre
  ['ERI', 'OBI'], ['OBI', 'NAZ'], ['NAZ', 'ALC'], ['ALC', 'BAT'], ['BAT', 'FAT'], ['FAT', 'TOM'], ['TOM', 'SCH'],
  ['SCH', 'SER'], ['SER', 'COI'], ['COI', 'BUC'], ['BUC', 'AVE'], ['AVE', 'COS'], ['LIS', 'OBI'],
  // Porto and the north
  ['OPO', 'RIB'], ['RIB', 'DLB'], ['DLB', 'PWC'], ['RIB', 'CLE'], ['CLE', 'LIB'], ['FRA', 'CLE'], ['AVE', 'RIB'],
  ['RIB', 'DOU'], ['DOU', 'PIN'], ['OPO', 'GUI'], ['GUI', 'BRA'], ['BRA', 'GER'], ['BRA', 'VIA'], ['VIA', 'OPO'],
  // the Alentejo
  ['LIS', 'EVO'], ['EVO', 'MON'], ['EVO', 'ELV'], ['ELV', 'MAR'], ['MAR', 'SER'], ['ARR', 'COM'],
  // the Algarve
  ['FAO', 'RIA'], ['RIA', 'TAV'], ['FAO', 'SIL'], ['SIL', 'BEN'], ['BEN', 'SEV'], ['SEV', 'LAG'], ['LAG', 'SAG'],
  ['COM', 'SAG'], ['EVO', 'FAO'],
  // Madeira and the Azores
  ['FNC', 'LEV'], ['LEV', 'PIC'], ['FNC', 'PIC'], ['AZO', 'WHA'],
  // transport
  ['$ALF', 'LIS'], ['$ALF', 'COI'], ['$ALF', 'AVE'], ['$ALF', 'OPO'], ['$ALF', 'FAO'], ['$ALF', 'BAT'],
  ['$CAR', 'SER'], ['$CAR', 'SCH'], ['$CAR', 'GER'],
  ['$CAR', 'MON'], ['$CAR', 'MAR'], ['$CAR', 'BEN'], ['$CAR', 'COM'], ['$DRB', 'RIB'], ['$DRB', 'DOU'],
  ['$DRB', 'PIN'], 
  // retune: transport lines and new links
  ['$RTO', 'lisbon'], ['$RTO', 'TOM'], ['$ICA', 'lisbon'], ['$ICA', 'algarve'], ['$FLI', 'LIS'], ['$FLI', 'FNC'], ['$FLI', 'AZO'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['FNC', 'AZO'], ['FNC', 'WHA'], ['LEV', 'AZO'], ['LEV', 'WHA'], ['PIC', 'AZO'], ['PIC', 'WHA'], ['PSB', 'AZO'], ['PSB', 'WHA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
