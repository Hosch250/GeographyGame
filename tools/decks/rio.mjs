// Rio de Janeiro destination deck (Grand Tour plan). City deck under Brazil. Not balanced yet.
// Day trips leave from the Rodoviária Novo Rio coach station or Galeão Airport (GIG); the Barcas cross the bay to Niterói.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'RioDeck',
  title: 'Rio de Janeiro',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 4.7 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  icons: [
    ['CRI', 'Christ the Redeemer', 0.5, 3, 'am'],
    ['SUG', 'Sugarloaf at sunset', 0.5, 3, 'pm'],
    ['TRA', 'Corcovado rack railway', 0.5, 3],
    ['MAR', 'Maracanã stadium tour', 0.5, 3],
    ['FUT', 'Football match at Maracanã', 0.5, 2, 'pm'],
  ],
  beaches: [
    ['COP', 'Copacabana', 0.5, 4],
    ['IPA', 'Ipanema', 0.5, 4],
    ['ARP', 'Arpoador sunset', 0.5, 3, 'pm'],
    ['LEB', 'Leblon', 0.5, 3],
    ['PRA', 'Prainha surf', 0.5, 3],
    ['GRU', 'Grumari', 0.5, 3],
    ['VBA', 'Barra da Tijuca', 0.5, 4],
    ['VER', 'Praia Vermelha', 0.5, 4],
  ],
  centro: [
    ['ESC', 'Selarón Steps', 0.5, 4],
    ['CAT', 'Metropolitan Cathedral', 0.5, 4],
    ['MUS', 'Museum of Tomorrow', 0.5, 4],
    ['MRA', 'MAR art museum', 0.5, 4],
    ['BOU', 'Boulevard Olímpico murals', 0.5, 4],
    ['TMU', 'Theatro Municipal', 0.5, 3, 'pm'],
    ['RGL', 'Real Gabinete Português de Leitura', 0.5, 4],
    ['COL', 'Confeitaria Colombo', 0.5, 4],
    ['CAN', 'Candelária Church', 0.5, 4],
    ['PDI', 'Praça XV and the Imperial Palace', 0.5, 4],
  ],
  lapaAndSantaTeresa: [
    ['LAP', 'Lapa arches', 0.5, 3],
    ['SAM', 'Samba night in Lapa', 0.5, 2, 'pm'],
    ['STE', 'Santa Teresa', 0.5, 3],
    ['BON', 'Santa Teresa tram', 0.5, 3],
    ['PAR', 'Parque das Ruínas', 0.5, 3],
  ],
  southZone: [
    ['JAR', 'Botanical Garden', 0.5, 3],
    ['LAG', 'Lagoa Rodrigo de Freitas', 0.5, 4],
    ['PLA', 'Parque Lage', 0.5, 4],
    ['TIJ', 'Tijuca Forest hike', 0.5, 3, 'am'],
    ['DOI', 'Dois Irmãos hike', 0.5, 3, 'am'],
    ['PDA', 'Pedra da Gávea', 1, 3],
    ['HAN', 'Hang-gliding from Pedra Bonita', 0.5, 4],
    ['FAV', 'Favela tour in Rocinha or Vidigal', 0.5, 4],
    ['FEI', 'Hippie fair in Ipanema', 0.5, 4],
  ],
  foodAndCulture: [
    ['CHU', 'Churrascaria dinner', 0.5, 2, 'pm'],
    ['CAI', 'Caipirinha at a beach kiosk', 0.5, 3],
    ['FEJ', 'Feijoada Saturday', 0.5, 3],
    ['SCH', 'Samba school rehearsal', 0.5, 2, 'pm'],
    ['BOT', 'Botafogo bars', 0.5, 3, 'pm'],
  ],
  niteroi: [
    ['MAC', 'Niterói Contemporary Art Museum', 0.5, 3],
    ['ITA', 'Itacoatiara beach', 0.5, 3],
  ],
  dayTrips: [
    ['PET', 'Petrópolis', 1, 3],
    ['ILH', 'Ilha Grande', 1, 4],
    ['PTY', 'Paraty', 1, 3],
    ['BUZ', 'Búzios', 1, 4],
    ['ARR', 'Arraial do Cabo', 1, 4],
    ['ITP', 'Itatiaia National Park', 1, 3],
    ['GIG', 'Galeão Airport', 0.5, 4],
  ],
  transport: [
    ['$MET', 'MetrôRio', 0.5, 3],
    ['$VLT', 'VLT light rail', 0.5, 3],
    ['$FER', 'Barcas ferry to Niterói', 0.5, 3],
    ['$CAB', 'Sugarloaf cable car', 0.5, 3],
    ['$BUS', 'Rodoviária coach', 0.5, 3],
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
  ['$MET', 'COP'], ['$MET', 'IPA'], ['$MET', 'BOT'], ['$MET', 'CAT'], ['$MET', 'MAR'], ['$MET', 'PDI'],
  ['$VLT', 'MUS'], ['$VLT', 'BOU'], ['$VLT', 'PDI'], ['$VLT', 'CAN'], ['$VLT', 'GIG'], ['$FER', 'PDI'],
  ['$FER', 'MAC'], ['$FER', 'ILH'], ['$CAB', 'SUG'], ['$CAB', 'VER'], ['$BUS', 'MAR'], ['$BUS', 'PET'],
  ['$BUS', 'PTY'], ['$BUS', 'BUZ'], ['$BUS', 'ITP'], ['$BUS', 'ARR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
