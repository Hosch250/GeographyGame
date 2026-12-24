// Rio de Janeiro destination deck (Grand Tour plan). City deck under Brazil. Not balanced yet.
// Day trips leave from the Rodoviária Novo Rio coach station or Galeão Airport (GIG); the Barcas cross the bay to Niterói.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'RioDeck',
  title: 'Rio de Janeiro',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.97, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  icons: [
    ['CRI', 'Christ the Redeemer', 0.5, 1, 'am'],
    ['SUG', 'Sugarloaf at sunset', 0.5, 1, 'pm'],
    ['TRA', 'Corcovado rack railway', 0.5, 1],
    ['MAR', 'Maracanã stadium tour', 0.5, 2],
    ['FUT', 'Football match at Maracanã', 0.5, 1, 'pm'],
  ],
  beaches: [
    ['COP', 'Copacabana', 0.5, 2],
    ['IPA', 'Ipanema', 0.5, 2],
    ['ARP', 'Arpoador sunset', 0.5, 1, 'pm'],
    ['LEB', 'Leblon', 0.5, 2],
    ['PRA', 'Prainha surf', 0.5, 1],
    ['GRU', 'Grumari', 0.5, 2],
    ['VBA', 'Barra da Tijuca', 0.5, 2],
    ['VER', 'Praia Vermelha', 0.5, 2],
  ],
  centro: [
    ['ESC', 'Selarón Steps', 0.5, 2],
    ['CAT', 'Metropolitan Cathedral', 0.5, 2],
    ['MUS', 'Museum of Tomorrow', 0.5, 2],
    ['MRA', 'MAR art museum', 0.5, 2],
    ['BOU', 'Boulevard Olímpico murals', 0.5, 2],
    ['TMU', 'Theatro Municipal', 0.5, 1, 'pm'],
    ['RGL', 'Real Gabinete Português de Leitura', 0.5, 2],
    ['COL', 'Confeitaria Colombo', 0.5, 2],
    ['CAN', 'Candelária Church', 0.5, 2],
    ['PDI', 'Praça XV and the Imperial Palace', 0.5, 2],
    ['CDS', 'Ilha Fiscal', 0.5, 2],
  ],
  lapaAndSantaTeresa: [
    ['LAP', 'Lapa arches', 0.5, 2],
    ['SAM', 'Samba night in Lapa', 0.5, 1, 'pm'],
    ['STE', 'Santa Teresa', 0.5, 1],
    ['BON', 'Santa Teresa tram', 0.5, 1],
    ['PAR', 'Parque das Ruínas', 0.5, 1],
  ],
  southZone: [
    ['JAR', 'Botanical Garden', 0.5, 2],
    ['LAG', 'Lagoa Rodrigo de Freitas', 0.5, 2],
    ['PLA', 'Parque Lage', 0.5, 2],
    ['TIJ', 'Tijuca Forest hike', 0.5, 1, 'am'],
    ['DOI', 'Dois Irmãos hike', 0.5, 1, 'am'],
    ['PDA', 'Pedra da Gávea', 1, 2],
    ['HAN', 'Hang-gliding from Pedra Bonita', 0.5, 2],
    ['FAV', 'Favela tour in Rocinha or Vidigal', 0.5, 2],
    ['FEI', 'Hippie fair in Ipanema', 0.5, 2],
    ['PDM', 'Mirante Dona Marta', 0.5, 2],
  ],
  foodAndCulture: [
    ['CHU', 'Churrascaria dinner', 0.5, 1, 'pm'],
    ['CAI', 'Caipirinha at a beach kiosk', 0.5, 1],
    ['FEJ', 'Feijoada Saturday', 0.5, 1],
    ['SCH', 'Samba school rehearsal', 0.5, 1, 'pm'],
    ['BOT', 'Botafogo bars', 0.5, 1, 'pm'],
  ],
  niteroi: [
    ['MAC', 'Niterói Contemporary Art Museum', 0.5, 2],
    ['ITA', 'Itacoatiara beach', 0.5, 1],
    ['CAM', 'Campo de São Bento', 0.5, 1],
    ['STC', 'Fortaleza de Santa Cruz', 0.5, 1],
  ],
  dayTrips: [
    ['PET', 'Petrópolis', 1, 1],
    ['ILH', 'Ilha Grande', 1, 2],
    ['PTY', 'Paraty', 1, 1],
    ['BUZ', 'Búzios', 1, 1],
    ['ARR', 'Arraial do Cabo', 1, 1],
    ['ITP', 'Itatiaia National Park', 1, 2],
    ['GIG', 'Galeão Airport', 0.5, 2],
    ['TER', 'Teresópolis and the Serra dos Órgãos', 1, 1],
    ['ANG', 'Angra dos Reis schooner', 1, 2],
    ['SAQ', 'Saquarema surf', 1, 1],
    ['VAS', 'Coffee fazendas of the Vale do Café', 1, 1],
  ],
  transport: [
    ['$M1', 'Metro line 1', 0.5, 2],
    ['$M2', 'Metro line 2', 0.5, 1],
    ['$VLT', 'VLT tram', 0.5, 2],
    ['$BON', 'Santa Teresa tram', 0.5, 1],
    ['$TRA', 'Corcovado train', 0.5, 1],
    ['$CAB', 'Sugarloaf cable car', 0.5, 1],
    ['$BRT', 'BRT to Barra', 0.5, 1],
    ['$BAR', 'Ferry to Niterói', 0.5, 1],
    ['$SER', 'Bus to the mountains', 0.5, 1],
    ['$CVR', 'Bus down the Costa Verde', 0.5, 1],
    ['$LAG', 'Bus to the Lakes Region', 0.5, 1],
  ],
};

export const links = [
  // the icons
  ['CRI', 'TRA'], ['TRA', 'TIJ'], ['MAR', 'FUT'],
  // the beaches
  ['COP', 'ARP'], ['ARP', 'IPA'], ['IPA', 'LEB'], ['LEB', 'VBA'], ['VBA', 'PRA'], ['PRA', 'GRU'], ['COP', 'VER'],
  // the centre
  ['ESC', 'LAP'], ['CAT', 'LAP'], ['TMU', 'CAT'], ['TMU', 'COL'], ['COL', 'CAN'], ['CAN', 'PDI'], ['PDI', 'MUS'],
  ['MUS', 'MRA'], ['MRA', 'BOU'], ['RGL', 'TMU'],
  // Lapa and Santa Teresa
  ['LAP', 'SAM'], ['LAP', 'STE'], ['STE', 'BON'], ['STE', 'PAR'],
  // the South Zone
  ['JAR', 'LAG'], ['LAG', 'IPA'], ['JAR', 'PLA'], ['PLA', 'CRI'], ['TIJ', 'PLA'], ['LEB', 'DOI'], ['DOI', 'FAV'],
  ['PDA', 'HAN'], ['HAN', 'VBA'], ['FEI', 'IPA'], ['VER', 'SUG'],
  // food and culture
  ['CHU', 'COP'], ['CAI', 'IPA'], ['FEJ', 'LAP'], ['SCH', 'MAR'], ['BOT', 'SUG'], ['BOT', 'LAG'],
  // Niterói
  ['MAC', 'ITA'],
  // day trips
  ['GIG', 'PET'], ['GIG', 'MAR'], ['MAC', 'BUZ'], ['BUZ', 'ARR'], ['VBA', 'ILH'], ['ILH', 'PTY'], ['ITP', 'PTY'],
  // transport
  // retune: transport lines and new links
  ['$M1', 'beaches'], ['$M1', 'BOT'], ['$M1', 'LAP'], ['$M1', 'CAT'], ['$M1', 'PDI'], ['$M2', 'PDI'], ['$M2', 'MAR'],
  ['$M2', 'FUT'], ['$VLT', 'centro'], ['$VLT', 'GIG'], ['$BON', 'LAP'], ['$BON', 'lapaAndSantaTeresa'], ['$TRA', 'CRI'],
  ['$TRA', 'TRA'], ['$TRA', 'TIJ'], ['$TRA', 'JAR'], ['$CAB', 'SUG'], ['$CAB', 'VER'], ['$BRT', 'LEB'], ['$BRT', 'VBA'],
  ['$BRT', 'PRA'], ['$BRT', 'GRU'], ['$BRT', 'PDA'], ['$BAR', 'PDI'], ['$BAR', 'niteroi'], ['$SER', 'MAR'], ['$SER', 'PET'],
  ['$SER', 'TER'], ['$SER', 'VAS'], ['$CVR', 'VBA'], ['$CVR', 'ANG'], ['$CVR', 'ILH'], ['$CVR', 'PTY'], ['$CVR', 'ITP'],
  ['$LAG', 'MAC'], ['$LAG', 'SAQ'], ['$LAG', 'ARR'], ['$LAG', 'BUZ'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['ILH', 'PET'], ['ILH', 'TER'], ['ILH', 'BUZ'], ['ILH', 'ARR'], ['ILH', 'SAQ'], ['PTY', 'PET'], ['PTY', 'TER'], ['PTY', 'BUZ'],
  ['PTY', 'ARR'], ['PTY', 'SAQ'], ['ANG', 'PET'], ['ANG', 'TER'], ['ANG', 'BUZ'], ['ANG', 'ARR'], ['ANG', 'SAQ'], ['ITP', 'PET'],
  ['ITP', 'TER'], ['ITP', 'BUZ'], ['ITP', 'ARR'], ['ITP', 'SAQ'], ['VAS', 'PET'], ['VAS', 'TER'], ['VAS', 'BUZ'], ['VAS', 'ARR'],
  ['VAS', 'SAQ'], ['BUZ', 'PET'], ['BUZ', 'TER'], ['ARR', 'PET'], ['ARR', 'TER'], ['SAQ', 'PET'], ['SAQ', 'TER'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
