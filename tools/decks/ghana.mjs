// Ghana destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Kotoka Airport (ACC) is the hub; STC coaches and tro-tros reach the coast, Kumasi and the Volta, and flights go north to Tamale.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'GhanaDeck',
  title: 'Ghana',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 4.5 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  accra: [
    ['ACC', 'Kotoka Airport', 0.5, 2],
    ['KNM', 'Kwame Nkrumah Memorial Park', 0.5, 1],
    ['IND', 'Independence Square', 0.5, 2],
    ['JAM', 'Jamestown lighthouse', 0.5, 2],
    ['MAK', 'Makola Market', 0.5, 2],
    ['ART', 'Arts Centre', 0.5, 2],
    ['OSU', 'Oxford Street, Osu', 0.5, 1, 'pm'],
    ['LAB', 'Labadi Beach', 0.5, 1],
    ['CHO', 'Chop bar fufu', 0.5, 2],
    ['HIG', 'Highlife night', 0.5, 1, 'pm'],
    ['COF', 'Fantasy coffin workshops', 0.5, 2],
    ['WEB', 'W.E.B. Du Bois Centre', 0.5, 1],
  ],
  coast: [
    ['CCC', 'Cape Coast Castle', 1, 2],
    ['ELM', 'Elmina Castle', 1, 2],
    ['KAK', 'Kakum canopy walk', 1, 2],
    ['HAN', 'Hans Cottage crocodiles', 0.5, 2],
    ['ANO', 'Anomabo', 1, 2],
    ['BUS', 'Busua surf', 1, 2],
    ['AXM', 'Axim', 1, 2],
    ['NZU', 'Nzulezo stilt village', 1, 1],
    ['ADA', 'Ada Foah estuary', 1, 2],
    ['KOK', 'Kokrobite', 1, 2],
    ['ABA', 'Fort Amsterdam', 0.5, 2],
  ],
  volta: [
    ['VOL', 'Lake Volta', 1, 1],
    ['AKO', 'Akosombo Dam', 0.5, 1],
    ['WLI', 'Wli Falls', 1, 1],
    ['AFA', 'Mount Afadja', 1, 1],
    ['TAF', 'Tafi Atome monkeys', 1, 1],
    ['AMB', 'Amedzofe', 1, 1],
    ['KEN', 'Kente weaving, Agotime', 0.5, 1],
  ],
  ashanti: [
    ['KUM', 'Kumasi', 1, 2],
    ['MAN', 'Manhyia Palace', 0.5, 1],
    ['KEJ', 'Kejetia Market', 0.5, 2],
    ['BON', 'Bonwire kente', 0.5, 2],
    ['ADN', 'Adanwomase', 0.5, 2],
    ['ASH', 'Ashanti traditional buildings', 0.5, 2],
    ['BOS', 'Lake Bosumtwi', 1, 2],
    ['FES', 'Akwasidae festival', 1, 2],
    ['BOB', 'Bobiri butterflies', 1, 2],
    ['ABO', 'Aburi Botanical Gardens', 1, 2],
    ['BOT', 'Boti Falls', 1, 2],
  ],
  north: [
    ['TAM', 'Tamale', 1, 2],
    ['MOL', 'Mole National Park', 1, 1],
    ['LAR', 'Larabanga Mosque', 0.5, 1],
    ['MON', 'Mognori eco-village', 1, 1],
    ['PAG', 'Paga crocodiles', 0.5, 1],
    ['SIR', 'Sirigu painted houses', 1, 1],
    ['TON', 'Tongo Hills', 1, 1],
    ['WEC', 'Wechiau hippos', 1, 1],
    ['KIN', 'Kintampo Falls', 1, 2],
    ['SHE', 'Shea butter cooperative', 0.5, 1],
  ],
  transport: [
    ['$TRO', 'Tro-tro', 0.5, 1],
    ['$OKA', 'Okada', 0.5, 1],
    ['$STC', 'STC coach', 1, 1],
    ['$FER', 'Lake Volta ferry', 1, 1],
    ['$DOM', 'Domestic flight to Tamale', 0.5, 1],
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
