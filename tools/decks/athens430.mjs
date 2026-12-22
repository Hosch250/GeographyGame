// Athens (430 BC) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Periclean Athens in the second summer of the Peloponnesian War: the Parthenon just finished, the Assembly on the
// Pnyx, Socrates in the Agora, and the plague about to strike the crowded city.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Athens430BCDeck',
  title: 'Athens',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 5.0 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: -430,
};

export const areas = {
  acropolis: [
    ['PAR', 'The Parthenon', 0.5, 2], ['ATH', 'Athena Parthenos by Phidias', 0.5, 2], ['PRO', 'The Propylaea', 0.5, 2],
    ['NIK', 'Temple of Athena Nike', 0.5, 2], ['ERE', 'Site of the Erechtheion', 0.5, 2], ['PRM', 'Athena Promachos', 0.5, 2],
  ],
  agora: [
    ['AGO', 'The Agora market', 0.5, 2, 'am'], ['STO', 'The Painted Stoa', 0.5, 3], ['SOC', 'Arguing with Socrates', 0.5, 3],
    ['HEP', 'Temple of Hephaestus', 0.5, 3], ['THO', 'The Tholos', 0.5, 2], ['BOU', 'The Bouleuterion', 0.5, 3],
    ['MNT', 'The mint', 0.5, 3],
  ],
  pnyx: [
    ['PNX', 'The Assembly on the Pnyx', 0.5, 2, 'am'], ['PER', 'Pericles\' funeral oration', 0.5, 2],
    ['ARE', 'The Areopagus', 0.5, 2], ['NYM', 'Hill of the Nymphs', 0.5, 2], ['OST', 'Voting with ostraka', 0.5, 2],
  ],
  southSlope: [
    ['DIO', 'Theatre of Dionysus', 0.5, 2, 'pm'], ['SOP', 'A tragedy by Sophocles', 0.5, 2, 'pm'],
    ['ODE', 'The Odeon of Pericles', 0.5, 2], ['ASK', 'The healing shrine', 0.5, 2], ['DST', 'Sanctuary of Dionysus', 0.5, 2],
  ],
  kerameikos: [
    ['KER', 'The potters\' quarter', 0.5, 2], ['DIP', 'The Dipylon gate', 0.5, 2], ['CEM', 'The state cemetery', 0.5, 2],
    ['SYM', 'A symposium', 0.5, 2, 'pm'], ['PAN', 'Start of the Panathenaic Way', 0.5, 2],
  ],
  gymnasia: [
    ['ACA', 'The Academy\'s olive groves', 0.5, 2], ['LYK', 'The Lyceum', 0.5, 2], ['KYN', 'Kynosarges gymnasium', 0.5, 2],
    ['ILI', 'Bathing in the Ilissos', 0.5, 2], ['OLY', 'Unfinished Olympieion', 0.5, 2],
  ],
  dayTrips: [
    ['PIR', 'Piraeus and the triremes', 1, 2], ['ELE', 'Eleusis and the Mysteries', 1, 2], ['SOU', 'Sounion', 1, 2],
    ['MAR', 'Marathon', 1, 2], ['LAU', 'The silver mines of Laurion', 1, 2], ['SAL', 'Salamis', 1, 2],
    ['AEG', 'Aegina', 1, 2], ['PEN', 'Marble quarries of Pentelikon', 1, 2],
  ],
  transport: [
    ['$LWL', 'The Long Walls', 0.5, 2], ['$CRT', 'A mule cart', 0.5, 2], ['$TRI', 'A trireme', 0.5, 2],
  ],
};

export const links = [
  ['acropolis', 'southSlope'], ['acropolis', 'agora'], ['agora', 'pnyx'], ['agora', 'kerameikos'], ['pnyx', 'acropolis'],
  ['southSlope', 'gymnasia'], ['kerameikos', 'gymnasia'], ['DIP', 'ELE'], ['DIP', 'MAR'], ['ILI', 'SOU'],
  ['LYK', 'PEN'], ['ACA', 'ELE'], ['PNX', 'PIR'], ['OLY', 'LAU'],
  ['$LWL', 'PIR'], ['$LWL', 'pnyx'], ['$LWL', 'SAL'], ['$CRT', 'kerameikos'], ['$CRT', 'ELE'], ['$CRT', 'MAR'],
  ['$CRT', 'LAU'], ['$CRT', 'PEN'], ['$TRI', 'PIR'], ['$TRI', 'AEG'], ['$TRI', 'SAL'], ['$TRI', 'SOU'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
