// Accra destination deck (Grand Tour plan). City deck under Ghana. Not balanced yet.
// Day trips leave from Kotoka Airport or the Circle tro-tro station near Kaneshie; the coast road runs west to Cape Coast.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AccraDeck',
  title: 'Accra',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.79, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldAccra: [
    ['JAM', 'Jamestown lighthouse', 0.5, 2],
    ['USH', 'Ushertown', 0.5, 2],
    ['FIS', 'Jamestown fishing harbour', 0.5, 2, 'am'],
    ['CHA', 'Chale Wote street art festival', 0.5, 2],
    ['BOX', 'Boxing gyms of Bukom', 0.5, 2],
    ['NKR', 'Kwame Nkrumah Memorial Park', 0.5, 2],
    ['IND', 'Independence Square', 0.5, 2],
    ['BLA', 'Black Star Gate', 0.5, 2],
    ['OSU', 'Osu Castle', 0.5, 2],
    ['MAK', 'Makola Market', 0.5, 2, 'am'],
    ['ART', 'Arts Centre crafts', 0.5, 2],
    ['JFT', 'James Fort', 0.5, 2],
    ['BRZ', 'Brazil House', 0.5, 2],
    ['USF', 'Ussher Fort', 0.5, 2],
    ['AAL', 'Accra Arts Centre drumming', 0.5, 2],
  ],
  osuAndTheCentre: [
    ['OXF', 'Oxford Street, Osu', 0.5, 2, 'pm'],
    ['NAT', 'National Museum', 0.5, 2],
    ['WDB', 'W.E.B. Du Bois Centre', 0.5, 2],
    ['NTH', 'National Theatre', 0.5, 2, 'pm'],
    ['GAL', 'Gallery 1957', 0.5, 2],
    ['ANO', 'ANO Institute', 0.5, 2],
    ['KEN', 'Kente weaving', 0.5, 2],
    ['COF', 'Fantasy coffin workshop, Teshie', 0.5, 2],
    ['CHO', 'Chocolate factory', 0.5, 2],
    ['HTC', 'Holy Trinity Cathedral', 0.5, 2],
    ['JCF', 'Jamestown Café', 0.5, 2],
    ['NUB', 'Nubuke Foundation', 0.5, 2],
    ['LBG', 'Legon Botanical Gardens', 0.5, 2],
    ['KWA', 'Kwame Nkrumah Circle market', 0.5, 2],
    ['SAN', 'Sankofa art at Labone', 0.5, 2],
    ['AFR', 'Afrikiko riverside gardens', 0.5, 2],
  ],
  foodAndNights: [
    ['JOL', 'Jollof', 0.5, 2],
    ['KEL', 'Kelewele', 0.5, 1, 'pm'],
    ['BAN', 'Banku and tilapia', 0.5, 1, 'pm'],
    ['CHB', 'Chop bar lunch', 0.5, 2],
    ['HIG', 'Highlife live band', 0.5, 1, 'pm'],
    ['AZO', 'Azonto night', 0.5, 1, 'pm'],
    ['PAP', 'Palm wine', 0.5, 2],
    ['WAK', 'Waakye breakfast', 0.5, 2],
    ['RRD', 'Red red', 0.5, 2],
    ['FUF', 'Fufu and light soup', 0.5, 2],
    ['SOB', 'Sobolo and street snacks', 0.5, 2],
    ['ROO', 'Rooftop bar in Osu', 0.5, 2],
    ['KNK', 'Kenkey and fried fish', 0.5, 2],
    ['SUY', 'Suya by night', 0.5, 2],
    ['SHW', 'Shito tasting', 0.5, 2],
  ],
  beaches: [
    ['LAB', 'Labadi Beach', 0.5, 2],
    ['KOK', 'Kokrobite', 1, 2],
    ['BOJ', 'Bojo Beach', 1, 1],
    ['ADA', 'Ada Foah estuary', 1, 1],
    ['COC', 'Coco Beach', 0.5, 1],
    ['SAK', 'Sakumono lagoon', 0.5, 1],
    ['AAG', 'Artists Alliance Gallery', 0.5, 1],
    ['TES', 'Tema fishing harbour', 0.5, 1],
    ['LPB', 'Labadi beach horses', 0.5, 1],
  ],
  hillsAndGardens: [
    ['ABU', 'Aburi Botanical Gardens', 1, 1],
    ['AWB', 'Aburi wood carvers', 0.5, 1],
    ['SHA', 'Shai Hills', 1, 1],
    ['AKO', 'Akosombo Dam and Lake Volta', 1, 1],
    ['WLI', 'Wli Falls', 1, 1],
    ['AFA', 'Mount Afadja', 1, 1],
    ['TAF', 'Tafi Atome monkeys', 1, 1],
  ],
  coast: [
    ['CCC', 'Cape Coast Castle', 1, 2],
    ['ELM', 'Elmina Castle', 1, 2],
    ['KAK', 'Kakum canopy walk', 1, 2],
    ['ANM', 'Anomabo', 1, 2],
    ['BUS', 'Busua surf', 1, 1],
    ['NZU', 'Nzulezu stilt village', 1, 1],
    ['HAN', 'Hans Cottage crocodiles', 0.5, 2],
    ['CFM', 'Cape Coast fish market', 0.5, 2],
    ['EFH', 'Elmina fishing harbour', 0.5, 2],
  ],
  north: [
    ['KUM', 'Kumasi\'s Manhyia Palace', 1, 1],
    ['KEJ', 'Kejetia Market', 1, 1],
    ['MOL', 'Mole elephants', 1, 1],
    ['ACC', 'Kotoka Airport', 0.5, 2],
    ['KCC', 'Kumasi Cultural Centre', 0.5, 1],
    ['BON', 'Bonwire kente village', 0.5, 1],
  ],
  transport: [
    ['$TRO', 'Tro-tro', 0.5, 1],
    ['$TAX', 'Shared taxi', 0.5, 1],
    ['$STC', 'STC coach', 0.5, 1],
    ['$FLT', 'Flight to Kumasi', 0.5, 1],
    ['$VTR', 'Tro-tro to the Volta Region', 0.5, 1],
    ['$KKB', 'Tro-tro west to Kokrobite', 0.5, 1],
    ['$WCB', 'Bus west along the coast', 0.5, 1],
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
  // retune: transport lines and new links
  ['$VTR', 'MAK'], ['$VTR', 'ACC'], ['$VTR', 'WLI'], ['$VTR', 'AFA'], ['$VTR', 'TAF'],
  // retune: transport lines and new links
  ['$KKB', 'MAK'], ['$KKB', 'KOK'], ['$KKB', 'BOJ'], ['$WCB', 'MAK'], ['$WCB', 'BUS'], ['$WCB', 'NZU'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['WLI', 'ABU'], ['WLI', 'AWB'], ['WLI', 'SHA'], ['WLI', 'LBG'], ['AFA', 'ABU'], ['AFA', 'AWB'], ['AFA', 'SHA'], ['AFA', 'LBG'],
  ['TAF', 'ABU'], ['TAF', 'AWB'], ['TAF', 'SHA'], ['TAF', 'LBG'], ['NZU', 'CCC'], ['NZU', 'ANM'], ['NZU', 'HAN'], ['NZU', 'CFM'],
  ['NZU', 'ELM'], ['NZU', 'EFH'], ['NZU', 'KAK'], ['ACC', 'KEJ'], ['ACC', 'KCC'], ['ACC', 'BON'], ['ACC', 'MOL'], ['MOL', 'KEJ'],
  ['MOL', 'KCC'], ['MOL', 'BON'], ['KOK', 'LAB'], ['KOK', 'COC'], ['KOK', 'SAK'], ['KOK', 'AAG'], ['KOK', 'TES'], ['KOK', 'LPB'],
  ['KOK', 'ADA'], ['BOJ', 'LAB'], ['BOJ', 'COC'], ['BOJ', 'SAK'], ['BOJ', 'AAG'], ['BOJ', 'TES'], ['BOJ', 'LPB'], ['BOJ', 'ADA'],
  ['ADA', 'LAB'], ['ADA', 'COC'], ['ADA', 'AAG'], ['ADA', 'LPB'], ['ADA', 'SAK'], ['BUS', 'ANM'], ['BUS', 'CCC'], ['BUS', 'CFM'],
  ['BUS', 'HAN'], ['BUS', 'KAK'], ['WLI', 'AKO'], ['AFA', 'AKO'], ['TAF', 'AKO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
