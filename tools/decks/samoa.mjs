// Samoa destination deck (Grand Tour plan). Country deck under Oceania. Not balanced yet.
// Faleolo Airport (APW) sits between Apia and the Mulifanua wharf; the Upolu–Savai'i ferry leaves from Mulifanua, and the painted buses run from Apia market.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SamoaDeck',
  title: 'Samoa',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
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
    ['LAL', 'Lalomanu Beach', 1, 2],
    ['FAL', 'Beach fale overnight', 1, 2],
    ['NAM', 'Namua Island', 1, 2],
    ['PIP', 'Piula Cave Pool', 0.5, 2],
    ['SOP', 'Sopoaga Falls', 0.5, 2],
    ['FUI', 'Fuipisia Falls', 0.5, 2],
    ['TOG', 'Togitogiga Falls', 0.5, 2],
    ['OLE', 'O Le Pupu-Pu\'e', 1, 2],
    ['LEF', 'Lefaga Return to Paradise Beach', 1, 2],
    ['SAL', 'Saleapaga', 1, 2],
    ['MAN', 'Manono Island', 1, 2],
    ['SUR', 'Upolu reef surf', 1, 2],
    ['COC', 'Coconut cream workshop', 0.5, 2],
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
    ['GIA', 'Giant clam sanctuary', 0.5, 2],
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

export const buildDeck = (counts) => makeDeck(areas, links, counts);
