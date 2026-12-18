// Lisbon destination deck (Grand Tour plan). City deck under Portugal. Not balanced yet.
// Day trips leave from Rossio for Sintra, Cais do Sodré for Cascais, Sete Rios for the bus north or Lisbon Airport (LIS).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LisbonDeck',
  title: 'Lisbon',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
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
    ['GIN', 'Ginjinha shot', 0.5, 2, 'pm'],
    ['TIM', 'Time Out Market', 0.5, 2],
  ],
  alfamaAndCastelo: [
    ['SJC', 'São Jorge Castle', 0.5, 2],
    ['SEE', 'Lisbon Cathedral', 0.5, 2],
    ['MIR', 'Miradouro de Santa Luzia', 0.5, 2],
    ['FAD', 'Fado dinner', 0.5, 2, 'pm'],
    ['FEI', 'Feira da Ladra flea market', 0.5, 2, 'am'],
    ['PAN', 'National Pantheon', 0.5, 2],
    ['SVF', 'São Vicente de Fora', 0.5, 2],
    ['TIL', 'National Tile Museum', 0.5, 2],
  ],
  bairroAltoAndPrincipeReal: [
    ['BAI', 'Bairro Alto nightlife', 0.5, 2, 'pm'],
    ['SPA', 'Miradouro de São Pedro de Alcântara', 0.5, 2],
    ['PRR', 'Príncipe Real gardens', 0.5, 2],
    ['BIC', 'Bica funicular', 0.5, 2],
    ['ROQ', 'São Roque church', 0.5, 2],
  ],
  belem: [
    ['JER', 'Jerónimos Monastery', 0.5, 2, 'am'],
    ['TOR', 'Belém Tower', 0.5, 2],
    ['PAS', 'Pastéis de Belém', 0.5, 2],
    ['DIS', 'Monument to the Discoveries', 0.5, 2],
    ['MAA', 'MAAT', 0.5, 2],
    ['COA', 'National Coach Museum', 0.5, 2],
    ['AJU', 'Ajuda Palace', 0.5, 2],
  ],
  avenidasAndTheNorth: [
    ['GUL', 'Gulbenkian Museum', 0.5, 2],
    ['EDU', 'Parque Eduardo VII', 0.5, 2],
    ['LIB', 'Avenida da Liberdade', 0.5, 2],
  ],
  alcantaraAndTheRiver: [
    ['LXF', 'LX Factory', 0.5, 2],
    ['PNT', '25 de Abril Bridge viewpoint', 0.5, 2],
    ['CRI', 'Cristo Rei', 0.5, 2],
    ['SUN', 'Tagus sunset sail', 0.5, 2, 'pm'],
    ['SNT', 'Santos and Cais do Sodré bars', 0.5, 2, 'pm'],
  ],
  parqueDasNacoes: [
    ['OCE', 'Lisbon Oceanarium', 0.5, 2],
    ['EXP', 'Expo riverside', 0.5, 2],
  ],
  food: [
    ['BAC', 'Bacalhau tasting', 0.5, 2],
    ['SAR', 'Grilled sardines', 0.5, 2, 'pm'],
    ['MAR', 'Ribeira market', 0.5, 2, 'am'],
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
    ['EVO', 'Évora', 1, 2],
    ['FAT', 'Fátima', 1, 2],
    ['LIS', 'Lisbon Airport', 0.5, 2],
  ],
  transport: [
    ['$TRM', 'Tram 28', 0.5, 2],
    ['$MET', 'Metro', 0.5, 2],
    ['$FER', 'Cacilhas ferry', 0.5, 2],
    ['$CPT', 'CP train to Sintra and Cascais', 0.5, 2],
    ['$TUK', 'Tuk-tuk', 0.5, 2],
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
  ['$TRM', 'COM'], ['$TRM', 'SEE'], ['$TRM', 'MIR'], ['$TRM', 'CHI'], ['$TRM', 'PRR'], ['$TRM', 'BAI'],
  ['$MET', 'ROS'], ['$MET', 'COM'], ['$MET', 'LIB'], ['$MET', 'GUL'], ['$MET', 'OCE'], ['$MET', 'LIS'],
  ['$FER', 'COM'], ['$FER', 'SNT'], ['$FER', 'CRI'], ['$CPT', 'ROS'], ['$CPT', 'SIN'], ['$CPT', 'SNT'],
  ['$CPT', 'TOR'], ['$CPT', 'CAS'], ['$TUK', 'SJC'], ['$TUK', 'MIR'], ['$TUK', 'COM'], ['$TUK', 'JER'],
  ['$TUK', 'BAI'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
