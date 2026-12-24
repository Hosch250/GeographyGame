// Panama City destination deck (Grand Tour plan). City deck under Panama. Not balanced yet.
// Day trips leave from Albrook bus terminal, the Corozal station for the Canal Railway, the Amador causeway for the islands, or Tocumen (PTY).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PanamacityDeck',
  title: 'Panama City',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.2 (mean 0.86, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  cascoViejo: [
    ['PLZ', 'Plaza de la Independencia', 0.5, 2],
    ['CAT', 'Metropolitan Cathedral', 0.5, 2],
    ['GOL', 'Golden Altar of San José', 0.5, 2],
    ['CAN', 'Canal Museum', 0.5, 2],
    ['FRA', 'Plaza de Francia', 0.5, 2],
    ['BOV', 'Las Bóvedas', 0.5, 2],
    ['ROO', 'Rooftop bar in Casco Viejo', 0.5, 2, 'pm'],
    ['HAT', 'Panama hat shop', 0.5, 2],
    ['CHO', 'Chocolate tasting', 0.5, 2],
    ['CAF', 'Geisha coffee', 0.5, 2],
    ['SAL', 'Salsa night', 0.5, 2, 'pm'],
    ['MER', 'Iglesia de la Merced', 0.5, 2],
    ['TEA', 'Teatro Nacional', 0.5, 2],
    ['GAR', 'Palacio de las Garzas', 0.5, 2],
    ['ARC', 'Arco Chato ruins', 0.5, 2],
    ['HER', 'Plaza Herrera', 0.5, 2],
    ['MOL', 'Mola shopping', 0.5, 2],
    ['SEC', 'Seco Herrerano tasting', 0.5, 2],
    ['SAN', 'Sancocho', 0.5, 2],
    ['PAT', 'Patacones', 0.5, 2],
  ],
  bayAndTheCity: [
    ['CIN', 'Cinta Costera', 0.5, 2],
    ['FIS', 'Mercado de Mariscos ceviche', 0.5, 2],
    ['SKY', 'Skyline at night', 0.5, 2, 'pm'],
    ['BIO', 'Biomuseo', 0.5, 2],
    ['CAU', 'Amador Causeway by bike', 0.5, 2],
    ['PVJ', 'Panamá Viejo ruins', 0.5, 2],
    ['ANC', 'Cerro Ancón', 0.5, 2, 'am'],
    ['MET', 'Metropolitan Natural Park', 0.5, 2],
    ['BAL', 'Balboa Avenue', 0.5, 2],
    ['MAL', 'Albrook Mall', 0.5, 2],
    ['MAC', 'Museo de Arte Contemporáneo', 0.5, 2],
    ['PCU', 'Punta Culebra nature centre', 0.5, 2],
    ['AVC', 'Avenida Central shopping', 0.5, 2],
    ['CGR', 'El Cangrejo bars', 0.5, 2],
    ['OMA', 'Parque Omar', 0.5, 2],
    ['MPU', 'Mi Pueblito', 0.5, 2],
    ['CAR', 'Iglesia del Carmen', 0.5, 2],
    ['ANT', 'Anthropology museum', 0.5, 2],
    ['BOA', 'Bridge of the Americas', 0.5, 2],
  ],
  theCanal: [
    ['MIR', 'Miraflores Locks', 0.5, 2],
    ['AGU', 'Agua Clara Locks', 0.5, 2],
    ['PAR', 'Partial canal transit', 1, 2],
    ['GAT', 'Gatún Lake boat and monkeys', 0.5, 2],
    ['SOB', 'Soberanía National Park', 0.5, 1, 'am'],
    ['PIP', 'Pipeline Road birding', 0.5, 1, 'am'],
    ['GAM', 'Gamboa', 0.5, 2],
    ['EMB', 'Emberá village', 1, 2],
    ['SUM', 'Summit Gardens', 0.5, 2],
    ['GRT', 'Gamboa aerial tram', 0.5, 2],
    ['PMI', 'Pedro Miguel locks', 0.5, 2],
  ],
  pacificCoastAndIslands: [
    ['TAB', 'Taboga Island', 1, 1],
    ['CON', 'Contadora', 1, 1],
    ['PDP', 'Pearl Islands', 1, 1],
    ['CRL', 'Coronado beaches', 1, 1],
    ['VAL', 'El Valle de Antón', 1, 1],
  ],
  caribbean: [
    ['SBL', 'San Blas Islands', 1, 1],
    ['GUN', 'Guna Yala overnight', 1, 1],
    ['POB', 'Portobelo forts', 1, 1],
    ['SLR', 'San Lorenzo Fort', 1, 1],
    ['ISG', 'Isla Grande', 1, 1],
    ['COL', 'Colón', 0.5, 2],
  ],
  furtherAfield: [
    ['BOC', 'Bocas del Toro', 1, 1],
    ['BOQ', 'Boquete coffee', 1, 2],
    ['BAR', 'Volcán Barú', 1, 2],
    ['CHI', 'Chiriquí hot springs', 1, 1],
    ['COI', 'Coiba diving', 1, 1],
    ['SCA', 'Santa Catalina surf', 1, 1],
    ['DAR', 'Darién', 1, 1],
    ['PTY', 'Tocumen Airport', 0.5, 2],
  ],
  transport: [
    ['$MET', 'Panama Metro', 0.5, 1],
    ['$CNR', 'Panama Canal Railway', 0.5, 1],
    ['$FER', 'Taboga ferry', 0.5, 1],
    ['$FLT', 'Domestic flight', 0.5, 1],
    ['$PDF', 'Ferry to the Pearl Islands', 0.5, 1],
    ['$GAM', 'Bus to Gamboa', 0.5, 1],
    ['$MIR', 'Bus to Miraflores', 0.5, 1],
    ['$CLN', 'Road from Colón', 0.5, 1],
    ['$POB', 'Bus to Portobelo', 0.5, 1],
    ['$GUN', '4x4 to Guna Yala', 0.5, 1],
    ['$INT', 'Bus up the Interamericana', 0.5, 1],
    ['$CHI', 'Night bus to Chiriquí', 0.5, 1],
    ['$DAR', 'Bus to the Darién', 0.5, 1],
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
  // retune: transport lines and new links
  ['$PDF', 'PLZ'], ['$PDF', 'PDP'], 
  // retune: transport lines and new links
  ['$GAM', 'MAL'], ['$GAM', 'SUM'], ['$GAM', 'GAM'], ['$GAM', 'SOB'], ['$GAM', 'PIP'], ['$GAM', 'GRT'], ['$GAM', 'EMB'],
  ['$MIR', 'MAL'], ['$MIR', 'MIR'], ['$MIR', 'PMI'], ['$CLN', 'COL'], ['$CLN', 'AGU'], ['$CLN', 'GAT'], ['$CLN', 'SLR'],
  ['$POB', 'MAL'], ['$POB', 'POB'], ['$POB', 'ISG'], ['$GUN', 'PVJ'], ['$GUN', 'SBL'], ['$GUN', 'GUN'], ['$INT', 'MAL'],
  ['$INT', 'CRL'], ['$INT', 'VAL'], ['$INT', 'SCA'], ['$INT', 'COI'], ['$CHI', 'MAL'], ['$CHI', 'BOQ'], ['$CHI', 'BAR'],
  ['$CHI', 'CHI'], ['$DAR', 'PVJ'], ['$DAR', 'DAR'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['BOC', 'DAR'], ['BOC', 'COI'], ['BOC', 'SCA'], ['DAR', 'BOQ'], ['DAR', 'BAR'], ['DAR', 'CHI'], ['DAR', 'COI'], ['DAR', 'SCA'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
