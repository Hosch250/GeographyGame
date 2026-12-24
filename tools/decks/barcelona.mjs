// Barcelona destination deck (Grand Tour plan). City deck under Spain. Not balanced yet.
// Day trips leave from Sants station or El Prat (BCN); the Rodalies and the AVE go up the coast and inland.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'BarcelonaDeck',
  title: 'Barcelona',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.3 (mean 1.08, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  gaudiSEixample: [
    ['SAG', 'Sagrada Família', 0.5, 2],
    ['BAT', 'Casa Batlló', 0.5, 2],
    ['PED', 'La Pedrera (Casa Milà)', 0.5, 2],
    ['ROO', 'La Pedrera rooftop at night', 0.5, 2, 'pm'],
    ['PDG', 'Passeig de Gràcia shopping', 0.5, 2],
    ['SPA', 'Sant Pau Art Nouveau site', 0.5, 2],
    ['AMA', 'Casa Amatller', 0.5, 2],
    ['VIC', 'Casa Vicens', 0.5, 2],
    ['PUN', 'Casa de les Punxes', 0.5, 2],
    ['MCO', 'Mercat de la Concepció', 0.5, 2],
  ],
  graciaAndTheHills: [
    ['GUE', 'Park Güell', 0.5, 1, 'am'],
    ['GRA', 'Gràcia squares', 0.5, 2],
    ['BUN', 'Bunkers del Carmel at sunset', 0.5, 1, 'pm'],
    ['TIB', 'Tibidabo amusement park', 0.5, 1],
    ['COL', 'Collserola tower', 0.5, 1],
    ['LLI', 'Mercat de la Llibertat', 0.5, 1],
    ['VER', 'Vermouth in Gràcia', 0.5, 1],
  ],
  gothicQuarter: [
    ['CAT', 'Barcelona Cathedral', 0.5, 2],
    ['PSJ', 'Plaça Sant Jaume', 0.5, 2],
    ['MHC', 'Museu d\'Història (Roman ruins)', 0.5, 2],
    ['PRE', 'Plaça Reial', 0.5, 2],
    ['PIC', 'Picasso Museum', 0.5, 2],
    ['SFN', 'Plaça Sant Felip Neri', 0.5, 2],
    ['TEM', 'Temple of Augustus', 0.5, 2],
    ['CAL', 'El Call', 0.5, 2],
  ],
  bornAndRibera: [
    ['SMM', 'Santa Maria del Mar', 0.5, 2],
    ['BOR', 'El Born Cultural Centre', 0.5, 2],
    ['PAL', 'Palau de la Música Catalana', 0.5, 2, 'pm'],
    ['CIU', 'Parc de la Ciutadella', 0.5, 2],
    ['ARC', 'Arc de Triomf', 0.5, 2],
    ['TAP', 'Tapas crawl', 0.5, 1, 'pm'],
    ['STC', 'Mercat de Santa Caterina', 0.5, 2],
    ['XOC', 'Chocolate Museum', 0.5, 2],
    ['ENB', 'Estació del Nord', 0.5, 2],
  ],
  ravalAndLaRambla: [
    ['RAM', 'La Rambla', 0.5, 2],
    ['BOQ', 'La Boqueria market', 0.5, 1, 'am'],
    ['MAC', 'MACBA and the skaters', 0.5, 2],
    ['LIC', 'Gran Teatre del Liceu', 0.5, 1, 'pm'],
    ['GUP', 'Palau Güell', 0.5, 2],
    ['ABS', 'Absinthe at Bar Marsella', 0.5, 1, 'pm'],
    ['SPC', 'Sant Pau del Camp', 0.5, 2],
    ['SAN', 'Mercat de Sant Antoni', 0.5, 2],
  ],
  montjuic: [
    ['MNA', 'Museu Nacional d\'Art de Catalunya', 0.5, 2],
    ['MAG', 'Magic Fountain', 0.5, 2, 'pm'],
    ['MIR', 'Fundació Joan Miró', 0.5, 2],
    ['CAS', 'Montjuïc Castle', 0.5, 2],
    ['POB', 'Poble Espanyol', 0.5, 2],
    ['OLY', 'Olympic Stadium', 0.5, 2],
    ['CXF', 'CaixaForum', 0.5, 2],
    ['JBO', 'Montjuïc Botanical Garden', 0.5, 2],
  ],
  waterfront: [
    ['BAR', 'Barceloneta beach', 0.5, 2],
    ['PAE', 'Paella by the sea', 0.5, 2],
    ['AQU', 'Barcelona Aquarium', 0.5, 2],
    ['CMN', 'Columbus Monument', 0.5, 2],
    ['BOG', 'Bogatell beach', 0.5, 2],
    ['SAI', 'Sailing at sunset', 0.5, 1, 'pm'],
    ['PNU', 'Poblenou and Rambla del Poblenou', 0.5, 2],
    ['PVL', 'Port Vell', 0.5, 2],
    ['TGL', 'Torre Glòries', 0.5, 2],
  ],
  campNouAndTheWest: [
    ['FCB', 'Camp Nou tour', 0.5, 2],
    ['MAT', 'FC Barcelona match', 0.5, 1, 'pm'],
    ['PDB', 'Pedralbes Monastery', 0.5, 2],
    ['PPA', 'Pedralbes palace gardens', 0.5, 1],
    ['SNS', 'Barcelona Sants station', 0.5, 2],
  ],
  montserrat: [
    ['MON', 'Montserrat', 1, 1],
  ],
  sitges: [
    ['SIT', 'Sitges', 1, 1],
  ],
  gironaAndFigueres: [
    ['GIR', 'Girona', 1, 2],
    ['FIG', 'Figueres, the Dalí Museum', 1, 1],
    ['ONY', 'Onyar river houses, Girona', 0.5, 1],
  ],
  costaBrava: [
    ['COS', 'Costa Brava coves', 1, 1],
    ['TOS', 'Tossa de Mar old town', 0.5, 1],
  ],
  penedes: [
    ['PEN', 'Penedès cava cellars', 1, 1],
    ['SSD', 'Sant Sadurní d\'Anoia', 0.5, 1],
  ],
  tarragona: [
    ['TAR', 'Tarragona Roman ruins', 1, 1],
  ],
  elPrat: [
    ['BCN', 'El Prat Airport', 0.5, 2],
  ],
  cadaques: [
    ['CDQ', 'Cadaqués', 1, 1],
    ['PLL', 'Portlligat bay', 0.5, 1],
  ],
  cardona: [
    ['CRD', 'Cardona salt mountain', 1, 1],
    ['MNR', 'Manresa', 0.5, 1],
  ],
  transport: [
    ['$CAB', 'Port cable car', 0.5, 1],
    
    
    
    ['$L3', 'Metro L3', 0.5, 2],
    ['$L4', 'Metro L4', 0.5, 2],
    ['$L5', 'Metro L5', 0.5, 1],
    ['$L1', 'Metro L1', 0.5, 2],
    ['$BIC', 'Bicing bike', 0.5, 2],
    ['$FGV', 'FGC train to the hills', 0.5, 1],
    ['$R5', 'Train to Montserrat', 0.5, 1],
    ['$R2', 'Rodalies R2', 0.5, 1],
    ['$R4', 'Rodalies R4', 0.5, 1],
    ['$AVN', 'High-speed train north', 0.5, 2],
    ['$AVS', 'High-speed train south', 0.5, 1],
    ['$SAR', 'Bus to the Costa Brava', 0.5, 2],
    ['$CRB', 'Bus to Cardona', 0.5, 1],
    ['$AIR', 'Aerobus', 0.5, 1],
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
  ['$CAB', 'CAS'], ['$CAB', 'BAR'], ['$CAB', 'CMN'], 
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['ONY', 'GIR'], ['$L3', 'SNS'], ['$L3', 'CXF'], ['$L3', 'LIC'], ['$L3', 'RAM'], ['$L3', 'PDG'], ['$L3', 'GRA'],
  ['$L3', 'GUE'], ['$L4', 'PDG'], ['$L4', 'PSJ'], ['$L4', 'SMM'], ['$L4', 'BAR'], ['$L4', 'CIU'], ['$L4', 'BOG'],
  ['$L5', 'SAG'], ['$L5', 'PED'], ['$L5', 'SNS'], ['$L5', 'FCB'], ['$L1', 'SNS'], ['$L1', 'MAG'], ['$L1', 'RAM'],
  ['$L1', 'ARC'], ['$L1', 'ENB'], ['$BIC', 'BAR'], ['$BIC', 'PVL'], ['$BIC', 'BOR'], ['$BIC', 'CAT'], ['$BIC', 'PNU'],
  ['$FGV', 'PDG'], ['$FGV', 'TIB'], ['$FGV', 'COL'], ['$FGV', 'PDB'], ['$R5', 'MAG'], ['$R5', 'MON'], ['$R2', 'BCN'],
  ['$R2', 'SNS'], ['$R2', 'PDG'], ['$R2', 'SIT'], ['$R4', 'SNS'], ['$R4', 'PEN'], ['$AVN', 'SNS'], ['$AVN', 'ONY'],
  ['$AVN', 'GIR'], ['$AVN', 'FIG'], ['$AVS', 'SNS'], ['$AVS', 'TAR'], ['$SAR', 'ENB'], ['$SAR', 'COS'], ['$SAR', 'CDQ'],
  ['$CRB', 'ENB'], ['$CRB', 'CRD'], ['$AIR', 'BCN'], ['$AIR', 'RAM'],
  // retune: transport lines and new links
  ['TOS', 'COS'], ['$SAR', 'TOS'], ['SSD', 'PEN'], ['$R4', 'SSD'], ['PLL', 'CDQ'], ['$SAR', 'PLL'], ['MNR', 'CRD'],
  ['MNR', 'MON'], ['$CRB', 'MNR'], ['PRE', 'RAM'], ['CAT', 'STC'], ['PIC', 'BOR'], ['CMN', 'RAM'], ['PED', 'GRA'],
  ['LIC', 'PRE'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['TIB', 'GUE'], ['TIB', 'GRA'], ['TIB', 'BUN'], ['TIB', 'LLI'], ['TIB', 'VER'], ['COL', 'GUE'], ['COL', 'GRA'], ['COL', 'BUN'],
  ['COL', 'LLI'], ['COL', 'VER'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
