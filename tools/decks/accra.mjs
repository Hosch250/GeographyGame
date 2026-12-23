// Accra destination deck (Grand Tour plan). City deck under Ghana. Not balanced yet.
// Day trips leave from Kotoka Airport or the Circle tro-tro station near Kaneshie; the coast road runs west to Cape Coast.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AccraDeck',
  title: 'Accra',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.75, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldAccra: [
    ['JAM', 'Jamestown lighthouse', 0.5, 3],
    ['USH', 'Ushertown', 0.5, 3],
    ['FIS', 'Jamestown fishing harbour', 0.5, 2, 'am'],
    ['CHA', 'Chale Wote street art festival', 0.5, 3],
    ['BOX', 'Boxing gyms of Bukom', 0.5, 3],
    ['NKR', 'Kwame Nkrumah Memorial Park', 0.5, 2],
    ['IND', 'Independence Square', 0.5, 3],
    ['BLA', 'Black Star Gate', 0.5, 3],
    ['OSU', 'Osu Castle', 0.5, 3],
    ['MAK', 'Makola Market', 0.5, 2, 'am'],
    ['ART', 'Arts Centre crafts', 0.5, 3],
  ],
  osuAndTheCentre: [
    ['OXF', 'Oxford Street, Osu', 0.5, 2, 'pm'],
    ['NAT', 'National Museum', 0.5, 3],
    ['WDB', 'W.E.B. Du Bois Centre', 0.5, 3],
    ['NTH', 'National Theatre', 0.5, 2, 'pm'],
    ['GAL', 'Gallery 1957', 0.5, 3],
    ['ANO', 'ANO Institute', 0.5, 3],
    ['KEN', 'Kente weaving', 0.5, 3],
    ['COF', 'Fantasy coffin workshop, Teshie', 0.5, 3],
    ['CHO', 'Chocolate factory', 0.5, 3],
  ],
  foodAndNights: [
    ['JOL', 'Jollof', 0.5, 2],
    ['KEL', 'Kelewele', 0.5, 4, 'pm'],
    ['BAN', 'Banku and tilapia', 0.5, 2, 'pm'],
    ['CHB', 'Chop bar lunch', 0.5, 1],
    ['HIG', 'Highlife live band', 0.5, 1, 'pm'],
    ['AZO', 'Azonto night', 0.5, 2, 'pm'],
    ['PAP', 'Palm wine', 0.5, 2],
  ],
  beaches: [
    ['LAB', 'Labadi Beach', 0.5, 3],
    ['KOK', 'Kokrobite', 1, 1],
    ['BOJ', 'Bojo Beach', 1, 2],
    ['ADA', 'Ada Foah estuary', 1, 2],
  ],
  hillsAndGardens: [
    ['ABU', 'Aburi Botanical Gardens', 1, 3],
    ['AWB', 'Aburi wood carvers', 0.5, 2],
    ['SHA', 'Shai Hills', 1, 3],
    ['AKO', 'Akosombo Dam and Lake Volta', 1, 3],
    ['WLI', 'Wli Falls', 1, 2],
    ['AFA', 'Mount Afadja', 1, 2],
    ['TAF', 'Tafi Atome monkeys', 1, 2],
  ],
  coast: [
    ['CCC', 'Cape Coast Castle', 1, 3],
    ['ELM', 'Elmina Castle', 1, 3],
    ['KAK', 'Kakum canopy walk', 1, 3],
    ['ANM', 'Anomabo', 1, 3],
    ['BUS', 'Busua surf', 1, 3],
    ['NZU', 'Nzulezu stilt village', 1, 3],
    ['HAN', 'Hans Cottage crocodiles', 0.5, 3],
  ],
  north: [
    ['KUM', 'Kumasi\'s Manhyia Palace', 1, 2],
    ['KEJ', 'Kejetia Market', 1, 2],
    ['MOL', 'Mole elephants', 1, 2],
    ['ACC', 'Kotoka Airport', 0.5, 3],
  ],
  transport: [
    ['$TRO', 'Tro-tro', 0.5, 2],
    ['$TAX', 'Shared taxi', 0.5, 2],
    ['$STC', 'STC coach', 0.5, 2],
    ['$FLT', 'Flight to Kumasi', 0.5, 1],
  ],
};

export const links = [
  // the old town and the centre
  ['JAM', 'OXF'], ['IND', 'OSU'], ['NKR', 'NAT'], ['MAK', 'ART'], ['ART', 'KEN'], ['OSU', 'OXF'], ['NKR', 'WDB'],
  ['BLA', 'LAB'], ['IND', 'NTH'],
  // food and nights
  ['CHB', 'MAK'], ['JOL', 'OXF'], ['KEL', 'OXF'], ['HIG', 'OXF'], ['AZO', 'LAB'], ['PAP', 'JAM'], ['BAN', 'FIS'],
  // beaches
  ['LAB', 'OSU'], ['KOK', 'COF'], ['BOJ', 'KOK'], ['ADA', 'ACC'],
  // hills and day trips
  ['ABU', 'ACC'], ['AWB', 'ABU'], ['SHA', 'ADA'], ['AKO', 'SHA'], ['AKO', 'WLI'], ['WLI', 'AFA'], ['AFA', 'TAF'],
  // the coast and the north
  ['KOK', 'coast'], ['CCC', 'ACC'], ['KUM', 'ACC'], ['MOL', 'KUM'], ['KEJ', 'KUM'],
  // transport
  ['$TRO', 'MAK'], ['$TRO', 'ART'], ['$TRO', 'LAB'], ['$TRO', 'KOK'], ['$TRO', 'ABU'], ['$TRO', 'JAM'],
  ['$TRO', 'OXF'], ['$TAX', 'OSU'], ['$TAX', 'NKR'], ['$TAX', 'NAT'], ['$TAX', 'ACC'], ['$STC', 'CCC'],
  ['$STC', 'KUM'], ['$STC', 'AKO'], ['$STC', 'ACC'], ['$FLT', 'ACC'], ['$FLT', 'KUM'], ['$FLT', 'MOL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
