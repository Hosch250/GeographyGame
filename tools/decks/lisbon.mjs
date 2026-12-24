// Lisbon destination deck (Grand Tour plan). City deck under Portugal. Not balanced yet.
// Day trips leave from Rossio for Sintra, Cais do Sodré for Cascais, Sete Rios for the bus north or Lisbon Airport (LIS).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LisbonDeck',
  title: 'Lisbon',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.4 (mean 1.16, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  baixaAndChiado: [
    ['COM', 'Praça do Comércio', 0.5, 2],
    ['AUG', 'Rua Augusta Arch', 0.5, 2],
    ['SJE', 'Santa Justa Lift', 0.5, 2],
    ['CHI', 'Chiado cafés', 0.5, 2],
    ['BER', 'Bertrand, the oldest bookshop', 0.5, 2],
    ['CAR', 'Carmo Convent ruins', 0.5, 2],
    ['ROS', 'Rossio Square', 0.5, 2],
    ['GIN', 'Ginjinha shot', 0.5, 1, 'pm'],
    ['TIM', 'Time Out Market', 0.5, 2],
  ],
  alfamaAndCastelo: [
    ['SJC', 'São Jorge Castle', 0.5, 2],
    ['SEE', 'Lisbon Cathedral', 0.5, 2],
    ['MIR', 'Miradouro de Santa Luzia', 0.5, 2],
    ['FAD', 'Fado dinner', 0.5, 1, 'pm'],
    ['FEI', 'Feira da Ladra flea market', 0.5, 1, 'am'],
    ['PAN', 'National Pantheon', 0.5, 2],
    ['SVF', 'São Vicente de Fora', 0.5, 2],
    ['TIL', 'National Tile Museum', 0.5, 2],
    ['GRA', 'Graça and the Senhora do Monte viewpoint', 0.5, 2],
  ],
  bairroAltoAndPrincipeReal: [
    ['BAI', 'Bairro Alto nightlife', 0.5, 1, 'pm'],
    ['SPA', 'Miradouro de São Pedro de Alcântara', 0.5, 1],
    ['PRR', 'Príncipe Real gardens', 0.5, 2],
    ['BIC', 'Bica funicular', 0.5, 2],
    ['ROQ', 'São Roque church', 0.5, 1],
  ],
  belem: [
    ['JER', 'Jerónimos Monastery', 0.5, 1, 'am'],
    ['TOR', 'Belém Tower', 0.5, 2],
    ['PAS', 'Pastéis de Belém', 0.5, 2],
    ['DIS', 'Monument to the Discoveries', 0.5, 2],
    ['MAA', 'MAAT', 0.5, 2],
    ['COA', 'National Coach Museum', 0.5, 2],
    ['AJU', 'Ajuda Palace', 0.5, 2],
  ],
  avenidasAndTheNorth: [
    ['GUL', 'Gulbenkian Museum', 0.5, 1],
    ['EDU', 'Parque Eduardo VII', 0.5, 1],
    ['LIB', 'Avenida da Liberdade', 0.5, 2],
  ],
  alcantaraAndTheRiver: [
    ['LXF', 'LX Factory', 0.5, 1],
    ['PNT', '25 de Abril Bridge viewpoint', 0.5, 1],
    ['CRI', 'Cristo Rei', 0.5, 2],
    ['SUN', 'Tagus sunset sail', 0.5, 1, 'pm'],
    ['SNT', 'Santos and Cais do Sodré bars', 0.5, 1, 'pm'],
  ],
  parqueDasNacoes: [
    ['OCE', 'Lisbon Oceanarium', 0.5, 1],
    ['EXP', 'Expo riverside', 0.5, 1],
  ],
  food: [
    ['BAC', 'Bacalhau tasting', 0.5, 1],
    ['SAR', 'Grilled sardines', 0.5, 1, 'pm'],
    ['MAR', 'Ribeira market', 0.5, 1, 'am'],
  ],
  dayTrips: [
    ['SIN', 'Sintra\'s Pena Palace', 1, 2],
    ['QDR', 'Quinta da Regaleira', 0.5, 2],
    ['MOO', 'Moorish Castle', 0.5, 2],
    ['CAS', 'Cascais', 0.5, 2],
    ['ROC', 'Cabo da Roca', 0.5, 2],
    ['ERI', 'Ericeira surf', 1, 2],
    ['ARR', 'Arrábida coves', 1, 2],
    ['OBI', 'Óbidos', 1, 2],
    ['NAZ', 'Nazaré\'s big waves', 1, 2],
    ['EVO', 'Évora', 1, 1],
    ['FAT', 'Fátima', 1, 2],
    ['LIS', 'Lisbon Airport', 0.5, 2],
    ['TOM', 'Tomar', 1, 2],
    ['COS', 'Costa da Caparica', 1, 1],
    ['PNG', 'Peniche and the Berlengas', 1, 2],
    ['SET', 'Setúbal and Tróia dolphins', 1, 1],
  ],
  transport: [
    ['$T28', 'Tram 28', 0.5, 2],
    ['$T15', 'Tram 15 to Belém', 0.5, 2],
    ['$MBL', 'Metro blue line', 0.5, 2],
    ['$MRD', 'Metro red line', 0.5, 1],
    ['$ELV', 'Elevadors and funiculars', 0.5, 2],
    ['$TUK', 'Tuk-tuk', 0.5, 2],
    ['$FER', 'Cacilhas ferry', 0.5, 1],
    ['$CPS', 'Train to Sintra', 0.5, 1],
    ['$CPC', 'Train to Cascais', 0.5, 1],
    ['$RDN', 'Bus north to Óbidos and Nazaré', 0.5, 2],
    ['$RDF', 'Train to Fátima and Tomar', 0.5, 1],
    ['$RDS', 'Bus south to Setúbal', 0.5, 2],
    ['$EVO', 'Train to Évora', 0.5, 1],
  ],
};

export const links = [
  // the Baixa and Chiado
  ['COM', 'AUG'], ['AUG', 'ROS'], ['ROS', 'SJE'], ['SJE', 'CAR'], ['CAR', 'CHI'], ['CHI', 'BER'], ['ROS', 'GIN'],
  ['TIM', 'SNT'], ['COM', 'SNT'],
  // Alfama and the castle
  ['COM', 'SEE'], ['SEE', 'MIR'], ['MIR', 'SJC'], ['MIR', 'FAD'], ['FAD', 'SEE'], ['SVF', 'FEI'], ['FEI', 'PAN'],
  ['SVF', 'MIR'], ['PAN', 'TIL'], ['SJC', 'ROS'],
  // Bairro Alto and Príncipe Real
  ['CHI', 'BAI'], ['BAI', 'SPA'], ['SPA', 'PRR'], ['PRR', 'ROQ'], ['ROQ', 'BAI'], ['BIC', 'BAI'], ['BIC', 'SNT'],
  // Belém
  ['JER', 'PAS'], ['JER', 'DIS'], ['DIS', 'TOR'], ['TOR', 'MAA'], ['COA', 'PAS'], ['AJU', 'JER'],
  // the avenues and the north
  ['ROS', 'LIB'], ['LIB', 'EDU'], ['EDU', 'GUL'], ['GUL', 'LIS'], ['LIS', 'OCE'], ['OCE', 'EXP'], ['PRR', 'LIB'],
  // Alcântara and the river
  ['LXF', 'PNT'], ['PNT', 'SNT'], ['LXF', 'MAA'], ['CRI', 'SUN'], ['SUN', 'JER'],
  // food
  ['BAC', 'TIM'], ['SAR', 'FAD'], ['MAR', 'TIM'],
  // day trips
  ['SIN', 'QDR'], ['SIN', 'MOO'], ['QDR', 'ROC'], ['ROC', 'CAS'], ['CAS', 'ERI'], ['ERI', 'OBI'], ['OBI', 'NAZ'],
  ['NAZ', 'FAT'], ['FAT', 'LIS'], ['EVO', 'LIS'], ['CRI', 'ARR'],
  // transport
  
  
  // retune: transport lines and new links
  ['$T28', 'alfamaAndCastelo'], ['$T28', 'baixaAndChiado'], ['$T28', 'BAI'], ['$T28', 'PRR'], ['$T15', 'COM'], ['$T15', 'alcantaraAndTheRiver'], ['$T15', 'belem'],
  ['$MBL', 'baixaAndChiado'], ['$MBL', 'avenidasAndTheNorth'], ['$MRD', 'parqueDasNacoes'], ['$MRD', 'LIS'], ['$MRD', 'GUL'], ['$ELV', 'bairroAltoAndPrincipeReal'], ['$ELV', 'ROS'],
  ['$ELV', 'CHI'], ['$TUK', 'alfamaAndCastelo'], ['$TUK', 'GRA'], ['$TUK', 'MAR'], ['$TUK', 'FAD'], ['$FER', 'COM'], ['$FER', 'CRI'],
  ['$FER', 'COS'], ['$CPS', 'ROS'], ['$CPS', 'SIN'], ['$CPS', 'QDR'], ['$CPS', 'MOO'], ['$CPC', 'SNT'], ['$CPC', 'TOR'],
  ['$CPC', 'CAS'], ['$CPC', 'ROC'], ['$RDN', 'LIB'], ['$RDN', 'ERI'], ['$RDN', 'OBI'], ['$RDN', 'NAZ'], ['$RDN', 'PNG'],
  ['$RDF', 'EXP'], ['$RDF', 'FAT'], ['$RDF', 'TOM'], ['$RDS', 'EXP'], ['$RDS', 'ARR'], ['$RDS', 'SET'], ['$EVO', 'EXP'],
  ['$EVO', 'EVO'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['EVO', 'SIN'], ['EVO', 'QDR'], ['EVO', 'MOO'], ['EVO', 'CAS'], ['EVO', 'ROC'], ['EVO', 'ERI'], ['EVO', 'OBI'], ['EVO', 'NAZ'],
  ['EVO', 'FAT'], ['EVO', 'TOM'], ['EVO', 'PNG'], ['ARR', 'SIN'], ['ARR', 'QDR'], ['ARR', 'MOO'], ['ARR', 'CAS'], ['ARR', 'ROC'],
  ['ARR', 'ERI'], ['ARR', 'OBI'], ['ARR', 'NAZ'], ['ARR', 'FAT'], ['ARR', 'TOM'], ['ARR', 'PNG'], ['SET', 'SIN'], ['SET', 'QDR'],
  ['SET', 'MOO'], ['SET', 'CAS'], ['SET', 'ROC'], ['SET', 'ERI'], ['SET', 'OBI'], ['SET', 'NAZ'], ['SET', 'FAT'], ['SET', 'TOM'],
  ['SET', 'PNG'], ['COS', 'SIN'], ['COS', 'QDR'], ['COS', 'MOO'], ['COS', 'CAS'], ['COS', 'ROC'], ['COS', 'ERI'], ['COS', 'OBI'],
  ['COS', 'NAZ'], ['COS', 'FAT'], ['COS', 'TOM'], ['COS', 'PNG'], ['OBI', 'SIN'], ['OBI', 'QDR'], ['OBI', 'MOO'], ['OBI', 'CAS'],
  ['OBI', 'ROC'], ['NAZ', 'SIN'], ['NAZ', 'QDR'], ['NAZ', 'MOO'], ['NAZ', 'CAS'], ['NAZ', 'ROC'], ['FAT', 'SIN'], ['FAT', 'QDR'],
  ['FAT', 'MOO'], ['FAT', 'CAS'], ['FAT', 'ROC'], ['TOM', 'SIN'], ['TOM', 'QDR'], ['TOM', 'MOO'], ['TOM', 'CAS'], ['TOM', 'ROC'],
  ['PNG', 'SIN'], ['PNG', 'QDR'], ['PNG', 'MOO'], ['PNG', 'CAS'], ['PNG', 'ROC'], ['ERI', 'FAT'], ['ERI', 'TOM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
