// Samoa destination deck (Grand Tour plan). Country deck under Oceania. Not balanced yet.
// Faleolo Airport (APW) sits between Apia and the Mulifanua wharf; the Upolu–Savai'i ferry leaves from Mulifanua, and the painted buses run from Apia market.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SamoaDeck',
  title: 'Samoa',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.73, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  apia: [
    ['APW', 'Faleolo Airport', 0.5, 2],
    ['MAR', 'Maketi Fou market', 0.5, 2],
    ['FLE', 'Flea market', 0.5, 2],
    ['FIS', 'Apia fish market', 0.5, 2, 'am'],
    ['IMM', 'Immaculate Conception Cathedral', 0.5, 2],
    ['MUS', 'Museum of Samoa', 0.5, 2],
    ['CLO', 'Clock tower and waterfront', 0.5, 2, 'pm'],
    ['FIA', 'Fiafia night', 0.5, 2, 'pm'],
    ['SIV', 'Siva dance', 0.5, 2, 'pm'],
    ['UMU', 'Umu Sunday feast', 0.5, 2],
    ['PAL', 'Palusami', 0.5, 2],
    ['KOK', 'Koko Samoa', 0.5, 2],
    ['CHU', 'Sunday church choir', 0.5, 2, 'am'],
    ['CUL', 'Samoa Cultural Village', 0.5, 2],
    ['TAT', 'Traditional tattoo demonstration', 0.5, 2],
    ['PDM', 'Palolo Deep Marine Reserve', 0.5, 2],
    ['STE', 'Robert Louis Stevenson Museum', 0.5, 2],
    ['VAE', 'Mount Vaea tomb', 0.5, 2, 'am'],
    ['PAP', 'Papase\'ea Sliding Rocks', 0.5, 2],
    ['TEU', 'Teuila Festival', 1, 2],
  ],
  upolu: [
    ['TOS', 'To Sua Ocean Trench', 1, 2],
    ['LAL', 'Lalomanu Beach', 1, 3],
    ['FAL', 'Beach fale overnight', 1, 2],
    ['NAM', 'Namua Island', 1, 3],
    ['PIP', 'Piula Cave Pool', 0.5, 3],
    ['SOP', 'Sopoaga Falls', 0.5, 2],
    ['FUI', 'Fuipisia Falls', 0.5, 3],
    ['TOG', 'Togitogiga Falls', 0.5, 2],
    ['OLE', 'O Le Pupu-Pu\'e', 1, 3],
    ['LEF', 'Lefaga Return to Paradise Beach', 1, 3],
    ['SAL', 'Saleapaga', 1, 2],
    ['MAN', 'Manono Island', 1, 3],
    ['SUR', 'Upolu reef surf', 1, 2],
    ['COC', 'Coconut cream workshop', 0.5, 3],
    ['TUR', 'Turtle swim at Satoalepai', 0.5, 2],
  ],
  savaiI: [
    ['SAV', 'Savai\'i', 1, 2],
    ['ALO', 'Alofaaga Blowholes', 0.5, 2],
    ['AFU', 'Afu Aau Falls', 0.5, 2],
    ['LAV', 'Saleaula lava fields', 1, 2],
    ['FCW', 'Falealupo canopy walkway', 0.5, 2],
    ['MOU', 'Mount Matavanu crater', 1, 2],
    ['PUL', 'Pulemelei Mound', 1, 2],
    ['MAA', 'Manase Beach', 1, 2],
    ['DEV', 'Dwarf\'s Cave', 1, 2],
    ['TAF', 'Tafua Rainforest', 1, 2],
    ['CAP', 'Cape Mulinu\'u sunset', 0.5, 2, 'pm'],
    ['LAN', 'Last sunset in the world', 0.5, 2, 'pm'],
    ['GIA', 'Giant clam sanctuary', 0.5, 3],
  ],
  transport: [
    ['$FER', 'Upolu–Savai\'i ferry', 1, 2],
    ['$BUS', 'Painted wooden bus', 0.5, 2],
    ['$TAX', 'Taxi', 0.5, 2],
    ['$CAR', 'Rental car', 1, 2],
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
  ['$FER', 'APW'], ['$FER', 'SAV'], ['$BUS', 'MAR'], ['$BUS', 'APW'], ['$BUS', 'LAL'], ['$BUS', 'LEF'],
  ['$BUS', 'PIP'], ['$TAX', 'CLO'], ['$TAX', 'APW'], ['$TAX', 'STE'], ['$TAX', 'TOS'], ['$CAR', 'SAV'],
  ['$CAR', 'LAV'], ['$CAR', 'FCW'], ['$CAR', 'TOS'], ['$CAR', 'LEF'],
];

// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['APW', 'MAR'], ['APW', 'STE'], ['APW', 'CLO'], ['APW', 'FLE'], ['APW', 'FIS'], ['MAR', 'STE'], ['APW', 'IMM'], ['APW', 'MUS'],
  ['MAR', 'SIV'], ['CLO', 'FIA'], ['UMU', 'VAE'], ['PAL', 'TAT'], ['KOK', 'PDM'], ['CHU', 'CUL'], ['STE', 'TEU'], ['APW', 'PAP'],
  ['MAR', 'MUS'], ['FLE', 'IMM'], ['FIS', 'SIV'], ['CLO', 'UMU'], ['FIA', 'PAL'], ['KOK', 'TAT'], ['CHU', 'PDM'], ['CUL', 'STE'],
  ['PAP', 'VAE'], ['APW', 'TEU'], ['MAR', 'UMU'], ['FLE', 'MUS'], ['FIS', 'IMM'], ['CLO', 'SIV'], ['FIA', 'KOK'], ['PAL', 'PDM'],
  ['CHU', 'TAT'], ['CUL', 'VAE'], ['PAP', 'STE'], ['APW', 'LEF'], ['MAR', 'TEU'], ['FLE', 'SIV'], ['FIS', 'MUS'], ['IMM', 'UMU'],
  ['CLO', 'PAL'], ['FIA', 'TAT'], ['KOK', 'STE'], ['CHU', 'VAE'], ['CUL', 'PDM'], ['PAP', 'TEU'], ['TOS', 'TUR'], ['LEF', 'PIP'],
  ['APW', 'FIA'], ['MAR', 'PAL'], ['FLE', 'UMU'], ['FIS', 'KOK'], ['IMM', 'MUS'], ['CLO', 'CUL'], ['SIV', 'TAT'], ['CHU', 'STE'],
  ['PDM', 'VAE'], ['LAL', 'TOS'], ['PIP', 'TUR'], ['FUI', 'LEF'], ['APW', 'MAN'], ['MAR', 'PAP'], ['FLE', 'TEU'], ['SAV', 'TUR'],
  ['FIS', 'UMU'], ['IMM', 'SIV'], ['MUS', 'PAL'], ['CLO', 'KOK'], ['FIA', 'PDM'], ['CHU', 'PAP'], ['CUL', 'TAT'], ['STE', 'VAE'],
  ['LAL', 'NAM'], ['FAL', 'TOS'], ['PIP', 'SOP'], ['FUI', 'TOG'], ['OLE', 'SAL'], ['LEF', 'MAN'], ['COC', 'SUR'], ['FIS', 'TEU'],
  ['LAV', 'SAV'], ['APW', 'SIV'], ['MAR', 'TAT'], ['FLE', 'PAL'], ['IMM', 'KOK'], ['MUS', 'UMU'], ['CLO', 'PDM'], ['FIA', 'STE'],
  ['CHU', 'TEU'], ['CUL', 'PAP'], ['LAL', 'PIP'], ['FAL', 'NAM'], ['SOP', 'TOS'], ['FUI', 'OLE'], ['TOG', 'TUR'], ['LEF', 'SAL'],
  ['MAN', 'SUR'], ['FCW', 'SAV'], ['APW', 'VAE'], ['COC', 'TOS'], ['MAR', 'PDM'], ['FLE', 'KOK'], ['FIS', 'PAL'], ['IMM', 'TAT'],
  ['MUS', 'SIV'], ['CLO', 'STE'], ['FIA', 'UMU'], ['CUL', 'TEU'], ['LAL', 'SOP'], ['FAL', 'PIP'], ['NAM', 'TOG'], ['FUI', 'SAL'],
  ['OLE', 'SUR'], ['LEF', 'TUR'], ['COC', 'MAN'], ['SAV', 'TAF'], ['ALO', 'LAV'], ['AFU', 'FCW'], ['MOU', 'PUL'], ['DEV', 'MAA'],
  ['CAP', 'LAN'], ['APW', 'CHU'], ['MAR', 'VAE'], ['FLE', 'PAP'], ['ALO', 'GIA'], ['FIS', 'TAT'], ['IMM', 'PAL'], ['MUS', 'PDM'],
  ['CLO', 'VAE'], ['FIA', 'SIV'], ['KOK', 'UMU'], ['LAL', 'TOG'], ['FAL', 'SOP'], ['NAM', 'TOS'], ['PIP', 'SAL'], ['FUI', 'MAN'],
  ['OLE', 'TUR'], ['LEF', 'SUR'], ['AFU', 'SAV'], ['LAV', 'MOU'], ['FCW', 'PUL'], ['MAA', 'TAF'], ['DEV', 'LAN'], ['CAP', 'GIA'],
  ['APW', 'CUL'], ['FLE', 'STE'], ['FIS', 'PAP'], ['IMM', 'TEU'], ['CHU', 'MAR'], ['COC', 'LAL'], ['MUS', 'TAT'], ['CLO', 'PAP'],
  ['FIA', 'VAE'], ['SIV', 'UMU'], ['PAL', 'STE'], ['KOK', 'TEU'], ['FAL', 'FUI'], ['NAM', 'PIP'], ['SOP', 'TOG'], ['OLE', 'TOS'],
  ['SAL', 'SUR'], ['MAN', 'TUR'], ['COC', 'LEF'], ['ALO', 'SAV'], ['AFU', 'LAV'], ['FCW', 'MOU'], ['PUL', 'TAF'], ['DEV', 'GIA'],
  ['CAP', 'MAA'], ['APW', 'PDM'], ['CHU', 'FLE'], ['CUL', 'MAR'], ['ALO', 'LAN'], ['FIS', 'PDM'], ['IMM', 'STE'], ['MUS', 'VAE'],
  ['CLO', 'TAT'], ['FIA', 'PAP'], ['SIV', 'TEU'], ['PAL', 'UMU'], ['CHU', 'KOK'], ['LAL', 'OLE'], ['FAL', 'TOG'], ['NAM', 'SOP'],
  ['PIP', 'TOS'], ['FUI', 'SUR'], ['SAL', 'TUR'], ['AFU', 'MOU'], ['LAV', 'PUL'], ['FCW', 'MAA'], ['DEV', 'SAV'], ['CAP', 'TAF'],
  ['GIA', 'LAN'], ['CUL', 'FLE'], ['LAL', 'LEF'], ['FAL', 'MAN'], ['COC', 'NAM'], ['APW', 'UMU'], ['MAR', 'PIP'], ['FIS', 'STE'],
  ['IMM', 'PDM'], ['MUS', 'PAP'], ['CLO', 'TEU'], ['SIV', 'VAE'], ['KOK', 'PAL'], ['CHU', 'FIA'], ['SOP', 'SUR'], ['FUI', 'TOS'],
  ['OLE', 'TOG'], ['MAN', 'SAL'], ['COC', 'TUR'], ['ALO', 'FCW'], ['AFU', 'PUL'], ['LAV', 'MAA'], ['MOU', 'SAV'], ['DEV', 'TAF'],
  ['APW', 'TAT'], ['CUL', 'FIS'], ['FAL', 'LEF'], ['ALO', 'CAP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
