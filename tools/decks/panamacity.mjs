// Panama City destination deck (Grand Tour plan). City deck under Panama. Not balanced yet.
// Day trips leave from Albrook bus terminal, the Corozal station for the Canal Railway, the Amador causeway for the islands, or Tocumen (PTY).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PanamacityDeck',
  title: 'Panama City',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.76, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  cascoViejo: [
    ['PLZ', 'Plaza de la Independencia', 0.5, 3],
    ['CAT', 'Metropolitan Cathedral', 0.5, 3],
    ['GOL', 'Golden Altar of San José', 0.5, 3],
    ['CAN', 'Canal Museum', 0.5, 3],
    ['FRA', 'Plaza de Francia', 0.5, 3],
    ['BOV', 'Las Bóvedas', 0.5, 3],
    ['ROO', 'Rooftop bar in Casco Viejo', 0.5, 3, 'pm'],
    ['HAT', 'Panama hat shop', 0.5, 3],
    ['CHO', 'Chocolate tasting', 0.5, 3],
    ['CAF', 'Geisha coffee', 0.5, 3],
    ['SAL', 'Salsa night', 0.5, 2, 'pm'],
  ],
  bayAndTheCity: [
    ['CIN', 'Cinta Costera', 0.5, 3],
    ['FIS', 'Mercado de Mariscos ceviche', 0.5, 3],
    ['SKY', 'Skyline at night', 0.5, 2, 'pm'],
    ['BIO', 'Biomuseo', 0.5, 3],
    ['CAU', 'Amador Causeway by bike', 0.5, 3],
    ['PVJ', 'Panamá Viejo ruins', 0.5, 3],
    ['ANC', 'Cerro Ancón', 0.5, 3, 'am'],
    ['MET', 'Metropolitan Natural Park', 0.5, 3],
    ['BAL', 'Balboa Avenue', 0.5, 3],
    ['MAL', 'Albrook Mall', 0.5, 3],
  ],
  theCanal: [
    ['MIR', 'Miraflores Locks', 0.5, 3],
    ['AGU', 'Agua Clara Locks', 0.5, 3],
    ['PAR', 'Partial canal transit', 1, 3],
    ['GAT', 'Gatún Lake boat and monkeys', 0.5, 3],
    ['SOB', 'Soberanía National Park', 0.5, 2, 'am'],
    ['PIP', 'Pipeline Road birding', 0.5, 2, 'am'],
    ['GAM', 'Gamboa', 0.5, 3],
    ['EMB', 'Emberá village', 1, 3],
  ],
  pacificCoastAndIslands: [
    ['TAB', 'Taboga Island', 1, 3],
    ['CON', 'Contadora', 1, 3],
    ['PDP', 'Pearl Islands', 1, 2],
    ['CRL', 'Coronado beaches', 1, 3],
    ['VAL', 'El Valle de Antón', 1, 3],
  ],
  caribbean: [
    ['SBL', 'San Blas Islands', 1, 3],
    ['GUN', 'Guna Yala overnight', 1, 3],
    ['POB', 'Portobelo forts', 1, 3],
    ['SLR', 'San Lorenzo Fort', 1, 3],
    ['ISG', 'Isla Grande', 1, 3],
    ['COL', 'Colón', 0.5, 3],
  ],
  furtherAfield: [
    ['BOC', 'Bocas del Toro', 1, 3],
    ['BOQ', 'Boquete coffee', 1, 3],
    ['BAR', 'Volcán Barú', 1, 3],
    ['CHI', 'Chiriquí hot springs', 1, 3],
    ['COI', 'Coiba diving', 1, 3],
    ['SCA', 'Santa Catalina surf', 1, 3],
    ['DAR', 'Darién', 1, 3],
    ['PTY', 'Tocumen Airport', 0.5, 3],
  ],
  transport: [
    ['$MET', 'Panama Metro', 0.5, 2],
    ['$CNR', 'Panama Canal Railway', 0.5, 2],
    ['$FER', 'Taboga ferry', 0.5, 2],
    ['$FLT', 'Domestic flight', 0.5, 3],
  ],
};

export const links = [
  // Casco Viejo
  ['PLZ', 'CAT'], ['CAT', 'GOL'], ['GOL', 'FRA'], ['FRA', 'BOV'], ['PLZ', 'CAN'], ['CAN', 'FRA'], ['ROO', 'PLZ'],
  ['HAT', 'PLZ'], ['CHO', 'GOL'], ['CAF', 'PLZ'], ['SAL', 'ROO'],
  // the bay and the city
  ['PLZ', 'CIN'], ['CIN', 'FIS'], ['CIN', 'SKY'], ['SKY', 'BAL'], ['BAL', 'PVJ'], ['PVJ', 'PTY'], ['FIS', 'CAU'],
  ['CAU', 'BIO'], ['ANC', 'CAU'], ['ANC', 'MET'], ['MET', 'MAL'], ['MAL', 'ANC'],
  // the Canal
  ['ANC', 'MIR'], ['MIR', 'SOB'], ['SOB', 'GAM'], ['GAM', 'PIP'], ['GAM', 'GAT'], ['GAT', 'PAR'], ['GAT', 'AGU'],
  ['AGU', 'COL'], ['COL', 'SLR'], ['SOB', 'EMB'],
  // the Pacific coast and islands
  ['CAU', 'TAB'], ['CON', 'PDP'], ['PTY', 'CRL'], ['CRL', 'VAL'],
  // the Caribbean
  ['COL', 'POB'], ['POB', 'ISG'], ['SBL', 'GUN'],
  // further afield
  ['BOQ', 'BAR'], ['BOQ', 'CHI'], ['VAL', 'SCA'], ['SCA', 'COI'], ['PTY', 'DAR'],
  // transport
  ['$MET', 'PLZ'], ['$MET', 'BAL'], ['$MET', 'MAL'], ['$MET', 'PTY'], ['$CNR', 'MAL'], ['$CNR', 'COL'],
  ['$FER', 'CAU'], ['$FER', 'TAB'], ['$FER', 'CON'], ['$FLT', 'MAL'], ['$FLT', 'BOC'], ['$FLT', 'BOQ'],
  ['$FLT', 'SBL'], ['$FLT', 'CON'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
