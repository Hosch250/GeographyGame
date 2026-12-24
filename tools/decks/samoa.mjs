// Samoa destination deck (Grand Tour plan). Country deck under Oceania. Not balanced yet.
// Faleolo Airport (APW) sits between Apia and the Mulifanua wharf; the Upolu–Savai'i ferry leaves from Mulifanua, and the painted buses run from Apia market.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SamoaDeck',
  title: 'Samoa',
  tripDays: 8,
  templateFullDays: 3,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.65, 0.3% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  apia: [
    ['APW', 'Faleolo Airport', 0.5, 2],
    ['MAR', 'Maketi Fou market', 0.5, 2],
    ['FLE', 'Flea market', 0.5, 2],
    ['FIS', 'Apia fish market', 0.5, 1, 'am'],
    ['IMM', 'Immaculate Conception Cathedral', 0.5, 2],
    ['MUS', 'Museum of Samoa', 0.5, 2],
    ['CLO', 'Clock tower and waterfront', 0.5, 1, 'pm'],
    ['FIA', 'Fiafia night', 0.5, 1, 'pm'],
    ['SIV', 'Siva dance', 0.5, 1, 'pm'],
    ['UMU', 'Umu Sunday feast', 0.5, 1],
    ['PAL', 'Palusami', 0.5, 2],
    ['KOK', 'Koko Samoa', 0.5, 2],
    ['CHU', 'Sunday church choir', 0.5, 1, 'am'],
    ['CUL', 'Samoa Cultural Village', 0.5, 2],
    ['TAT', 'Traditional tattoo demonstration', 0.5, 1],
    ['PDM', 'Palolo Deep Marine Reserve', 0.5, 2],
    ['STE', 'Robert Louis Stevenson Museum', 0.5, 2],
    ['VAE', 'Mount Vaea tomb', 0.5, 1, 'am'],
    ['PAP', 'Papase\'ea Sliding Rocks', 0.5, 2],
    ['TEU', 'Teuila Festival', 1, 1],
    ['MUL', 'Mulinu\'u peninsula', 0.5, 2],
    ['BHW', 'Bahá\'í House of Worship', 0.5, 2],
    ['HSS', 'Harbour sunset sail', 0.5, 1, 'pm'],
    ['KAV', 'Kava ceremony', 0.5, 1],
    ['WEA', 'Weaving workshop', 0.5, 1],
    ['RUG', 'Rugby at Apia Park', 0.5, 2],
  ],
  upolu: [
    ['TOS', 'To Sua Ocean Trench', 1, 1],
    ['LAL', 'Lalomanu Beach', 1, 1],
    ['FAL', 'Beach fale overnight', 1, 2],
    ['NAM', 'Namua Island', 1, 1],
    ['PIP', 'Piula Cave Pool', 0.5, 2],
    ['SOP', 'Sopoaga Falls', 0.5, 1],
    ['FUI', 'Fuipisia Falls', 0.5, 1],
    ['TOG', 'Togitogiga Falls', 0.5, 1],
    ['OLE', 'O Le Pupu-Pu\'e', 1, 2],
    ['LEF', 'Lefaga Return to Paradise Beach', 1, 1],
    ['SAL', 'Saleapaga', 1, 1],
    ['MAN', 'Manono Island', 1, 1],
    ['SUR', 'Upolu reef surf', 1, 2],
    ['COC', 'Coconut cream workshop', 0.5, 2],
    ['TUR', 'Turtle swim at Satoalepai', 0.5, 2],
    ['LLN', 'Lake Lanoto\'o', 1, 2],
    ['LMP', 'Le Mafa Pass', 0.5, 2],
    ['FFF', 'Falefa Falls', 0.5, 2],
    ['AIS', 'Aleipata islands snorkel', 0.5, 1],
    ['MTR', 'Matareva beach', 0.5, 1],
    ['VAV', 'Vavau beach', 0.5, 1],
    ['UAF', 'Uafato woodcarvers', 0.5, 2],
    ['PPF', 'Papapapaitai Falls', 0.5, 2],
  ],
  savaiI: [
    ['SAV', 'Savai\'i', 1, 1],
    ['ALO', 'Alofaaga Blowholes', 0.5, 1],
    ['AFU', 'Afu Aau Falls', 0.5, 1],
    ['LAV', 'Saleaula lava fields', 1, 1],
    ['FCW', 'Falealupo canopy walkway', 0.5, 1],
    ['MOU', 'Mount Matavanu crater', 1, 1],
    ['PUL', 'Pulemelei Mound', 1, 1],
    ['MAA', 'Manase Beach', 1, 1],
    ['DEV', 'Dwarf\'s Cave', 1, 1],
    ['TAF', 'Tafua Rainforest', 1, 1],
    ['CAP', 'Cape Mulinu\'u sunset', 0.5, 1, 'pm'],
    ['LAN', 'Last sunset in the world', 0.5, 1, 'pm'],
    ['GIA', 'Giant clam sanctuary', 0.5, 1],
    ['MPF', 'Mu Pagoa Falls', 0.5, 1],
    ['PEA', 'Peapea cave', 0.5, 1],
  ],
  apolima: [
    ['APO', 'Apolima Island', 0.5, 1],
  ],
  transport: [
    ['$FER', 'Upolu–Savai\'i ferry', 1, 1],
    ['$TAX', 'Taxi', 0.5, 1],
    ['$CAR', 'Rental car', 1, 1],
    ['$FFM', 'Flight Faleolo–Maota', 0.5, 1],
    ['$PWB', 'Painted wooden bus', 0.5, 1],
  ],
};

export const links = [
  // Apia
  ['MAR', 'FLE'], ['FLE', 'CLO'], ['CLO', 'FIS'], ['FIS', 'IMM'], ['IMM', 'MUS'], ['MUS', 'CLO'], ['MAR', 'UMU'],
  ['PAL', 'MAR'], ['KOK', 'MAR'], ['CHU', 'IMM'], ['CUL', 'MUS'], ['TAT', 'CUL'], ['FIA', 'CLO'], ['SIV', 'FIA'],
  ['CLO', 'PDM'], ['PDM', 'PAL'], ['STE', 'VAE'], ['STE', 'PAP'], ['TEU', 'CLO'],
  // Upolu
  ['APW', 'MAN'], ['APW', 'LEF'], ['LEF', 'SAL'], ['SAL', 'TOG'], ['TOG', 'OLE'], ['OLE', 'SOP'], ['SOP', 'FUI'],
  ['FUI', 'PIP'], ['PIP', 'MAR'], ['TOG', 'LAL'], ['LAL', 'TOS'], ['TOS', 'SAL'], ['LAL', 'NAM'], ['LAL', 'FAL'],
  ['SUR', 'LEF'], ['COC', 'PIP'], ['TUR', 'APW'], ['APW', 'CLO'], ['STE', 'FUI'],
  // Savai'i
  ['SAV', 'ALO'], ['ALO', 'AFU'], ['AFU', 'PUL'], ['SAV', 'LAV'], ['LAV', 'MOU'], ['MOU', 'MAA'], ['MAA', 'DEV'],
  ['LAV', 'FCW'], ['FCW', 'CAP'], ['CAP', 'LAN'], ['FCW', 'TAF'], ['TAF', 'ALO'], ['GIA', 'SAV'], ['SAV', 'TUR'],
  // transport
  ['$FER', 'APW'], ['$FER', 'SAV'], 
  ['$TAX', 'CLO'], ['$TAX', 'APW'], ['$TAX', 'STE'], ['$TAX', 'TOS'], ['$CAR', 'SAV'],
  ['$CAR', 'LAV'], ['$CAR', 'FCW'], ['$CAR', 'TOS'], ['$CAR', 'LEF'],
  // retune: transport lines and new links
  ['APO', 'MAN'], ['$FFM', 'APW'], ['$FFM', 'SAV'], ['$PWB', 'MAR'], ['$PWB', 'LEF'], ['$PWB', 'LAL'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['TOS', 'MAN'], ['TOS', 'LEF'], ['TOS', 'MTR'], ['LAL', 'MAN'], ['LAL', 'LEF'], ['LAL', 'MTR'], ['SAL', 'MAN'], ['SAL', 'LEF'],
  ['SAL', 'MTR'], ['SOP', 'MAN'], ['SOP', 'LEF'], ['SOP', 'MTR'], ['FUI', 'MAN'], ['FUI', 'LEF'], ['FUI', 'MTR'], ['TOG', 'MAN'],
  ['TOG', 'LEF'], ['TOG', 'MTR'], ['NAM', 'MAN'], ['NAM', 'LEF'], ['NAM', 'MTR'], ['AIS', 'MAN'], ['AIS', 'LEF'], ['AIS', 'MTR'],
  ['VAV', 'MAN'], ['VAV', 'LEF'], ['VAV', 'MTR'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
