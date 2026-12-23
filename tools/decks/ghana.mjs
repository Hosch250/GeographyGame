// Ghana destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Kotoka Airport (ACC) is the hub; STC coaches and tro-tros reach the coast, Kumasi and the Volta, and flights go north to Tamale.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'GhanaDeck',
  title: 'Ghana',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.75, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  accra: [
    ['ACC', 'Kotoka Airport', 0.5, 3],
    ['KNM', 'Kwame Nkrumah Memorial Park', 0.5, 2],
    ['IND', 'Independence Square', 0.5, 2],
    ['JAM', 'Jamestown lighthouse', 0.5, 2],
    ['MAK', 'Makola Market', 0.5, 3],
    ['ART', 'Arts Centre', 0.5, 3],
    ['OSU', 'Oxford Street, Osu', 0.5, 2, 'pm'],
    ['LAB', 'Labadi Beach', 0.5, 2],
    ['CHO', 'Chop bar fufu', 0.5, 3],
    ['HIG', 'Highlife night', 0.5, 2, 'pm'],
    ['COF', 'Fantasy coffin workshops', 0.5, 3],
    ['WEB', 'W.E.B. Du Bois Centre', 0.5, 2],
  ],
  coast: [
    ['CCC', 'Cape Coast Castle', 1, 3],
    ['ELM', 'Elmina Castle', 1, 3],
    ['KAK', 'Kakum canopy walk', 1, 2],
    ['HAN', 'Hans Cottage crocodiles', 0.5, 2],
    ['ANO', 'Anomabo', 1, 3],
    ['BUS', 'Busua surf', 1, 3],
    ['AXM', 'Axim', 1, 3],
    ['NZU', 'Nzulezo stilt village', 1, 2],
    ['ADA', 'Ada Foah estuary', 1, 3],
    ['KOK', 'Kokrobite', 1, 3],
    ['ABA', 'Fort Amsterdam', 0.5, 3],
  ],
  volta: [
    ['VOL', 'Lake Volta', 1, 2],
    ['AKO', 'Akosombo Dam', 0.5, 2],
    ['WLI', 'Wli Falls', 1, 2],
    ['AFA', 'Mount Afadja', 1, 2],
    ['TAF', 'Tafi Atome monkeys', 1, 2],
    ['AMB', 'Amedzofe', 1, 2],
    ['KEN', 'Kente weaving, Agotime', 0.5, 2],
  ],
  ashanti: [
    ['KUM', 'Kumasi', 1, 3],
    ['MAN', 'Manhyia Palace', 0.5, 2],
    ['KEJ', 'Kejetia Market', 0.5, 2],
    ['BON', 'Bonwire kente', 0.5, 3],
    ['ADN', 'Adanwomase', 0.5, 3],
    ['ASH', 'Ashanti traditional buildings', 0.5, 3],
    ['BOS', 'Lake Bosumtwi', 1, 3],
    ['FES', 'Akwasidae festival', 1, 2],
    ['BOB', 'Bobiri butterflies', 1, 3],
    ['ABO', 'Aburi Botanical Gardens', 1, 3],
    ['BOT', 'Boti Falls', 1, 3],
  ],
  north: [
    ['TAM', 'Tamale', 1, 3],
    ['MOL', 'Mole National Park', 1, 2],
    ['LAR', 'Larabanga Mosque', 0.5, 2],
    ['MON', 'Mognori eco-village', 1, 2],
    ['PAG', 'Paga crocodiles', 0.5, 2],
    ['SIR', 'Sirigu painted houses', 1, 2],
    ['TON', 'Tongo Hills', 1, 2],
    ['WEC', 'Wechiau hippos', 1, 2],
    ['KIN', 'Kintampo Falls', 1, 2],
    ['SHE', 'Shea butter cooperative', 0.5, 2],
  ],
  transport: [
    ['$TRO', 'Tro-tro', 0.5, 2],
    ['$OKA', 'Okada', 0.5, 2],
    ['$STC', 'STC coach', 1, 2],
    ['$FER', 'Lake Volta ferry', 1, 2],
    ['$DOM', 'Domestic flight to Tamale', 0.5, 2],
  ],
};

export const links = [
  // Accra
  ['ACC', 'OSU'], ['OSU', 'LAB'], ['OSU', 'CHO'], ['KNM', 'IND'], ['IND', 'JAM'], ['JAM', 'MAK'], ['MAK', 'ART'],
  ['ART', 'KNM'], ['HIG', 'OSU'], ['COF', 'KOK'], ['WEB', 'OSU'],
  // the coast
  ['KOK', 'ACC'], ['KOK', 'ANO'], ['ANO', 'CCC'], ['CCC', 'ELM'], ['CCC', 'KAK'], ['KAK', 'HAN'], ['ELM', 'BUS'],
  ['BUS', 'AXM'], ['AXM', 'NZU'], ['ABA', 'ANO'], ['ADA', 'ACC'],
  // the Volta
  ['ADA', 'AKO'], ['AKO', 'VOL'], ['VOL', 'WLI'], ['WLI', 'AFA'], ['AFA', 'TAF'], ['TAF', 'AMB'], ['KEN', 'AMB'],
  ['AKO', 'ACC'],
  // Ashanti
  ['KUM', 'MAN'], ['KUM', 'KEJ'], ['KEJ', 'BON'], ['BON', 'ADN'], ['ADN', 'ASH'], ['KUM', 'BOS'], ['KUM', 'FES'],
  ['BOB', 'KUM'], ['ABO', 'ACC'], ['BOT', 'ABO'], ['ABO', 'KUM'], ['CCC', 'KUM'],
  // the north
  ['TAM', 'MOL'], ['MOL', 'LAR'], ['LAR', 'MON'], ['TAM', 'PAG'], ['PAG', 'SIR'], ['SIR', 'TON'], ['TON', 'TAM'],
  ['WEC', 'MOL'], ['KIN', 'TAM'], ['KIN', 'KUM'], ['SHE', 'TAM'], ['VOL', 'TAM'],
  // transport
  ['$TRO', 'ACC'], ['$TRO', 'MAK'], ['$TRO', 'KOK'], ['$TRO', 'ABO'], ['$TRO', 'ADA'], ['$TRO', 'KUM'],
  ['$OKA', 'TAM'], ['$OKA', 'LAR'], ['$OKA', 'PAG'], ['$OKA', 'AFA'], ['$STC', 'ACC'], ['$STC', 'CCC'],
  ['$STC', 'KUM'], ['$STC', 'TAM'], ['$FER', 'AKO'], ['$FER', 'VOL'], ['$DOM', 'ACC'], ['$DOM', 'TAM'],
  ['$DOM', 'KUM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
