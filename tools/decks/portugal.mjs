// Portugal destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Lisbon (LIS), Porto (OPO) and Faro (FAO) are the hubs; the Alfa Pendular runs the spine, a rental car does the interior, and the islands are flights.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PortugalDeck',
  title: 'Portugal',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.75, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  lisbon: [
    ['LIS', 'Lisbon Airport', 0.5, 3],
    ['ALF', 'Alfama and São Jorge Castle', 0.5, 2],
    ['TRM', 'Tram 28', 0.5, 2],
    ['JER', 'Jerónimos Monastery', 0.5, 2, 'am'],
    ['BEL', 'Belém Tower', 0.5, 2],
    ['PAS', 'Pastéis de Belém', 0.5, 2],
    ['FAD', 'Fado dinner', 0.5, 1, 'pm'],
    ['BAI', 'Bairro Alto nights', 0.5, 2, 'pm'],
    ['LXF', 'LX Factory', 0.5, 2],
    ['OCE', 'Oceanarium', 0.5, 2],
    ['TIL', 'Tile Museum', 0.5, 2],
  ],
  aroundLisbon: [
    ['SIN', 'Sintra\'s Pena Palace', 1, 2],
    ['QDR', 'Quinta da Regaleira', 0.5, 2],
    ['CAS', 'Cascais', 0.5, 2],
    ['ROC', 'Cabo da Roca', 0.5, 2],
    ['ARR', 'Arrábida', 1, 2],
    ['ERI', 'Ericeira', 1, 2],
  ],
  centre: [
    ['OBI', 'Óbidos', 1, 1],
    ['NAZ', 'Nazaré\'s giant waves', 1, 2],
    ['ALC', 'Alcobaça Monastery', 1, 2],
    ['BAT', 'Batalha Monastery', 1, 2],
    ['FAT', 'Fátima', 1, 2],
    ['TOM', 'Tomar\'s Convent of Christ', 1, 2],
    ['COI', 'Coimbra University', 1, 2],
    ['AVE', 'Aveiro canals', 1, 2],
    ['COS', 'Costa Nova striped houses', 0.5, 2],
    ['SER', 'Serra da Estrela', 1, 2],
    ['SCH', 'Schist villages', 1, 2],
    ['BUC', 'Buçaco Forest', 1, 2],
  ],
  portoAndTheNorth: [
    ['OPO', 'Porto Airport', 0.5, 3],
    ['RIB', 'Porto\'s Ribeira', 0.5, 2],
    ['LIB', 'Livraria Lello', 0.5, 2],
    ['CLE', 'Clérigos Tower', 0.5, 2],
    ['PWC', 'Port wine cellars', 0.5, 2, 'pm'],
    ['DLB', 'Dom Luís I Bridge', 0.5, 2],
    ['FRA', 'Francesinha', 0.5, 2],
    ['DOU', 'Douro Valley', 1, 1],
    ['PIN', 'Pinhão quintas', 1, 1],
    ['GUI', 'Guimarães', 1, 2],
    ['BRA', 'Braga\'s Bom Jesus', 1, 1],
    ['GER', 'Peneda-Gerês', 1, 2],
    ['VIA', 'Viana do Castelo', 1, 2],
  ],
  alentejo: [
    ['EVO', 'Évora', 1, 2],
    ['MON', 'Monsaraz', 1, 2],
    ['MAR', 'Marvão', 1, 2],
    ['ELV', 'Elvas', 1, 2],
    ['COM', 'Comporta', 1, 2],
  ],
  algarve: [
    ['FAO', 'Faro Airport', 0.5, 2],
    ['BEN', 'Benagil Cave', 1, 2],
    ['LAG', 'Lagos and Ponta da Piedade', 1, 2],
    ['SAG', 'Sagres', 1, 2],
    ['SEV', 'Seven Hanging Valleys Trail', 1, 2],
    ['TAV', 'Tavira', 1, 2],
    ['RIA', 'Ria Formosa', 1, 2],
    ['SIL', 'Silves', 1, 2],
  ],
  islands: [
    ['FNC', 'Madeira\'s Funchal', 1, 2],
    ['LEV', 'Madeira levada walk', 1, 3],
    ['PIC', 'Pico do Arieiro', 1, 4],
    ['AZO', 'Azores\'s Sete Cidades', 1, 2],
    ['WHA', 'Azores whale watching', 1, 3],
  ],
  transport: [
    ['$ALF', 'Alfa Pendular train', 0.5, 2],
    ['$CPT', 'CP regional train', 0.5, 2],
    ['$CAR', 'Rental car', 0.5, 2],
    ['$DRB', 'Douro river boat', 0.5, 2],
    ['$FLT', 'Flight to the islands', 0.5, 2],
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
  ['$CPT', 'LIS'], ['$CPT', 'SIN'], ['$CPT', 'CAS'], ['$CPT', 'TOM'], ['$CPT', 'GUI'], ['$CPT', 'BRA'],
  ['$CPT', 'LAG'], ['$CPT', 'TAV'], ['$CPT', 'PIN'], ['$CAR', 'SER'], ['$CAR', 'SCH'], ['$CAR', 'GER'],
  ['$CAR', 'MON'], ['$CAR', 'MAR'], ['$CAR', 'BEN'], ['$CAR', 'COM'], ['$DRB', 'RIB'], ['$DRB', 'DOU'],
  ['$DRB', 'PIN'], ['$FLT', 'LIS'], ['$FLT', 'OPO'], ['$FLT', 'FAO'], ['$FLT', 'FNC'], ['$FLT', 'AZO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
