// Barcelona destination deck (Grand Tour plan). City deck under Spain. Not balanced yet.
// Day trips leave from Sants station or El Prat (BCN); the Rodalies and the AVE go up the coast and inland.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BarcelonaDeck',
  title: 'Barcelona',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.76, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  gaudiSEixample: [
    ['SAG', 'Sagrada Família', 0.5, 3],
    ['BAT', 'Casa Batlló', 0.5, 3],
    ['PED', 'La Pedrera (Casa Milà)', 0.5, 3],
    ['ROO', 'La Pedrera rooftop at night', 0.5, 3, 'pm'],
    ['PDG', 'Passeig de Gràcia shopping', 0.5, 2],
    ['SPA', 'Sant Pau Art Nouveau site', 0.5, 3],
    ['AMA', 'Casa Amatller', 0.5, 3],
    ['VIC', 'Casa Vicens', 0.5, 3],
  ],
  graciaAndTheHills: [
    ['GUE', 'Park Güell', 0.5, 3, 'am'],
    ['GRA', 'Gràcia squares', 0.5, 3],
    ['BUN', 'Bunkers del Carmel at sunset', 0.5, 2, 'pm'],
    ['TIB', 'Tibidabo amusement park', 0.5, 3],
    ['COL', 'Collserola tower', 0.5, 3],
  ],
  gothicQuarter: [
    ['CAT', 'Barcelona Cathedral', 0.5, 3],
    ['PSJ', 'Plaça Sant Jaume', 0.5, 3],
    ['MHC', 'Museu d\'Història (Roman ruins)', 0.5, 3],
    ['PRE', 'Plaça Reial', 0.5, 3],
    ['PIC', 'Picasso Museum', 0.5, 3],
  ],
  bornAndRibera: [
    ['SMM', 'Santa Maria del Mar', 0.5, 3],
    ['BOR', 'El Born Cultural Centre', 0.5, 3],
    ['PAL', 'Palau de la Música Catalana', 0.5, 3, 'pm'],
    ['CIU', 'Parc de la Ciutadella', 0.5, 3],
    ['ARC', 'Arc de Triomf', 0.5, 3],
    ['TAP', 'Tapas crawl', 0.5, 2, 'pm'],
  ],
  ravalAndLaRambla: [
    ['RAM', 'La Rambla', 0.5, 3],
    ['BOQ', 'La Boqueria market', 0.5, 2, 'am'],
    ['MAC', 'MACBA and the skaters', 0.5, 3],
    ['LIC', 'Gran Teatre del Liceu', 0.5, 2, 'pm'],
    ['GUP', 'Palau Güell', 0.5, 3],
    ['ABS', 'Absinthe at Bar Marsella', 0.5, 2, 'pm'],
  ],
  montjuic: [
    ['MNA', 'Museu Nacional d\'Art de Catalunya', 0.5, 3],
    ['MAG', 'Magic Fountain', 0.5, 3, 'pm'],
    ['MIR', 'Fundació Joan Miró', 0.5, 3],
    ['CAS', 'Montjuïc Castle', 0.5, 3],
    ['POB', 'Poble Espanyol', 0.5, 3],
    ['OLY', 'Olympic Stadium', 0.5, 3],
    ['CXF', 'CaixaForum', 0.5, 3],
  ],
  waterfront: [
    ['BAR', 'Barceloneta beach', 0.5, 3],
    ['PAE', 'Paella by the sea', 0.5, 3],
    ['AQU', 'Barcelona Aquarium', 0.5, 2],
    ['CMN', 'Columbus Monument', 0.5, 1],
    ['BOG', 'Bogatell beach', 0.5, 3],
    ['SAI', 'Sailing at sunset', 0.5, 2, 'pm'],
    ['PNU', 'Poblenou and Rambla del Poblenou', 0.5, 3],
  ],
  campNouAndTheWest: [
    ['FCB', 'Camp Nou tour', 0.5, 3],
    ['MAT', 'FC Barcelona match', 0.5, 4, 'pm'],
    ['PDB', 'Pedralbes Monastery', 0.5, 3],
  ],
  montserrat: [
    ['MON', 'Montserrat', 1, 2],
  ],
  sitges: [
    ['SIT', 'Sitges', 1, 3],
  ],
  gironaAndFigueres: [
    ['GIR', 'Girona', 1, 3],
    ['FIG', 'Figueres, the Dalí Museum', 1, 3],
  ],
  costaBrava: [
    ['COS', 'Costa Brava coves', 1, 3],
  ],
  penedes: [
    ['PEN', 'Penedès cava cellars', 1, 2],
  ],
  tarragona: [
    ['TAR', 'Tarragona Roman ruins', 1, 3],
  ],
  elPrat: [
    ['BCN', 'El Prat Airport', 0.5, 3],
  ],
  transport: [
    ['$MET', 'Metro', 0.5, 2],
    ['$FGC', 'FGC train', 0.5, 3],
    ['$CAB', 'Port cable car', 0.5, 3],
    ['$AVE', 'AVE high-speed train from Sants', 0.5, 2],
    ['$BIC', 'Bicing bike', 0.5, 3],
  ],
};

export const links = [
  // the Eixample and Gràcia
  ['SAG', 'SPA'], ['SAG', 'VIC'], ['BAT', 'AMA'], ['BAT', 'PDG'], ['PED', 'PDG'], ['PED', 'ROO'], ['VIC', 'GRA'],
  ['GRA', 'GUE'], ['GUE', 'BUN'], ['BUN', 'TIB'], ['TIB', 'COL'], ['PDG', 'GRA'],
  // the old town
  ['CAT', 'PSJ'], ['CAT', 'MHC'], ['PSJ', 'PRE'], ['PRE', 'RAM'], ['PIC', 'SMM'], ['SMM', 'BOR'], ['BOR', 'CIU'],
  ['PAL', 'CAT'], ['CIU', 'ARC'], ['ARC', 'SAG'], ['TAP', 'BOR'], ['RAM', 'BOQ'], ['BOQ', 'MAC'], ['LIC', 'RAM'],
  ['GUP', 'RAM'], ['ABS', 'MAC'], ['PDG', 'PAL'],
  // Montjuïc and the waterfront
  ['MNA', 'MAG'], ['MAG', 'CXF'], ['MNA', 'MIR'], ['MIR', 'CAS'], ['CAS', 'POB'], ['OLY', 'MIR'], ['CMN', 'RAM'],
  ['CMN', 'AQU'], ['AQU', 'BAR'], ['BAR', 'PAE'], ['BAR', 'BOG'], ['BOG', 'PNU'], ['SAI', 'BAR'], ['CAS', 'CMN'],
  ['CIU', 'BAR'],
  // Camp Nou and day trips
  ['FCB', 'MAT'], ['FCB', 'PDB'], ['PDB', 'COL'], ['FCB', 'CXF'], ['BCN', 'MNA'], ['BCN', 'PDG'],
  ['MON', 'MNA'], ['SIT', 'BCN'], ['GIR', 'FIG'], ['COS', 'GIR'], ['PEN', 'TAR'], ['SIT', 'PEN'],
  // regional trains stop at Passeig de Gràcia: the R2 to Sitges, the R11 to Girona and Figueres, the R14 and R15 to Tarragona
  ['PDG', 'SIT'], ['PDG', 'GIR'], ['PDG', 'FIG'], ['PDG', 'TAR'],
  // transport
  ['$MET', 'SAG'], ['$MET', 'PDG'], ['$MET', 'CAT'], ['$MET', 'RAM'], ['$MET', 'FCB'], ['$MET', 'BAR'],
  ['$MET', 'MNA'], ['$MET', 'GUE'], ['$FGC', 'PDG'], ['$FGC', 'TIB'], ['$FGC', 'PDB'], ['$FGC', 'MON'],
  ['$CAB', 'CAS'], ['$CAB', 'BAR'], ['$CAB', 'CMN'], ['$AVE', 'BCN'], ['$AVE', 'GIR'], ['$AVE', 'FIG'],
  ['$AVE', 'TAR'], ['$BIC', 'PNU'], ['$BIC', 'CIU'], ['$BIC', 'GRA'], ['$BIC', 'BAR'], ['$BIC', 'SAG'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
