// Rio de Janeiro destination deck (Grand Tour plan). City deck under Brazil. Not balanced yet.
// Day trips leave from the Rodoviária Novo Rio coach station or Galeão Airport (GIG); the Barcas cross the bay to Niterói.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'RioDeck',
  title: 'Rio de Janeiro',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.76, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  icons: [
    ['CRI', 'Christ the Redeemer', 0.5, 2, 'am'],
    ['SUG', 'Sugarloaf at sunset', 0.5, 2, 'pm'],
    ['TRA', 'Corcovado rack railway', 0.5, 2],
    ['MAR', 'Maracanã stadium tour', 0.5, 2],
    ['FUT', 'Football match at Maracanã', 0.5, 1, 'pm'],
  ],
  beaches: [
    ['COP', 'Copacabana', 0.5, 2],
    ['IPA', 'Ipanema', 0.5, 2],
    ['ARP', 'Arpoador sunset', 0.5, 2, 'pm'],
    ['LEB', 'Leblon', 0.5, 2],
    ['PRA', 'Prainha surf', 0.5, 2],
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
    ['TMU', 'Theatro Municipal', 0.5, 2, 'pm'],
    ['RGL', 'Real Gabinete Português de Leitura', 0.5, 2],
    ['COL', 'Confeitaria Colombo', 0.5, 2],
    ['CAN', 'Candelária Church', 0.5, 2],
    ['PDI', 'Praça XV and the Imperial Palace', 0.5, 2],
  ],
  lapaAndSantaTeresa: [
    ['LAP', 'Lapa arches', 0.5, 2],
    ['SAM', 'Samba night in Lapa', 0.5, 1, 'pm'],
    ['STE', 'Santa Teresa', 0.5, 2],
    ['BON', 'Santa Teresa tram', 0.5, 2],
    ['PAR', 'Parque das Ruínas', 0.5, 2],
  ],
  southZone: [
    ['JAR', 'Botanical Garden', 0.5, 2],
    ['LAG', 'Lagoa Rodrigo de Freitas', 0.5, 2],
    ['PLA', 'Parque Lage', 0.5, 2],
    ['TIJ', 'Tijuca Forest hike', 0.5, 2, 'am'],
    ['DOI', 'Dois Irmãos hike', 0.5, 2, 'am'],
    ['PDA', 'Pedra da Gávea', 1, 2],
    ['HAN', 'Hang-gliding from Pedra Bonita', 0.5, 2],
    ['FAV', 'Favela tour in Rocinha or Vidigal', 0.5, 2],
    ['FEI', 'Hippie fair in Ipanema', 0.5, 2],
  ],
  foodAndCulture: [
    ['CHU', 'Churrascaria dinner', 0.5, 2, 'pm'],
    ['CAI', 'Caipirinha at a beach kiosk', 0.5, 2],
    ['FEJ', 'Feijoada Saturday', 0.5, 2],
    ['SCH', 'Samba school rehearsal', 0.5, 1, 'pm'],
    ['BOT', 'Botafogo bars', 0.5, 2, 'pm'],
  ],
  niteroi: [
    ['MAC', 'Niterói Contemporary Art Museum', 0.5, 2],
    ['ITA', 'Itacoatiara beach', 0.5, 1],
  ],
  dayTrips: [
    ['PET', 'Petrópolis', 1, 2],
    ['ILH', 'Ilha Grande', 1, 2],
    ['PTY', 'Paraty', 1, 2],
    ['BUZ', 'Búzios', 1, 2],
    ['ARR', 'Arraial do Cabo', 1, 2],
    ['ITP', 'Itatiaia National Park', 1, 2],
    ['GIG', 'Galeão Airport', 0.5, 2],
  ],
  transport: [
    ['$MET', 'MetrôRio', 0.5, 2],
    ['$VLT', 'VLT light rail', 0.5, 2],
    ['$FER', 'Barcas ferry to Niterói', 0.5, 2],
    ['$CAB', 'Sugarloaf cable car', 0.5, 1],
    ['$BUS', 'Rodoviária coach', 0.5, 2],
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
