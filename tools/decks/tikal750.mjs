// Tikal (750) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md). City deck
// under Mesoamerica. Not balanced yet.
// Mutal, the Maya city in the Petén forest, under Yik'in Chan K'awiil after its victories over Calakmul: the temple
// pyramids above the canopy, the Great Plaza and acropolis, ballcourts, reservoirs and causeways.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Tikal750Deck',
  title: 'Tikal',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 4.6 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: 750,
};

export const areas = {
  greatPlaza: [
    ['GPL', 'The Great Plaza', 0.5, 3], ['TGJ', 'Temple I, the Great Jaguar', 0.5, 3], ['TMS', 'Temple II, the Masks', 0.5, 3],
    ['STL', 'The stelae row', 0.5, 3], ['BLC', 'The ballcourt', 0.5, 3, 'pm'],
  ],
  acropolis: [
    ['NAC', 'The North Acropolis', 0.5, 3], ['CAC', 'The Central Acropolis', 0.5, 3], ['THR', 'The throne room', 0.5, 3],
    ['AUD', 'An audience with the king', 0.5, 3, 'am'], ['SCR', 'Royal scribes', 0.5, 3],
  ],
  temples: [
    ['TTW', 'Temple IV above the forest', 0.5, 3, 'am'], ['TJP', 'Temple III', 0.5, 3], ['TFV', 'Temple V', 0.5, 3],
    ['MMD', 'Mundo Perdido', 0.5, 3], ['SNS', 'Sunset over the canopy', 0.5, 3, 'pm'], ['TIN', 'The Temple of Inscriptions', 0.5, 3],
  ],
  plazas: [
    ['TWN', 'The Twin Pyramid complexes', 0.5, 3], ['KTN', 'K\'atun ending ceremony', 0.5, 3], ['SVP', 'The Seven Temples plaza', 0.5, 3],
    ['BLD', 'Bloodletting rites', 0.5, 3], ['DNC', 'Dancers in jaguar skins', 0.5, 3, 'pm'],
  ],
  city: [
    ['MKT', 'The East Plaza market', 0.5, 3, 'am'], ['CCO', 'Cacao drinks', 0.5, 3], ['JAD', 'Jade carvers', 0.5, 3],
    ['PTT', 'Painted pottery', 0.5, 3], ['HSE', 'Thatched houses', 0.5, 3], ['FLD', 'Milpa fields', 0.5, 3],
  ],
  water: [
    ['RSV', 'The Palace reservoir', 0.5, 3], ['TMP', 'The Temple reservoir', 0.5, 3], ['CSW', 'The Maler causeway', 0.5, 4],
    ['MND', 'The Méndez causeway', 0.5, 3], ['FRS', 'Howler monkeys in the forest', 0.5, 3, 'am'],
  ],
  dayTrips: [
    ['UAX', 'Uaxactun', 1, 3], ['YAX', 'Yaxhá', 1, 3], ['NAK', 'Nakum', 1, 3], ['PET', 'Lake Petén Itzá', 1, 3],
    ['HLM', 'Holmul', 1, 3], ['RAZ', 'Río Azul', 1, 3], ['ELZ', 'El Zotz', 1, 3], ['FST', 'The deep forest', 1, 3],
  ],
  transport: [
    ['$SAC', 'A sacbe causeway', 0.5, 3], ['$PTR', 'Porters', 0.5, 3], ['$LTR', 'A royal litter', 0.5, 3],
  ],
};

export const links = [
  ['greatPlaza', 'acropolis'], ['greatPlaza', 'temples'], ['greatPlaza', 'city'], ['acropolis', 'water'], ['temples', 'plazas'],
  ['plazas', 'water'], ['city', 'water'],
  ['$SAC', 'water'], ['$SAC', 'UAX'], ['$SAC', 'ELZ'], ['$SAC', 'plazas'], ['$PTR', 'city'], ['$PTR', 'YAX'], ['$PTR', 'NAK'],
  ['$PTR', 'PET'], ['$PTR', 'HLM'], ['$PTR', 'RAZ'], ['$PTR', 'FST'], ['$LTR', 'acropolis'], ['$LTR', 'greatPlaza'], ['$LTR', 'temples'],
  ['YAX', 'NAK'], ['NAK', 'HLM'], ['UAX', 'RAZ'], ['ELZ', 'FST'], ['CSW', 'UAX'], ['MND', 'YAX'], ['FRS', 'FST'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
