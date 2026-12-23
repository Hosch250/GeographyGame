// Panama destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// Tocumen (PTY) is the hub; the Pan-American runs west to the highlands and Bocas, the Canal Railway crosses to Colón, and lanchas and short flights reach the islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PanamaDeck',
  title: 'Panama',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.74, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  panamaCity: [
    ['PTY', 'Tocumen Airport', 0.5, 4],
    ['CAS', 'Casco Viejo', 0.5, 4],
    ['ROO', 'Casco Viejo rooftop', 0.5, 3, 'pm'],
    ['CIN', 'Cinta Costera', 0.5, 4],
    ['FIS', 'Fish market ceviche', 0.5, 4],
    ['BIO', 'Biomuseo', 0.5, 4],
    ['AMA', 'Amador Causeway', 0.5, 4],
    ['PVJ', 'Panamá Viejo', 0.5, 3],
    ['ANC', 'Cerro Ancón', 0.5, 3, 'am'],
    ['MET', 'Metropolitan Natural Park', 0.5, 4],
  ],
  theCanal: [
    ['MIR', 'Miraflores Locks', 0.5, 3],
    ['AGU', 'Agua Clara Locks', 0.5, 4],
    ['TRA', 'Partial canal transit', 1, 3],
    ['GAT', 'Gatún Lake monkey islands', 0.5, 3],
    ['SOB', 'Soberanía rainforest', 0.5, 3, 'am'],
    ['PIP', 'Pipeline Road birding', 0.5, 3, 'am'],
    ['EMB', 'Emberá village', 1, 3],
    ['CHA', 'Chagres River', 1, 3],
  ],
  caribbean: [
    ['SBL', 'San Blas Islands', 1, 4],
    ['GUN', 'Guna Yala island stay', 1, 4],
    ['POB', 'Portobelo forts', 1, 4],
    ['SLR', 'San Lorenzo Fort', 1, 4],
    ['ISG', 'Isla Grande', 1, 4],
    ['BOC', 'Bocas del Toro town', 1, 4],
    ['STA', 'Starfish Beach', 1, 4],
    ['ZAP', 'Cayos Zapatilla', 1, 4],
    ['RBB', 'Red Frog Beach', 1, 4],
    ['DOL', 'Dolphin Bay', 0.5, 4],
    ['BAS', 'Bastimentos', 1, 4],
    ['SUR', 'Bocas surf', 0.5, 4],
  ],
  pacificIslandsAndCoast: [
    ['TAB', 'Taboga', 1, 4],
    ['CON', 'Contadora', 1, 4],
    ['PEA', 'Pearl Islands', 1, 4],
    ['COI', 'Coiba National Park', 1, 4],
    ['SCA', 'Santa Catalina surf', 1, 4],
    ['VEN', 'Playa Venao', 1, 4],
    ['PED', 'Pedasí', 1, 4],
    ['IGU', 'Isla Iguana', 1, 4],
    ['ICT', 'Isla Cañas turtles', 1, 4],
    ['COR', 'Coronado', 1, 4],
    ['CHI', 'Gulf of Chiriquí islands', 1, 4],
    ['WHA', 'Humpback whales', 0.5, 4],
  ],
  highlands: [
    ['VAL', 'El Valle de Antón', 1, 4],
    ['BOQ', 'Boquete', 1, 4],
    ['GES', 'Geisha coffee farm', 0.5, 4],
    ['BAR', 'Volcán Barú at sunrise', 1, 4],
    ['QUE', 'Sendero Los Quetzales', 1, 3],
    ['CAL', 'Caldera hot springs', 1, 4],
    ['LWF', 'Lost Waterfalls', 0.5, 4],
    ['RAF', 'Chiriquí Viejo rafting', 1, 4],
    ['CER', 'Cerro Punta', 1, 4],
  ],
  azueroAndTheEast: [
    ['CHT', 'Chitré', 1, 3],
    ['LST', 'Las Tablas Carnival', 1, 3],
    ['DAR', 'Darién', 1, 3],
  ],
  transport: [
    ['$CNR', 'Panama Canal Railway', 0.5, 3],
    ['$FLT', 'Domestic flight', 0.5, 3],
    ['$LAN', 'Lancha', 0.5, 4],
    ['$BUS', 'Diablo rojo bus', 0.5, 3],
    ['$FER', 'Taboga ferry', 0.5, 3],
  ],
};

export const links = [
  // Panama City
  ['PTY', 'PVJ'], ['PVJ', 'CIN'], ['CIN', 'CAS'], ['CAS', 'ROO'], ['CAS', 'FIS'], ['FIS', 'CIN'], ['CAS', 'AMA'],
  ['AMA', 'BIO'], ['ANC', 'AMA'], ['ANC', 'MET'],
  // the Canal
  ['ANC', 'MIR'], ['MIR', 'SOB'], ['SOB', 'PIP'], ['PIP', 'GAT'], ['GAT', 'AGU'], ['AGU', 'SLR'], ['GAT', 'TRA'],
  ['SOB', 'CHA'], ['CHA', 'EMB'],
  // the Caribbean
  ['AGU', 'POB'], ['POB', 'ISG'], ['BOC', 'STA'], ['BOC', 'BAS'], ['BAS', 'RBB'], ['BAS', 'ZAP'], ['BOC', 'DOL'],
  ['BOC', 'SUR'], ['SBL', 'GUN'],
  // the Pacific islands and coast
  ['TAB', 'AMA'], ['CON', 'PEA'], ['PTY', 'COR'], ['COR', 'VAL'], ['CHT', 'PED'], ['PED', 'VEN'], ['PED', 'IGU'],
  ['VEN', 'ICT'], ['SCA', 'COI'], ['BOQ', 'CHI'], ['CHI', 'WHA'],
  // the highlands
  ['VAL', 'CHT'], ['BOQ', 'GES'], ['BOQ', 'BAR'], ['BAR', 'QUE'], ['QUE', 'CER'], ['BOQ', 'CAL'], ['BOQ', 'LWF'],
  ['CER', 'RAF'], ['RAF', 'BOC'], ['SCA', 'CHT'],
  // Azuero and the east
  ['CHT', 'LST'], ['PTY', 'DAR'],
  // transport
  ['$CNR', 'MIR'], ['$CNR', 'AGU'], ['$FLT', 'PTY'], ['$FLT', 'BOC'], ['$FLT', 'SBL'], ['$FLT', 'CON'],
  ['$FLT', 'BOQ'], ['$LAN', 'SBL'], ['$LAN', 'GUN'], ['$LAN', 'ISG'], ['$LAN', 'BOC'], ['$LAN', 'STA'],
  ['$LAN', 'ZAP'], ['$LAN', 'COI'], ['$LAN', 'CON'], ['$LAN', 'PEA'], ['$BUS', 'PTY'], ['$BUS', 'COR'],
  ['$BUS', 'VAL'], ['$BUS', 'CHT'], ['$BUS', 'BOQ'], ['$FER', 'AMA'], ['$FER', 'TAB'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
