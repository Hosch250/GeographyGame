// Panama destination deck (Grand Tour plan). Country deck under North America. Not balanced yet.
// Tocumen (PTY) is the hub; the Pan-American runs west to the highlands and Bocas, the Canal Railway crosses to Colón, and lanchas and short flights reach the islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PanamaDeck',
  title: 'Panama',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 5.1 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  panamaCity: [
    ['PTY', 'Tocumen Airport', 0.5, 2],
    ['CAS', 'Casco Viejo', 0.5, 2],
    ['ROO', 'Casco Viejo rooftop', 0.5, 1, 'pm'],
    ['CIN', 'Cinta Costera', 0.5, 2],
    ['FIS', 'Fish market ceviche', 0.5, 2],
    ['BIO', 'Biomuseo', 0.5, 2],
    ['AMA', 'Amador Causeway', 0.5, 2],
    ['PVJ', 'Panamá Viejo', 0.5, 2],
    ['ANC', 'Cerro Ancón', 0.5, 1, 'am'],
    ['MET', 'Metropolitan Natural Park', 0.5, 2],
  ],
  theCanal: [
    ['MIR', 'Miraflores Locks', 0.5, 2],
    ['AGU', 'Agua Clara Locks', 0.5, 2],
    ['TRA', 'Partial canal transit', 1, 2],
    ['GAT', 'Gatún Lake monkey islands', 0.5, 2],
    ['SOB', 'Soberanía rainforest', 0.5, 1, 'am'],
    ['PIP', 'Pipeline Road birding', 0.5, 1, 'am'],
    ['EMB', 'Emberá village', 1, 2],
    ['CHA', 'Chagres River', 1, 2],
  ],
  caribbean: [
    ['SBL', 'San Blas Islands', 1, 2],
    ['GUN', 'Guna Yala island stay', 1, 2],
    ['POB', 'Portobelo forts', 1, 2],
    ['SLR', 'San Lorenzo Fort', 1, 2],
    ['ISG', 'Isla Grande', 1, 2],
    ['BOC', 'Bocas del Toro town', 1, 2],
    ['STA', 'Starfish Beach', 1, 2],
    ['ZAP', 'Cayos Zapatilla', 1, 2],
    ['RBB', 'Red Frog Beach', 1, 2],
    ['DOL', 'Dolphin Bay', 0.5, 2],
    ['BAS', 'Bastimentos', 1, 2],
    ['SUR', 'Bocas surf', 0.5, 2],
  ],
  pacificIslandsAndCoast: [
    ['TAB', 'Taboga', 1, 2],
    ['CON', 'Contadora', 1, 2],
    ['PEA', 'Pearl Islands', 1, 2],
    ['COI', 'Coiba National Park', 1, 2],
    ['SCA', 'Santa Catalina surf', 1, 2],
    ['VEN', 'Playa Venao', 1, 2],
    ['PED', 'Pedasí', 1, 2],
    ['IGU', 'Isla Iguana', 1, 2],
    ['ICT', 'Isla Cañas turtles', 1, 2],
    ['COR', 'Coronado', 1, 2],
    ['CHI', 'Gulf of Chiriquí islands', 1, 2],
    ['WHA', 'Humpback whales', 0.5, 2],
  ],
  highlands: [
    ['VAL', 'El Valle de Antón', 1, 2],
    ['BOQ', 'Boquete', 1, 2],
    ['GES', 'Geisha coffee farm', 0.5, 2],
    ['BAR', 'Volcán Barú at sunrise', 1, 2],
    ['QUE', 'Sendero Los Quetzales', 1, 2],
    ['CAL', 'Caldera hot springs', 1, 2],
    ['LWF', 'Lost Waterfalls', 0.5, 2],
    ['RAF', 'Chiriquí Viejo rafting', 1, 2],
    ['CER', 'Cerro Punta', 1, 2],
  ],
  azueroAndTheEast: [
    ['CHT', 'Chitré', 1, 2],
    ['LST', 'Las Tablas Carnival', 1, 1],
    ['DAR', 'Darién', 1, 1],
  ],
  transport: [
    ['$CNR', 'Panama Canal Railway', 0.5, 1],
    ['$FLT', 'Domestic flight', 0.5, 2],
    ['$LAN', 'Lancha', 0.5, 2],
    ['$BUS', 'Diablo rojo bus', 0.5, 2],
    ['$FER', 'Taboga ferry', 0.5, 1],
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
