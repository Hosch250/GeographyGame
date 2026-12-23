// Athens (430 BC) destination deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// Periclean Athens in the second summer of the Peloponnesian War: the Parthenon just finished, the Assembly on the
// Pnyx, Socrates in the Agora, and the plague about to strike the crowded city.
// Not registered by register.mjs: then-register.mjs adds its TileSet and rows.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'Athens430BCDeck',
  title: 'Athens',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.76, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
  era: 'then',
  year: -430,
};

export const areas = {
  acropolis: [
    ['PAR', 'The Parthenon', 0.5, 4], ['ATH', 'Athena Parthenos by Phidias', 0.5, 4], ['PRO', 'The Propylaea', 0.5, 4],
    ['NIK', 'Temple of Athena Nike', 0.5, 4], ['ERE', 'Site of the Erechtheion', 0.5, 4], ['PRM', 'Athena Promachos', 0.5, 4],
  ],
  agora: [
    ['AGO', 'The Agora market', 0.5, 4, 'am'], ['STO', 'The Painted Stoa', 0.5, 4], ['SOC', 'Arguing with Socrates', 0.5, 4],
    ['HEP', 'Temple of Hephaestus', 0.5, 4], ['THO', 'The Tholos', 0.5, 4], ['BOU', 'The Bouleuterion', 0.5, 4],
    ['MNT', 'The mint', 0.5, 4],
  ],
  pnyx: [
    ['PNX', 'The Assembly on the Pnyx', 0.5, 3, 'am'], ['PER', 'Pericles\' funeral oration', 0.5, 4],
    ['ARE', 'The Areopagus', 0.5, 4], ['NYM', 'Hill of the Nymphs', 0.5, 4], ['OST', 'Voting with ostraka', 0.5, 4],
  ],
  southSlope: [
    ['DIO', 'Theatre of Dionysus', 0.5, 3, 'pm'], ['SOP', 'A tragedy by Sophocles', 0.5, 3, 'pm'],
    ['ODE', 'The Odeon of Pericles', 0.5, 4], ['ASK', 'The healing shrine', 0.5, 4], ['DST', 'Sanctuary of Dionysus', 0.5, 4],
  ],
  kerameikos: [
    ['KER', 'The potters\' quarter', 0.5, 4], ['DIP', 'The Dipylon gate', 0.5, 4], ['CEM', 'The state cemetery', 0.5, 4],
    ['SYM', 'A symposium', 0.5, 3, 'pm'], ['PAN', 'Start of the Panathenaic Way', 0.5, 4],
  ],
  gymnasia: [
    ['ACA', 'The Academy\'s olive groves', 0.5, 4], ['LYK', 'The Lyceum', 0.5, 4], ['KYN', 'Kynosarges gymnasium', 0.5, 4],
    ['ILI', 'Bathing in the Ilissos', 0.5, 4], ['OLY', 'Unfinished Olympieion', 0.5, 4],
  ],
  dayTrips: [
    ['PIR', 'Piraeus and the triremes', 1, 4], ['ELE', 'Eleusis and the Mysteries', 1, 4], ['SOU', 'Sounion', 1, 4],
    ['MAR', 'Marathon', 1, 4], ['LAU', 'The silver mines of Laurion', 1, 4], ['SAL', 'Salamis', 1, 4],
    ['AEG', 'Aegina', 1, 4], ['PEN', 'Marble quarries of Pentelikon', 1, 4],
  ],
  transport: [
    ['$LWL', 'The Long Walls', 0.5, 3], ['$CRT', 'A mule cart', 0.5, 3], ['$TRI', 'A trireme', 0.5, 3],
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
