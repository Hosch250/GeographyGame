// Tikal (750) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Mesoamerica. Not balanced yet.
// Mutal, the Maya city in the Petén forest, under Yik'in Chan K'awiil after its victories over Calakmul: the temple
// pyramids above the canopy, the Great Plaza and acropolis, ballcourts, reservoirs and causeways.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Tikal750Deck',
  title: 'Tikal',
  tripDays: 6,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.7 (mean 1.07, 0.9% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 750,
};

export const areas = {
  greatPlaza: [
    ['GPL', 'The Great Plaza', 0.5, 1], ['TGJ', 'Temple I, the Great Jaguar', 0.5, 1], ['TMS', 'Temple II, the Masks', 0.5, 1],
    ['STL', 'The stelae row', 0.5, 1], ['BLC', 'The ballcourt', 0.5, 1, 'pm'],
  ],
  acropolis: [
    ['NAC', 'The North Acropolis', 0.5, 2], ['CAC', 'The Central Acropolis', 0.5, 1], ['THR', 'The throne room', 0.5, 1],
    ['AUD', 'An audience with the king', 0.5, 2, 'am'], ['SCR', 'Royal scribes', 0.5, 1],
  ],
  temples: [
    ['TTW', 'Temple IV above the forest', 0.5, 1, 'am'], ['TJP', 'Temple III', 0.5, 2], ['TFV', 'Temple V', 0.5, 2],
    ['MMD', 'Mundo Perdido', 0.5, 2], ['SNS', 'Sunset over the canopy', 0.5, 1, 'pm'], ['TIN', 'The Temple of Inscriptions', 0.5, 2],
    ['BTP', 'The Bat Palace', 0.5, 2],
  ],
  plazas: [
    ['TWN', 'The Twin Pyramid complexes', 0.5, 2], ['KTN', 'K\'atun ending ceremony', 0.5, 2], ['SVP', 'The Seven Temples plaza', 0.5, 2],
    ['BLD', 'Bloodletting rites', 0.5, 2], ['DNC', 'Dancers in jaguar skins', 0.5, 1, 'pm'],
    ['GRG', 'The Group G palace', 0.5, 1],
  ],
  city: [
    ['MKT', 'The East Plaza market', 0.5, 1, 'am'], ['CCO', 'Cacao drinks', 0.5, 2], ['JAD', 'Jade carvers', 0.5, 1],
    ['PTT', 'Painted pottery', 0.5, 2], ['HSE', 'Thatched houses', 0.5, 2], ['FLD', 'Milpa fields', 0.5, 2],
  ],
  water: [
    ['RSV', 'The Palace reservoir', 0.5, 2], ['TMP', 'The Temple reservoir', 0.5, 2], ['CSW', 'The Maler causeway', 0.5, 2],
    ['MND', 'The Méndez causeway', 0.5, 2], ['FRS', 'Howler monkeys in the forest', 0.5, 2, 'am'],
    ['MDY', 'The Maudslay causeway', 0.5, 2],
    ['TZR', 'The Tozzer causeway', 0.5, 2],
    ['BSF', 'The Bajo de Santa Fe', 0.5, 2],
  ],
  dayTrips: [
    ['UAX', 'Uaxactun', 1, 2], ['YAX', 'Yaxhá', 1, 2], ['NAK', 'Nakum', 1, 2], ['PET', 'Lake Petén Itzá', 1, 2],
    ['HLM', 'Holmul', 1, 2], ['RAZ', 'Río Azul', 1, 2], ['ELZ', 'El Zotz', 1, 2], ['FST', 'The deep forest', 1, 2],
  ],
  transport: [
    ['$SAC', 'A sacbe causeway', 0.5, 1], ['$PTR', 'Porters', 0.5, 2], ['$LTR', 'A royal litter', 0.5, 1],
  ],
};

export const links = [
  ['STL', 'NAC'], ['BLC', 'CAC'], ['TMS', 'TJP'], ['BLC', 'TFV'], ['TGJ', 'CCO'], ['BLC', 'PTT'], ['THR', 'RSV'],
  ['NAC', 'TMP'], ['MMD', 'SVP'], ['TFV', 'DNC'], ['DNC', 'TMP'], ['TWN', 'CSW'], ['PTT', 'RSV'], ['HSE', 'MND'],
  ['$SAC', 'FRS'], ['$SAC', 'UAX'], ['$SAC', 'ELZ'], ['$SAC', 'KTN'], ['$PTR', 'CCO'], ['$PTR', 'YAX'], ['$PTR', 'NAK'],
  ['$PTR', 'PET'], ['$PTR', 'HLM'], ['$PTR', 'RAZ'], ['$PTR', 'FST'], ['$LTR', 'NAC'], ['$LTR', 'GPL'], ['$LTR', 'TTW'],
  ['YAX', 'NAK'], ['NAK', 'HLM'], ['UAX', 'RAZ'], ['ELZ', 'FST'], ['CSW', 'UAX'], ['MND', 'YAX'], ['FRS', 'FST'],
  // retune: transport lines and new links
  ['STL', 'BLD'], ['GPL', 'DNC'], ['GPL', 'BLD'], ['BLC', 'DNC'], ['NAC', 'BLD'], ['TGJ', 'DNC'], ['STL', 'DNC'],
  ['TGJ', 'CAC'], ['BLC', 'THR'], ['BLC', 'AUD'], ['GPL', 'NAC'], ['TGJ', 'SCR'],
  // retune: transport lines and new links
  ['NAK', 'FLD'], ['HLM', 'FLD'], ['PET', 'SVP'], ['RAZ', 'FRS'], ['ELZ', 'FRS'],
  // retune: transport lines and new links
 
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['STL', 'BLD'], ['GPL', 'DNC'], ['GPL', 'BLD'], ['BLC', 'DNC'], ['NAC', 'BLD'], ['TGJ', 'DNC'], ['STL', 'DNC'], ['TGJ', 'CAC'],
  ['BLC', 'THR'], ['BLC', 'AUD'], ['GPL', 'NAC'], ['TGJ', 'SCR'], ['HLM', 'FLD'], ['RAZ', 'FRS'], ['ELZ', 'FRS'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
